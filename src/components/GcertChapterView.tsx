import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Printer,
  RotateCcw,
  Sparkles,
  Star,
  Type,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { BoardChapter, BoardStandard, BoardStream, BoardSubject } from '../types/gshseb';
import { Language } from '../types/portal';
import { AttachmentGallery } from './AttachmentGallery';
import { LockedContentCard } from './LockedContentCard';

type ChapterTab =
  | 'overview'
  | 'notes'
  | 'textbook'
  | 'important'
  | 'mcqs'
  | 'short'
  | 'long'
  | 'test'
  | 'revision';

const THEME_STYLES = {
  formula: { bg: 'bg-teal-50/80', border: 'border-teal-200', tag: 'text-teal-800', gu: 'સૂત્ર બેંક', en: 'Formula' },
  concept: { bg: 'bg-emerald-50/70', border: 'border-emerald-200', tag: 'text-emerald-700', gu: 'ખ્યાલ નકશો', en: 'Concept' },
  timeline: { bg: 'bg-amber-50/70', border: 'border-amber-200', tag: 'text-amber-700', gu: 'ટાઇમલાઇન', en: 'Timeline' },
  trap: { bg: 'bg-rose-50/70', border: 'border-rose-200', tag: 'text-rose-700', gu: 'બોર્ડ ટ્રેપ', en: 'Board Trap' },
  oneliner: { bg: 'bg-sky-50/70', border: 'border-sky-200', tag: 'text-sky-700', gu: 'વન-લાઇનર', en: 'One-Liner' },
};

interface GcertChapterViewProps {
  chapter: BoardChapter;
  subject?: BoardSubject;
  lang: Language;
  isCompleted: boolean;
  isBookmarked: boolean;
  mcqAnswers: Record<string, number>;
  onBack: () => void;
  onOpenPdf: () => void;
  onToggleComplete: (chapterId: string) => void;
  onToggleBookmark: (chapterId: string) => void;
  onRecordMcq: (
    q: {
      id: string;
      correctIndex: number;
      subjectId: string;
      standard: BoardStandard;
      stream: BoardStream;
      chapterId: string;
    },
    optionIndex: number,
  ) => void;
  canAccessFull?: boolean;
  isSignedIn?: boolean;
  onViewPlans?: () => void;
  onOpenSignIn?: () => void;
}

export function GcertChapterView({
  chapter,
  subject,
  lang,
  isCompleted,
  isBookmarked,
  mcqAnswers,
  onBack,
  onOpenPdf,
  onToggleComplete,
  onToggleBookmark,
  onRecordMcq,
  canAccessFull = true,
  isSignedIn = false,
  onViewPlans,
  onOpenSignIn,
}: GcertChapterViewProps) {
  const [activeTab, setActiveTab] = useState<ChapterTab>('overview');
  const [readingMode, setReadingMode] = useState(false);
  const [revealedAns, setRevealedAns] = useState<Record<string, boolean>>({});
  const [testAnswers, setTestAnswers] = useState<Record<string, number>>({});
  const [testSubmitted, setTestSubmitted] = useState(false);

  const shortQs = chapter.theoryQuestions.filter((t) => t.marks <= 2);
  const longQs = chapter.theoryQuestions.filter((t) => t.marks >= 3);

  const tabs: { id: ChapterTab; label: string; icon: typeof BookOpen }[] = [
    { id: 'overview', label: lang === 'gu' ? 'સારાંશ' : 'Overview', icon: BookOpen },
    { id: 'notes', label: lang === 'gu' ? 'વિગતવાર નોટ્સ' : 'Detailed Notes', icon: FileText },
    { id: 'textbook', label: lang === 'gu' ? 'સ્વાધ્યાય પ્રશ્નો' : 'Textbook Q&A', icon: ListChecks },
    { id: 'important', label: lang === 'gu' ? 'IMP પ્રશ્નો' : 'Important Qs', icon: Star },
    { id: 'mcqs', label: lang === 'gu' ? `MCQ પ્રેક્ટિસ (${chapter.mcqs.length})` : `MCQs (${chapter.mcqs.length})`, icon: ClipboardCheck },
    { id: 'short', label: lang === 'gu' ? `ટૂંકા પ્રશ્નો (${shortQs.length})` : `Short Qs (${shortQs.length})`, icon: HelpCircle },
    { id: 'long', label: lang === 'gu' ? `વિસ્તૃત પ્રશ્નો (${longQs.length})` : `Long Qs (${longQs.length})`, icon: FileText },
    { id: 'test', label: lang === 'gu' ? 'પ્રકરણ ટેસ્ટ' : 'Chapter Test', icon: CheckCircle2 },
    { id: 'revision', label: lang === 'gu' ? 'રિવિઝન નોટ્સ' : 'Revision Notes', icon: Lightbulb },
  ];

  const testCorrect = chapter.mcqs.filter((q) => testAnswers[q.id] === q.correctIndex).length;
  const testAttempted = chapter.mcqs.filter((q) => typeof testAnswers[q.id] === 'number').length;

  const renderTheoryList = (list: typeof chapter.theoryQuestions) => {
    if (list.length === 0) {
      return (
        <div className="rounded-xl bg-[#FAF8F4] border border-stone-200 p-6 text-center text-xs text-slate-600">
          {lang === 'gu'
            ? 'આ વિભાગના પ્રશ્નો “સ્વાધ્યાય પ્રશ્નો” ટેબમાં ઉપલબ્ધ છે.'
            : 'Questions for this category are covered under the Textbook Q&A tab.'}
        </div>
      );
    }
    return (
      <div className="space-y-3">
        {list.map((tq, idx) => {
          const open = Boolean(revealedAns[tq.id]);
          return (
            <div key={tq.id} className="rounded-xl border border-stone-200 p-4 space-y-2.5 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-extrabold text-[#0F766E]">
                  Q{idx + 1} · {tq.marks} {lang === 'gu' ? 'ગુણ' : 'Marks'}
                </span>
                {tq.pyqTag && (
                  <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 text-[10px] font-bold">
                    {tq.pyqTag}
                  </span>
                )}
              </div>
              <p className={`font-bold text-slate-900 ${readingMode ? 'text-base sm:text-lg' : 'text-sm'}`}>
                {tq.question[lang]}
              </p>
              <button
                type="button"
                onClick={() => setRevealedAns((prev) => ({ ...prev, [tq.id]: !prev[tq.id] }))}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
              >
                {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>
                  {open
                    ? lang === 'gu'
                      ? 'ઉત્તર છુપાવો'
                      : 'Hide Answer'
                    : lang === 'gu'
                      ? 'મોડેલ ઉત્તર જુઓ'
                      : 'Show Model Answer'}
                </span>
              </button>
              {open && (
                <div className={`rounded-lg bg-emerald-50/75 border border-emerald-200 p-3 text-slate-800 whitespace-pre-line leading-relaxed ${readingMode ? 'text-base' : 'text-sm'}`}>
                  {tq.answer[lang]}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className={`mx-auto px-4 lg:px-6 py-6 space-y-5 ${readingMode ? 'max-w-[820px]' : 'max-w-[1120px]'}`}>
      {/* Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>
            {lang === 'gu'
              ? `ધોરણ ${chapter.standard} પ્રકરણો પર પાછા જાઓ`
              : `Back to Std ${chapter.standard} Chapters`}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setReadingMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
              readingMode
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-white border-stone-200 text-slate-700 hover:bg-stone-50'
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            <span>{lang === 'gu' ? 'રીડિંગ મોડ' : 'Reading Mode'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(chapter.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
              isBookmarked
                ? 'bg-teal-50 border-teal-300 text-[#0F766E]'
                : 'bg-white border-stone-200 text-slate-700 hover:bg-stone-50'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#0F766E]' : ''}`} />
            <span>{isBookmarked ? (lang === 'gu' ? 'બુકમાર્ક કરેલ' : 'Bookmarked') : (lang === 'gu' ? 'બુકમાર્ક' : 'Bookmark')}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(chapter.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
              isCompleted
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white border-stone-200 text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              {isCompleted
                ? lang === 'gu'
                  ? 'પૂર્ણ થયું'
                  : 'Completed'
                : lang === 'gu'
                  ? 'પૂર્ણ માર્ક કરો'
                  : 'Mark Complete'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenPdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold shadow-xs cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>PDF</span>
          </button>
        </div>
      </div>

      <article className="bg-white rounded-2xl border border-stone-200/85 p-5 sm:p-8 shadow-2xs space-y-5">
        {/* Breadcrumb & Title */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0F766E]">
            <span>
              {chapter.isAllStandards
                ? lang === 'gu'
                  ? `GCERT · બધા ધોરણ (6–12) · પ્રકરણ ${chapter.chapterNo}`
                  : `GCERT · All Standards (6–12) · Chapter ${chapter.chapterNo}`
                : chapter.isNotSelected
                  ? lang === 'gu'
                    ? `GCERT · પ્રકરણ ${chapter.chapterNo}`
                    : `GCERT · Chapter ${chapter.chapterNo}`
                  : lang === 'gu'
                    ? `GCERT · ધોરણ ${chapter.standard} · પ્રકરણ ${chapter.chapterNo}`
                    : `GCERT · Std ${chapter.standard} · Chapter ${chapter.chapterNo}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {subject?.name[lang] ??
                (chapter.subjectId === 'all'
                  ? lang === 'gu'
                    ? 'બધા વિષય'
                    : 'All Subjects'
                  : chapter.subjectId === 'not_selected'
                    ? lang === 'gu'
                      ? 'સામાન્ય'
                      : 'General'
                    : chapter.subjectId)}
            </span>
            {chapter.isImp && (
              <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 text-[10px] font-extrabold">
                BOARD IMP
              </span>
            )}
            {chapter.studyModeLabel && (
              <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold">
                {chapter.studyModeLabel[lang]}
              </span>
            )}
            {chapter.textbookEdition && (
              <span className="text-[11px] font-semibold text-slate-500">
                ({chapter.textbookEdition})
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-[28px] font-extrabold text-slate-900 leading-snug">
            {chapter.title[lang]}
          </h1>
        </div>

        {!canAccessFull ? (
          <LockedContentCard
            lang={lang}
            title={chapter.title[lang]}
            previewSummary={chapter.quickBrief[lang]}
            mcqCount={chapter.mcqs.length}
            attachmentCount={chapter.attachments?.length ?? 0}
            isSignedIn={isSignedIn}
            onViewPlans={() => onViewPlans?.()}
            onOpenSignIn={() => onOpenSignIn?.()}
          />
        ) : (
          <>
        {/* 9 Chapter Tabs */}
        <div
          role="tablist"
          aria-label="Chapter content sections"
          className="no-print flex flex-wrap gap-1.5 border-y border-stone-100 py-3"
        >
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F766E] border-[#0F766E] text-white'
                    : 'bg-[#FAF8F4] border-stone-200 text-slate-700 hover:bg-stone-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-5">
            <section className="rounded-xl bg-[#EEF7F5] border-l-4 border-[#0F766E] p-4 space-y-1">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                {lang === 'gu' ? 'ટૂંકમાં સારાંશ (Overview)' : 'Chapter Overview'}
              </p>
              <p className={`text-slate-800 leading-relaxed font-medium ${readingMode ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]'}`}>
                {chapter.quickBrief[lang]}
              </p>
            </section>

            <AttachmentGallery attachments={chapter.attachments} lang={lang} />

            <section className="space-y-2.5">
              <h2 className="text-lg font-extrabold text-slate-900">
                {lang === 'gu' ? 'મુખ્ય ખ્યાલો અને સૂત્રો' : 'Key Concepts & Formulas'}
              </h2>
              <dl className="divide-y divide-slate-100 border border-stone-200 rounded-xl overflow-hidden">
                {chapter.keyConcepts.map((kc, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-4 py-3 bg-white">
                    <dt className="text-xs font-extrabold text-slate-700">{kc.term[lang]}</dt>
                    <dd className={`text-slate-800 font-medium ${readingMode ? 'text-base' : 'text-sm'}`}>{kc.detail[lang]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        )}

        {/* 2. DETAILED NOTES */}
        {activeTab === 'notes' && (
          <div className="space-y-5">
            {chapter.theorySections.map((sec, idx) => (
              <section key={idx} className="space-y-2.5">
                <h2 className="text-lg font-extrabold text-slate-900">{sec.heading[lang]}</h2>
                <p className={`text-slate-700 leading-relaxed ${readingMode ? 'text-base sm:text-lg' : 'text-[15px]'}`}>
                  {sec.body[lang]}
                </p>
                {sec.bullets && (
                  <ul className={`list-disc pl-5 space-y-1.5 text-slate-700 leading-relaxed ${readingMode ? 'text-base' : 'text-sm'}`}>
                    {sec.bullets.map((b, bi) => (
                      <li key={bi}>{b[lang]}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        )}

        {/* 3. TEXTBOOK Q&A */}
        {activeTab === 'textbook' && renderTheoryList(chapter.theoryQuestions)}

        {/* 4. IMPORTANT QUESTIONS */}
        {activeTab === 'important' && (
          <div className="space-y-4">
            <section className="rounded-xl bg-[#FAF8F4] border border-stone-200 p-4 space-y-2.5">
              <h2 className="text-sm font-extrabold text-slate-900">
                {lang === 'gu' ? 'પરીક્ષા માટે અતિ મહત્વના મુદ્દા (Board IMP)' : 'Exam-Critical IMP Points'}
              </h2>
              <ol className={`space-y-2 text-slate-800 ${readingMode ? 'text-base' : 'text-sm'}`}>
                {chapter.impPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#0F766E] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{pt[lang]}</span>
                  </li>
                ))}
              </ol>
            </section>
            {renderTheoryList(chapter.theoryQuestions)}
          </div>
        )}

        {/* 5. MCQ PRACTICE (Instant Feedback) */}
        {activeTab === 'mcqs' && (
          <div className="space-y-3">
            {chapter.mcqs.map((q, qi) => {
              const sel = mcqAnswers[q.id];
              const answered = typeof sel === 'number';
              const ok = sel === q.correctIndex;
              return (
                <div key={q.id} className="rounded-xl border border-stone-200 p-4 space-y-3">
                  <p className={`font-bold text-slate-900 ${readingMode ? 'text-base' : 'text-sm'}`}>
                    <span className="text-[#0F766E] mr-1.5">Q{qi + 1}.</span>
                    {q.question[lang]}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => {
                      let cls = 'bg-[#FAF8F4] border-stone-200 hover:bg-stone-100 text-slate-800';
                      if (answered) {
                        if (oi === q.correctIndex) cls = 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold';
                        else if (oi === sel) cls = 'bg-rose-50 border-rose-300 text-rose-900';
                        else cls = 'bg-white border-stone-200 text-slate-500';
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          onClick={() =>
                            onRecordMcq(
                              {
                                id: q.id,
                                correctIndex: q.correctIndex,
                                subjectId: chapter.subjectId,
                                standard: chapter.standard,
                                stream: chapter.stream,
                                chapterId: chapter.id,
                              },
                              oi,
                            )
                          }
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left text-xs sm:text-sm cursor-pointer transition-colors ${cls}`}
                        >
                          <span className="w-6 h-6 rounded-full bg-white border border-slate-300 flex items-center justify-center text-xs font-bold shrink-0">
                            {String.fromCharCode(65 + oi)}
                          </span>
                          <span>{opt[lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className={`rounded-lg p-2.5 text-xs flex items-start gap-2 ${ok ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                      {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
                      <span>{q.explanation[lang]}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* 6. SHORT ANSWER */}
        {activeTab === 'short' && renderTheoryList(shortQs)}

        {/* 7. LONG ANSWER */}
        {activeTab === 'long' && renderTheoryList(longQs)}

        {/* 8. CHAPTER TEST (Exam Mode — hides answers until submitted) */}
        {activeTab === 'test' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-amber-50/70 border border-amber-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-amber-900">
                {testSubmitted
                  ? lang === 'gu'
                    ? `પરિણામ: ${testCorrect}/${chapter.mcqs.length} (${chapter.mcqs.length ? Math.round((testCorrect / chapter.mcqs.length) * 100) : 0}%)`
                    : `Result: ${testCorrect}/${chapter.mcqs.length} (${chapter.mcqs.length ? Math.round((testCorrect / chapter.mcqs.length) * 100) : 0}%)`
                  : lang === 'gu'
                    ? `પરીક્ષા મોડ: સબમિટ કર્યા પછી જ જવાબ દેખાશે (${testAttempted}/${chapter.mcqs.length})`
                    : `Exam Mode: Answers hidden until submission (${testAttempted}/${chapter.mcqs.length})`}
              </span>
              {testSubmitted ? (
                <button
                  type="button"
                  onClick={() => {
                    setTestAnswers({});
                    setTestSubmitted(false);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-900 font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'ફરીથી આપો' : 'Retake'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setTestSubmitted(true)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white font-bold cursor-pointer"
                >
                  {lang === 'gu' ? 'ટેસ્ટ સબમિટ કરો' : 'Submit Test'}
                </button>
              )}
            </div>

            {chapter.mcqs.map((q, qi) => {
              const sel = testAnswers[q.id];
              return (
                <div key={q.id} className="rounded-xl border border-stone-200 p-4 space-y-3">
                  <p className="text-sm font-bold text-slate-900">
                    <span className="text-[#0F766E] mr-1.5">Q{qi + 1}.</span>
                    {q.question[lang]}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => {
                      let cls = 'bg-[#FAF8F4] border-stone-200 text-slate-800 hover:bg-stone-100';
                      if (!testSubmitted && sel === oi) {
                        cls = 'bg-teal-50 border-[#0F766E] text-teal-900 font-semibold';
                      } else if (testSubmitted) {
                        if (oi === q.correctIndex) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                        else if (oi === sel) cls = 'bg-rose-50 border-rose-300 text-rose-900';
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          disabled={testSubmitted}
                          onClick={() => setTestAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left text-xs sm:text-sm cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span className="w-6 h-6 rounded-full bg-white border border-slate-300 flex items-center justify-center text-xs font-bold shrink-0">
                            {String.fromCharCode(65 + oi)}
                          </span>
                          <span>{opt[lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                  {testSubmitted && (
                    <div className="rounded-lg bg-slate-50 border border-stone-200 p-2.5 text-xs text-slate-700">
                      {q.explanation[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* 9. REVISION NOTES */}
        {activeTab === 'revision' && (
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900 inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              {lang === 'gu' ? 'છેલ્લી ઘડીનું રિવિઝન (Quick Revision)' : 'Last-Minute Revision Cards'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {chapter.themeNotes.map((tn) => {
                const st = THEME_STYLES[tn.theme];
                return (
                  <div key={tn.id} className={`rounded-xl border ${st.border} ${st.bg} p-4 space-y-1.5`}>
                    <div className={`text-[10px] font-extrabold uppercase tracking-wider ${st.tag}`}>
                      {st[lang]}
                    </div>
                    <div className="text-sm font-bold text-slate-900">{tn.title[lang]}</div>
                    {tn.highlight && (
                      <div className="font-mono text-xs font-bold text-[#0F766E] bg-white border border-teal-200 rounded-md px-2.5 py-1 inline-block">
                        {tn.highlight}
                      </div>
                    )}
                    <p className="text-xs text-slate-700 leading-relaxed">{tn.body[lang]}</p>
                  </div>
                );
              })}
            </div>
            <div className="rounded-xl bg-[#EEF7F5] border border-teal-200 p-4 space-y-1.5">
              <div className="text-xs font-extrabold text-[#0F766E]">
                {lang === 'gu' ? 'ઝડપી સાર' : 'One-Minute Summary'}
              </div>
              <p className="text-sm text-slate-800">{chapter.quickBrief[lang]}</p>
            </div>
          </div>
        )}
          </>
        )}
      </article>
    </div>
  );
}
