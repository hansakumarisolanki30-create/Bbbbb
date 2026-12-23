import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flame,
  Image as ImageIcon,
  Play,
  RotateCcw,
  Send,
  Share2,
  Sliders,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CA_MULTI_TYPE_MCQS } from '../data/caMultiTypeMcqs';
import {
  Article,
  Exam,
  ExamScope,
  Language,
  MCQ,
  McqType,
  QuizAttempt,
  Topic,
} from '../types/portal';
import {
  buildDailyQuiz,
  buildMultiTypeQuiz,
  computeDaySummaries,
  enrichArticleMcqs,
  inferMcqType,
  scoreQuiz,
} from '../utils/portalLogic';
import {
  buildQuizChallengeShareText,
  buildTelegramHref,
  buildWhatsAppHref,
} from '../utils/shareUtils';
import { VisualNotesGallery } from './VisualNotesGallery';

const CA_PERF_KEY = 'bgp_ca_perf_v1';

const MCQ_TYPE_META: Record<
  McqType,
  { gu: string; en: string; badgeCls: string }
> = {
  factual: {
    gu: 'તથ્યાત્મક (Factual)',
    en: 'Factual',
    badgeCls: 'bg-stone-100 text-slate-700',
  },
  statement: {
    gu: 'વિધાન આધારિત',
    en: 'Statement',
    badgeCls: 'bg-teal-50/80 text-teal-800',
  },
  assertion: {
    gu: 'વિધાન & કારણ',
    en: 'Assertion-Reason',
    badgeCls: 'bg-amber-50 text-amber-800',
  },
  matching: {
    gu: 'જોડકાં જોડો',
    en: 'Match Pairs',
    badgeCls: 'bg-teal-50 text-teal-700',
  },
  negative: {
    gu: 'અસત્ય / નથી',
    en: 'Elimination',
    badgeCls: 'bg-rose-50 text-rose-700',
  },
};

const MONTHS_2026 = [
  { value: '2026-12', label: 'Dec 2026' },
  { value: '2026-11', label: 'Nov 2026' },
  { value: '2026-10', label: 'Oct 2026' },
  { value: '2026-09', label: 'Sep 2026' },
  { value: '2026-08', label: 'Aug 2026' },
  { value: '2026-07', label: 'Jul 2026' },
  { value: '2026-06', label: 'Jun 2026' },
  { value: '2026-05', label: 'May 2026' },
  { value: '2026-04', label: 'Apr 2026' },
  { value: '2026-03', label: 'Mar 2026' },
  { value: '2026-02', label: 'Feb 2026' },
  { value: '2026-01', label: 'Jan 2026' },
];

interface CaPerfState {
  byType: Record<McqType, { attempted: number; correct: number }>;
  streak: number;
  bestStreak: number;
}

const EMPTY_CA_PERF: CaPerfState = {
  byType: {
    factual: { attempted: 0, correct: 0 },
    statement: { attempted: 0, correct: 0 },
    assertion: { attempted: 0, correct: 0 },
    matching: { attempted: 0, correct: 0 },
    negative: { attempted: 0, correct: 0 },
  },
  streak: 0,
  bestStreak: 0,
};

function loadCaPerf(): CaPerfState {
  try {
    const raw = localStorage.getItem(CA_PERF_KEY);
    if (!raw) return EMPTY_CA_PERF;
    const parsed = JSON.parse(raw) as Partial<CaPerfState>;
    return {
      byType: { ...EMPTY_CA_PERF.byType, ...(parsed.byType ?? {}) },
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
    };
  } catch {
    return EMPTY_CA_PERF;
  }
}

interface QuizCenterProps {
  articles: Article[];
  topics: Topic[];
  exams: Exam[];
  lang: Language;
  initialDate?: string | null;
  onSaveAttempt: (attempt: QuizAttempt) => void;
  recentAttempts: QuizAttempt[];
}

export function QuizCenter({
  articles,
  topics,
  exams,
  lang,
  initialDate = null,
  onSaveAttempt,
  recentAttempts,
}: QuizCenterProps) {
  const days = useMemo(() => computeDaySummaries(articles, null), [articles]);
  const [mode, setMode] = useState<'daily' | 'custom' | 'visual'>('custom');
  const [selectedDate, setSelectedDate] = useState<string>(
    initialDate ?? days[0]?.date ?? '2026-12-18',
  );
  const [customTopicId, setCustomTopicId] = useState<string>('all');
  const [customType, setCustomType] = useState<'all' | McqType>('all');
  const [customMonth, setCustomMonth] = useState<string>('all');
  const [customScope, setCustomScope] = useState<ExamScope>('both');
  const [customCount, setCustomCount] = useState<number>(10);

  const [activeQuestions, setActiveQuestions] = useState<MCQ[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [caPerf, setCaPerf] = useState<CaPerfState>(() => loadCaPerf());

  useEffect(() => {
    try {
      localStorage.setItem(CA_PERF_KEY, JSON.stringify(caPerf));
    } catch {
      // Ignore storage quota/privacy errors
    }
  }, [caPerf]);

  const combinedPool = useMemo(() => {
    const fromArticles = enrichArticleMcqs(articles);
    return [...CA_MULTI_TYPE_MCQS, ...fromArticles];
  }, [articles]);

  const typeCounts = useMemo(() => {
    const counts: Record<McqType, number> = {
      factual: 0,
      statement: 0,
      assertion: 0,
      matching: 0,
      negative: 0,
    };
    for (const q of combinedPool) {
      counts[inferMcqType(q)] += 1;
    }
    return counts;
  }, [combinedPool]);

  const matchingCustomCount = useMemo(
    () =>
      buildMultiTypeQuiz(combinedPool, {
        topicId: customTopicId === 'all' ? null : customTopicId,
        type: customType === 'all' ? null : customType,
        month: customMonth === 'all' ? null : customMonth,
        examScope: customScope,
        count: 999,
      }).length,
    [combinedPool, customTopicId, customType, customMonth, customScope],
  );

  useEffect(() => {
    if (initialDate) {
      setMode('daily');
      setSelectedDate(initialDate);
      const q = buildDailyQuiz(articles, initialDate);
      setActiveQuestions(q);
      setAnswers({});
      setSubmitted(false);
      setElapsedSec(0);
    }
  }, [initialDate, articles]);

  useEffect(() => {
    if (!activeQuestions || submitted) return;
    const id = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeQuestions, submitted]);

  const startQuiz = () => {
    const questions =
      mode === 'daily'
        ? buildDailyQuiz(articles, selectedDate)
        : buildMultiTypeQuiz(combinedPool, {
            topicId: customTopicId === 'all' ? null : customTopicId,
            type: customType === 'all' ? null : customType,
            month: customMonth === 'all' ? null : customMonth,
            examScope: customScope,
            count: customCount,
          });
    setActiveQuestions(questions);
    setAnswers({});
    setSubmitted(false);
    setElapsedSec(0);
  };

  const handleSubmit = () => {
    if (!activeQuestions || activeQuestions.length === 0) return;
    setSubmitted(true);
    const summary = scoreQuiz(activeQuestions, answers);

    setCaPerf((prev) => {
      const nextByType = { ...prev.byType };
      let nextStreak = prev.streak;
      let nextBest = prev.bestStreak;
      for (const q of activeQuestions) {
        const sel = answers[q.id];
        if (typeof sel !== 'number') continue;
        const t = inferMcqType(q);
        const cur = nextByType[t];
        const ok = sel === q.correctIndex;
        nextByType[t] = {
          attempted: cur.attempted + 1,
          correct: cur.correct + (ok ? 1 : 0),
        };
        if (ok) {
          nextStreak += 1;
          if (nextStreak > nextBest) nextBest = nextStreak;
        } else {
          nextStreak = 0;
        }
      }
      return { byType: nextByType, streak: nextStreak, bestStreak: nextBest };
    });

    const title =
      mode === 'daily'
        ? `${lang === 'gu' ? 'દૈનિક ક્વિઝ' : 'Daily Quiz'} · ${selectedDate}`
        : `${lang === 'gu' ? 'મલ્ટી-ટાઇપ ક્વિઝ' : 'Multi-Type Quiz'} (${summary.total} Q)`;
    onSaveAttempt({
      id: `attempt-${Date.now()}`,
      title,
      dateIso: new Date().toISOString(),
      total: summary.total,
      correct: summary.correct,
      accuracy: summary.accuracy,
      mode: mode === 'daily' ? 'daily' : 'custom',
    });
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const summary = useMemo(() => {
    if (!activeQuestions) return null;
    return scoreQuiz(activeQuestions, answers);
  }, [activeQuestions, answers]);

  const totalPerfAttempted = Object.values(caPerf.byType).reduce(
    (acc, r) => acc + r.attempted,
    0,
  );
  const totalPerfCorrect = Object.values(caPerf.byType).reduce(
    (acc, r) => acc + r.correct,
    0,
  );
  const overallAccuracy =
    totalPerfAttempted > 0
      ? Math.round((totalPerfCorrect / totalPerfAttempted) * 100)
      : 0;

  return (
    <div className="max-w-[1140px] mx-auto px-4 lg:px-6 py-6 space-y-6">
      {/* Header & Mode Tabs */}
      <div className="bg-white rounded-2xl border border-stone-200/85 p-6 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
            {lang === 'gu'
              ? `12 મહિના · ${combinedPool.length}+ બહુવિધ પ્રકારના MCQs`
              : `12-Month Archive · ${combinedPool.length}+ Multi-Type MCQs`}
          </p>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {lang === 'gu'
              ? 'કરંટ અફેર્સ પ્રેક્ટિસ અરેના (Central & Gujarat)'
              : 'Current Affairs Practice Arena (Central & Gujarat)'}
          </h1>
          <p className="text-sm text-slate-600">
            {lang === 'gu'
              ? 'UPSC, SSC, Railway, GPSC, CCE, Talati & Police માટે તથ્યાત્મક, વિધાન, કારણ, જોડકાં અને ઈમેજ-બેઝ્ડ નોટ્સ.'
              : 'Practice Factual, Statement, Assertion-Reason, Match-Pairs & Elimination MCQs with visual revision notes.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Practice mode"
          className="inline-flex flex-wrap items-center bg-stone-100 rounded-xl p-1 self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'custom'}
            onClick={() => {
              setMode('custom');
              setActiveQuestions(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'custom'
                ? 'bg-white text-teal-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{lang === 'gu' ? 'ટોપિક & બધા પ્રકાર' : 'Topic & Types'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'daily'}
            onClick={() => {
              setMode('daily');
              setActiveQuestions(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'daily'
                ? 'bg-white text-teal-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>{lang === 'gu' ? 'દૈનિક ક્વિઝ' : 'Daily Quiz'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'visual'}
            onClick={() => {
              setMode('visual');
              setActiveQuestions(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'visual'
                ? 'bg-white text-teal-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{lang === 'gu' ? 'ઈમેજ નોટ્સ' : 'Visual Notes'}</span>
          </button>
        </div>
      </div>

      {/* Visual Notes Gallery Tab */}
      {mode === 'visual' && !activeQuestions && (
        <VisualNotesGallery topics={topics} lang={lang} />
      )}

      {/* Configurator */}
      {mode !== 'visual' && !activeQuestions && (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_330px] gap-6 items-start">
          <div className="bg-white rounded-2xl border border-stone-200/85 p-6 shadow-2xs space-y-5">
            {mode === 'daily' ? (
              <div className="space-y-4">
                <h2 className="text-base font-bold text-slate-900">
                  {lang === 'gu' ? 'તારીખ પસંદ કરો' : 'Choose a daily digest date'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
                  {days.map((d) => {
                    const qCount = buildDailyQuiz(articles, d.date).length;
                    const active = selectedDate === d.date;
                    return (
                      <button
                        key={d.date}
                        type="button"
                        onClick={() => setSelectedDate(d.date)}
                        className={`flex items-center justify-between p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-teal-50 border-teal-300 text-teal-900'
                            : 'bg-[#FAF9F6] border-stone-200 hover:bg-white text-slate-800'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-bold">
                            {d.dayShort}, {d.dateLabel} 2026
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                            {d.count} {lang === 'gu' ? 'આર્ટિકલ્સ' : 'articles'} · {qCount} MCQs
                          </div>
                        </div>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            active ? 'border-teal-700 bg-teal-700' : 'border-slate-300 bg-white'
                          }`}
                        >
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    {lang === 'gu'
                      ? 'પ્રશ્નનો પ્રકાર પસંદ કરો (All Question Types)'
                      : 'Choose Question Type'}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setCustomType('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                        customType === 'all'
                          ? 'bg-[#0F766E] border-[#0F766E] text-white'
                          : 'bg-[#FAF9F6] border-stone-200 text-slate-700 hover:bg-white'
                      }`}
                    >
                      {lang === 'gu'
                        ? `બધા પ્રકાર (${combinedPool.length})`
                        : `All Types (${combinedPool.length})`}
                    </button>
                    {(Object.keys(MCQ_TYPE_META) as McqType[]).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setCustomType(t)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                          customType === t
                            ? 'bg-[#0F766E] border-[#0F766E] text-white'
                            : 'bg-[#FAF9F6] border-stone-200 text-slate-700 hover:bg-white'
                        }`}
                      >
                        {MCQ_TYPE_META[t][lang]} ({typeCounts[t]})
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="quiz-topic"
                      className="block text-xs font-bold text-slate-600"
                    >
                      {lang === 'gu' ? 'વિષય (Topic)' : 'Topic'}
                    </label>
                    <select
                      id="quiz-topic"
                      value={customTopicId}
                      onChange={(e) => setCustomTopicId(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-xs font-semibold text-slate-800"
                    >
                      <option value="all">{lang === 'gu' ? 'Not Selected / બધા વિષયો' : 'Not Selected / All topics'}</option>
                      {topics.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="quiz-month"
                      className="block text-xs font-bold text-slate-600"
                    >
                      {lang === 'gu' ? 'મહિનો (12 Months)' : 'Month (2026)'}
                    </label>
                    <select
                      id="quiz-month"
                      value={customMonth}
                      onChange={(e) => setCustomMonth(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-xs font-semibold text-slate-800"
                    >
                      <option value="all">
                        {lang === 'gu' ? 'Not Selected / છેલ્લા 12 મહિના' : 'Not Selected / All 12 Months'}
                      </option>
                      {MONTHS_2026.map((m) => (
                        <option key={m.value} value={m.value}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="quiz-scope"
                      className="block text-xs font-bold text-slate-600"
                    >
                      {lang === 'gu' ? 'પરીક્ષા સ્તર' : 'Exam Scope'}
                    </label>
                    <select
                      id="quiz-scope"
                      value={customScope}
                      onChange={(e) => setCustomScope(e.target.value as ExamScope)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-xs font-semibold text-slate-800"
                    >
                      <option value="both">
                        {lang === 'gu' ? 'Central + Gujarat' : 'Central + Gujarat'}
                      </option>
                      <option value="central">
                        {lang === 'gu' ? 'Central Govt (UPSC/SSC/RRB)' : 'Central Govt'}
                      </option>
                      <option value="gujarat">
                        {lang === 'gu' ? 'Gujarat (GPSC/CCE/Talati)' : 'Gujarat State'}
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="quiz-count"
                      className="block text-xs font-bold text-slate-600"
                    >
                      {lang === 'gu' ? 'પ્રશ્નોની સંખ્યા' : 'Questions'}
                    </label>
                    <select
                      id="quiz-count"
                      value={customCount}
                      onChange={(e) => setCustomCount(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] text-xs font-semibold text-slate-800"
                    >
                      <option value={5}>5 MCQs</option>
                      <option value={10}>10 MCQs</option>
                      <option value={15}>15 MCQs</option>
                      <option value={20}>20 MCQs</option>
                      <option value={30}>30 MCQs</option>
                    </select>
                  </div>
                </div>

                <p className="text-xs font-semibold text-slate-600">
                  {lang === 'gu'
                    ? `પસંદ કરેલા ફિલ્ટરમાં કુલ ${matchingCustomCount} MCQs ઉપલબ્ધ છે.`
                    : `${matchingCustomCount} matching MCQs available for this filter.`}
                  {exams.length > 0 && (
                    <span className="text-slate-400">
                      {' '}
                      · {exams.length} {lang === 'gu' ? 'પરીક્ષાઓ આવરી લેવાઈ' : 'exams covered'}
                    </span>
                  )}
                </p>
              </div>
            )}

            <div className="pt-1">
              <button
                type="button"
                disabled={mode === 'custom' && matchingCustomCount === 0}
                onClick={startQuiz}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] disabled:bg-slate-300 text-white text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <Play className="w-4 h-4" />
                <span>{lang === 'gu' ? 'પ્રેક્ટિસ ક્વિઝ શરૂ કરો' : 'Start Practice Quiz'}</span>
              </button>
            </div>
          </div>

          {/* Live Performance + Recent Attempts */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-stone-200/85 p-5 shadow-2xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-slate-900">
                  {lang === 'gu' ? 'લાઇવ પ્રદર્શન (પ્રકાર મુજબ)' : 'Live Accuracy by Type'}
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 tabular-nums">
                  <Flame className="w-3.5 h-3.5" />
                  {caPerf.streak}
                </span>
              </div>
              <div className="flex items-baseline justify-between text-xs pb-2 border-b border-stone-100">
                <span className="text-slate-500">
                  {totalPerfCorrect} / {totalPerfAttempted}{' '}
                  {lang === 'gu' ? 'સાચા' : 'correct'}
                </span>
                <span className="font-mono font-extrabold text-[#0F766E] text-sm tabular-nums">
                  {overallAccuracy}%
                </span>
              </div>
              <div className="space-y-2.5">
                {(Object.keys(MCQ_TYPE_META) as McqType[]).map((t) => {
                  const row = caPerf.byType[t];
                  const pct =
                    row.attempted > 0
                      ? Math.round((row.correct / row.attempted) * 100)
                      : 0;
                  return (
                    <div key={t} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-semibold">
                        <span className="text-slate-700">{MCQ_TYPE_META[t][lang]}</span>
                        <span className="text-slate-500 tabular-nums">
                          {row.attempted > 0 ? `${pct}% (${row.correct}/${row.attempted})` : '—'}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-stone-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200/85 p-5 shadow-2xs space-y-3">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <h2 className="text-sm font-bold text-slate-900">
                  {lang === 'gu' ? 'તાજેતરના પરિણામો' : 'Recent Attempts'}
                </h2>
              </div>
              {recentAttempts.length === 0 ? (
                <p className="text-xs text-slate-500 py-2">
                  {lang === 'gu'
                    ? 'તમે હજી સુધી કોઈ ક્વિઝ આપી નથી.'
                    : 'No quiz attempts yet. Start a quiz to track your accuracy.'}
                </p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {recentAttempts.slice(0, 5).map((att) => (
                    <li
                      key={att.id}
                      className="py-2 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-slate-800 truncate">{att.title}</div>
                        <div className="text-slate-500 tabular-nums">
                          {att.correct}/{att.total} correct
                        </div>
                      </div>
                      <span className="font-mono font-bold text-teal-700 tabular-nums shrink-0">
                        {att.accuracy}%
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Active Quiz Runner */}
      {activeQuestions && (
        <div className="space-y-5">
          {/* Status Strip */}
          <div className="bg-white rounded-2xl border border-stone-200/85 px-5 py-3.5 shadow-2xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-700">
              <span className="tabular-nums">
                {Object.keys(answers).length} / {activeQuestions.length}{' '}
                {lang === 'gu' ? 'જવાબ આપ્યા' : 'answered'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-600">
                <Clock className="w-3.5 h-3.5" />
                {formatTimer(elapsedSec)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveQuestions(null)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-semibold text-slate-700 hover:bg-[#FAF9F6] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'gu' ? 'બદલો' : 'Change Quiz'}</span>
              </button>

              {!submitted && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-4 py-1.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
                >
                  {lang === 'gu' ? 'ક્વિઝ સબમિટ કરો' : 'Submit Quiz'}
                </button>
              )}
            </div>
          </div>

          {/* Score Banner */}
          {submitted &&
            summary &&
            (() => {
              const challenge = buildQuizChallengeShareText(
                summary.correct,
                summary.total,
                summary.accuracy,
                lang,
              );
              return (
                <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <div className="text-xs text-slate-400">
                        {lang === 'gu' ? 'કુલ સ્કોર' : 'Score'}
                      </div>
                      <div className="text-2xl font-extrabold tabular-nums mt-0.5">
                        {summary.correct} / {summary.total}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">
                        {lang === 'gu' ? 'ચોકસાઈ' : 'Accuracy'}
                      </div>
                      <div className="text-2xl font-extrabold text-emerald-400 tabular-nums mt-0.5">
                        {summary.accuracy}%
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">
                        {lang === 'gu' ? 'સાચા / ખોટા' : 'Correct / Wrong'}
                      </div>
                      <div className="text-lg font-bold tabular-nums mt-1">
                        <span className="text-emerald-400">{summary.correct}</span> /{' '}
                        <span className="text-rose-400">{summary.wrong}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">
                        {lang === 'gu' ? 'સમય' : 'Time taken'}
                      </div>
                      <div className="text-lg font-mono font-bold tabular-nums mt-1">
                        {formatTimer(elapsedSec)}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-200">
                      <Share2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        {lang === 'gu'
                          ? 'તમારો સ્કોર મિત્રોને ચેલેન્જ તરીકે મોકલો:'
                          : 'Challenge your friends with your score:'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={buildWhatsAppHref(challenge.text, challenge.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
                      >
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={buildTelegramHref(challenge.text, challenge.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-colors"
                      >
                        <Send className="w-3.5 h-3.5 shrink-0" />
                        <span>Telegram</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })()}

          {/* Question Cards */}
          <div className="space-y-4">
            {activeQuestions.map((q, idx) => {
              const selected = answers[q.id];
              const isCorrect = submitted && selected === q.correctIndex;
              const qType = inferMcqType(q);
              const meta = MCQ_TYPE_META[qType];

              return (
                <div
                  key={q.id}
                  className="bg-white rounded-2xl border border-stone-200/85 p-5 shadow-2xs space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className={`px-2 py-0.5 rounded font-extrabold ${meta.badgeCls}`}>
                      {meta[lang]}
                    </span>
                    <div className="flex items-center gap-2 text-slate-500 font-semibold">
                      {q.examTag && <span>{q.examTag}</span>}
                      {q.month && <span className="tabular-nums">{q.month}</span>}
                    </div>
                  </div>

                  <p className="text-sm sm:text-base font-bold text-slate-900 whitespace-pre-line leading-relaxed">
                    <span className="text-teal-700 mr-1.5 tabular-nums">Q{idx + 1}.</span>
                    {q.question[lang]}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const letter = String.fromCharCode(65 + optIdx);
                      const picked = selected === optIdx;
                      const rightOpt = optIdx === q.correctIndex;

                      let cls =
                        'bg-[#FAF9F6] border-stone-200 text-slate-800 hover:bg-stone-100';
                      if (!submitted && picked) {
                        cls = 'bg-teal-50 border-teal-500 text-teal-900 font-semibold';
                      } else if (submitted) {
                        if (rightOpt) {
                          cls =
                            'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                        } else if (picked && !rightOpt) {
                          cls = 'bg-rose-50 border-rose-300 text-rose-900';
                        } else {
                          cls = 'bg-white border-stone-200 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span className="w-6 h-6 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-xs font-bold shrink-0">
                            {letter}
                          </span>
                          <span className="flex-1">{opt[lang]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div
                      className={`rounded-xl p-3 text-xs leading-relaxed flex items-start gap-2 ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                          : 'bg-amber-50 text-slate-800 border border-amber-200'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="font-bold mr-1">
                          {lang === 'gu'
                            ? `સાચો જવાબ: ${String.fromCharCode(65 + q.correctIndex)} ·`
                            : `Answer: ${String.fromCharCode(65 + q.correctIndex)} ·`}
                        </span>
                        <span>{q.explanation[lang]}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
