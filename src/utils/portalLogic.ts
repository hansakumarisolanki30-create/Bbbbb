import { Article, ExamScope, Language, MCQ, McqType, SortMode } from '../types/portal';

export interface ArticleFilterOptions {
  topicId?: string | null;
  day?: string | null;
  month?: string | null; // YYYY-MM
  year?: string | null; // YYYY
  examId?: string | null;
  query?: string;
  sortMode?: SortMode;
}

export interface DaySummary {
  date: string;
  dayShort: string;
  dateLabel: string;
  count: number;
}

export function filterArticles(
  articles: Article[],
  options: ArticleFilterOptions = {},
): Article[] {
  const {
    topicId = null,
    day = null,
    month = null,
    year = null,
    examId = null,
    query = '',
    sortMode = 'latest',
  } = options;

  const q = query.trim().toLowerCase();

  let result = articles.filter((article) => {
    if (topicId && article.topicId !== topicId) {
      return false;
    }
    if (day && article.date !== day) {
      return false;
    }
    if (month && !article.date.startsWith(month)) {
      return false;
    }
    if (year && !article.date.startsWith(year)) {
      return false;
    }
    if (examId && !article.examIds.includes(examId)) {
      return false;
    }
    if (sortMode === 'imp' && !article.isImp) {
      return false;
    }
    if (q) {
      const haystack = [
        article.title.gu,
        article.title.en,
        article.inShort.gu,
        article.inShort.en,
        ...article.hashtags,
        ...article.examIds,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });

  if (sortMode === 'for_you') {
    result = [...result].sort((a, b) => b.forYouRank - a.forYouRank || b.date.localeCompare(a.date));
  } else {
    result = [...result].sort((a, b) => {
      if (b.date !== a.date) {
        return b.date.localeCompare(a.date);
      }
      return Number(b.isImp) - Number(a.isImp) || b.forYouRank - a.forYouRank;
    });
  }

  return result;
}

export function computeTopicCounts(
  articles: Article[],
  day: string | null = null,
  examId: string | null = null,
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const art of articles) {
    if (day && art.date !== day) continue;
    if (examId && !art.examIds.includes(examId)) continue;
    counts[art.topicId] = (counts[art.topicId] || 0) + 1;
  }
  return counts;
}

export function computeExamCounts(
  articles: Article[],
  topicId: string | null = null,
  day: string | null = null,
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const art of articles) {
    if (topicId && art.topicId !== topicId) continue;
    if (day && art.date !== day) continue;
    for (const ex of art.examIds) {
      counts[ex] = (counts[ex] || 0) + 1;
    }
  }
  return counts;
}

const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function computeDaySummaries(
  articles: Article[],
  month: string | null = null,
  year: string | null = null,
): DaySummary[] {
  const map = new Map<string, number>();
  for (const art of articles) {
    if (year && !art.date.startsWith(year)) continue;
    if (month && !art.date.startsWith(month)) continue;
    map.set(art.date, (map.get(art.date) || 0) + 1);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([date, count]) => {
      const [y, m, d] = date.split('-').map(Number);
      const dt = new Date(Date.UTC(y, m - 1, d));
      const dayShort = WEEKDAYS_SHORT[dt.getUTCDay()] ?? '';
      const monthShort = MONTHS_SHORT[m - 1] ?? '';
      return {
        date,
        dayShort,
        dateLabel: `${d} ${monthShort}`,
        count,
      };
    });
}

export function buildDailyQuiz(articles: Article[], date: string): MCQ[] {
  const dayArticles = articles.filter((a) => a.date === date);
  const pool = dayArticles.length > 0 ? dayArticles : articles.slice(0, 5);
  return pool.flatMap((a) => a.mcqs);
}

export interface CustomQuizConfig {
  topicId?: string | null;
  examId?: string | null;
  count?: number;
}

export function buildCustomQuiz(articles: Article[], config: CustomQuizConfig = {}): MCQ[] {
  const { topicId = null, examId = null, count = 10 } = config;
  const filtered = filterArticles(articles, { topicId, examId, sortMode: 'latest' });
  const mcqs = filtered.flatMap((a) => a.mcqs);
  return mcqs.slice(0, Math.max(1, count));
}

export function inferMcqType(q: MCQ): McqType {
  if (q.type) return q.type;
  const text = `${q.question.en} ${q.question.gu}`.toLowerCase();
  if (text.includes('assertion') || text.includes('વિધાન (a)') || text.includes('કારણ (r)')) {
    return 'assertion';
  }
  if (text.includes('match ') || text.includes('જોડકાં') || text.includes('list-i')) {
    return 'matching';
  }
  if (
    text.includes(' not ') ||
    text.includes('નથી') ||
    text.includes('અસત્ય') ||
    text.includes('incorrect')
  ) {
    return 'negative';
  }
  if (
    text.includes('consider the') ||
    text.includes('વિધાનો') ||
    text.includes('1.') ||
    text.includes('only 1')
  ) {
    return 'statement';
  }
  return 'factual';
}

export function enrichArticleMcqs(articles: Article[]): MCQ[] {
  return articles.flatMap((art) => {
    const scope: ExamScope = art.scope === 'state' ? 'gujarat' : 'both';
    const month = art.date.slice(0, 7);
    return art.mcqs.map((q) => ({
      ...q,
      topicId: q.topicId ?? art.topicId,
      month: q.month ?? month,
      examScope: q.examScope ?? scope,
      type: inferMcqType(q),
    }));
  });
}

export interface MultiTypeQuizConfig {
  topicId?: string | null;
  type?: McqType | null;
  month?: string | null;
  examScope?: ExamScope | null;
  count?: number;
}

export function buildMultiTypeQuiz(
  pool: MCQ[],
  config: MultiTypeQuizConfig = {},
): MCQ[] {
  const { topicId = null, type = null, month = null, examScope = null, count = 10 } = config;
  const filtered = pool.filter((q) => {
    if (topicId && q.topicId !== topicId) return false;
    if (type && inferMcqType(q) !== type) return false;
    if (month && q.month !== month) return false;
    if (examScope && examScope !== 'both') {
      const qs = q.examScope ?? 'both';
      if (qs !== examScope && qs !== 'both') return false;
    }
    return true;
  });
  return filtered.slice(0, Math.max(1, count));
}

export interface QuizScoreSummary {
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
}

export function scoreQuiz(
  questions: MCQ[],
  answers: Record<string, number>,
): QuizScoreSummary {
  const total = questions.length;
  let attempted = 0;
  let correct = 0;
  let wrong = 0;

  for (const q of questions) {
    const selected = answers[q.id];
    if (typeof selected === 'number') {
      attempted += 1;
      if (selected === q.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
      }
    }
  }

  const unanswered = total - attempted;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  return {
    total,
    attempted,
    correct,
    wrong,
    unanswered,
    accuracy,
  };
}

export function formatStudyNotesText(article: Article, lang: Language): string {
  const lines: string[] = [];
  lines.push(`BharatGyanPath — Study Note`);
  lines.push(`Date: ${article.longDate} | Scope: ${article.scope.toUpperCase()}`);
  lines.push('============================================================');
  lines.push('');
  lines.push(`TITLE (GU): ${article.title.gu}`);
  lines.push(`TITLE (EN): ${article.title.en}`);
  lines.push('');
  lines.push(`QUICK BRIEF (${lang.toUpperCase()}):`);
  lines.push(article.inShort[lang]);
  lines.push('');
  lines.push('KEY FACTS:');
  for (const kf of article.keyFacts) {
    lines.push(`- ${kf.term[lang]}: ${kf.definition[lang]}`);
  }
  lines.push('');
  lines.push('EXAM POINTS:');
  article.examPoints.forEach((pt, idx) => {
    lines.push(`${idx + 1}. ${pt[lang]}`);
  });
  lines.push('');
  lines.push('PRACTICE MCQs:');
  article.mcqs.forEach((q, idx) => {
    lines.push(`Q${idx + 1}. ${q.question[lang]}`);
    q.options.forEach((opt, optIdx) => {
      const letter = String.fromCharCode(65 + optIdx);
      lines.push(`   ${letter}) ${opt[lang]}`);
    });
    const correctLetter = String.fromCharCode(65 + q.correctIndex);
    lines.push(`   Answer: ${correctLetter} — ${q.explanation[lang]}`);
    lines.push('');
  });
  return lines.join('\n');
}
