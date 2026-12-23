import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  extractSafeJsonObject,
  parseGeminiInteractionResponse,
  parseOpenAiChatResponse,
  redactSensitiveText,
  type AiDebugEntry,
  type AiProvider,
} from './src/utils/aiResponseParsers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const AUTO_DIGEST_FILE = path.resolve(DATA_DIR, 'auto-digest.json');
const AUTOPILOT_CONFIG_FILE = path.resolve(DATA_DIR, 'autopilot-config.json');

interface ServerPlan {
  id: string;
  name: string;
  priceInr: number;
  months: number;
}

const SERVER_PLANS: Record<string, ServerPlan> = {
  starter: { id: 'starter', name: 'Starter', priceInr: 29, months: 1 },
  smart: { id: 'smart', name: 'Smart', priceInr: 79, months: 3 },
  premium: { id: 'premium', name: 'Premium', priceInr: 129, months: 6 },
  ultimate: { id: 'ultimate', name: 'Ultimate', priceInr: 199, months: 12 },
};

const VALID_TOPICS = new Set([
  'gujarat',
  'awards',
  'indices',
  'schemes',
  'polity',
  'economy',
  'science',
  'defence',
  'environment',
  'sports',
  'culture',
  'national',
  'international',
  'persons',
  'days',
  'other',
]);

const VALID_EXAMS = new Set([
  'UPSC_CSE',
  'GPSC_CLASS_1_2',
  'GPSC_DYSO',
  'GPSC_STI',
  'GPSC_RFO_ACF',
  'GSSSB_CCE',
  'GPRB_POLICE',
  'FOREST_GUARD',
  'TALATI',
  'JR_CLERK',
  'REVENUE_TALATI',
  'MUNICIPAL',
  'MPHW_FHW',
  'GRAM_SEVAK',
  'RRB_NTPC',
  'RAILWAY',
  'SSC_CHSL',
]);

interface StoredDigestPayload {
  lastGeneratedDate: string | null;
  lastUpdatedIso: string | null;
  articles: unknown[];
}

type AutopilotProvider = 'openai' | 'auto' | 'gemini';
type AutopilotDetailLevel = 'standard' | 'detailed' | 'comprehensive';
type AccessTierValue = 'admin' | 'both' | 'free' | 'locked';

interface AutopilotRunLog {
  id: string;
  timestamp: string;
  dateIst: string;
  provider: string;
  model: string;
  trigger: 'scheduled' | 'manual' | 'startup';
  status: 'success' | 'error';
  articlesGenerated: number;
  detailLevel: AutopilotDetailLevel;
  message: string;
}

interface AutopilotConfig {
  enabled: boolean;
  provider: AutopilotProvider;
  articlesPerDay: number;
  detailLevel: AutopilotDetailLevel;
  focusTopics: string[];
  scheduleTimeIst: string;
  defaultAccessTier: AccessTierValue;
  autoAnnouncementDraft: boolean;
  customInstructions: string;
  lastRunIso: string | null;
  lastRunDate: string | null;
  lastRunStatus: 'idle' | 'success' | 'error';
  lastRunProvider: string | null;
  lastRunCount: number;
  lastRunSummary: string | null;
  runHistory: AutopilotRunLog[];
}

const DEFAULT_FOCUS_TOPICS = [
  'gujarat',
  'national',
  'schemes',
  'polity',
  'economy',
  'science',
  'international',
];

const VALID_ACCESS_TIERS = new Set<AccessTierValue>(['admin', 'both', 'free', 'locked']);

function createDefaultAutopilotConfig(): AutopilotConfig {
  return {
    enabled: true,
    provider: 'openai',
    articlesPerDay: 3,
    detailLevel: 'detailed',
    focusTopics: [...DEFAULT_FOCUS_TOPICS],
    scheduleTimeIst: '06:00',
    defaultAccessTier: 'both',
    autoAnnouncementDraft: true,
    customInstructions:
      'Write in clear exam-focused Gujarati and English for GPSC Class 1-2, DySO, STI, GSSSB CCE, Police & Talati. Include dates, ministries, Gujarat angle, constitutional articles/acts where relevant, and realistic practice MCQs.',
    lastRunIso: null,
    lastRunDate: null,
    lastRunStatus: 'idle',
    lastRunProvider: null,
    lastRunCount: 0,
    lastRunSummary: null,
    runHistory: [],
  };
}

function readAutopilotConfig(): AutopilotConfig {
  const defaults = createDefaultAutopilotConfig();
  try {
    if (!AUTOPILOT_CONFIG_FILE.startsWith(DATA_DIR + path.sep)) return defaults;
    if (!fs.existsSync(AUTOPILOT_CONFIG_FILE)) return defaults;
    const raw = fs.readFileSync(AUTOPILOT_CONFIG_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AutopilotConfig>;
    return {
      ...defaults,
      ...sanitizeAutopilotConfigPatch(parsed, defaults),
      lastRunIso: typeof parsed.lastRunIso === 'string' ? parsed.lastRunIso : null,
      lastRunDate: typeof parsed.lastRunDate === 'string' ? parsed.lastRunDate : null,
      lastRunStatus:
        parsed.lastRunStatus === 'success' || parsed.lastRunStatus === 'error'
          ? parsed.lastRunStatus
          : 'idle',
      lastRunProvider: typeof parsed.lastRunProvider === 'string' ? parsed.lastRunProvider : null,
      lastRunCount: Number.isFinite(Number(parsed.lastRunCount)) ? Number(parsed.lastRunCount) : 0,
      lastRunSummary: typeof parsed.lastRunSummary === 'string' ? parsed.lastRunSummary : null,
      runHistory: Array.isArray(parsed.runHistory) ? parsed.runHistory.slice(0, 15) : [],
    };
  } catch {
    return defaults;
  }
}

function sanitizeAutopilotConfigPatch(
  patch: Partial<AutopilotConfig>,
  current: AutopilotConfig,
): Partial<AutopilotConfig> {
  const out: Partial<AutopilotConfig> = {};
  if (typeof patch.enabled === 'boolean') out.enabled = patch.enabled;
  if (patch.provider === 'openai' || patch.provider === 'auto' || patch.provider === 'gemini') {
    out.provider = patch.provider;
  }
  if (patch.articlesPerDay !== undefined) {
    const n = Math.round(Number(patch.articlesPerDay));
    if (Number.isFinite(n)) out.articlesPerDay = Math.max(1, Math.min(6, n));
  }
  if (
    patch.detailLevel === 'standard' ||
    patch.detailLevel === 'detailed' ||
    patch.detailLevel === 'comprehensive'
  ) {
    out.detailLevel = patch.detailLevel;
  }
  if (Array.isArray(patch.focusTopics)) {
    const valid = patch.focusTopics
      .filter((t): t is string => typeof t === 'string' && VALID_TOPICS.has(t));
    if (valid.length > 0) out.focusTopics = Array.from(new Set(valid)).slice(0, 12);
  }
  if (typeof patch.scheduleTimeIst === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(patch.scheduleTimeIst.trim())) {
    out.scheduleTimeIst = patch.scheduleTimeIst.trim();
  }
  if (typeof patch.defaultAccessTier === 'string' && VALID_ACCESS_TIERS.has(patch.defaultAccessTier as AccessTierValue)) {
    out.defaultAccessTier = patch.defaultAccessTier as AccessTierValue;
  }
  if (typeof patch.autoAnnouncementDraft === 'boolean') {
    out.autoAnnouncementDraft = patch.autoAnnouncementDraft;
  }
  if (typeof patch.customInstructions === 'string') {
    out.customInstructions = patch.customInstructions.trim().slice(0, 1200);
  }
  // Keep unused warning quiet while keeping signature symmetric
  void current;
  return out;
}

function writeAutopilotConfig(config: AutopilotConfig): void {
  if (!AUTOPILOT_CONFIG_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid autopilot config path');
  }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(AUTOPILOT_CONFIG_FILE, JSON.stringify(config, null, 2), 'utf8');
}

function getCurrentIstMinutes(): number {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const [hh, mm] = formatter.format(new Date()).split(':').map(Number);
  return (hh || 0) * 60 + (mm || 0);
}

function isPastScheduledIstTime(scheduleTimeIst: string): boolean {
  const [hh, mm] = scheduleTimeIst.split(':').map(Number);
  const targetMinutes = (hh || 0) * 60 + (mm || 0);
  return getCurrentIstMinutes() >= targetMinutes;
}

function appendRunLog(config: AutopilotConfig, entry: AutopilotRunLog): AutopilotConfig {
  const updated: AutopilotConfig = {
    ...config,
    lastRunIso: entry.timestamp,
    lastRunDate: entry.dateIst,
    lastRunStatus: entry.status,
    lastRunProvider: `${entry.provider} (${entry.model})`,
    lastRunCount: entry.articlesGenerated,
    lastRunSummary: redactSensitiveText(entry.message),
    runHistory: [{ ...entry, message: redactSensitiveText(entry.message) }, ...config.runHistory].slice(0, 15),
  };
  try {
    writeAutopilotConfig(updated);
  } catch (err) {
    console.warn('[Autopilot] Could not write config log:', err instanceof Error ? err.message : err);
  }
  return updated;
}

function getTodayIstDate(): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(new Date());
}

function getMsUntilNextIstMidnight(): number {
  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
  const nowMs = Date.now();
  const istNow = new Date(nowMs + IST_OFFSET_MS);
  const nextIstMidnightShifted = Date.UTC(
    istNow.getUTCFullYear(),
    istNow.getUTCMonth(),
    istNow.getUTCDate() + 1,
    0,
    1,
    0,
    0,
  );
  return Math.max(5_000, nextIstMidnightShifted - IST_OFFSET_MS - nowMs);
}

function scheduleMidnightIstDigest(): void {
  const msUntilMidnight = getMsUntilNextIstMidnight();
  setTimeout(() => {
    void ensureDailyDigest(true);
    scheduleMidnightIstDigest();
  }, msUntilMidnight);
}

function formatDisplayDate(isoDate: string): { short: string; long: string } {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsLong = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const mIdx = dt.getUTCMonth();
  const day = dt.getUTCDate();
  const year = dt.getUTCFullYear();
  return {
    short: `${day} ${monthsShort[mIdx]} ${year}`,
    long: `${day} ${monthsLong[mIdx]} ${year}`,
  };
}

function readStoredDigest(): StoredDigestPayload {
  try {
    if (!AUTO_DIGEST_FILE.startsWith(DATA_DIR + path.sep)) {
      return { lastGeneratedDate: null, lastUpdatedIso: null, articles: [] };
    }
    if (!fs.existsSync(AUTO_DIGEST_FILE)) {
      return { lastGeneratedDate: null, lastUpdatedIso: null, articles: [] };
    }
    const raw = fs.readFileSync(AUTO_DIGEST_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoredDigestPayload;
    return {
      lastGeneratedDate: parsed.lastGeneratedDate ?? null,
      lastUpdatedIso: parsed.lastUpdatedIso ?? null,
      articles: Array.isArray(parsed.articles) ? parsed.articles : [],
    };
  } catch {
    return { lastGeneratedDate: null, lastUpdatedIso: null, articles: [] };
  }
}

function writeStoredDigest(payload: StoredDigestPayload): void {
  if (!AUTO_DIGEST_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(AUTO_DIGEST_FILE, JSON.stringify(payload, null, 2), 'utf8');
}

function sanitizeArticleCandidate(
  raw: any,
  isoDate: string,
  idx: number,
  options?: { detailLevel?: AutopilotDetailLevel; defaultAccessTier?: AccessTierValue; generatedBy?: string },
) {
  const detailLevel = options?.detailLevel ?? 'detailed';
  const defaultAccessTier = options?.defaultAccessTier ?? 'both';
  const maxKeyFacts = detailLevel === 'comprehensive' ? 6 : detailLevel === 'detailed' ? 5 : 4;
  const maxSections = detailLevel === 'comprehensive' ? 4 : detailLevel === 'detailed' ? 3 : 2;
  const maxExamPoints = detailLevel === 'comprehensive' ? 7 : detailLevel === 'detailed' ? 6 : 4;
  const maxMcqs = detailLevel === 'comprehensive' ? 4 : detailLevel === 'detailed' ? 3 : 2;

  const dates = formatDisplayDate(isoDate);
  const topicId = VALID_TOPICS.has(raw?.topicId) ? raw.topicId : 'national';
  const examIds = Array.isArray(raw?.examIds)
    ? raw.examIds.filter((id: unknown) => typeof id === 'string' && VALID_EXAMS.has(id))
    : [];
  const safeExamIds =
    examIds.length > 0 ? examIds : ['GPSC_CLASS_1_2', 'GPSC_DYSO', 'GSSSB_CCE', 'UPSC_CSE'];

  const slugBase = String(raw?.slug || `auto-ca-${isoDate}-${idx + 1}`)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '');

  const gradients = [
    ['#1E3A8A', '#1D4ED8'],
    ['#0F766E', '#115E59'],
    ['#B45309', '#78350F'],
    ['#4338CA', '#312E81'],
    ['#047857', '#064E3B'],
    ['#9F1239', '#881337'],
  ];
  const [from, to] = gradients[idx % gradients.length];

  const mcqs = Array.isArray(raw?.mcqs)
    ? raw.mcqs.slice(0, maxMcqs).map((q: any, qIdx: number) => ({
        id: `auto-mcq-${isoDate}-${idx + 1}-${qIdx + 1}`,
        articleId: `auto-${isoDate}-${idx + 1}`,
        question: {
          gu: String(q?.question?.gu || ''),
          en: String(q?.question?.en || ''),
        },
        options: Array.isArray(q?.options) && q.options.length === 4
          ? q.options.map((opt: any) => ({
              gu: String(opt?.gu || ''),
              en: String(opt?.en || ''),
            }))
          : [
              { gu: 'વિકલ્પ A', en: 'Option A' },
              { gu: 'વિકલ્પ B', en: 'Option B' },
              { gu: 'વિકલ્પ C', en: 'Option C' },
              { gu: 'વિકલ્પ D', en: 'Option D' },
            ],
        correctIndex:
          typeof q?.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex <= 3
            ? q.correctIndex
            : 0,
        explanation: {
          gu: String(q?.explanation?.gu || ''),
          en: String(q?.explanation?.en || ''),
        },
      }))
    : [];

  const normalizedScope =
    raw?.scope === 'gujarat' || raw?.scope === 'state'
      ? 'state'
      : raw?.scope === 'international'
        ? 'international'
        : 'national';

  const storySections = Array.isArray(raw?.story)
    ? raw.story.slice(0, maxSections).map((sec: any) => ({
        heading: { gu: String(sec?.heading?.gu || ''), en: String(sec?.heading?.en || '') },
        paragraphs: Array.isArray(sec?.paragraphs)
          ? sec.paragraphs.map((p: any) => ({
              gu: String(p?.gu || ''),
              en: String(p?.en || ''),
            }))
          : [],
        ...(Array.isArray(sec?.bullets) && sec.bullets.length > 0
          ? {
              bullets: sec.bullets.slice(0, 6).map((b: any) => ({
                gu: String(b?.gu || ''),
                en: String(b?.en || ''),
              })),
            }
          : {}),
      }))
    : [];

  return {
    id: `auto-${isoDate}-${idx + 1}`,
    slug: `${slugBase}-${isoDate}`,
    date: isoDate,
    displayDate: dates.short,
    longDate: dates.long,
    topicId,
    examIds: safeExamIds,
    isImp: Boolean(raw?.isImp ?? true),
    forYouRank: 98 - idx,
    readMinutes: detailLevel === 'comprehensive' ? 6 : detailLevel === 'detailed' ? 5 : 3,
    scope: normalizedScope,
    accessTier: defaultAccessTier,
    isAdminAdded: defaultAccessTier === 'locked' || defaultAccessTier === 'admin',
    sourceNote: {
      gu: String(
        raw?.sourceNote?.gu ||
          (options?.generatedBy === 'openai'
            ? 'સત્તાવાર સ્ત્રોત • ChatGPT ઓટો વિશ્લેષણ'
            : 'સત્તાવાર PIB અને સમાચાર સ્ત્રોત'),
      ),
      en: String(
        raw?.sourceNote?.en ||
          (options?.generatedBy === 'openai'
            ? 'Official Sources • ChatGPT Autopilot Analysis'
            : 'Official PIB & Verified News Releases'),
      ),
    },
    visualTheme: {
      badgeText: {
        gu: String(raw?.visualTheme?.badgeText?.gu || 'દૈનિક વિગતવાર'),
        en: String(raw?.visualTheme?.badgeText?.en || 'Daily Detailed'),
      },
      highlightValue: String(raw?.visualTheme?.highlightValue || dates.short.slice(0, 6)),
      subCaption: {
        gu: String(raw?.visualTheme?.subCaption?.gu || 'ભારતજ્ઞાનપથ દૈનિક અપડેટ'),
        en: String(raw?.visualTheme?.subCaption?.en || 'BharatGyanPath Daily Digest'),
      },
      gradientFrom: from,
      gradientTo: to,
    },
    title: {
      gu: String(raw?.title?.gu || ''),
      en: String(raw?.title?.en || ''),
    },
    inShort: {
      gu: String(raw?.inShort?.gu || ''),
      en: String(raw?.inShort?.en || ''),
    },
    keyFacts: Array.isArray(raw?.keyFacts)
      ? raw.keyFacts.slice(0, maxKeyFacts).map((kf: any) => ({
          term: { gu: String(kf?.term?.gu || ''), en: String(kf?.term?.en || '') },
          definition: {
            gu: String(kf?.definition?.gu || ''),
            en: String(kf?.definition?.en || ''),
          },
        }))
      : [],
    story: storySections,
    examPoints: Array.isArray(raw?.examPoints)
      ? raw.examPoints.slice(0, maxExamPoints).map((pt: any) => ({
          gu: String(pt?.gu || ''),
          en: String(pt?.en || ''),
        }))
      : [],
    mcqs,
    hashtags: Array.isArray(raw?.hashtags)
      ? raw.hashtags.slice(0, 5).map((h: unknown) => String(h))
      : ['#CurrentAffairs', '#GPSC', '#BharatGyanPath'],
  };
}

let activeGenerationPromise: Promise<StoredDigestPayload & { errorSummary?: GeminiErrorSummary }> | null = null;
let cooldownUntilMs = 0;
let searchCooldownUntilMs = 0;
let lastGenerationWarning: string | null = null;

interface GeminiErrorSummary {
  status: number;
  code: string;
  message: string;
}

function summarizeGeminiError(err: unknown): GeminiErrorSummary {
  if (!err || typeof err !== 'object') {
    return { status: 500, code: 'unknown', message: redactSensitiveText(err || 'Unknown error') };
  }
  const anyErr = err as Record<string, any>;
  const status = Number(
    anyErr.statusCode ?? anyErr.status ?? anyErr?.cause?.statusCode ?? 500,
  );
  const nestedError = anyErr?.error?.error ?? anyErr?.cause?.error ?? anyErr?.error;
  const code = String(nestedError?.code ?? anyErr?.code ?? 'api_error');
  const message = redactSensitiveText(
    nestedError?.message ?? anyErr?.message ?? 'Gemini API request failed',
  );
  return {
    status: Number.isFinite(status) ? status : 500,
    code,
    message,
  };
}

function parseJsonResponseText(rawText: string): { articles?: any[] } {
  const extracted = extractSafeJsonObject(rawText);
  if (extracted && typeof extracted === 'object' && !Array.isArray(extracted)) {
    return extracted as { articles?: any[] };
  }
  return { articles: [] };
}

const DAILY_DIGEST_SCHEMA = {
  type: 'object',
  properties: {
    articles: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          slug: { type: 'string' },
          topicId: { type: 'string' },
          examIds: { type: 'array', items: { type: 'string' } },
          isImp: { type: 'boolean' },
          scope: { type: 'string' },
          sourceNote: {
            type: 'object',
            properties: { gu: { type: 'string' }, en: { type: 'string' } },
            required: ['gu', 'en'],
          },
          visualTheme: {
            type: 'object',
            properties: {
              badgeText: {
                type: 'object',
                properties: { gu: { type: 'string' }, en: { type: 'string' } },
                required: ['gu', 'en'],
              },
              highlightValue: { type: 'string' },
              subCaption: {
                type: 'object',
                properties: { gu: { type: 'string' }, en: { type: 'string' } },
                required: ['gu', 'en'],
              },
            },
            required: ['badgeText', 'highlightValue', 'subCaption'],
          },
          title: {
            type: 'object',
            properties: { gu: { type: 'string' }, en: { type: 'string' } },
            required: ['gu', 'en'],
          },
          inShort: {
            type: 'object',
            properties: { gu: { type: 'string' }, en: { type: 'string' } },
            required: ['gu', 'en'],
          },
          keyFacts: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                term: {
                  type: 'object',
                  properties: { gu: { type: 'string' }, en: { type: 'string' } },
                  required: ['gu', 'en'],
                },
                definition: {
                  type: 'object',
                  properties: { gu: { type: 'string' }, en: { type: 'string' } },
                  required: ['gu', 'en'],
                },
              },
              required: ['term', 'definition'],
            },
          },
          story: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                heading: {
                  type: 'object',
                  properties: { gu: { type: 'string' }, en: { type: 'string' } },
                  required: ['gu', 'en'],
                },
                paragraphs: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: { gu: { type: 'string' }, en: { type: 'string' } },
                    required: ['gu', 'en'],
                  },
                },
              },
              required: ['heading', 'paragraphs'],
            },
          },
          examPoints: {
            type: 'array',
            items: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
          },
          mcqs: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                question: {
                  type: 'object',
                  properties: { gu: { type: 'string' }, en: { type: 'string' } },
                  required: ['gu', 'en'],
                },
                options: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: { gu: { type: 'string' }, en: { type: 'string' } },
                    required: ['gu', 'en'],
                  },
                },
                correctIndex: { type: 'integer' },
                explanation: {
                  type: 'object',
                  properties: { gu: { type: 'string' }, en: { type: 'string' } },
                  required: ['gu', 'en'],
                },
              },
              required: ['question', 'options', 'correctIndex', 'explanation'],
            },
          },
          hashtags: { type: 'array', items: { type: 'string' } },
        },
        required: ['title', 'inShort', 'keyFacts', 'story', 'examPoints', 'mcqs'],
      },
    },
  },
  required: ['articles'],
};

function buildDetailedDigestPrompt(
  todayIst: string,
  config: AutopilotConfig,
  useSearchTool: boolean,
): string {
  const count = config.articlesPerDay;
  const focusList = config.focusTopics.join(', ');
  const depthGuide =
    config.detailLevel === 'comprehensive'
      ? 'VERY IN-DEPTH: 5-6 keyFacts, 3-4 story sections (each with 2 rich paragraphs + 3-4 bullets), 6-7 crisp examPoints, and 4 challenging GPSC/UPSC-level MCQs with detailed explanations.'
      : config.detailLevel === 'detailed'
        ? 'IN-DETAIL: 4-5 keyFacts, 2-3 story sections (each with rich paragraphs + 2-3 bullets), 5-6 examPoints, and 3 exam-ready MCQs with clear explanations.'
        : 'STANDARD: 3-4 keyFacts, 2 story sections, 4 examPoints, and 2 MCQs with explanations.';
  const adminNote = config.customInstructions
    ? `\nAdmin Custom Editorial Instructions:\n${config.customInstructions}`
    : '';

  return `${useSearchTool ? 'Search for today\'s' : 'Prepare'} (${todayIst}) high-yield Indian and Gujarat current affairs news relevant for GPSC, UPSC, GSSSB, Police, Talati, and SSC competitive exams.
Focus strongly on these topics: ${focusList}.
Generate EXACTLY ${count} authentic, bilingual (Gujarati "gu" AND English "en") current affairs articles dated ${todayIst}.
Depth requirement: ${depthGuide}
Every article MUST have non-empty Gujarati (gu) and English (en) text, accurate facts, constitutional/statutory/Gujarat context where relevant, and MCQs with 4 options {gu,en}, correctIndex (0-3), and explanation {gu,en}.
Valid topicId values: gujarat, awards, indices, schemes, polity, economy, science, defence, environment, sports, culture, national, international, persons, days, other.
Valid scope values: "state" (for Gujarat), "national", "international".
Valid examIds values: UPSC_CSE, GPSC_CLASS_1_2, GPSC_DYSO, GPSC_STI, GPSC_RFO_ACF, GSSSB_CCE, GPRB_POLICE, FOREST_GUARD, TALATI, JR_CLERK, REVENUE_TALATI, MUNICIPAL, MPHW_FHW, GRAM_SEVAK, RRB_NTPC, RAILWAY, SSC_CHSL.${adminNote}

Return ONLY valid JSON matching:
{
  "articles": [
    {
      "slug": "short-english-slug",
      "topicId": "gujarat",
      "examIds": ["GPSC_CLASS_1_2", "GPSC_DYSO", "GSSSB_CCE"],
      "isImp": true,
      "scope": "state",
      "sourceNote": { "gu": "...", "en": "..." },
      "visualTheme": {
        "badgeText": { "gu": "...", "en": "..." },
        "highlightValue": "SHORT",
        "subCaption": { "gu": "...", "en": "..." }
      },
      "title": { "gu": "...", "en": "..." },
      "inShort": { "gu": "2-3 sentence summary", "en": "2-3 sentence summary" },
      "keyFacts": [{ "term": { "gu": "...", "en": "..." }, "definition": { "gu": "...", "en": "..." } }],
      "story": [{ "heading": { "gu": "...", "en": "..." }, "paragraphs": [{ "gu": "...", "en": "..." }], "bullets": [{ "gu": "...", "en": "..." }] }],
      "examPoints": [{ "gu": "...", "en": "..." }],
      "mcqs": [{ "question": { "gu": "...", "en": "..." }, "options": [{ "gu": "...", "en": "..." }, { "gu": "...", "en": "..." }, { "gu": "...", "en": "..." }, { "gu": "...", "en": "..." }], "correctIndex": 0, "explanation": { "gu": "...", "en": "..." } }],
      "hashtags": ["#CurrentAffairs", "#GPSC"]
    }
  ]
}`;
}

async function runDigestInteraction(
  ai: GoogleGenAI,
  todayIst: string,
  model: 'gemini-4-hydrogen' | 'gemini-3.5-flash-lite',
  useSearchTool: boolean,
  config: AutopilotConfig,
) {
  const prompt = buildDetailedDigestPrompt(todayIst, config, useSearchTool);

  return ai.interactions.create({
    model,
    input: prompt,
    ...(useSearchTool ? { tools: [{ type: 'google_search' as const }] } : {}),
    store: false,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: DAILY_DIGEST_SCHEMA,
    },
  });
}

function getConfiguredOpenAiModel(): string {
  const raw = process.env.OPENAI_MODEL?.trim() || '';
  return /^[a-zA-Z0-9._\-]{3,60}$/.test(raw) ? raw : 'gpt-4o-mini';
}

async function runOpenAiDigestBatch(
  todayIst: string,
  config: AutopilotConfig,
): Promise<{ ok: true; articles: any[]; model: string } | { ok: false; error: GeminiErrorSummary; model: string }> {
  const openAiKey = process.env.OPENAI_API_KEY?.trim() || '';
  const model = getConfiguredOpenAiModel();
  if (!openAiKey || openAiKey === 'MY_OPENAI_API_KEY') {
    return {
      ok: false,
      model,
      error: {
        status: 503,
        code: 'OPENAI_KEY_MISSING',
        message: 'OPENAI_API_KEY is not configured in server Secrets yet.',
      },
    };
  }

  const prompt = buildDetailedDigestPrompt(todayIst, config, false);
  const systemMsg =
    'You are the Chief Editor and automated Current Affairs engine for BharatGyanPath, a premier Gujarati + English competitive exam platform (GPSC, UPSC, GSSSB, Police, Talati). Always return strictly valid JSON with rich, accurate, well-structured bilingual (gu and en) exam content.';

  let lastError: GeminiErrorSummary = {
    status: 502,
    code: 'OPENAI_ERROR',
    message: 'ChatGPT did not return valid digest articles.',
  };

  for (let retry = 0; retry < 2; retry++) {
    try {
      if (retry > 0) await new Promise((r) => setTimeout(r, 800));
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${openAiKey}`,
          'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(90_000),
        body: JSON.stringify({
          model,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemMsg },
            { role: 'user', content: prompt },
          ],
        }),
      });

      const rawBody = await res.text();
      if (!res.ok) {
        let msg = `OpenAI HTTP ${res.status}`;
        try {
          const parsedErr = JSON.parse(rawBody);
          msg = redactSensitiveText(parsedErr?.error?.message || msg);
        } catch {
          msg = redactSensitiveText(rawBody.slice(0, 200) || msg);
        }
        lastError = { status: res.status, code: `OPENAI_${res.status}`, message: msg };
        if (res.status === 400 || res.status === 401 || res.status === 403 || res.status === 404) {
          break;
        }
        continue;
      }

      const wrapper = JSON.parse(rawBody) as {
        choices?: Array<{ message?: { content?: string; refusal?: string } }>;
      };
      const firstMsg = wrapper?.choices?.[0]?.message;
      if (firstMsg?.refusal) {
        lastError = { status: 422, code: 'OPENAI_REFUSAL', message: redactSensitiveText(firstMsg.refusal) };
        break;
      }
      const contentText = typeof firstMsg?.content === 'string' ? firstMsg.content.trim() : '';
      const parsed = parseJsonResponseText(contentText);
      const generated = (parsed.articles ?? [])
        .slice(0, config.articlesPerDay)
        .map((item, idx) =>
          sanitizeArticleCandidate(item, todayIst, idx, {
            detailLevel: config.detailLevel,
            defaultAccessTier: config.defaultAccessTier,
            generatedBy: 'openai',
          }),
        )
        .filter((a) => a.title.en.length > 0 && a.title.gu.length > 0);

      if (generated.length > 0) {
        return { ok: true, articles: generated, model };
      }

      lastError = {
        status: 502,
        code: 'OPENAI_EMPTY_ARTICLES',
        message: 'ChatGPT response contained no valid bilingual articles.',
      };
    } catch (err) {
      lastError = {
        status: err instanceof Error && err.name === 'TimeoutError' ? 504 : 502,
        code: 'OPENAI_NETWORK_ERROR',
        message: redactSensitiveText(err instanceof Error ? err.message : 'Network error calling OpenAI.'),
      };
    }
  }

  return { ok: false, error: lastError, model };
}

async function ensureDailyDigest(
  forceRefresh = false,
  options?: { trigger?: 'scheduled' | 'manual' | 'startup'; overrideProvider?: AutopilotProvider },
): Promise<
  StoredDigestPayload & {
    errorSummary?: GeminiErrorSummary;
    generatedCount?: number;
    providerUsed?: string;
    modelUsed?: string;
  }
> {
  const trigger = options?.trigger ?? 'scheduled';
  const todayIst = getTodayIstDate();
  const stored = readStoredDigest();
  const config = readAutopilotConfig();
  const effectiveProvider = options?.overrideProvider ?? config.provider;

  if (!forceRefresh && !config.enabled) {
    return stored;
  }

  if (!forceRefresh && stored.lastGeneratedDate === todayIst && stored.articles.length > 0) {
    return stored;
  }

  if (!forceRefresh && trigger === 'scheduled' && !isPastScheduledIstTime(config.scheduleTimeIst)) {
    return stored;
  }

  if (!forceRefresh && Date.now() < cooldownUntilMs) {
    return stored;
  }

  if (activeGenerationPromise) {
    return activeGenerationPromise;
  }

  const openAiKey = process.env.OPENAI_API_KEY?.trim() || '';
  const hasOpenAi = Boolean(openAiKey && openAiKey !== 'MY_OPENAI_API_KEY');
  const geminiKey = process.env.GEMINI_API_KEY?.trim() || '';
  const hasGemini = Boolean(geminiKey && geminiKey !== 'MY_GEMINI_API_KEY');

  if (!hasOpenAi && !hasGemini) {
    return {
      ...stored,
      errorSummary: {
        status: 503,
        code: 'AI_KEYS_MISSING',
        message: 'Neither OPENAI_API_KEY nor GEMINI_API_KEY is configured in server Secrets.',
      },
    };
  }

  activeGenerationPromise = (async () => {
    let lastErr: GeminiErrorSummary | null = null;

    try {
      // 1) Try ChatGPT (OpenAI) first when provider is 'openai' or 'auto'
      if ((effectiveProvider === 'openai' || effectiveProvider === 'auto') && hasOpenAi) {
        const oaResult = await runOpenAiDigestBatch(todayIst, config);
        if (oaResult.ok) {
          const priorArticles = (stored.articles as any[]).filter((a) => a?.date !== todayIst);
          const merged = [...oaResult.articles, ...priorArticles].slice(0, 180);
          const nextPayload: StoredDigestPayload = {
            lastGeneratedDate: todayIst,
            lastUpdatedIso: new Date().toISOString(),
            articles: merged,
          };
          writeStoredDigest(nextPayload);
          cooldownUntilMs = 0;
          lastGenerationWarning = null;
          appendRunLog(config, {
            id: `run_${Date.now().toString(36)}`,
            timestamp: new Date().toISOString(),
            dateIst: todayIst,
            provider: 'openai',
            model: oaResult.model,
            trigger,
            status: 'success',
            articlesGenerated: oaResult.articles.length,
            detailLevel: config.detailLevel,
            message: `ChatGPT generated ${oaResult.articles.length} ${config.detailLevel} bilingual article(s) for ${todayIst}.`,
          });
          return {
            ...nextPayload,
            generatedCount: oaResult.articles.length,
            providerUsed: 'openai',
            modelUsed: oaResult.model,
          };
        }
        lastErr = oaResult.error;
        if (effectiveProvider === 'openai' && !forceRefresh) {
          // Record error and cooldown when explicitly pinned to OpenAI
          cooldownUntilMs = Date.now() + 60 * 60 * 1000;
          lastGenerationWarning = `ChatGPT digest deferred (${lastErr.status}): ${lastErr.message}`;
          appendRunLog(config, {
            id: `run_${Date.now().toString(36)}`,
            timestamp: new Date().toISOString(),
            dateIst: todayIst,
            provider: 'openai',
            model: oaResult.model,
            trigger,
            status: 'error',
            articlesGenerated: 0,
            detailLevel: config.detailLevel,
            message: lastErr.message,
          });
          return { ...stored, errorSummary: lastErr };
        }
        if (effectiveProvider === 'openai' && forceRefresh) {
          appendRunLog(config, {
            id: `run_${Date.now().toString(36)}`,
            timestamp: new Date().toISOString(),
            dateIst: todayIst,
            provider: 'openai',
            model: oaResult.model,
            trigger,
            status: 'error',
            articlesGenerated: 0,
            detailLevel: config.detailLevel,
            message: lastErr.message,
          });
          return { ...stored, errorSummary: lastErr };
        }
      }

      // 2) Gemini engine (for 'gemini' or fallback in 'auto')
      if (hasGemini && (effectiveProvider === 'gemini' || effectiveProvider === 'auto')) {
        const ai = new GoogleGenAI({
          apiKey: geminiKey,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
        });

        const attempts: Array<{
          model: 'gemini-4-hydrogen' | 'gemini-3.5-flash-lite';
          useSearch: boolean;
        }> = [
          ...(Date.now() >= searchCooldownUntilMs
            ? [{ model: 'gemini-4-hydrogen' as const, useSearch: true }]
            : []),
          { model: 'gemini-4-hydrogen', useSearch: false },
          { model: 'gemini-3.5-flash-lite', useSearch: false },
        ];

        for (const attempt of attempts) {
          try {
            const interaction = await runDigestInteraction(
              ai,
              todayIst,
              attempt.model,
              attempt.useSearch,
              config,
            );
            const rawText = interaction.output_text?.trim() || '{"articles":[]}';
            const parsed = parseJsonResponseText(rawText);
            const generated = (parsed.articles ?? [])
              .slice(0, config.articlesPerDay)
              .map((item, idx) =>
                sanitizeArticleCandidate(item, todayIst, idx, {
                  detailLevel: config.detailLevel,
                  defaultAccessTier: config.defaultAccessTier,
                  generatedBy: 'gemini',
                }),
              )
              .filter((a) => a.title.en.length > 0 && a.title.gu.length > 0);

            if (generated.length === 0) {
              continue;
            }

            const priorArticles = (stored.articles as any[]).filter((a) => a?.date !== todayIst);
            const merged = [...generated, ...priorArticles].slice(0, 180);

            const nextPayload: StoredDigestPayload = {
              lastGeneratedDate: todayIst,
              lastUpdatedIso: new Date().toISOString(),
              articles: merged,
            };
            writeStoredDigest(nextPayload);
            cooldownUntilMs = 0;
            lastGenerationWarning = null;
            appendRunLog(config, {
              id: `run_${Date.now().toString(36)}`,
              timestamp: new Date().toISOString(),
              dateIst: todayIst,
              provider: 'gemini',
              model: attempt.model,
              trigger,
              status: 'success',
              articlesGenerated: generated.length,
              detailLevel: config.detailLevel,
              message: `Gemini generated ${generated.length} ${config.detailLevel} bilingual article(s) for ${todayIst}.`,
            });
            return {
              ...nextPayload,
              generatedCount: generated.length,
              providerUsed: 'gemini',
              modelUsed: attempt.model,
            };
          } catch (err) {
            lastErr = summarizeGeminiError(err);
            if (attempt.useSearch && lastErr.status === 429) {
              searchCooldownUntilMs = Date.now() + 6 * 60 * 60 * 1000;
            }
            if (lastErr.status === 400 || lastErr.status === 401 || lastErr.status === 403) {
              break;
            }
          }
        }
      }

      if (!lastErr) {
        lastErr = {
          status: 503,
          code: 'OPENAI_KEY_MISSING',
          message:
            effectiveProvider === 'openai'
              ? 'OPENAI_API_KEY is not configured in server Secrets yet.'
              : 'No configured AI provider was available to generate today\'s digest.',
        };
      }

      const isAuthOrQuota =
        lastErr.status === 400 ||
        lastErr.status === 401 ||
        lastErr.status === 403 ||
        lastErr.status === 429;
      cooldownUntilMs = Date.now() + (isAuthOrQuota ? 60 * 60 * 1000 : 15 * 60 * 1000);
      lastGenerationWarning = `Digest update deferred (${lastErr.status}): ${lastErr.message}`;
      console.warn(`[AutoDigest] ${lastGenerationWarning}`);
      appendRunLog(config, {
        id: `run_${Date.now().toString(36)}`,
        timestamp: new Date().toISOString(),
        dateIst: todayIst,
        provider: effectiveProvider,
        model: effectiveProvider === 'openai' ? getConfiguredOpenAiModel() : 'gemini-4-hydrogen',
        trigger,
        status: 'error',
        articlesGenerated: 0,
        detailLevel: config.detailLevel,
        message: lastErr.message,
      });
      return { ...stored, errorSummary: lastErr };
    } finally {
      activeGenerationPromise = null;
    }
  })();

  return activeGenerationPromise;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // Payment Gateway Configuration Check (never returns keySecret!)
  app.get('/api/payments/config', (_req, res) => {
    const keyId = process.env.RAZORPAY_KEY_ID?.trim() || '';
    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
    const configured = Boolean(keyId && keySecret);
    res.json({
      configured,
      provider: 'razorpay',
      keyId: configured ? keyId : null,
    });
  });

  // Create Razorpay Order using server-authoritative plan pricing
  app.post('/api/payments/create-order', async (req, res) => {
    const planId = typeof req.body?.planId === 'string' ? req.body.planId : '';
    const plan = SERVER_PLANS[planId];
    if (!plan) {
      res.status(400).json({ error: 'Invalid membership plan selected.' });
      return;
    }

    const keyId = process.env.RAZORPAY_KEY_ID?.trim() || '';
    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
    if (!keyId || !keySecret) {
      res.status(503).json({
        error: 'Razorpay keys are not configured yet.',
        needsSetup: true,
      });
      return;
    }

    try {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
      const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: plan.priceInr * 100,
          currency: 'INR',
          receipt: `bgp_${plan.id}_${Date.now()}`,
          notes: {
            planId: plan.id,
            planName: plan.name,
            domain: 'bharatgyanpathclasses.com',
          },
        }),
      });

      const orderData = (await rzpRes.json()) as any;
      if (!rzpRes.ok || !orderData?.id) {
        res.status(502).json({
          error: orderData?.error?.description || 'Failed to create Razorpay order.',
        });
        return;
      }

      res.json({
        orderId: orderData.id,
        amount: orderData.amount,
        currency: orderData.currency,
        keyId,
        plan,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network error';
      console.warn(`Razorpay create-order warning: ${msg}`);
      res.status(500).json({ error: 'Unable to reach Razorpay service.' });
    }
  });

  // Verify Razorpay Payment Signature via HMAC-SHA256
  app.post('/api/payments/verify', (req, res) => {
    const orderId = typeof req.body?.razorpay_order_id === 'string' ? req.body.razorpay_order_id : '';
    const paymentId =
      typeof req.body?.razorpay_payment_id === 'string' ? req.body.razorpay_payment_id : '';
    const signature =
      typeof req.body?.razorpay_signature === 'string' ? req.body.razorpay_signature : '';
    const planId = typeof req.body?.planId === 'string' ? req.body.planId : '';

    const plan = SERVER_PLANS[planId];
    if (!plan || !orderId || !paymentId || !signature) {
      res.status(400).json({ error: 'Missing payment verification fields.' });
      return;
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
    if (!keySecret) {
      res.status(503).json({ error: 'Razorpay verification secret unavailable.' });
      return;
    }

    const expectedHex = crypto
      .createHmac('sha256', keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    const expectedBuf = Buffer.from(expectedHex, 'hex');
    const providedBuf = Buffer.from(signature, 'hex');

    if (
      expectedBuf.length !== providedBuf.length ||
      !crypto.timingSafeEqual(expectedBuf, providedBuf)
    ) {
      res.status(400).json({ error: 'Invalid payment signature.' });
      return;
    }

    res.json({
      verified: true,
      planId: plan.id,
      planName: plan.name,
      paymentId,
      activatedAt: new Date().toISOString(),
    });
  });

  // Daily Auto-Updating Current Affairs Endpoint
  app.get('/api/digest/auto', async (_req, res) => {
    try {
      const todayIst = getTodayIstDate();
      const stored = readStoredDigest();
      if (stored.lastGeneratedDate !== todayIst || stored.articles.length === 0) {
        // Trigger background generation without blocking page load
        void ensureDailyDigest(false);
      }
      res.json({
        todayIst,
        lastGeneratedDate: stored.lastGeneratedDate,
        lastUpdatedIso: stored.lastUpdatedIso,
        generating: Boolean(activeGenerationPromise),
        warning: lastGenerationWarning,
        articles: stored.articles,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Storage read error';
      console.warn(`Auto-digest fetch warning: ${msg}`);
      res.status(500).json({ error: 'Failed to load automated daily digest.' });
    }
  });

  app.post('/api/digest/refresh', async (_req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        res.status(503).json({ error: 'Daily auto-generation key is not configured.' });
        return;
      }
      const payload = await ensureDailyDigest(true);
      if (payload.errorSummary) {
        const httpStatus =
          payload.errorSummary.status >= 400 && payload.errorSummary.status < 600
            ? payload.errorSummary.status
            : 502;
        res.status(httpStatus).json({
          error: payload.errorSummary.message,
          code: payload.errorSummary.code,
        });
        return;
      }
      res.json({
        todayIst: getTodayIstDate(),
        lastGeneratedDate: payload.lastGeneratedDate,
        lastUpdatedIso: payload.lastUpdatedIso,
        articles: payload.articles,
      });
    } catch (err) {
      const summary = summarizeGeminiError(err);
      console.warn(`Auto-digest refresh warning: ${summary.message}`);
      res.status(500).json({ error: summary.message });
    }
  });

  const SINGLE_ARTICLE_SCHEMA = (DAILY_DIGEST_SCHEMA.properties.articles as any).items;

  const GCERT_CHAPTER_SCHEMA = {
    type: 'object',
    properties: {
      title: {
        type: 'object',
        properties: { gu: { type: 'string' }, en: { type: 'string' } },
        required: ['gu', 'en'],
      },
      quickBrief: {
        type: 'object',
        properties: { gu: { type: 'string' }, en: { type: 'string' } },
        required: ['gu', 'en'],
      },
      keyConcepts: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            term: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
            detail: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
          },
          required: ['term', 'detail'],
        },
      },
      theorySections: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            heading: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
            body: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
            bullets: {
              type: 'array',
              items: {
                type: 'object',
                properties: { gu: { type: 'string' }, en: { type: 'string' } },
                required: ['gu', 'en'],
              },
            },
          },
          required: ['heading', 'body'],
        },
      },
      impPoints: {
        type: 'array',
        items: {
          type: 'object',
          properties: { gu: { type: 'string' }, en: { type: 'string' } },
          required: ['gu', 'en'],
        },
      },
      mcqs: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            question: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
            options: {
              type: 'array',
              items: {
                type: 'object',
                properties: { gu: { type: 'string' }, en: { type: 'string' } },
                required: ['gu', 'en'],
              },
            },
            correctIndex: { type: 'integer' },
            explanation: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
            difficulty: { type: 'string' },
          },
          required: ['question', 'options', 'correctIndex', 'explanation'],
        },
      },
      theoryQuestions: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            marks: { type: 'integer' },
            question: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
            answer: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
          },
          required: ['marks', 'question', 'answer'],
        },
      },
      themeNotes: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            theme: { type: 'string' },
            title: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
            body: {
              type: 'object',
              properties: { gu: { type: 'string' }, en: { type: 'string' } },
              required: ['gu', 'en'],
            },
          },
          required: ['theme', 'title', 'body'],
        },
      },
    },
    required: ['title', 'quickBrief', 'keyConcepts', 'theorySections', 'impPoints', 'mcqs', 'theoryQuestions'],
  };

  function extractCitations(interaction: any): Array<{ title: string; url: string }> {
    const out: Array<{ title: string; url: string }> = [];
    const seen = new Set<string>();
    const collectFromBlocks = (blocks: unknown) => {
      if (!Array.isArray(blocks)) return;
      for (const block of blocks) {
        if (!block || typeof block !== 'object') continue;
        const b = block as Record<string, any>;
        const annotations = Array.isArray(b.annotations) ? b.annotations : [];
        for (const ann of annotations) {
          const url = typeof ann?.url === 'string' ? ann.url : '';
          if (url && /^https?:\/\//i.test(url) && !seen.has(url)) {
            seen.add(url);
            out.push({ title: String(ann.title || url).slice(0, 120), url });
          }
        }
        if (Array.isArray(b.content)) {
          collectFromBlocks(b.content);
        }
      }
    };
    collectFromBlocks(interaction?.steps);
    collectFromBlocks(interaction?.outputs);
    return out.slice(0, 6);
  }

  function isGeminiKeyConfigured(): boolean {
    const k = process.env.GEMINI_API_KEY?.trim() || '';
    return Boolean(k && k !== 'MY_GEMINI_API_KEY');
  }

  function isOpenAiKeyConfigured(): boolean {
    const k = process.env.OPENAI_API_KEY?.trim() || '';
    return Boolean(k && k !== 'MY_OPENAI_API_KEY');
  }

  function getOpenAiModelName(): string {
    const raw = process.env.OPENAI_MODEL?.trim() || '';
    return /^[a-zA-Z0-9._\-]{3,60}$/.test(raw) ? raw : 'gpt-4o-mini';
  }

  function sleepMs(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // Safe AI server configuration check (NEVER returns API keys or secret fragments)
  app.get('/api/admin/ai-status', (_req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.json({
      serverAvailable: true,
      gemini: {
        configured: isGeminiKeyConfigured(),
        model: 'gemini-4-hydrogen',
        fallbackModels: ['gemini-helium', 'gemini-3.5-flash-lite'],
        endpoint: '@google/genai interactions.create',
      },
      openai: {
        configured: isOpenAiKeyConfigured(),
        model: getOpenAiModelName(),
        endpoint: 'https://api.openai.com/v1/chat/completions',
      },
    });
  });

  // ChatGPT Autopilot Status & Config
  app.get('/api/admin/autopilot/status', (_req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const config = readAutopilotConfig();
    const stored = readStoredDigest();
    const todayIst = getTodayIstDate();
    res.json({
      config,
      serverAi: {
        openai: {
          configured: isOpenAiKeyConfigured(),
          model: getOpenAiModelName(),
        },
        gemini: {
          configured: isGeminiKeyConfigured(),
          model: 'gemini-4-hydrogen',
        },
      },
      digestMeta: {
        todayIst,
        lastGeneratedDate: stored.lastGeneratedDate,
        lastUpdatedIso: stored.lastUpdatedIso,
        articleCount: stored.articles.length,
        todayCount: (stored.articles as any[]).filter((a) => a?.date === todayIst).length,
        generating: Boolean(activeGenerationPromise),
        warning: lastGenerationWarning,
      },
    });
  });

  app.post('/api/admin/autopilot/config', (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    try {
      const current = readAutopilotConfig();
      const patch = sanitizeAutopilotConfigPatch((req.body || {}) as Partial<AutopilotConfig>, current);
      const updated: AutopilotConfig = { ...current, ...patch };
      writeAutopilotConfig(updated);
      res.json({ ok: true, config: updated });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save autopilot settings.' });
    }
  });

  app.post('/api/admin/autopilot/run-now', async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    try {
      const rawProvider = req.body?.provider;
      const overrideProvider: AutopilotProvider | undefined =
        rawProvider === 'openai' || rawProvider === 'auto' || rawProvider === 'gemini'
          ? rawProvider
          : undefined;
      const payload = await ensureDailyDigest(true, {
        trigger: 'manual',
        overrideProvider,
      });
      if (payload.errorSummary) {
        const httpStatus =
          payload.errorSummary.status >= 400 && payload.errorSummary.status < 600
            ? payload.errorSummary.status
            : 502;
        res.status(httpStatus).json({
          error: payload.errorSummary.message,
          code: payload.errorSummary.code,
          config: readAutopilotConfig(),
        });
        return;
      }
      res.json({
        ok: true,
        todayIst: getTodayIstDate(),
        lastGeneratedDate: payload.lastGeneratedDate,
        lastUpdatedIso: payload.lastUpdatedIso,
        generatedCount: payload.generatedCount ?? 0,
        providerUsed: payload.providerUsed ?? 'openai',
        modelUsed: payload.modelUsed ?? getOpenAiModelName(),
        articles: payload.articles,
        config: readAutopilotConfig(),
      });
    } catch (err) {
      res.status(500).json({ error: redactSensitiveText(err instanceof Error ? err.message : 'Autopilot run failed.') });
    }
  });

  app.post('/api/admin/autopilot/generate-announcement', async (_req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const stored = readStoredDigest();
    const todayIst = getTodayIstDate();
    const todayArticles = (stored.articles as any[]).filter((a) => a?.date === todayIst);
    const headlines = (todayArticles.length > 0 ? todayArticles : stored.articles)
      .slice(0, 5)
      .map((a: any) => a?.title?.gu || a?.title?.en || '')
      .filter(Boolean);

    if (headlines.length === 0) {
      res.status(400).json({ error: 'No generated articles found yet. Run ChatGPT Auto-Pilot first.' });
      return;
    }

    if (isOpenAiKeyConfigured()) {
      try {
        const oaRes = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.OPENAI_API_KEY!.trim()}`,
            'Content-Type': 'application/json',
          },
          signal: AbortSignal.timeout(30_000),
          body: JSON.stringify({
            model: getOpenAiModelName(),
            response_format: { type: 'json_object' },
            messages: [
              {
                role: 'system',
                content:
                  'Create ONE crisp Gujarati student announcement notification summarizing today\'s BharatGyanPath current affairs headlines. Return ONLY valid JSON: { "title": "short title max 60 chars", "message": "engaging Gujarati notification max 180 chars", "kind": "update" }',
              },
              {
                role: 'user',
                content: `Date: ${todayIst}\nHeadlines:\n${headlines.map((h, i) => `${i + 1}. ${h}`).join('\n')}`,
              },
            ],
          }),
        });
        const raw = await oaRes.text();
        if (oaRes.ok) {
          const parsed = JSON.parse(raw) as { choices?: Array<{ message?: { content?: string } }> };
          const obj = extractSafeJsonObject(parsed?.choices?.[0]?.message?.content || '') as {
            title?: string;
            message?: string;
            kind?: string;
          } | null;
          if (obj?.title && obj?.message) {
            res.json({
              ok: true,
              provider: 'openai',
              title: String(obj.title).slice(0, 90),
              message: String(obj.message).slice(0, 350),
              kind: 'update',
            });
            return;
          }
        }
      } catch {
        // Fall through to deterministic headline summary below
      }
    }

    res.json({
      ok: true,
      provider: 'headlines',
      title: `આજના કરંટ અફેર્સ (${todayIst})`,
      message: `${headlines.slice(0, 2).join(' • ')} — વિગતવાર નોટ્સ અને MCQs વાંચવા BharatGyanPath ખોલો!`,
      kind: 'update',
    });
  });

  // Admin Content Studio: Search & Generate or Structure pasted ChatGPT/Gemini content
  app.post('/api/admin/generate-content', async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const startedAt = Date.now();
    const requestId = `ai_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`;
    const provider: AiProvider = req.body?.provider === 'openai' ? 'openai' : 'gemini';
    const contentType = req.body?.contentType === 'gcert' ? 'gcert' : 'ca';
    const mode = req.body?.mode === 'structure' ? 'structure' : 'generate';
    const rawPrompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
    const useSearch = provider === 'gemini' && mode === 'generate' && Boolean(req.body?.useSearch ?? true);
    const context = (req.body?.context && typeof req.body.context === 'object' ? req.body.context : {}) as Record<string, any>;

    const buildDebug = (overrides: Partial<AiDebugEntry>): AiDebugEntry => ({
      requestId,
      timestamp: new Date().toISOString(),
      provider,
      model: provider === 'openai' ? getOpenAiModelName() : 'gemini-4-hydrogen',
      endpoint:
        provider === 'openai'
          ? 'https://api.openai.com/v1/chat/completions'
          : '@google/genai interactions.create',
      httpStatus: 500,
      contentType: 'application/json',
      rawLength: 0,
      durationMs: Date.now() - startedAt,
      retries: 0,
      parserUsed: provider === 'openai' ? 'openai_parser' : 'gemini_parser',
      validationPassed: false,
      ok: false,
      ...overrides,
    });

    if (!rawPrompt || rawPrompt.length < 5) {
      res.status(400).json({
        error: 'Please enter a master prompt or paste content (at least 5 characters).',
        debug: buildDebug({ httpStatus: 400, errorCode: 'INPUT_TOO_SHORT', message: 'Input shorter than 5 chars.' }),
      });
      return;
    }
    if (rawPrompt.length > 25000) {
      res.status(400).json({
        error: 'Input text exceeds 25,000 characters. Please shorten it slightly.',
        debug: buildDebug({ httpStatus: 400, errorCode: 'INPUT_TOO_LONG', message: 'Input exceeded 25,000 chars.' }),
      });
      return;
    }

    const todayIst = getTodayIstDate();
    const safeDate =
      typeof context.date === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(context.date)
        ? context.date
        : todayIst;
    const safeTopic =
      typeof context.topicId === 'string' && VALID_TOPICS.has(context.topicId)
        ? context.topicId
        : 'national';
    const safeStd = Math.max(6, Math.min(12, Math.round(Number(context.standard || 10))));
    const safeStream =
      safeStd <= 10
        ? 'general'
        : context.stream === 'commerce' || context.stream === 'arts'
          ? context.stream
          : 'science';
    const safeSubject = String(context.subjectId || 'science').slice(0, 40);
    const safeChNo = Math.max(1, Math.min(99, Math.round(Number(context.chapterNo || 1))));

    const systemInstruction =
      contentType === 'ca'
        ? mode === 'structure'
          ? `Convert the pasted text below into ONE structured bilingual (Gujarati + English) BharatGyanPath Current Affairs article dated ${safeDate}, topic "${safeTopic}". Preserve ALL facts accurately. If text is in one language, translate/adapt into the other so both gu and en are rich and exam-ready. Return ONLY valid JSON with required keys: title {gu,en}, inShort {gu,en}, topicId, scope, sourceNote {gu,en}, keyFacts [{term:{gu,en},definition:{gu,en}}], story [{heading:{gu,en},paragraphs:[{gu,en}]}], examPoints [{gu,en}], mcqs [{question:{gu,en},options:[{gu,en},{gu,en},{gu,en},{gu,en}],correctIndex,explanation:{gu,en}}].`
          : `You are a senior Gujarat competitive exam editor for BharatGyanPath. Research the user's master prompt carefully${useSearch ? ' using web search for verified official facts' : ''} and produce ONE complete, accurate, publication-ready bilingual (Gujarati + English) Current Affairs article dated ${safeDate}, suggested topic "${safeTopic}". Include non-empty title {gu,en}, inShort {gu,en}, 3-4 keyFacts, 1-2 story sections with paragraphs, 3-5 examPoints, and 2-3 MCQs with 4 options {gu,en}, correctIndex (0-3), and explanation {gu,en}. Valid topicId: gujarat, awards, indices, schemes, polity, economy, science, defence, environment, sports, culture, national, international, persons, days, other. Valid examIds: UPSC_CSE, GPSC_CLASS_1_2, GPSC_DYSO, GPSC_STI, GPSC_RFO_ACF, GSSSB_CCE, GPRB_POLICE, FOREST_GUARD, TALATI, JR_CLERK, REVENUE_TALATI, MUNICIPAL, MPHW_FHW, GRAM_SEVAK, RRB_NTPC, RAILWAY, SSC_CHSL. Return ONLY valid JSON.`
        : mode === 'structure'
          ? `Convert the pasted notes below into ONE structured bilingual (Gujarati + English) GCERT chapter for Standard ${safeStd} (${safeStream}), Subject "${safeSubject}", Chapter ${safeChNo}. Preserve ALL facts, definitions, formulas, and questions accurately. If text is in one language, provide accurate counterpart in the other language. Return ONLY valid JSON with required keys: title {gu,en}, quickBrief {gu,en}, keyConcepts, theorySections [{heading:{gu,en},body:{gu,en},bullets}], impPoints, mcqs [{question:{gu,en},options:[{gu,en},{gu,en},{gu,en},{gu,en}],correctIndex,explanation:{gu,en},difficulty}], theoryQuestions [{marks,question:{gu,en},answer:{gu,en}}], themeNotes.`
          : `You are a senior GCERT/Gujarat Board professor for BharatGyanPath. Research the user's master prompt carefully${useSearch ? ' using web search for authentic GCERT syllabus facts' : ''} and prepare ONE complete bilingual (Gujarati + English) chapter module for Standard ${safeStd} (${safeStream}), Subject "${safeSubject}", Chapter ${safeChNo}. Include title {gu,en}, quickBrief {gu,en}, 3-5 keyConcepts, 2-3 theorySections (with bullets), 3-5 impPoints, 3-5 MCQs (4 options, correctIndex 0-3, explanation, difficulty easy/medium/hard), 2-3 theoryQuestions (marks 2/3/4/5 with model answers), and 2 themeNotes (theme: formula/concept/timeline/trap/oneliner). Return ONLY valid JSON.`;

    // ---------- PROVIDER 1: CHATGPT / OPENAI ----------
    if (provider === 'openai') {
      if (!isOpenAiKeyConfigured()) {
        const msg =
          'Server OPENAI_API_KEY is not configured. Switch provider to Gemini, add OPENAI_API_KEY in server Settings > Secrets, or paste ChatGPT JSON directly and use Instant Local Parse.';
        res.status(503).json({
          error: msg,
          debug: buildDebug({
            httpStatus: 503,
            errorCode: 'OPENAI_KEY_MISSING',
            message: 'OPENAI_API_KEY not configured on server.',
          }),
        });
        return;
      }

      const openAiKey = process.env.OPENAI_API_KEY!.trim();
      const openAiModel = getOpenAiModelName();
      const openAiEndpoint = 'https://api.openai.com/v1/chat/completions';
      let lastStatus = 502;
      let lastCode = 'OPENAI_ERROR';
      let lastMessage = 'ChatGPT API failed to return valid JSON content.';
      let lastContentType = 'unknown';
      let lastRawLen = 0;

      for (let retry = 0; retry < 2; retry++) {
        try {
          if (retry > 0) await sleepMs(600);
          const openAiRes = await fetch(openAiEndpoint, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${openAiKey}`,
              'Content-Type': 'application/json',
            },
            signal: AbortSignal.timeout(45_000),
            body: JSON.stringify({
              model: openAiModel,
              response_format: { type: 'json_object' },
              messages: [
                { role: 'system', content: systemInstruction },
                { role: 'user', content: rawPrompt },
              ],
            }),
          });

          lastStatus = openAiRes.status;
          lastContentType = openAiRes.headers.get('content-type') || '';
          const rawBody = await openAiRes.text();
          lastRawLen = rawBody.length;

          const parsedOpenAi = parseOpenAiChatResponse(
            rawBody,
            openAiRes.status,
            lastContentType,
            contentType,
          );

          if (parsedOpenAi.ok && parsedOpenAi.data) {
            res.json({
              contentType,
              provider: 'openai',
              data: parsedOpenAi.data,
              sources: [],
              modelUsed: openAiModel,
              usedSearch: false,
              debug: buildDebug({
                model: openAiModel,
                endpoint: openAiEndpoint,
                httpStatus: openAiRes.status,
                contentType: lastContentType || 'application/json',
                rawLength: parsedOpenAi.rawTextLength,
                retries: retry,
                parserUsed: 'openai_parser',
                validationPassed: true,
                ok: true,
                message: 'OpenAI response parsed & validated cleanly.',
              }),
            });
            return;
          }

          lastCode = parsedOpenAi.errorCode || 'OPENAI_PARSE_ERROR';
          lastMessage = redactSensitiveText(parsedOpenAi.error || 'OpenAI returned invalid JSON.');
          if (openAiRes.status === 400 || openAiRes.status === 401 || openAiRes.status === 403 || openAiRes.status === 404) {
            break;
          }
        } catch (err) {
          lastStatus = 502;
          lastCode = err instanceof Error && err.name === 'TimeoutError' ? 'OPENAI_TIMEOUT' : 'OPENAI_NETWORK_ERROR';
          lastMessage = redactSensitiveText(err instanceof Error ? err.message : 'Network error calling OpenAI.');
        }
      }

      const httpOut = lastStatus >= 400 && lastStatus < 600 ? lastStatus : 502;
      res.status(httpOut).json({
        error: lastMessage,
        debug: buildDebug({
          model: openAiModel,
          endpoint: openAiEndpoint,
          httpStatus: httpOut,
          contentType: lastContentType,
          rawLength: lastRawLen,
          retries: 1,
          parserUsed: 'openai_parser',
          validationPassed: false,
          ok: false,
          errorCode: lastCode,
          message: lastMessage,
        }),
      });
      return;
    }

    // ---------- PROVIDER 2: GEMINI (@google/genai Interactions API) ----------
    if (!isGeminiKeyConfigured()) {
      const msg =
        'Server GEMINI_API_KEY is not configured. Check Settings > Secrets or paste ChatGPT/Gemini JSON directly and click Instant Local Parse.';
      res.status(503).json({
        error: msg,
        debug: buildDebug({
          httpStatus: 503,
          errorCode: 'GEMINI_KEY_MISSING',
          message: 'GEMINI_API_KEY not configured on server.',
        }),
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!.trim(),
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const fullPrompt = `${systemInstruction}\n\nUSER INPUT / MASTER PROMPT:\n${rawPrompt}`;
    const schema = contentType === 'ca' ? SINGLE_ARTICLE_SCHEMA : GCERT_CHAPTER_SCHEMA;

    const attempts: Array<{ model: 'gemini-4-hydrogen' | 'gemini-helium' | 'gemini-3.5-flash-lite'; withSearch: boolean }> = [
      ...(useSearch ? [{ model: 'gemini-4-hydrogen' as const, withSearch: true }] : []),
      { model: 'gemini-4-hydrogen', withSearch: false },
      { model: 'gemini-helium', withSearch: false },
      { model: 'gemini-3.5-flash-lite', withSearch: false },
    ];

    let lastErr: GeminiErrorSummary | null = null;
    let lastRawLen = 0;
    let lastModel: string = attempts[0]?.model || 'gemini-4-hydrogen';
    let retryCount = 0;

    for (let i = 0; i < attempts.length; i++) {
      const attempt = attempts[i];
      lastModel = attempt.model;
      retryCount = i;
      try {
        if (i > 0) await sleepMs(350 * i);
        const interaction = await ai.interactions.create({
          model: attempt.model,
          input: fullPrompt,
          ...(attempt.withSearch ? { tools: [{ type: 'google_search' as const }] } : {}),
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema,
          },
        });

        const parsedGemini = parseGeminiInteractionResponse(interaction, contentType);
        lastRawLen = parsedGemini.rawTextLength;

        if (!parsedGemini.ok || !parsedGemini.data) {
          lastErr = {
            status: 502,
            code: parsedGemini.errorCode || 'GEMINI_PARSE_ERROR',
            message: redactSensitiveText(parsedGemini.error || 'Gemini returned invalid JSON.'),
          };
          continue;
        }

        const sources = extractCitations(interaction);
        res.json({
          contentType,
          provider: 'gemini',
          data: parsedGemini.data,
          sources,
          modelUsed: attempt.model,
          usedSearch: attempt.withSearch,
          debug: buildDebug({
            model: attempt.model,
            endpoint: '@google/genai interactions.create',
            httpStatus: 200,
            contentType: 'application/json',
            rawLength: parsedGemini.rawTextLength,
            retries: retryCount,
            parserUsed: 'gemini_parser',
            validationPassed: true,
            ok: true,
            message: `Gemini ${attempt.model}${attempt.withSearch ? ' + search' : ''} validated cleanly.`,
          }),
        });
        return;
      } catch (err) {
        lastErr = summarizeGeminiError(err);
        if (lastErr.status === 400 || lastErr.status === 401 || lastErr.status === 403) {
          break;
        }
      }
    }

    const httpStatus = lastErr && lastErr.status >= 400 && lastErr.status < 600 ? lastErr.status : 502;
    const finalMsg =
      lastErr?.message ||
      'Could not generate valid structured content right now. Please retry or use Instant Local Parse.';
    res.status(httpStatus).json({
      error: finalMsg,
      debug: buildDebug({
        model: lastModel,
        endpoint: '@google/genai interactions.create',
        httpStatus,
        contentType: 'application/json',
        rawLength: lastRawLen,
        retries: retryCount,
        parserUsed: 'gemini_parser',
        validationPassed: false,
        ok: false,
        errorCode: lastErr?.code || 'GEMINI_ERROR',
        message: finalMsg,
      }),
    });
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BharatGyanPath server running on http://localhost:${PORT}`);
    // Run daily check automatically on startup, right after midnight 12:01 AM IST, and every 15 minutes
    void ensureDailyDigest(false);
    scheduleMidnightIstDigest();
    setInterval(() => {
      void ensureDailyDigest(false);
    }, 15 * 60 * 1000);
  });
}

void startServer();
