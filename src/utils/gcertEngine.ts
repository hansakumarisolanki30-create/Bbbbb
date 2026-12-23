import {
  BoardMcq,
  BoardStandard,
  BoardStream,
  GcertAdminContentItem,
  GcertChapterStat,
  GcertTestConfig,
  GcertTestResult,
} from '../types/gshseb';

export interface TestableMcq extends BoardMcq {
  chapterId: string;
  chapterTitle: string;
  subjectId: string;
  standard: BoardStandard;
  stream: BoardStream;
}

export function calculateTestResult(
  questions: TestableMcq[],
  answers: Record<string, number>,
  config: GcertTestConfig,
  meta: {
    standard: BoardStandard;
    stream: BoardStream;
    subjectId: string;
    timeTakenSec: number;
  },
): GcertTestResult {
  let correct = 0;
  let wrong = 0;
  let unattempted = 0;

  const byChapter = new Map<
    string,
    { chapterId: string; chapterTitle: string; total: number; correct: number; wrong: number; unattempted: number }
  >();

  for (const q of questions) {
    const chEntry = byChapter.get(q.chapterId) ?? {
      chapterId: q.chapterId,
      chapterTitle: q.chapterTitle,
      total: 0,
      correct: 0,
      wrong: 0,
      unattempted: 0,
    };
    chEntry.total += 1;

    const picked = answers[q.id];
    if (typeof picked !== 'number') {
      unattempted += 1;
      chEntry.unattempted += 1;
    } else if (picked === q.correctIndex) {
      correct += 1;
      chEntry.correct += 1;
    } else {
      wrong += 1;
      chEntry.wrong += 1;
    }
    byChapter.set(q.chapterId, chEntry);
  }

  const totalQuestions = questions.length;
  const attempted = correct + wrong;
  const marksPerQ = Math.max(1, config.marksPerQuestion);
  const negMark = Math.max(0, config.negativeMark);
  const rawScore = correct * marksPerQ - wrong * negMark;
  const score = Math.round(rawScore * 100) / 100;
  const maxScore = totalQuestions * marksPerQ;
  const percentage = maxScore > 0 ? Math.max(0, Math.round((Math.max(0, score) / maxScore) * 100)) : 0;

  const chapterBreakdown: GcertChapterStat[] = Array.from(byChapter.values())
    .map((c) => ({
      ...c,
      accuracy: c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);

  return {
    id: `test_${Date.now()}`,
    title: config.title,
    mode: config.mode,
    standard: meta.standard,
    stream: meta.stream,
    subjectId: meta.subjectId,
    totalQuestions,
    attempted,
    correct,
    wrong,
    unattempted,
    score,
    maxScore,
    percentage,
    timeTakenSec: Math.max(0, Math.round(meta.timeTakenSec)),
    chapterBreakdown,
    completedAt: new Date().toISOString(),
  };
}

export interface BulkValidationResult {
  items: GcertAdminContentItem[];
  errors: string[];
}

const VALID_STANDARDS = new Set([6, 7, 8, 9, 10, 11, 12]);
const VALID_STREAMS = new Set(['general', 'science', 'commerce', 'arts']);

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export function validateBulkQuestionsCsv(csvText: string): BulkValidationResult {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length < 2) {
    return {
      items: [],
      errors: ['CSV must include a header row and at least one question row.'],
    };
  }

  const headers = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const requiredHeaders = ['standard', 'stream', 'subjectid', 'questiongu', 'questionen', 'opt1', 'opt2', 'opt3', 'opt4', 'correctindex'];
  const missing = requiredHeaders.filter((h) => !headers.includes(h));
  if (missing.length > 0) {
    return {
      items: [],
      errors: [`Missing required CSV columns: ${missing.join(', ')}`],
    };
  }

  const idx = (key: string) => headers.indexOf(key);
  const items: GcertAdminContentItem[] = [];
  const errors: string[] = [];
  const today = new Date().toISOString().slice(0, 10);

  for (let r = 1; r < lines.length; r += 1) {
    const cols = splitCsvLine(lines[r]);
    const rowNo = r + 1;

    const stdNum = Number(cols[idx('standard')]);
    const stream = (cols[idx('stream')] || '').toLowerCase();
    const subjectId = (cols[idx('subjectid')] || '').trim();
    const questionGu = (cols[idx('questiongu')] || '').trim();
    const questionEn = (cols[idx('questionen')] || '').trim();
    const opts = [
      (cols[idx('opt1')] || '').trim(),
      (cols[idx('opt2')] || '').trim(),
      (cols[idx('opt3')] || '').trim(),
      (cols[idx('opt4')] || '').trim(),
    ];
    const correctIndex = Number(cols[idx('correctindex')]);
    const explanationGu = idx('explanationgu') >= 0 ? (cols[idx('explanationgu')] || '').trim() : '';
    const explanationEn = idx('explanationen') >= 0 ? (cols[idx('explanationen')] || '').trim() : '';
    const difficultyRaw = idx('difficulty') >= 0 ? (cols[idx('difficulty')] || 'medium').toLowerCase() : 'medium';

    if (!VALID_STANDARDS.has(stdNum)) {
      errors.push(`Row ${rowNo}: standard must be between 6 and 12.`);
      continue;
    }
    if (!VALID_STREAMS.has(stream)) {
      errors.push(`Row ${rowNo}: stream must be general, science, commerce, or arts.`);
      continue;
    }
    if (!subjectId || !/^[a-z0-9_]+$/i.test(subjectId)) {
      errors.push(`Row ${rowNo}: invalid subjectId "${subjectId}".`);
      continue;
    }
    if (!questionGu && !questionEn) {
      errors.push(`Row ${rowNo}: provide at least questionGu or questionEn.`);
      continue;
    }
    if (opts.some((o) => !o)) {
      errors.push(`Row ${rowNo}: all 4 options (opt1–opt4) are required.`);
      continue;
    }
    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
      errors.push(`Row ${rowNo}: correctIndex must be an integer 0, 1, 2, or 3.`);
      continue;
    }

    const difficulty: 'easy' | 'medium' | 'hard' =
      difficultyRaw === 'easy' || difficultyRaw === 'hard' ? difficultyRaw : 'medium';

    items.push({
      id: `cms_csv_${Date.now()}_${r}`,
      contentType: 'mcq',
      standard: stdNum as BoardStandard,
      stream: stream as BoardStream,
      subjectId,
      titleGu: questionGu || questionEn,
      titleEn: questionEn || questionGu,
      bodyGu: explanationGu || questionGu || questionEn,
      bodyEn: explanationEn || questionEn || questionGu,
      optionsGu: opts,
      optionsEn: opts,
      correctIndex,
      explanationGu: explanationGu || 'સત્તાવાર GCERT મુજબ સાચો ઉત્તર.',
      explanationEn: explanationEn || 'Correct answer as per official GCERT curriculum.',
      difficulty,
      status: 'draft',
      publishDate: today,
    });
  }

  return { items, errors };
}

export function validateBulkQuestionsJson(jsonText: string): BulkValidationResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { items: [], errors: ['Invalid JSON syntax. Please provide a valid JSON array.'] };
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    return { items: [], errors: ['JSON must be a non-empty array of question objects.'] };
  }

  const items: GcertAdminContentItem[] = [];
  const errors: string[] = [];
  const today = new Date().toISOString().slice(0, 10);

  parsed.forEach((raw, idx) => {
    const rowNo = idx + 1;
    if (!raw || typeof raw !== 'object') {
      errors.push(`Item ${rowNo}: must be a JSON object.`);
      return;
    }
    const obj = raw as Record<string, unknown>;
    const stdNum = Number(obj.standard);
    const stream = String(obj.stream ?? '').toLowerCase();
    const subjectId = String(obj.subjectId ?? '').trim();
    const questionGu = String(obj.questionGu ?? '').trim();
    const questionEn = String(obj.questionEn ?? '').trim();
    const options = Array.isArray(obj.options) ? obj.options.map((o) => String(o ?? '').trim()) : [];
    const correctIndex = Number(obj.correctIndex);

    if (!VALID_STANDARDS.has(stdNum)) {
      errors.push(`Item ${rowNo}: standard must be between 6 and 12.`);
      return;
    }
    if (!VALID_STREAMS.has(stream)) {
      errors.push(`Item ${rowNo}: stream must be general, science, commerce, or arts.`);
      return;
    }
    if (!subjectId || !/^[a-z0-9_]+$/i.test(subjectId)) {
      errors.push(`Item ${rowNo}: invalid subjectId "${subjectId}".`);
      return;
    }
    if (!questionGu && !questionEn) {
      errors.push(`Item ${rowNo}: questionGu or questionEn is required.`);
      return;
    }
    if (options.length !== 4 || options.some((o) => !o)) {
      errors.push(`Item ${rowNo}: options must be an array of exactly 4 non-empty strings.`);
      return;
    }
    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
      errors.push(`Item ${rowNo}: correctIndex must be 0, 1, 2, or 3.`);
      return;
    }

    const diffRaw = String(obj.difficulty ?? 'medium').toLowerCase();
    const difficulty: 'easy' | 'medium' | 'hard' =
      diffRaw === 'easy' || diffRaw === 'hard' ? diffRaw : 'medium';

    items.push({
      id: `cms_json_${Date.now()}_${idx}`,
      contentType: 'mcq',
      standard: stdNum as BoardStandard,
      stream: stream as BoardStream,
      subjectId,
      titleGu: questionGu || questionEn,
      titleEn: questionEn || questionGu,
      bodyGu: String(obj.explanationGu ?? questionGu ?? questionEn).trim(),
      bodyEn: String(obj.explanationEn ?? questionEn ?? questionGu).trim(),
      optionsGu: Array.isArray(obj.optionsGu) && obj.optionsGu.length === 4
        ? obj.optionsGu.map((o) => String(o).trim())
        : options,
      optionsEn: Array.isArray(obj.optionsEn) && obj.optionsEn.length === 4
        ? obj.optionsEn.map((o) => String(o).trim())
        : options,
      correctIndex,
      explanationGu: String(obj.explanationGu ?? 'સત્તાવાર GCERT મુજબ સાચો ઉત્તર.').trim(),
      explanationEn: String(obj.explanationEn ?? 'Correct answer as per official GCERT curriculum.').trim(),
      difficulty,
      status: obj.status === 'published' ? 'published' : 'draft',
      publishDate: typeof obj.publishDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.publishDate)
        ? obj.publishDate
        : today,
    });
  });

  return { items, errors };
}

export function buildGcertPath(
  standard: BoardStandard,
  stream?: BoardStream,
  subjectId?: string,
  chapterSlug?: string,
): string {
  const parts = ['gcert', `standard-${standard}`];
  if ((standard === 11 || standard === 12) && stream && stream !== 'general') {
    parts.push(stream);
  }
  if (subjectId && subjectId !== 'all') {
    parts.push(subjectId);
  }
  if (chapterSlug) {
    parts.push(chapterSlug);
  }
  return `/${parts.join('/')}`;
}

export function parseGcertPath(pathname: string): {
  isGcert: boolean;
  standard?: BoardStandard;
  stream?: BoardStream;
  subjectId?: string;
} {
  const cleaned = pathname.replace(/\/+$/, '');
  if (!cleaned.startsWith('/gcert')) {
    return { isGcert: false };
  }
  const segs = cleaned.split('/').filter(Boolean); // ['gcert', 'standard-10', ...]
  const stdSeg = segs[1];
  const stdMatch = stdSeg ? /^standard-(6|7|8|9|10|11|12)$/.exec(stdSeg) : null;
  const standard = stdMatch ? (Number(stdMatch[1]) as BoardStandard) : undefined;

  if (!standard) {
    return { isGcert: true };
  }

  if (standard === 11 || standard === 12) {
    const st = segs[2];
    const stream =
      st === 'science' || st === 'commerce' || st === 'arts' ? (st as BoardStream) : undefined;
    const subjectId = stream ? segs[3] : segs[2];
    return { isGcert: true, standard, stream, subjectId };
  }

  return { isGcert: true, standard, stream: 'general', subjectId: segs[2] };
}
