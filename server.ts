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
import { parseCbrtHtmlResponse, parseGujRankExamList, validateCbrtUrl } from './src/utils/rankEngine.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const AUTO_DIGEST_FILE = path.resolve(DATA_DIR, 'auto-digest.json');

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

function sanitizeArticleCandidate(raw: any, isoDate: string, idx: number) {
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
  ];
  const [from, to] = gradients[idx % gradients.length];

  const mcqs = Array.isArray(raw?.mcqs)
    ? raw.mcqs.slice(0, 2).map((q: any, qIdx: number) => ({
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
    readMinutes: 3,
    scope:
      raw?.scope === 'gujarat' || raw?.scope === 'international' ? raw.scope : 'national',
    sourceNote: {
      gu: String(raw?.sourceNote?.gu || 'સત્તાવાર PIB અને સમાચાર સ્ત્રોત'),
      en: String(raw?.sourceNote?.en || 'Official PIB & Verified News Releases'),
    },
    visualTheme: {
      badgeText: {
        gu: String(raw?.visualTheme?.badgeText?.gu || 'દૈનિક અપડેટ'),
        en: String(raw?.visualTheme?.badgeText?.en || 'Daily Update'),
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
      ? raw.keyFacts.slice(0, 4).map((kf: any) => ({
          term: { gu: String(kf?.term?.gu || ''), en: String(kf?.term?.en || '') },
          definition: {
            gu: String(kf?.definition?.gu || ''),
            en: String(kf?.definition?.en || ''),
          },
        }))
      : [],
    story: Array.isArray(raw?.story)
      ? raw.story.slice(0, 2).map((sec: any) => ({
          heading: { gu: String(sec?.heading?.gu || ''), en: String(sec?.heading?.en || '') },
          paragraphs: Array.isArray(sec?.paragraphs)
            ? sec.paragraphs.map((p: any) => ({
                gu: String(p?.gu || ''),
                en: String(p?.en || ''),
              }))
            : [],
        }))
      : [],
    examPoints: Array.isArray(raw?.examPoints)
      ? raw.examPoints.slice(0, 4).map((pt: any) => ({
          gu: String(pt?.gu || ''),
          en: String(pt?.en || ''),
        }))
      : [],
    mcqs,
    hashtags: Array.isArray(raw?.hashtags)
      ? raw.hashtags.slice(0, 4).map((h: unknown) => String(h))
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

async function runDigestInteraction(
  ai: GoogleGenAI,
  todayIst: string,
  model: 'gemini-4-hydrogen' | 'gemini-3.5-flash-lite',
  useSearchTool: boolean,
) {
  const prompt = useSearchTool
    ? `Search for today's (${todayIst}) or latest verified official Indian and Gujarat current affairs news relevant for GPSC, UPSC, GSSSB, and Police competitive exams (government schemes, appointments, RBI/economy, science/ISRO, defence, Gujarat state initiatives, awards, sports).
Generate 3 authentic bilingual (Gujarati and English) current affairs articles for ${todayIst}.
Every article MUST have non-empty Gujarati (gu) and English (en) text, accurate key facts, exam points, and 1-2 practice MCQs with 4 options and explanation.
Valid topicId values: gujarat, awards, indices, schemes, polity, economy, science, defence, environment, sports, culture, national, international, persons, days, other.
Valid examIds values: UPSC_CSE, GPSC_CLASS_1_2, GPSC_DYSO, GPSC_STI, GPSC_RFO_ACF, GSSSB_CCE, GPRB_POLICE, FOREST_GUARD, TALATI, JR_CLERK, REVENUE_TALATI, MUNICIPAL, MPHW_FHW, GRAM_SEVAK, RRB_NTPC, RAILWAY, SSC_CHSL.`
    : `Prepare 3 high-yield bilingual (Gujarati and English) Indian and Gujarat current affairs study briefs for competitive exams (GPSC Class 1-2, UPSC, DySO, STI, GSSSB CCE, Police, Talati) dated ${todayIst}.
Focus on major Indian governance, Gujarat state initiatives, economy/RBI, science/ISRO, environment, polity, and national schemes.
Every article MUST have non-empty Gujarati (gu) and English (en) text, accurate key facts, exam points, and 1-2 practice MCQs with 4 options and explanation.
Valid topicId values: gujarat, awards, indices, schemes, polity, economy, science, defence, environment, sports, culture, national, international, persons, days, other.
Valid examIds values: UPSC_CSE, GPSC_CLASS_1_2, GPSC_DYSO, GPSC_STI, GPSC_RFO_ACF, GSSSB_CCE, GPRB_POLICE, FOREST_GUARD, TALATI, JR_CLERK, REVENUE_TALATI, MUNICIPAL, MPHW_FHW, GRAM_SEVAK, RRB_NTPC, RAILWAY, SSC_CHSL.`;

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

async function ensureDailyDigest(
  forceRefresh = false,
): Promise<StoredDigestPayload & { errorSummary?: GeminiErrorSummary }> {
  const todayIst = getTodayIstDate();
  const stored = readStoredDigest();

  if (!forceRefresh && stored.lastGeneratedDate === todayIst && stored.articles.length > 0) {
    return stored;
  }

  if (!forceRefresh && Date.now() < cooldownUntilMs) {
    return stored;
  }

  if (activeGenerationPromise) {
    return activeGenerationPromise;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return stored;
  }

  activeGenerationPromise = (async () => {
    const ai = new GoogleGenAI({
      apiKey,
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

    let lastErr: GeminiErrorSummary | null = null;

    try {
      for (const attempt of attempts) {
        try {
          const interaction = await runDigestInteraction(
            ai,
            todayIst,
            attempt.model,
            attempt.useSearch,
          );
          const rawText = interaction.output_text?.trim() || '{"articles":[]}';
          const parsed = parseJsonResponseText(rawText);
          const generated = (parsed.articles ?? [])
            .slice(0, 3)
            .map((item, idx) => sanitizeArticleCandidate(item, todayIst, idx))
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
          return nextPayload;
        } catch (err) {
          lastErr = summarizeGeminiError(err);
          if (attempt.useSearch && lastErr.status === 429) {
            searchCooldownUntilMs = Date.now() + 6 * 60 * 60 * 1000;
          }
          // Do not keep retrying if the API key itself is invalid or unauthorized
          if (lastErr.status === 400 || lastErr.status === 401 || lastErr.status === 403) {
            break;
          }
        }
      }

      if (lastErr) {
        const isAuthOrQuota =
          lastErr.status === 400 ||
          lastErr.status === 401 ||
          lastErr.status === 403 ||
          lastErr.status === 429;
        cooldownUntilMs = Date.now() + (isAuthOrQuota ? 60 * 60 * 1000 : 15 * 60 * 1000);
        lastGenerationWarning = `Digest update deferred (${lastErr.status}): ${lastErr.message}`;
        console.warn(`[AutoDigest] ${lastGenerationWarning}`);
        return { ...stored, errorSummary: lastErr };
      }

      return stored;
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

  // Safe SSRF-guarded proxy to fetch & parse official CBRT HTML response sheets (e.g., TCS iON / DigiALM / Eduquity / GSSSB)
  app.post('/api/cbrt/fetch-sheet', async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const rawUrl = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
    const check = validateCbrtUrl(rawUrl);
    if (!check.ok) {
      res.status(400).json({ ok: false, error: check.error || 'Invalid URL.' });
      return;
    }

    const fetchPageHtml = async (targetUrl: string): Promise<{ ok: boolean; html?: string; finalUrl?: string; error?: string; status?: number }> => {
      const targetOrigin = (() => {
        try {
          return new URL(targetUrl).origin + '/';
        } catch {
          return targetUrl;
        }
      })();
      const upstream = await fetch(targetUrl, {
        method: 'GET',
        redirect: 'follow',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-IN,en;q=0.9,gu;q=0.8',
          Referer: targetOrigin,
          'Cache-Control': 'no-cache',
        },
        signal: AbortSignal.timeout(15_000),
      });

      if (!upstream.ok) {
        return {
          ok: false,
          status: 502,
          error: `Could not open response link (HTTP ${upstream.status}). Paste the page HTML (Ctrl+U / Save Page) or use Manual Counts mode.`,
        };
      }

      const finalUrl = upstream.url || targetUrl;
      const finalCheck = validateCbrtUrl(finalUrl);
      if (!finalCheck.ok) {
        return { ok: false, status: 400, error: 'Redirect target blocked for security.' };
      }

      const html = await upstream.text();
      if (html.length > 4_500_000) {
        return { ok: false, status: 413, error: 'Response sheet is too large (>4.5 MB). Use Manual Counts mode.' };
      }

      const ctype = (upstream.headers.get('content-type') || '').toLowerCase();
      const looksLikeHtml = /<(?:html|body|table|div|!doctype)|question[-_]?pnl|chosen\s*option|digialm/i.test(html);
      if (ctype && !ctype.includes('html') && !ctype.includes('text/plain') && !ctype.includes('xml') && !looksLikeHtml) {
        return {
          ok: false,
          status: 415,
          error: 'Link did not return an HTML response sheet. Use Paste HTML or Manual Counts mode.',
        };
      }
      return { ok: true, html, finalUrl };
    };

    try {
      const first = await fetchPageHtml(check.normalized);
      if (!first.ok || !first.html) {
        res.status(first.status || 502).json({ ok: false, error: first.error || 'Unable to load link.' });
        return;
      }

      let parsed = parseCbrtHtmlResponse(first.html);
      let usedUrl = first.finalUrl || check.normalized;

      // If wrapper page embeds the real DigiALM HTML via iframe or meta refresh, follow 1 hop safely
      if (!parsed.ok) {
        const embeddedMatch =
          first.html.match(/<iframe[^>]*src=["'](https?:\/\/[^"']+)["']/i) ||
          first.html.match(/<meta[^>]*http-equiv=["']?refresh["']?[^>]*content=["'][^"']*url=([^"'>\s]+)/i) ||
          first.html.match(/window\.location(?:\.href)?\s*=\s*["'](https?:\/\/[^"']+)["']/i);
        if (embeddedMatch && embeddedMatch[1]) {
          const nestedRaw = embeddedMatch[1].replace(/&amp;/g, '&').trim();
          const resolvedUrl = (() => {
            try {
              return new URL(nestedRaw, usedUrl).toString();
            } catch {
              return nestedRaw;
            }
          })();
          const nestedCheck = validateCbrtUrl(resolvedUrl);
          if (nestedCheck.ok) {
            const second = await fetchPageHtml(nestedCheck.normalized);
            if (second.ok && second.html) {
              const secondParsed = parseCbrtHtmlResponse(second.html);
              if (secondParsed.ok) {
                parsed = secondParsed;
                usedUrl = second.finalUrl || nestedCheck.normalized;
              }
            }
          }
        }
      }

      if (!parsed.ok) {
        res.status(422).json({
          ok: false,
          sourceUrl: usedUrl,
          error: parsed.message,
          parsed,
        });
        return;
      }

      res.json({ ok: true, sourceUrl: usedUrl, parsed });
    } catch (err) {
      const msg =
        err instanceof Error && err.name === 'TimeoutError'
          ? 'The official server timed out. Paste the HTML or enter counts manually.'
          : 'Could not reach the response sheet URL (external server blocked or unavailable). Use Paste HTML or Manual Counts mode.';
      res.status(502).json({ ok: false, error: msg });
    }
  });

  // Safe SSRF-guarded proxy to auto-read GujRank / Gujarat exam portal URLs into separate dropdown exams
  app.post('/api/cbrt/import-gujrank', async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const rawUrl = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
    const check = validateCbrtUrl(rawUrl);
    if (!check.ok) {
      res.status(400).json({ ok: false, error: check.error || 'Invalid URL.' });
      return;
    }

    try {
      const upstream = await fetch(check.normalized, {
        method: 'GET',
        redirect: 'follow',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.1',
          'Accept-Language': 'gu,en-IN;q=0.9,en;q=0.8',
        },
        signal: AbortSignal.timeout(14_000),
      });

      const finalUrl = upstream.url || check.normalized;
      const finalCheck = validateCbrtUrl(finalUrl);
      if (!finalCheck.ok) {
        res.status(400).json({ ok: false, error: 'Redirect target blocked for security.' });
        return;
      }

      if (!upstream.ok) {
        res.status(502).json({
          ok: false,
          finalUrl,
          error: `Could not open link (HTTP ${upstream.status}). Paste page HTML/JSON or exam lines below to auto-import immediately.`,
        });
        return;
      }

      const bodyText = await upstream.text();
      if (bodyText.length > 3_500_000) {
        res.status(413).json({
          ok: false,
          finalUrl,
          error: 'Page payload is too large (>3.5 MB). Paste the exam list HTML/JSON manually below.',
        });
        return;
      }

      const parsed = parseGujRankExamList(bodyText, finalUrl);
      if (!parsed.ok) {
        res.status(422).json({
          ok: false,
          finalUrl,
          error: parsed.message,
          exams: [],
        });
        return;
      }

      res.json({
        ok: true,
        sourceUrl: check.normalized,
        finalUrl,
        formatDetected: parsed.formatDetected,
        exams: parsed.exams,
        message: parsed.message,
      });
    } catch (err) {
      const msg =
        err instanceof Error && err.name === 'TimeoutError'
          ? 'The external portal timed out. Use the HTML/JSON/Text Paste box below to import instantly.'
          : 'Could not reach the URL directly (external site blocked automated reads). Paste page HTML/JSON or exam lines below.';
      res.status(502).json({ ok: false, error: msg });
    }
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
