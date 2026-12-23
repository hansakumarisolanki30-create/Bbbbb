import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  FileSpreadsheet,
  GraduationCap,
  Lightbulb,
  ListChecks,
  PenTool,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ENGLISH_GRAMMAR_LESSONS, GUJARATI_GRAMMAR_LESSONS } from '../data/gcertGrammarData';
import { GCERT_LANG_SYLLABUS } from '../data/gcertLangSyllabus';
import { GCERT_MODEL_PAPERS } from '../data/gcertModelPapers';
import { GCERT_PHASE1_STD6_CHAPTERS } from '../data/gcertPhase1Std6';
import { WRITING_SKILLS_GUIDES } from '../data/gcertWritingData';
import {
  DetailedLangChapter,
  LangCourseTab,
  LangSubject,
} from '../types/gcertLang';
import { BoardStandard } from '../types/gshseb';
import { Language } from '../types/portal';

const LANG_PROGRESS_KEY = 'bgp_lang_course_v1';

interface LangProgressState {
  mcqAnswers: Record<string, number>;
  grammarAnswers: Record<string, number>;
  completedChapters: string[];
}

function loadProgress(): LangProgressState {
  try {
    const raw = localStorage.getItem(LANG_PROGRESS_KEY);
    if (!raw) return { mcqAnswers: {}, grammarAnswers: {}, completedChapters: [] };
    const p = JSON.parse(raw) as Partial<LangProgressState>;
    return {
      mcqAnswers: p.mcqAnswers ?? {},
      grammarAnswers: p.grammarAnswers ?? {},
      completedChapters: Array.isArray(p.completedChapters) ? p.completedChapters : [],
    };
  } catch {
    return { mcqAnswers: {}, grammarAnswers: {}, completedChapters: [] };
  }
}

interface GcertLanguageCourseProps {
  lang: Language;
  initialStandard?: BoardStandard;
  onBack?: () => void;
}

export function GcertLanguageCourse({
  lang,
  initialStandard = 6,
  onBack,
}: GcertLanguageCourseProps) {
  const [courseTab, setCourseTab] = useState<LangCourseTab>('index');
  const [stdFilter, setStdFilter] = useState<BoardStandard>(initialStandard);
  const [subject, setSubject] = useState<LangSubject>('gujarati');
  const [activeChapterId, setActiveChapterId] = useState<string>(GCERT_PHASE1_STD6_CHAPTERS[0].id);
  const [showAnswers, setShowAnswers] = useState<Record<string, boolean>>({});
  const [showMcqTestOnly, setShowMcqTestOnly] = useState(false);
  const [progress, setProgress] = useState<LangProgressState>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(LANG_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota/privacy errors
    }
  }, [progress]);

  const currentPlan = useMemo(
    () => GCERT_LANG_SYLLABUS.find((s) => s.standard === stdFilter) ?? GCERT_LANG_SYLLABUS[0],
    [stdFilter],
  );

  const activeChapter: DetailedLangChapter = useMemo(
    () =>
      GCERT_PHASE1_STD6_CHAPTERS.find((c) => c.id === activeChapterId) ??
      GCERT_PHASE1_STD6_CHAPTERS[0],
    [activeChapterId],
  );

  const grammarLessons = useMemo(
    () => (subject === 'gujarati' ? GUJARATI_GRAMMAR_LESSONS : ENGLISH_GRAMMAR_LESSONS),
    [subject],
  );

  const writingGuides = useMemo(
    () => WRITING_SKILLS_GUIDES.filter((w) => w.subject === subject),
    [subject],
  );

  const totalLangMcqs = useMemo(
    () => GCERT_PHASE1_STD6_CHAPTERS.reduce((sum, ch) => sum + ch.mcqs.length, 0),
    [],
  );

  const totalAnswered = Object.keys(progress.mcqAnswers).length;
  const totalCorrect = GCERT_PHASE1_STD6_CHAPTERS.reduce(
    (sum, ch) =>
      sum +
      ch.mcqs.filter((q) => progress.mcqAnswers[q.id] === q.correctIndex).length,
    0,
  );
  const overallAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const chapterMcqAnswered = activeChapter.mcqs.filter(
    (q) => typeof progress.mcqAnswers[q.id] === 'number',
  ).length;
  const chapterMcqCorrect = activeChapter.mcqs.filter(
    (q) => progress.mcqAnswers[q.id] === q.correctIndex,
  ).length;

  const openChapter = (id: string) => {
    setActiveChapterId(id);
    setCourseTab('chapters');
    setShowMcqTestOnly(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleAnswer = (key: string) => {
    setShowAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleComplete = (chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((x) => x !== chapterId)
          : [...prev.completedChapters, chapterId],
      };
    });
  };

  const tabs: { id: LangCourseTab; icon: typeof BookOpen; label: string }[] = [
    { id: 'index', icon: ListChecks, label: lang === 'gu' ? 'અનુક્રમણિકા (6–12)' : 'Syllabus Index' },
    { id: 'chapters', icon: BookOpen, label: lang === 'gu' ? '22-વિભાગ નોટ્સ' : '22-Sec Notes' },
    { id: 'grammar', icon: Sparkles, label: lang === 'gu' ? 'વ્યાકરણ કોર્સ' : 'Grammar' },
    { id: 'writing', icon: PenTool, label: lang === 'gu' ? 'લેખન કૌશલ્ય' : 'Writing Skills' },
    { id: 'papers', icon: FileSpreadsheet, label: lang === 'gu' ? 'મોડેલ પેપર (A–G)' : 'Model Papers' },
    { id: 'revision', icon: Lightbulb, label: lang === 'gu' ? 'ફાસ્ટ રિવિઝન' : 'Fast Revision' },
  ];

  const activeBook =
    subject === 'gujarati' ? currentPlan.gujaratiTextbook : currentPlan.englishTextbook;

  return (
    <div className="space-y-5">
      {/* Master Course Hero Card */}
      <div className="rounded-2xl border border-[#C8DFD9] bg-gradient-to-br from-[#EFF8F6] via-[#FAF9F5] to-[#FEF6E8] p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] hover:underline mr-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {lang === 'gu' ? 'બોર્ડ હબ' : 'Board Hub'}
                </button>
              )}
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                <GraduationCap className="w-4 h-4" />
                {lang === 'gu'
                  ? 'BHARATGYANPATH · GCERT ગુજરાતી & English માસ્ટર કોર્સ'
                  : 'BHARATGYANPATH · GCERT Gujarati & English Master Course'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0D3B35] leading-snug">
              {lang === 'gu'
                ? 'ધોરણ 6 થી 12 — અધિકૃત GCERT ગુજરાતી અને અંગ્રેજી ભાષા કોર્સ'
                : 'Std 6 to 12 — Authentic GCERT Gujarati & English Language Course'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {lang === 'gu'
                ? 'સત્તાવાર પાઠ્યપુસ્તક આધારિત અનુક્રમણિકા (તમામ 7 તબક્કા), Phase 1 (ધોરણ 6) ના 22-વિભાગ સંપૂર્ણ પ્રકરણો, 100+ પ્રેક્ટિસ MCQs, સંપૂર્ણ વ્યાકરણ, લેખન કૌશલ્ય અને ભારતજ્ઞાનપથ મોડેલ પેપર (A–G).'
                : 'Verified chapter-wise syllabus index (all 7 phases), full 22-section Phase 1 (Std 6) notes with 100+ MCQs, complete Grammar & Writing courses, and BharatGyanPath Model Papers (A–G).'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="rounded-xl bg-white/90 border border-stone-200 px-3.5 py-2 text-center min-w-[84px]">
              <div className="text-lg font-extrabold text-[#0F766E] tabular-nums">7</div>
              <div className="text-[10px] font-bold text-slate-500">
                {lang === 'gu' ? 'તબક્કા (6–12)' : 'Phases'}
              </div>
            </div>
            <div className="rounded-xl bg-white/90 border border-stone-200 px-3.5 py-2 text-center min-w-[84px]">
              <div className="text-lg font-extrabold text-amber-600 tabular-nums">{totalLangMcqs}</div>
              <div className="text-[10px] font-bold text-slate-500">Phase 1 MCQs</div>
            </div>
            <div className="rounded-xl bg-white/90 border border-stone-200 px-3.5 py-2 text-center min-w-[84px]">
              <div className="text-lg font-extrabold text-slate-900 tabular-nums">
                {totalAnswered > 0 ? `${overallAccuracy}%` : '—'}
              </div>
              <div className="text-[10px] font-bold text-slate-500">
                {lang === 'gu' ? 'ચોકસાઈ' : 'Accuracy'}
              </div>
            </div>
          </div>
        </div>

        {/* Sub-navigation + Subject Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#D3E5DF]">
          <div
            role="tablist"
            aria-label="Language master course sections"
            className="flex flex-wrap items-center gap-1.5 bg-white/85 border border-stone-200 rounded-xl p-1"
          >
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = courseTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCourseTab(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F766E] text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-stone-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center bg-white border border-stone-200 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setSubject('gujarati')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                subject === 'gujarati' ? 'bg-amber-500 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ગુજરાતી
            </button>
            <button
              type="button"
              onClick={() => setSubject('english')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                subject === 'english' ? 'bg-amber-500 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      {/* ===================== TAB 1: SYLLABUS INDEX (STD 6–12) ===================== */}
      {courseTab === 'index' && (
        <div className="space-y-4">
          {/* Phase Selector */}
          <div className="flex flex-wrap gap-2">
            {GCERT_LANG_SYLLABUS.map((item) => {
              const active = item.standard === stdFilter;
              return (
                <button
                  key={item.standard}
                  type="button"
                  onClick={() => setStdFilter(item.standard)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F766E] border-[#0F766E] text-white'
                      : 'bg-white border-stone-200 text-slate-700 hover:bg-stone-50'
                  }`}
                >
                  Phase {item.phase}: {lang === 'gu' ? `ધોરણ ${item.standard}` : `Std ${item.standard}`}
                  {item.phaseStatus === 'complete' && (
                    <span className="ml-1.5 text-[10px] opacity-90">✓</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Textbook Card */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-2xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F766E]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{activeBook.edition}</span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{activeBook.name}</h3>
                <p className="text-xs text-slate-500">{activeBook.mediumNote}</p>
              </div>
              <span
                className={`self-start px-3 py-1 rounded-full text-[11px] font-bold border ${
                  currentPlan.phaseStatus === 'complete'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-amber-50 border-amber-200 text-amber-800'
                }`}
              >
                {currentPlan.phaseStatus === 'complete'
                  ? lang === 'gu'
                    ? 'Phase 1 · વિગતવાર 22-વિભાગ નોટ્સ સક્રિય'
                    : 'Phase 1 · Full 22-Section Notes Active'
                  : lang === 'gu'
                    ? `Phase ${currentPlan.phase} · અનુક્રમણિકા + વ્યાકરણ સક્રિય`
                    : `Phase ${currentPlan.phase} · Index + Grammar Ready`}
              </span>
            </div>

            <p className="text-xs text-slate-600 bg-[#FAF9F6] border border-stone-200/80 rounded-xl px-3.5 py-2.5">
              {currentPlan.academicNote[lang]}
            </p>

            {/* Chapter Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-stone-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-2.5 pr-3">#</th>
                    <th className="py-2.5 pr-3">{lang === 'gu' ? 'પાઠ / કાવ્યનું નામ' : 'Chapter / Unit'}</th>
                    <th className="py-2.5 pr-3">{lang === 'gu' ? 'પ્રકાર' : 'Type'}</th>
                    <th className="py-2.5 pr-3">{lang === 'gu' ? 'લેખક / કવિ' : 'Author / Poet'}</th>
                    <th className="py-2.5 pr-3">{lang === 'gu' ? 'સત્ર' : 'Term'}</th>
                    <th className="py-2.5 text-right">{lang === 'gu' ? 'નોટ્સ' : 'Notes'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {activeBook.chapters.map((ch) => (
                    <tr key={`${subject}-${ch.chapterNo}-${ch.title}`} className="hover:bg-[#FAF9F6]">
                      <td className="py-2.5 pr-3 font-bold text-[#0F766E] tabular-nums">{ch.chapterNo}</td>
                      <td className="py-2.5 pr-3">
                        <div className="font-bold text-slate-900">{ch.title}</div>
                        {ch.sourceNote && (
                          <div className="text-[10px] text-amber-700 mt-0.5">{ch.sourceNote}</div>
                        )}
                      </td>
                      <td className="py-2.5 pr-3">
                        <span className="px-2 py-0.5 rounded bg-stone-100 text-slate-700 text-[10px] font-bold capitalize">
                          {ch.kind}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 text-slate-600">{ch.authorOrPoet}</td>
                      <td className="py-2.5 pr-3 text-slate-500 whitespace-nowrap">{ch.term ?? 'Annual'}</td>
                      <td className="py-2.5 text-right whitespace-nowrap">
                        {ch.fullNotesId ? (
                          <button
                            type="button"
                            onClick={() => openChapter(ch.fullNotesId!)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-[11px] font-bold cursor-pointer"
                          >
                            {lang === 'gu' ? '22-વિભાગ ખોલો' : 'Open Full Notes'}
                          </button>
                        ) : (
                          <span className="text-[10px] font-semibold text-slate-400">
                            {lang === 'gu' ? 'અનુક્રમણિકા ✓' : 'Indexed'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Grammar & Writing Coverage */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-[#EFF8F6]/70 border border-[#C8DFD9] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-[#0D3B35]">
                    {lang === 'gu' ? 'નિર્ધારિત વ્યાકરણ અભ્યાસક્રમ' : 'Prescribed Grammar Topics'}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setCourseTab('grammar')}
                    className="text-[11px] font-bold text-[#0F766E] hover:underline cursor-pointer"
                  >
                    {lang === 'gu' ? 'શીખો →' : 'Open →'}
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeBook.grammarTopics.map((g) => (
                    <span
                      key={g}
                      className="px-2 py-0.5 rounded-md bg-white border border-teal-200/70 text-[11px] font-medium text-slate-700"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[#FEF6E8]/70 border border-amber-200 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-amber-900">
                    {lang === 'gu' ? 'લેખન કૌશલ્ય (Writing Skills)' : 'Prescribed Writing Formats'}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setCourseTab('writing')}
                    className="text-[11px] font-bold text-amber-700 hover:underline cursor-pointer"
                  >
                    {lang === 'gu' ? 'ફોર્મેટ →' : 'Open →'}
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeBook.writingTopics.map((w) => (
                    <span
                      key={w}
                      className="px-2 py-0.5 rounded-md bg-white border border-amber-200 text-[11px] font-medium text-slate-700"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== TAB 2: 22-SECTION CHAPTER NOTES ===================== */}
      {courseTab === 'chapters' && (
        <div className="space-y-4">
          {/* Chapter Selector Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {GCERT_PHASE1_STD6_CHAPTERS.map((ch) => {
                const active = ch.id === activeChapter.id;
                const done = progress.completedChapters.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setActiveChapterId(ch.id);
                      setShowMcqTestOnly(false);
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F766E] border-[#0F766E] text-white'
                        : 'bg-white border-stone-200 text-slate-700 hover:bg-stone-50'
                    }`}
                  >
                    {done && '✓ '}
                    {ch.subject === 'gujarati' ? 'ગુજ.' : 'Eng.'} Ch {ch.chapterNo}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowMcqTestOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  showMcqTestOnly
                    ? 'bg-amber-500 border-amber-500 text-white'
                    : 'bg-white border-stone-200 text-slate-700 hover:bg-stone-50'
                }`}
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                {showMcqTestOnly
                  ? lang === 'gu' ? 'બધી નોટ્સ જુઓ' : 'View All Notes'
                  : `${activeChapter.mcqs.length} MCQ ટેસ્ટ`}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                {lang === 'gu' ? 'પ્રિન્ટ / PDF' : 'Print / PDF'}
              </button>
            </div>
          </div>

          <article className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-8 shadow-2xs space-y-6">
            {/* Section 1 Header */}
            <div className="border-b border-stone-100 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#0F766E]">
                  <span>{activeChapter.textbookEdition}</span>
                  <span>·</span>
                  <span>{activeChapter.sourceLabel}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {activeChapter.chapterName[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">{activeChapter.authorIntro[lang]}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleComplete(activeChapter.id)}
                className={`no-print self-start px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer whitespace-nowrap ${
                  progress.completedChapters.includes(activeChapter.id)
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-[#FAF9F6] border-stone-200 text-slate-700 hover:bg-stone-100'
                }`}
              >
                {progress.completedChapters.includes(activeChapter.id)
                  ? '✓ પૂર્ણ થયું'
                  : 'પૂર્ણ તરીકે ચિહ્નિત કરો'}
              </button>
            </div>

            {!showMcqTestOnly && (
              <>
                {/* 2 & 3: Objectives + Intro */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#EFF8F6]/60 border border-[#C8DFD9] p-4 space-y-2">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0F766E]">
                      2. {lang === 'gu' ? 'અભ્યાસના ઉદ્દેશો' : 'Learning Objectives'}
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                      {activeChapter.learningObjectives.map((obj, i) => (
                        <li key={i}>{obj[lang]}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-4 space-y-2">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                      3. {lang === 'gu' ? 'પ્રસ્તાવના' : 'Introduction'}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {activeChapter.introduction[lang]}
                    </p>
                  </div>
                </div>

                {/* 4: Detailed Explanation */}
                <section className="space-y-2">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    4. {lang === 'gu' ? 'વિગતવાર સમજૂતી' : 'Detailed Explanation'}
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {activeChapter.detailedExplanation[lang]}
                  </p>
                </section>

                {/* 5: Paragraph / Stanza-wise */}
                <section className="space-y-2.5">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    5. {lang === 'gu' ? 'ફકરાવાર / પંક્તિવાર સમજૂતી' : 'Paragraph / Stanza-wise Explanation'}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeChapter.paragraphWise.map((p, i) => (
                      <div key={i} className="rounded-xl border border-stone-200 p-4 space-y-1.5">
                        <div className="text-xs font-extrabold text-[#0F766E]">{p.label[lang]}</div>
                        <p className="text-xs sm:text-sm text-slate-800">{p.text[lang]}</p>
                        <div className="text-[11px] font-semibold text-amber-800 bg-amber-50 rounded-md px-2 py-1">
                          {p.takeaway[lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 6 & 7: Definitions & Important Facts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <section className="space-y-2">
                    <h4 className="text-sm font-extrabold text-slate-900">
                      6. {lang === 'gu' ? 'મહત્વની વ્યાખ્યાઓ' : 'Important Definitions'}
                    </h4>
                    <div className="space-y-2">
                      {activeChapter.importantDefinitions.map((d, i) => (
                        <div key={i} className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-3 text-xs sm:text-sm">
                          <span className="font-extrabold text-[#0F766E]">{d.term}: </span>
                          <span className="text-slate-700">{d.definition[lang]}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-2">
                    <h4 className="text-sm font-extrabold text-slate-900">
                      7. {lang === 'gu' ? 'મહત્વના તથ્યો' : 'Important Facts'}
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                      {activeChapter.importantFacts.map((f, i) => (
                        <li key={i}>{f[lang]}</li>
                      ))}
                    </ul>
                  </section>
                </div>

                {/* 8: Vocabulary Table */}
                <section className="space-y-2">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    8. {lang === 'gu' ? 'શબ્દાર્થ, સમાનાર્થી અને વિરુદ્ધાર્થી' : 'Vocabulary & Word Meanings'}
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-stone-200">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-[#FAF9F6] border-b border-stone-200 text-[11px] font-bold text-slate-600">
                        <tr>
                          <th className="py-2 px-3">{lang === 'gu' ? 'શબ્દ' : 'Word'}</th>
                          <th className="py-2 px-3">{lang === 'gu' ? 'અર્થ' : 'Meaning'}</th>
                          <th className="py-2 px-3">{lang === 'gu' ? 'સમાનાર્થી' : 'Synonym'}</th>
                          <th className="py-2 px-3">{lang === 'gu' ? 'વિરુદ્ધાર્થી' : 'Antonym'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {activeChapter.vocabulary.map((v, i) => (
                          <tr key={i}>
                            <td className="py-2 px-3 font-bold text-slate-900">{v.word}</td>
                            <td className="py-2 px-3 text-slate-700">{v.meaning}</td>
                            <td className="py-2 px-3 text-emerald-700">{v.synonym ?? '—'}</td>
                            <td className="py-2 px-3 text-rose-700">{v.antonym ?? '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 9, 10, 11, 12 */}
                <section className="space-y-2">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    9. {lang === 'gu' ? 'યાદ રાખવા જેવા મુખ્ય મુદ્દાઓ' : 'Key Takeaways'}
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800 list-disc pl-5">
                    {activeChapter.importantPoints.map((pt, i) => (
                      <li key={i}>{pt[lang]}</li>
                    ))}
                  </ul>
                </section>

                <section className="space-y-2.5">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    10–12. {lang === 'gu' ? 'પાઠ્યપુસ્તક પ્રશ્નોત્તરી, ટૂંકા & વિસ્તૃત ઉત્તરો' : 'Textbook Q&A, Short & Long Answers'}
                  </h4>
                  <div className="space-y-2.5">
                    {[
                      ...activeChapter.textbookQA.map((x) => ({ tag: 'Textbook', ...x })),
                      ...activeChapter.shortAnswers.map((x) => ({ tag: 'Short', ...x })),
                      ...activeChapter.longAnswers.map((x) => ({ tag: 'Long', ...x })),
                    ].map((qa, i) => {
                      const key = `${activeChapter.id}-qa-${i}`;
                      const open = Boolean(showAnswers[key]);
                      return (
                        <div key={key} className="rounded-xl border border-stone-200 p-3.5 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase text-[#0F766E]">{qa.tag} Q{i + 1}</span>
                            <button
                              type="button"
                              onClick={() => toggleAnswer(key)}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                            >
                              {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                              {open ? 'છુપાવો' : 'જવાબ જુઓ'}
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm font-bold text-slate-900">{qa.q[lang]}</p>
                          {open && (
                            <p className="text-xs sm:text-sm text-slate-700 bg-emerald-50/70 border border-emerald-200 rounded-lg p-2.5">
                              {qa.a[lang]}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              </>
            )}

            {/* 13 & 21 & 22: Interactive 25-MCQ Test with Explanations */}
            <section className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base font-extrabold text-slate-900">
                  13. {lang === 'gu'
                    ? `ઇન્ટરેક્ટિવ MCQ પ્રેક્ટિસ ટેસ્ટ (${activeChapter.mcqs.length} પ્રશ્નો)`
                    : `Interactive MCQ Practice Test (${activeChapter.mcqs.length} Questions)`}
                </h4>
                <div className="text-xs font-bold text-[#0F766E] bg-[#EFF8F6] px-3 py-1 rounded-full tabular-nums">
                  {chapterMcqCorrect}/{chapterMcqAnswered} {lang === 'gu' ? 'સાચા' : 'Correct'}
                </div>
              </div>

              <div className="space-y-3">
                {activeChapter.mcqs.map((q, qi) => {
                  const sel = progress.mcqAnswers[q.id];
                  const answered = typeof sel === 'number';
                  const ok = sel === q.correctIndex;
                  return (
                    <div key={q.id} className="rounded-xl border border-stone-200 p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs sm:text-sm font-bold text-slate-900">
                          <span className="text-[#0F766E] mr-1.5">Q{qi + 1}.</span>
                          {q.question[lang]}
                        </p>
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-stone-100 text-slate-500 shrink-0">
                          {q.difficulty}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oi) => {
                          let cls = 'bg-[#FAF9F6] border-stone-200 hover:bg-stone-100 text-slate-800';
                          if (answered) {
                            if (oi === q.correctIndex) {
                              cls = 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold';
                            } else if (oi === sel) {
                              cls = 'bg-rose-50 border-rose-300 text-rose-900';
                            } else {
                              cls = 'bg-white border-stone-200 text-slate-400';
                            }
                          }
                          return (
                            <button
                              key={oi}
                              type="button"
                              onClick={() =>
                                setProgress((prev) => ({
                                  ...prev,
                                  mcqAnswers: { ...prev.mcqAnswers, [q.id]: oi },
                                }))
                              }
                              className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-left text-xs cursor-pointer transition-colors ${cls}`}
                            >
                              <span className="w-5 h-5 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[10px] font-bold shrink-0">
                                {String.fromCharCode(65 + oi)}
                              </span>
                              <span>{opt[lang]}</span>
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className={`rounded-lg p-2.5 text-xs flex items-start gap-2 ${ok ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                          {ok ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          )}
                          <span>{q.explanation[lang]}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {!showMcqTestOnly && (
              <>
                {/* 14–16: True/False, Fill Blanks, Match */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
                  <div className="rounded-xl border border-stone-200 p-4 space-y-2">
                    <h5 className="text-xs font-extrabold text-[#0F766E]">14. True / False (ખરા-ખોટા)</h5>
                    {activeChapter.trueFalse.map((tf, i) => (
                      <div key={i} className="text-xs border-t border-stone-100 pt-2 space-y-1">
                        <p className="font-semibold text-slate-800">{tf.statement[lang]}</p>
                        <p className="text-emerald-700 font-bold">
                          {tf.isTrue ? '✓ True (સાચું)' : '✗ False (ખોટું)'} — <span className="font-normal text-slate-600">{tf.explanation[lang]}</span>
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-stone-200 p-4 space-y-2">
                    <h5 className="text-xs font-extrabold text-[#0F766E]">15. Fill in the Blanks (ખાલી જગ્યા)</h5>
                    {activeChapter.fillBlanks.map((fb, i) => (
                      <div key={i} className="text-xs border-t border-stone-100 pt-2 space-y-1">
                        <p className="font-semibold text-slate-800">{fb.sentence[lang]}</p>
                        <p className="text-[#0F766E] font-bold">Ans: {fb.answer}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-stone-200 p-4 space-y-2">
                    <h5 className="text-xs font-extrabold text-[#0F766E]">16. Match the Following (જોડકાં)</h5>
                    {activeChapter.matchFollowing.map((m, i) => (
                      <div key={i} className="flex items-center justify-between text-xs border-t border-stone-100 pt-2 gap-2">
                        <span className="font-bold text-slate-800">{m.left}</span>
                        <span className="text-slate-400">↔</span>
                        <span className="font-semibold text-emerald-700 text-right">{m.right}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 17–20: Comprehension, Exam Qs, PYQ Honesty, Fast Revision */}
                <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-4 space-y-2">
                  <h5 className="text-xs font-extrabold text-slate-900">17. {lang === 'gu' ? 'અર્થગ્રહણ (Comprehension)' : 'Comprehension'}</h5>
                  <p className="text-xs sm:text-sm italic text-slate-700">{activeChapter.comprehension.passage[lang]}</p>
                  {activeChapter.comprehension.questions.map((cq, i) => (
                    <div key={i} className="text-xs text-slate-800">
                      <strong>Q: {cq.q[lang]}</strong> → {cq.a[lang]}
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 space-y-2">
                  <h5 className="text-xs font-extrabold text-amber-900">19. PYQ & Authenticity Note</h5>
                  <p className="text-xs text-amber-900/90 leading-relaxed">{activeChapter.pyqStatus[lang]}</p>
                </div>

                <div className="rounded-xl bg-[#EFF8F6] border border-[#C8DFD9] p-4 space-y-1.5">
                  <h5 className="text-xs font-extrabold text-[#0D3B35]">20. {lang === 'gu' ? 'ફાસ્ટ રિવિઝન નોટ્સ' : 'Fast Revision Notes'}</h5>
                  <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-800">
                    {activeChapter.fastRevisionNotes.map((r, i) => (
                      <li key={i}>{r[lang]}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </article>
        </div>
      )}

      {/* ===================== TAB 3: GRAMMAR COURSE ===================== */}
      {courseTab === 'grammar' && (
        <div className="space-y-4">
          {grammarLessons.map((g) => (
            <article key={g.id} className="bg-white rounded-2xl border border-stone-200 p-5 shadow-2xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#0F766E] text-white text-[11px] font-bold flex items-center justify-center">
                    {g.orderNo}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">{g.title[lang]}</h3>
                </div>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-stone-100 text-slate-600">
                  Std {g.standards[0]}–{g.standards[g.standards.length - 1]} · {g.level}
                </span>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-[#0D3B35] bg-[#EFF8F6]/70 border border-[#C8DFD9] rounded-xl p-3">
                {g.ruleSummary[lang]}
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{g.explanation[lang]}</p>

              {g.table && (
                <div className="overflow-x-auto rounded-xl border border-stone-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF9F6] border-b border-stone-200 font-bold text-slate-600">
                      <tr>
                        {g.table.headers.map((h) => (
                          <th key={h} className="py-2 px-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {g.table.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td key={ci} className="py-2 px-3 text-slate-800">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3">
                  <span className="font-extrabold text-amber-800">💡 {lang === 'gu' ? 'મેમરી ટ્રિક: ' : 'Memory Trick: '}</span>
                  <span className="text-slate-800">{g.memoryTrick[lang]}</span>
                </div>
                <div className="rounded-xl bg-rose-50/60 border border-rose-200 p-3">
                  <span className="font-extrabold text-rose-800">⚠ {lang === 'gu' ? 'સામાન્ય ભૂલ: ' : 'Common Mistake: '}</span>
                  <span className="text-slate-800">{g.commonMistake[lang]}</span>
                </div>
              </div>

              {g.practice.map((pq, pi) => {
                const key = `${g.id}-p${pi}`;
                const sel = progress.grammarAnswers[key];
                const answered = typeof sel === 'number';
                return (
                  <div key={key} className="border-t border-stone-100 pt-3 space-y-2">
                    <p className="text-xs sm:text-sm font-bold text-slate-900">Quick Check: {pq.question}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {pq.options.map((opt, oi) => {
                        let cls = 'bg-[#FAF9F6] border-stone-200 hover:bg-stone-100 text-slate-800';
                        if (answered) {
                          if (oi === pq.correctIndex) cls = 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold';
                          else if (oi === sel) cls = 'bg-rose-50 border-rose-300 text-rose-900';
                        }
                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() =>
                              setProgress((prev) => ({
                                ...prev,
                                grammarAnswers: { ...prev.grammarAnswers, [key]: oi },
                              }))
                            }
                            className={`px-3 py-1.5 rounded-lg border text-left text-xs cursor-pointer ${cls}`}
                          >
                            {String.fromCharCode(65 + oi)}. {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-emerald-800 bg-emerald-50 rounded-md px-2.5 py-1.5">{pq.explanation}</p>
                    )}
                  </div>
                );
              })}
            </article>
          ))}
        </div>
      )}

      {/* ===================== TAB 4: WRITING SKILLS ===================== */}
      {courseTab === 'writing' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {writingGuides.map((w) => (
            <article key={w.id} className="bg-white rounded-2xl border border-stone-200 p-5 shadow-2xs space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-extrabold text-slate-900">{w.title[lang]}</h3>
                <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold whitespace-nowrap">
                  {w.marksRange}
                </span>
              </div>
              <p className="text-xs text-slate-600">{w.purpose[lang]}</p>
              <div className="space-y-1 text-xs text-slate-800">
                {w.structureSteps.map((s, i) => (
                  <p key={i}>{s[lang]}</p>
                ))}
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs bg-[#FAF9F6] border border-stone-200 rounded-xl p-3 text-slate-800 leading-relaxed">
                {w.sampleTemplate}
              </pre>
              <ul className="list-disc pl-4 space-y-1 text-[11px] text-[#0F766E] font-medium">
                {w.scoringTips.map((tip, i) => (
                  <li key={i}>{tip[lang]}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}

      {/* ===================== TAB 5: MODEL PAPERS A–G ===================== */}
      {courseTab === 'papers' && (
        <div className="space-y-4">
          {GCERT_MODEL_PAPERS.map((paper) => {
            const open = Boolean(showAnswers[paper.id]);
            return (
              <article key={paper.id} className="bg-white rounded-2xl border border-stone-200 p-5 shadow-2xs space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="px-2 py-0.5 rounded bg-[#0F766E] text-white">{paper.patternLabel[lang]}</span>
                      <span className="text-slate-500">Std {paper.standard} · {paper.subject === 'gujarati' ? 'ગુજરાતી' : 'English'}</span>
                      <span className="text-amber-700">{paper.totalMarks} Marks · {paper.durationMinutes} min</span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">{paper.title[lang]}</h3>
                    <p className="text-xs text-slate-600">{paper.syllabusCoverage[lang]}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleAnswer(paper.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF8F6] text-[#0F766E] text-xs font-bold cursor-pointer"
                  >
                    {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {open ? 'ઉકેલ છુપાવો' : 'જવાબ & ઉકેલ જુઓ'}
                  </button>
                </div>

                <p className="text-[11px] bg-amber-50/75 border border-amber-200 rounded-lg px-3 py-1.5 text-amber-900 font-medium">
                  {paper.disclaimer[lang]}
                </p>

                {paper.sections.map((sec, si) => (
                  <div key={si} className="space-y-2 pt-1">
                    <h4 className="text-xs font-extrabold text-slate-800">{sec.heading[lang]}</h4>
                    {sec.questions.map((q) => (
                      <div key={q.number} className="rounded-xl border border-stone-100 bg-[#FAF9F6] p-3 text-xs space-y-1">
                        <div className="flex justify-between gap-2 font-bold text-slate-900">
                          <span>Q{q.number}. {q.prompt[lang]}</span>
                          <span className="text-[#0F766E] shrink-0">[{q.marks}]</span>
                        </div>
                        {q.options && (
                          <div className="flex flex-wrap gap-3 text-slate-600 pt-0.5">
                            {q.options.map((opt, oi) => (
                              <span key={oi}>{String.fromCharCode(65 + oi)}. {opt}</span>
                            ))}
                          </div>
                        )}
                        {open && (
                          <div className="pt-1.5 text-emerald-800 border-t border-stone-200/80">
                            <strong>Ans: {q.answerKey}</strong> — {q.solution[lang]}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </article>
            );
          })}
        </div>
      )}

      {/* ===================== TAB 6: FAST REVISION & PROGRESS ===================== */}
      {courseTab === 'revision' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-2xs flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-slate-900">
                {lang === 'gu' ? 'લાઇવ અભ્યાસ પ્રગતિ અને ફાસ્ટ રિવિઝન' : 'Live Study Progress & Fast Revision'}
              </h3>
              <p className="text-xs text-slate-600">
                {lang === 'gu'
                  ? `Phase 1 (ધોરણ 6): ${progress.completedChapters.length}/${GCERT_PHASE1_STD6_CHAPTERS.length} પ્રકરણો પૂર્ણ · ${totalCorrect}/${totalAnswered} MCQs સાચા (${overallAccuracy}%)`
                  : `Phase 1 (Std 6): ${progress.completedChapters.length}/${GCERT_PHASE1_STD6_CHAPTERS.length} chapters done · ${totalCorrect}/${totalAnswered} MCQs correct (${overallAccuracy}%)`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setProgress({ mcqAnswers: {}, grammarAnswers: {}, completedChapters: [] })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-bold text-slate-600 hover:bg-stone-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {lang === 'gu' ? 'પ્રગતિ રીસેટ કરો' : 'Reset Progress'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GCERT_PHASE1_STD6_CHAPTERS.map((ch) => (
              <div key={ch.id} className="bg-white rounded-2xl border border-stone-200 p-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#0F766E]">
                    Std {ch.standard} · {ch.subject === 'gujarati' ? 'ગુજરાતી' : 'English'}
                  </span>
                  <button
                    type="button"
                    onClick={() => openChapter(ch.id)}
                    className="text-xs font-bold text-amber-700 hover:underline cursor-pointer"
                  >
                    {lang === 'gu' ? 'પૂરાં નોટ્સ →' : 'Full Notes →'}
                  </button>
                </div>
                <h4 className="text-sm font-extrabold text-slate-900">{ch.chapterName[lang]}</h4>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700">
                  {ch.fastRevisionNotes.map((r, i) => (
                    <li key={i}>{r[lang]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
