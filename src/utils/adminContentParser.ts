import type { BoardChapter, BoardMcq, BoardStandard, BoardStream, TheoryQuestion } from '../types/gshseb';
import type { Article, BilingualText, MCQ } from '../types/portal';
import {
  ALL_OPTION_ID,
  NOT_SELECTED_OPTION_ID,
  normalizeSubjectIdForStorage,
  normalizeTopicIdForStorage,
  sanitizeAttachmentList,
} from './attachmentUtils';

const VALID_TOPICS = new Set([
  ALL_OPTION_ID,
  NOT_SELECTED_OPTION_ID,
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

const VALID_STREAMS = new Set<BoardStream>(['general', 'science', 'commerce', 'arts']);

export interface CurrentAffairsDefaults {
  date?: string;
  topicId?: string;
  isImp?: boolean;
  examIds?: string[];
}

export interface GcertChapterDefaults {
  standard: BoardStandard;
  stream: BoardStream;
  subjectId: string;
  chapterNo: number;
}

export function formatDisplayDatePair(isoDate: string): { short: string; long: string } {
  const safe = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(isoDate)
    ? isoDate
    : new Date().toISOString().slice(0, 10);
  const [y, m, d] = safe.split('-').map(Number);
  const dt = new Date(Date.UTC(y || 2026, (m || 1) - 1, d || 1));
  const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsLong = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const mIdx = dt.getUTCMonth();
  const day = dt.getUTCDate();
  const year = dt.getUTCFullYear();
  return {
    short: `${day} ${monthsShort[mIdx]} ${year}`,
    long: `${day} ${monthsLong[mIdx]} ${year}`,
  };
}

function slugify(value: string, fallback: string): string {
  const clean = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return clean || fallback;
}

function toBilingual(val: unknown, fallback = ''): BilingualText {
  if (typeof val === 'string') {
    const t = val.trim();
    return { gu: t || fallback, en: t || fallback };
  }
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    const gu = typeof obj.gu === 'string' ? obj.gu.trim() : '';
    const en = typeof obj.en === 'string' ? obj.en.trim() : '';
    if (gu || en) {
      return { gu: gu || en, en: en || gu };
    }
  }
  return { gu: fallback, en: fallback };
}

function extractJsonObject(rawText: string): unknown | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const candidate = fenceMatch ? fenceMatch[1].trim() : trimmed;
  if (candidate.startsWith('{') || candidate.startsWith('[')) {
    try {
      return JSON.parse(candidate) as unknown;
    } catch {
      // Fall through to bracket-sliced extraction
    }
  }
  const firstObj = trimmed.indexOf('{');
  const lastObj = trimmed.lastIndexOf('}');
  if (firstObj !== -1 && lastObj > firstObj) {
    try {
      return JSON.parse(trimmed.slice(firstObj, lastObj + 1)) as unknown;
    } catch {
      // Ignore invalid slice
    }
  }
  const firstArr = trimmed.indexOf('[');
  const lastArr = trimmed.lastIndexOf(']');
  if (firstArr !== -1 && lastArr > firstArr) {
    try {
      return JSON.parse(trimmed.slice(firstArr, lastArr + 1)) as unknown;
    } catch {
      return null;
    }
  }
  return null;
}

export function looksLikeRawPrompt(rawText: string): boolean {
  const trimmed = rawText.trim();
  if (!trimmed || extractJsonObject(trimmed)) return false;
  const firstLine = cleanLine(trimmed.split(/\r?\n/)[0] || '').toLowerCase();
  if (/^(master\s*prompt|system\s*prompt|prompt\s*[:\-]|act\s+as\s+a\b|you\s+are\s+a\b|role\s*:\s*you\s+are)/i.test(firstLine)) {
    return true;
  }
  return false;
}

function cleanLine(line: string): string {
  return line
    .replace(/^#{1,6}\s*/, '')
    .replace(/^[-*•]\s+/, '')
    .replace(/\*\*/g, '')
    .trim();
}

function parseMarkdownMcqs(lines: string[], idPrefix: string): {
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}[] {
  const results: {
    question: BilingualText;
    options: BilingualText[];
    correctIndex: number;
    explanation: BilingualText;
  }[] = [];

  let i = 0;
  while (i < lines.length && results.length < 8) {
    const line = cleanLine(lines[i]);
    const qMatch = line.match(/^(?:Q\.?\s*\d*[:.)]|પ્રશ્ન\s*\d*[:.)]|MCQ\s*\d*[:.)])\s*(.+)/i);
    if (!qMatch) {
      i += 1;
      continue;
    }

    const qText = qMatch[1].trim();
    const opts: string[] = [];
    let correctIndex = 0;
    let explanation = '';
    i += 1;

    while (i < lines.length) {
      const next = cleanLine(lines[i]);
      if (!next) {
        i += 1;
        continue;
      }
      if (/^(?:Q\.?\s*\d*[:.)]|પ્રશ્ન\s*\d*[:.)]|MCQ\s*\d*[:.)])/i.test(next)) break;

      const optMatch = next.match(/^\(?([A-Da-d])\)?[.):\-]\s*(.+)/);
      if (optMatch && opts.length < 4) {
        opts.push(optMatch[2].trim());
        i += 1;
        continue;
      }
      const ansMatch = next.match(/^(?:Answer|Ans|જવાબ|સાચો\s*જવાબ)[:.\s\-]*\(?([A-Da-d])\)?/i);
      if (ansMatch) {
        correctIndex = 'abcd'.indexOf(ansMatch[1].toLowerCase());
        if (correctIndex < 0) correctIndex = 0;
        i += 1;
        continue;
      }
      const expMatch = next.match(/^(?:Explanation|સમજૂતી|વિગત)[:.\s\-]*(.+)/i);
      if (expMatch) {
        explanation = expMatch[1].trim();
        i += 1;
        continue;
      }
      i += 1;
    }

    if (qText && opts.length >= 2) {
      while (opts.length < 4) opts.push(`Option ${String.fromCharCode(65 + opts.length)}`);
      results.push({
        question: { gu: qText, en: qText },
        options: opts.slice(0, 4).map((o) => ({ gu: o, en: o })),
        correctIndex,
        explanation: { gu: explanation || `ID: ${idPrefix}`, en: explanation || `Verified from notes` },
      });
    }
  }

  return results;
}

export function sanitizeCustomArticle(
  raw: Record<string, unknown>,
  defaults: CurrentAffairsDefaults = {},
): Article {
  const isoDate =
    typeof raw.date === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(raw.date)
      ? raw.date
      : defaults.date && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(defaults.date)
        ? defaults.date
        : new Date().toISOString().slice(0, 10);

  const datePair = formatDisplayDatePair(isoDate);
  const rawTopic = typeof raw.topicId === 'string' ? raw.topicId.trim().toLowerCase() : '';
  const safeCustomTopic = /^[a-z0-9_-]{1,40}$/.test(rawTopic) ? rawTopic : '';
  const topicId =
    rawTopic && (VALID_TOPICS.has(rawTopic) || Boolean(safeCustomTopic))
      ? normalizeTopicIdForStorage(rawTopic)
      : defaults.topicId !== undefined
        ? normalizeTopicIdForStorage(defaults.topicId)
        : 'national';

  const rawExams = Array.isArray(raw.examIds)
    ? raw.examIds.filter((e): e is string => typeof e === 'string' && VALID_EXAMS.has(e))
    : [];
  const examIds =
    rawExams.length > 0
      ? rawExams
      : defaults.examIds && defaults.examIds.length > 0
        ? defaults.examIds
        : ['GPSC_CLASS_1_2', 'GPSC_DYSO', 'GSSSB_CCE', 'TALATI'];

  const title = toBilingual(raw.title, 'નવી કરંટ અફેર્સ અપડેટ');
  const inShort = toBilingual(raw.inShort || raw.summary, title.gu);
  const idBase =
    typeof raw.id === 'string' && /^[a-zA-Z0-9_-]{3,80}$/.test(raw.id)
      ? raw.id
      : `ca_custom_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const slug = `${slugify(title.en || title.gu, 'bharatgyanpath-update')}-${isoDate}`;

  const keyFacts = Array.isArray(raw.keyFacts)
    ? raw.keyFacts.slice(0, 6).map((kf) => {
        const obj = (kf && typeof kf === 'object' ? kf : {}) as Record<string, unknown>;
        return {
          term: toBilingual(obj.term, 'મુખ્ય મુદ્દો'),
          definition: toBilingual(obj.definition || obj.detail, ''),
        };
      }).filter((kf) => kf.term.gu || kf.definition.gu)
    : [];

  const story = Array.isArray(raw.story)
    ? raw.story.slice(0, 4).map((sec) => {
        const obj = (sec && typeof sec === 'object' ? sec : {}) as Record<string, unknown>;
        const paragraphs = Array.isArray(obj.paragraphs)
          ? obj.paragraphs.map((p) => toBilingual(p)).filter((p) => p.gu || p.en)
          : obj.body
            ? [toBilingual(obj.body)]
            : [];
        const bullets = Array.isArray(obj.bullets)
          ? obj.bullets.map((b) => toBilingual(b)).filter((b) => b.gu || b.en)
          : undefined;
        return {
          heading: toBilingual(obj.heading, 'વિગતવાર માહિતી'),
          paragraphs,
          ...(bullets && bullets.length > 0 ? { bullets } : {}),
        };
      })
    : [
        {
          heading: { gu: 'વિગતવાર માહિતી', en: 'Detailed Analysis' },
          paragraphs: [inShort],
        },
      ];

  const examPoints = Array.isArray(raw.examPoints)
    ? raw.examPoints.slice(0, 8).map((pt) => toBilingual(pt)).filter((pt) => pt.gu || pt.en)
    : [];

  const mcqs: MCQ[] = Array.isArray(raw.mcqs)
    ? raw.mcqs.slice(0, 6).map((q, qIdx) => {
        const qObj = (q && typeof q === 'object' ? q : {}) as Record<string, unknown>;
        const rawOpts = Array.isArray(qObj.options) ? qObj.options.slice(0, 4) : [];
        const options: BilingualText[] = rawOpts.map((o) => toBilingual(o, 'Option'));
        while (options.length < 4) {
          const letter = String.fromCharCode(65 + options.length);
          options.push({ gu: `વિકલ્પ ${letter}`, en: `Option ${letter}` });
        }
        const ci = Number(qObj.correctIndex);
        return {
          id: `${idBase}_mcq_${qIdx + 1}`,
          articleId: idBase,
          question: toBilingual(qObj.question, 'પ્રશ્ન'),
          options,
          correctIndex: Number.isInteger(ci) && ci >= 0 && ci <= 3 ? ci : 0,
          explanation: toBilingual(qObj.explanation, 'સત્તાવાર નોટ્સ મુજબ સાચો જવાબ.'),
        };
      }).filter((m) => m.question.gu.length > 0)
    : [];

  const scope =
    raw.scope === 'state' || raw.scope === 'gujarat'
      ? 'state'
      : raw.scope === 'international'
        ? 'international'
        : 'national';

  const visualThemeRaw = (raw.visualTheme && typeof raw.visualTheme === 'object'
    ? raw.visualTheme
    : {}) as Record<string, unknown>;

  return {
    id: idBase,
    slug,
    date: isoDate,
    displayDate: datePair.short,
    longDate: datePair.long,
    topicId,
    examIds,
    isImp: Boolean(raw.isImp ?? defaults.isImp ?? true),
    forYouRank: 99,
    readMinutes: Math.max(2, Math.min(12, Math.round(Number(raw.readMinutes || 3)))),
    scope,
    sourceNote: toBilingual(raw.sourceNote, 'BharatGyanPath સંપાદકીય નોટ્સ'),
    title,
    inShort,
    keyFacts,
    story,
    examPoints,
    mcqs,
    hashtags: Array.isArray(raw.hashtags) && raw.hashtags.length > 0
      ? raw.hashtags.slice(0, 6).map((h) => String(h).trim()).filter(Boolean)
      : ['#BharatGyanPath', '#CurrentAffairs', '#GPSC'],
    ...(sanitizeAttachmentList(raw.attachments).length > 0
      ? { attachments: sanitizeAttachmentList(raw.attachments) }
      : {}),
    ...(raw.contentCategory === 'ca' || raw.contentCategory === 'material' || raw.contentCategory === 'not_selected'
      ? { contentCategory: raw.contentCategory }
      : {}),
    visualTheme: {
      badgeText: toBilingual(visualThemeRaw.badgeText, 'નવી અપડેટ'),
      highlightValue:
        typeof visualThemeRaw.highlightValue === 'string' && visualThemeRaw.highlightValue.trim()
          ? visualThemeRaw.highlightValue.trim().slice(0, 16)
          : datePair.short.slice(0, 6),
      subCaption: toBilingual(visualThemeRaw.subCaption, 'BharatGyanPath દૈનિક નોટ્સ'),
      gradientFrom: scope === 'state' ? '#0F766E' : scope === 'international' ? '#1E3A8A' : '#B45309',
      gradientTo: scope === 'state' ? '#115E59' : scope === 'international' ? '#1D4ED8' : '#78350F',
    },
  };
}

export function parsePastedCurrentAffairs(
  rawText: string,
  defaults: CurrentAffairsDefaults = {},
): Article {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('કૃપા કરીને પહેલાં માસ્ટર પ્રોમ્પ્ટનું પરિણામ અથવા લખાણ પેસ્ટ કરો.');
  }

  const parsedJson = extractJsonObject(trimmed);
  if (parsedJson) {
    const candidate = Array.isArray(parsedJson)
      ? parsedJson[0]
      : typeof parsedJson === 'object' && parsedJson !== null && Array.isArray((parsedJson as Record<string, unknown>).articles)
        ? ((parsedJson as Record<string, unknown>).articles as unknown[])[0]
        : parsedJson;

    if (candidate && typeof candidate === 'object') {
      return sanitizeCustomArticle(candidate as Record<string, unknown>, defaults);
    }
  }

  // Plain text / ChatGPT / Gemini Markdown parsing
  const lines = trimmed.split(/\r?\n/);
  const nonEmpty = lines.map((l) => l.trim()).filter(Boolean);
  const titleLine = cleanLine(nonEmpty[0] || 'BharatGyanPath Current Affairs');
  const bodyLines = nonEmpty.slice(1);

  const mcqs = parseMarkdownMcqs(bodyLines, `ca_${Date.now().toString(36)}`);
  const bullets = bodyLines
    .filter((l) => /^[-*•]\s+/.test(l))
    .map((l) => cleanLine(l))
    .filter((l) => l.length > 5 && !/^\(?[A-Da-d]\)?[.):]/.test(l));

  const paragraphs = bodyLines
    .filter(
      (l) =>
        !/^[-*•]\s+/.test(l) &&
        !/^(?:Q\.?\s*\d*[:.)]|પ્રશ્ન\s*\d*[:.)]|\(?[A-Da-d]\)?[.):]|Answer|Ans|જવાબ|Explanation|સમજૂતી)/i.test(l),
    )
    .map((l) => cleanLine(l))
    .filter((l) => l.length > 8);

  const summary = paragraphs[0] || bullets[0] || titleLine;
  const keyFacts = bullets.slice(0, 4).map((b, idx) => {
    const colonIdx = b.indexOf(':');
    if (colonIdx > 1 && colonIdx < 45) {
      return {
        term: { gu: b.slice(0, colonIdx).trim(), en: b.slice(0, colonIdx).trim() },
        definition: { gu: b.slice(colonIdx + 1).trim(), en: b.slice(colonIdx + 1).trim() },
      };
    }
    return {
      term: { gu: `મુદ્દો ${idx + 1}`, en: `Fact ${idx + 1}` },
      definition: { gu: b, en: b },
    };
  });

  return sanitizeCustomArticle(
    {
      title: { gu: titleLine.slice(0, 160), en: titleLine.slice(0, 160) },
      inShort: { gu: summary.slice(0, 450), en: summary.slice(0, 450) },
      keyFacts,
      story: [
        {
          heading: { gu: 'વિગતવાર સમજૂતી', en: 'Detailed Notes' },
          paragraphs: (paragraphs.length > 0 ? paragraphs : [summary])
            .slice(0, 6)
            .map((p) => ({ gu: p, en: p })),
          ...(bullets.length > 0
            ? { bullets: bullets.slice(0, 8).map((b) => ({ gu: b, en: b })) }
            : {}),
        },
      ],
      examPoints: bullets.slice(0, 6).map((b) => ({ gu: b, en: b })),
      mcqs,
    },
    defaults,
  );
}

export function sanitizeCustomGcertChapter(
  raw: Record<string, unknown>,
  defaults: GcertChapterDefaults,
): BoardChapter {
  const stdNum = Math.max(
    6,
    Math.min(12, Math.round(Number(raw.standard || defaults.standard || 10))),
  ) as BoardStandard;
  const rawStream = typeof raw.stream === 'string' ? raw.stream : defaults.stream;
  const stream: BoardStream =
    stdNum <= 10 ? 'general' : VALID_STREAMS.has(rawStream as BoardStream) ? (rawStream as BoardStream) : 'science';
  const subjectId =
    typeof raw.subjectId === 'string' && raw.subjectId.trim()
      ? normalizeSubjectIdForStorage(raw.subjectId)
      : normalizeSubjectIdForStorage(defaults.subjectId);
  const chapterNo = Math.max(
    1,
    Math.min(99, Math.round(Number(raw.chapterNo || defaults.chapterNo || 1))),
  );

  const title = toBilingual(raw.title, `પ્રકરણ ${chapterNo}`);
  const quickBrief = toBilingual(raw.quickBrief || raw.summary, title.gu);
  const idBase =
    typeof raw.id === 'string' && /^[a-zA-Z0-9_-]{3,80}$/.test(raw.id)
      ? raw.id
      : `gc_std${stdNum}_${subjectId}_ch${chapterNo}`;
  const slug = `std${stdNum}-${subjectId}-ch${chapterNo}-${slugify(title.en || title.gu, 'chapter')}`;

  const keyConcepts = Array.isArray(raw.keyConcepts)
    ? raw.keyConcepts.slice(0, 8).map((kc) => {
        const obj = (kc && typeof kc === 'object' ? kc : {}) as Record<string, unknown>;
        return {
          term: toBilingual(obj.term, 'મુખ્ય સંકલ્પના'),
          detail: toBilingual(obj.detail || obj.definition, ''),
        };
      }).filter((kc) => kc.term.gu || kc.detail.gu)
    : [];

  const theorySections = Array.isArray(raw.theorySections)
    ? raw.theorySections.slice(0, 6).map((sec) => {
        const obj = (sec && typeof sec === 'object' ? sec : {}) as Record<string, unknown>;
        const bullets = Array.isArray(obj.bullets)
          ? obj.bullets.map((b) => toBilingual(b)).filter((b) => b.gu || b.en)
          : undefined;
        return {
          heading: toBilingual(obj.heading, 'વિગતવાર નોટ્સ'),
          body: toBilingual(obj.body, quickBrief.gu),
          ...(bullets && bullets.length > 0 ? { bullets } : {}),
        };
      })
    : [
        {
          heading: { gu: 'વિગતવાર નોટ્સ', en: 'Detailed Notes' },
          body: quickBrief,
        },
      ];

  const impPoints = Array.isArray(raw.impPoints)
    ? raw.impPoints.slice(0, 8).map((p) => toBilingual(p)).filter((p) => p.gu || p.en)
    : [];

  const mcqs: BoardMcq[] = Array.isArray(raw.mcqs)
    ? raw.mcqs.slice(0, 10).map((q, qIdx) => {
        const qObj = (q && typeof q === 'object' ? q : {}) as Record<string, unknown>;
        const rawOpts = Array.isArray(qObj.options) ? qObj.options.slice(0, 4) : [];
        const options: BilingualText[] = rawOpts.map((o) => toBilingual(o, 'Option'));
        while (options.length < 4) {
          const letter = String.fromCharCode(65 + options.length);
          options.push({ gu: `વિકલ્પ ${letter}`, en: `Option ${letter}` });
        }
        const ci = Number(qObj.correctIndex);
        const difficulty: 'easy' | 'medium' | 'hard' =
          qObj.difficulty === 'easy' || qObj.difficulty === 'hard' ? qObj.difficulty : 'medium';
        return {
          id: `${idBase}-q${qIdx + 1}`,
          question: toBilingual(qObj.question, 'પ્રશ્ન'),
          options,
          correctIndex: Number.isInteger(ci) && ci >= 0 && ci <= 3 ? ci : 0,
          explanation: toBilingual(qObj.explanation, 'GCERT પાઠ્યપુસ્તક આધારિત સાચો જવાબ.'),
          difficulty,
          pyqTag: typeof qObj.pyqTag === 'string' && qObj.pyqTag.trim() ? qObj.pyqTag.trim() : `GCERT Std ${stdNum}`,
        };
      }).filter((m) => m.question.gu.length > 0)
    : [];

  const theoryQuestions: TheoryQuestion[] = Array.isArray(raw.theoryQuestions)
    ? raw.theoryQuestions.slice(0, 8).map((tq, tIdx) => {
        const tObj = (tq && typeof tq === 'object' ? tq : {}) as Record<string, unknown>;
        const m = Number(tObj.marks);
        const marks: 2 | 3 | 4 | 5 = m === 3 || m === 4 || m === 5 ? m : 2;
        return {
          id: `${idBase}-t${tIdx + 1}`,
          marks,
          question: toBilingual(tObj.question, 'ટૂંકો પ્રશ્ન'),
          answer: toBilingual(tObj.answer, ''),
          pyqTag: typeof tObj.pyqTag === 'string' && tObj.pyqTag.trim() ? tObj.pyqTag.trim() : `Std ${stdNum} Model`,
        };
      }).filter((t) => t.question.gu.length > 0)
    : [];

  const themeNotes = Array.isArray(raw.themeNotes)
    ? raw.themeNotes.slice(0, 6).map((tn, idx) => {
        const obj = (tn && typeof tn === 'object' ? tn : {}) as Record<string, unknown>;
        const rawTheme = String(obj.theme || 'concept');
        const theme: 'formula' | 'concept' | 'timeline' | 'trap' | 'oneliner' =
          rawTheme === 'formula' ||
          rawTheme === 'timeline' ||
          rawTheme === 'trap' ||
          rawTheme === 'oneliner'
            ? rawTheme
            : 'concept';
        return {
          id: `${idBase}-tn${idx + 1}`,
          theme,
          title: toBilingual(obj.title, 'ઝડપી રિવિઝન'),
          body: toBilingual(obj.body, ''),
        };
      }).filter((t) => t.body.gu.length > 0)
    : [];

  return {
    id: idBase,
    slug,
    standard: stdNum,
    stream,
    subjectId,
    chapterNo,
    title,
    quickBrief,
    keyConcepts,
    theorySections,
    impPoints,
    mcqs,
    theoryQuestions,
    themeNotes,
    readMinutes: Math.max(3, Math.min(20, Math.round(Number(raw.readMinutes || 5)))),
    isImp: Boolean(raw.isImp ?? true),
    textbookEdition:
      typeof raw.textbookEdition === 'string' && raw.textbookEdition.trim()
        ? raw.textbookEdition.trim()
        : 'GCERT Official Syllabus',
    ...(sanitizeAttachmentList(raw.attachments).length > 0
      ? { attachments: sanitizeAttachmentList(raw.attachments) }
      : {}),
    ...(typeof raw.isAllStandards === 'boolean' ? { isAllStandards: raw.isAllStandards } : {}),
    ...(typeof raw.isNotSelected === 'boolean' ? { isNotSelected: raw.isNotSelected } : {}),
  };
}

export function parsePastedGcertChapter(
  rawText: string,
  defaults: GcertChapterDefaults,
): BoardChapter {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('કૃપા કરીને પહેલાં પ્રકરણનું લખાણ અથવા JSON પેસ્ટ કરો.');
  }

  const parsedJson = extractJsonObject(trimmed);
  if (parsedJson && typeof parsedJson === 'object' && !Array.isArray(parsedJson)) {
    return sanitizeCustomGcertChapter(parsedJson as Record<string, unknown>, defaults);
  }

  const lines = trimmed.split(/\r?\n/);
  const nonEmpty = lines.map((l) => l.trim()).filter(Boolean);
  const titleLine = cleanLine(nonEmpty[0] || `Chapter ${defaults.chapterNo}`);
  const bodyLines = nonEmpty.slice(1);

  const mcqs = parseMarkdownMcqs(bodyLines, `gc_${defaults.standard}_${defaults.chapterNo}`);
  const bullets = bodyLines
    .filter((l) => /^[-*•]\s+/.test(l))
    .map((l) => cleanLine(l))
    .filter((l) => l.length > 5 && !/^\(?[A-Da-d]\)?[.):]/.test(l));

  const paragraphs = bodyLines
    .filter(
      (l) =>
        !/^[-*•]\s+/.test(l) &&
        !/^(?:Q\.?\s*\d*[:.)]|પ્રશ્ન\s*\d*[:.)]|\(?[A-Da-d]\)?[.):]|Answer|Ans|જવાબ|Explanation|સમજૂતી)/i.test(l),
    )
    .map((l) => cleanLine(l))
    .filter((l) => l.length > 8);

  const quickBrief = paragraphs[0] || bullets[0] || titleLine;
  const keyConcepts = bullets.slice(0, 6).map((b, idx) => {
    const colonIdx = b.indexOf(':');
    if (colonIdx > 1 && colonIdx < 45) {
      return {
        term: { gu: b.slice(0, colonIdx).trim(), en: b.slice(0, colonIdx).trim() },
        detail: { gu: b.slice(colonIdx + 1).trim(), en: b.slice(colonIdx + 1).trim() },
      };
    }
    return {
      term: { gu: `મુદ્દો ${idx + 1}`, en: `Concept ${idx + 1}` },
      detail: { gu: b, en: b },
    };
  });

  return sanitizeCustomGcertChapter(
    {
      title: { gu: titleLine.slice(0, 160), en: titleLine.slice(0, 160) },
      quickBrief: { gu: quickBrief.slice(0, 500), en: quickBrief.slice(0, 500) },
      keyConcepts,
      theorySections: [
        {
          heading: { gu: 'પ્રકરણની વિગતવાર સમજૂતી', en: 'Detailed Chapter Notes' },
          body: { gu: (paragraphs.join('\n\n') || quickBrief).slice(0, 3500), en: (paragraphs.join('\n\n') || quickBrief).slice(0, 3500) },
          ...(bullets.length > 0
            ? { bullets: bullets.slice(0, 10).map((b) => ({ gu: b, en: b })) }
            : {}),
        },
      ],
      impPoints: bullets.slice(0, 6).map((b) => ({ gu: b, en: b })),
      mcqs,
      themeNotes:
        bullets.length > 0
          ? [
              {
                theme: 'oneliner',
                title: { gu: 'ઝડપી રિવિઝન પોઇન્ટ્સ', en: 'Quick Revision Points' },
                body: { gu: bullets.slice(0, 4).join(' • '), en: bullets.slice(0, 4).join(' • ') },
              },
            ]
          : [],
    },
    defaults,
  );
}
