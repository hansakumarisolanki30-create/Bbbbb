import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BoardStandard,
  BoardStream,
  DifficultyLevel,
  GcertTestConfig,
  GcertTestResult,
} from '../types/gshseb';
import { Language } from '../types/portal';
import { calculateTestResult, TestableMcq } from '../utils/gcertEngine';

interface GcertTestEngineProps {
  lang: Language;
  standard: BoardStandard;
  stream: BoardStream;
  subjectId: string;
  subjectName: string;
  questionPool: TestableMcq[];
  onSaveResult: (result: GcertTestResult) => void;
}

function formatTimer(seconds: number): string {
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function GcertTestEngine({
  lang,
  standard,
  stream,
  subjectId,
  subjectName,
  questionPool,
  onSaveResult,
}: GcertTestEngineProps) {
  const [stage, setStage] = useState<'setup' | 'active' | 'result'>('setup');
  const [mode, setMode] = useState<'practice' | 'exam'>('exam');
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [marksPerQuestion, setMarksPerQuestion] = useState(1);
  const [negativeMark, setNegativeMark] = useState(0);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('mixed');
  const [requestedCount, setRequestedCount] = useState(10);

  const [sessionQuestions, setSessionQuestions] = useState<TestableMcq[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [remainingSec, setRemainingSec] = useState(900);
  const [result, setResult] = useState<GcertTestResult | null>(null);
  const startedAtRef = useRef<number>(0);

  const filteredPool = useMemo(() => {
    if (difficulty === 'mixed') return questionPool;
    const exact = questionPool.filter((q) => (q.difficulty ?? 'medium') === difficulty);
    return exact.length > 0 ? exact : questionPool;
  }, [questionPool, difficulty]);

  const maxCount = Math.max(1, filteredPool.length);

  const handleSubmitRef = useRef<() => void>(() => {});

  const handleSubmit = () => {
    if (sessionQuestions.length === 0) return;
    const elapsed = Math.round((Date.now() - startedAtRef.current) / 1000);
    const config: GcertTestConfig = {
      title: `Std ${standard} ${subjectName} (${mode === 'exam' ? 'Exam' : 'Practice'})`,
      mode,
      marksPerQuestion,
      negativeMark,
      durationMinutes,
      questionCount: sessionQuestions.length,
      difficulty,
    };
    const res = calculateTestResult(sessionQuestions, answers, config, {
      standard,
      stream,
      subjectId,
      timeTakenSec: elapsed,
    });
    setResult(res);
    setStage('result');
    onSaveResult(res);
  };

  handleSubmitRef.current = handleSubmit;

  useEffect(() => {
    if (stage !== 'active') return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleSubmitRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage]);

  const startTest = () => {
    if (filteredPool.length === 0) return;
    const count = Math.min(Math.max(1, requestedCount), filteredPool.length);
    const chosen = [...filteredPool].slice(0, count);
    setSessionQuestions(chosen);
    setCurrentIdx(0);
    setAnswers({});
    setMarked({});
    setResult(null);
    setRemainingSec(Math.max(1, durationMinutes) * 60);
    startedAtRef.current = Date.now();
    setStage('active');
  };

  if (stage === 'setup') {
    return (
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-2xs space-y-5">
        <div className="space-y-1">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
            {lang === 'gu' ? 'BharatGyanPath મોક ટેસ્ટ એન્જિન' : 'BharatGyanPath MCQ Test Engine'}
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            {lang === 'gu'
              ? `ધો. ${standard} · ${subjectName} — કસ્ટમ ટેસ્ટ બનાવો`
              : `Std ${standard} · ${subjectName} — Configure Test`}
          </h2>
          <p className="text-xs text-slate-600">
            {lang === 'gu'
              ? 'પરીક્ષા મોડમાં સબમિટ કર્યા પહેલા જવાબ છુપાયેલા રહે છે. Mark for Review, ટાઇમર અને પ્રકરણ-વાર રિપોર્ટ ઉપલબ્ધ.'
              : 'Exam Mode hides answers until submit. Includes countdown timer, Mark for Review, question palette, and chapter breakdown.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <label className="space-y-1.5 text-xs font-bold text-slate-700">
            <span>{lang === 'gu' ? 'ટેસ્ટ મોડ' : 'Test Mode'}</span>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as 'practice' | 'exam')}
              className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2.5 text-xs font-semibold text-slate-900"
            >
              <option value="exam">{lang === 'gu' ? 'પરીક્ષા મોડ (અંતે જવાબ)' : 'Exam Mode (Answers on Submit)'}</option>
              <option value="practice">{lang === 'gu' ? 'પ્રેક્ટિસ મોડ (તરત જવાબ)' : 'Practice Mode (Instant Feedback)'}</option>
            </select>
          </label>

          <label className="space-y-1.5 text-xs font-bold text-slate-700">
            <span>{lang === 'gu' ? `પ્રશ્નોની સંખ્યા (મહત્તમ ${maxCount})` : `Question Count (max ${maxCount})`}</span>
            <input
              type="number"
              min={1}
              max={maxCount}
              value={Math.min(requestedCount, maxCount)}
              onChange={(e) => setRequestedCount(Number(e.target.value) || 1)}
              className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2.5 text-xs font-semibold text-slate-900"
            />
          </label>

          <label className="space-y-1.5 text-xs font-bold text-slate-700">
            <span>{lang === 'gu' ? 'સમય મર્યાદા (મિનિટ)' : 'Duration (Minutes)'}</span>
            <input
              type="number"
              min={1}
              max={180}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value) || 5)}
              className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2.5 text-xs font-semibold text-slate-900"
            />
          </label>

          <label className="space-y-1.5 text-xs font-bold text-slate-700">
            <span>{lang === 'gu' ? 'પ્રશ્ન દીઠ ગુણ' : 'Marks per Question'}</span>
            <select
              value={marksPerQuestion}
              onChange={(e) => setMarksPerQuestion(Number(e.target.value))}
              className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2.5 text-xs font-semibold text-slate-900"
            >
              <option value={1}>1 Mark</option>
              <option value={2}>2 Marks</option>
              <option value={4}>4 Marks</option>
            </select>
          </label>

          <label className="space-y-1.5 text-xs font-bold text-slate-700">
            <span>{lang === 'gu' ? 'નેગેટિવ માર્કિંગ' : 'Negative Marking'}</span>
            <select
              value={negativeMark}
              onChange={(e) => setNegativeMark(Number(e.target.value))}
              className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2.5 text-xs font-semibold text-slate-900"
            >
              <option value={0}>{lang === 'gu' ? 'નથી (0)' : 'None (0)'}</option>
              <option value={0.25}>−0.25</option>
              <option value={0.33}>−0.33</option>
              <option value={1}>−1.0</option>
            </select>
          </label>

          <label className="space-y-1.5 text-xs font-bold text-slate-700">
            <span>{lang === 'gu' ? 'કઠિનતા સ્તર' : 'Difficulty'}</span>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
              className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2.5 text-xs font-semibold text-slate-900"
            >
              <option value="mixed">{lang === 'gu' ? 'મિશ્ર (બધા)' : 'Mixed (All)'}</option>
              <option value="easy">{lang === 'gu' ? 'સરળ' : 'Easy'}</option>
              <option value="medium">{lang === 'gu' ? 'મધ્યમ' : 'Medium'}</option>
              <option value="hard">{lang === 'gu' ? 'કઠિન' : 'Hard'}</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100">
          <span className="text-xs font-semibold text-slate-500">
            {lang === 'gu'
              ? `ઉપલબ્ધ પ્રશ્નો: ${filteredPool.length}`
              : `Available questions in this filter: ${filteredPool.length}`}
          </span>
          <button
            type="button"
            disabled={filteredPool.length === 0}
            onClick={startTest}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] disabled:opacity-50 text-white text-xs font-extrabold cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>{lang === 'gu' ? 'ટેસ્ટ શરૂ કરો' : 'Start Test'}</span>
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'active') {
    const q = sessionQuestions[currentIdx];
    const sel = answers[q.id];
    const isMarked = Boolean(marked[q.id]);
    const showFeedback = mode === 'practice' && typeof sel === 'number';
    const answeredCount = sessionQuestions.filter((item) => typeof answers[item.id] === 'number').length;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4">
        <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
            <div className="text-xs font-bold text-[#0F766E]">
              {lang === 'gu'
                ? `પ્રશ્ન ${currentIdx + 1} / ${sessionQuestions.length}`
                : `Question ${currentIdx + 1} of ${sessionQuestions.length}`}
              {' · '}
              <span className="text-slate-500">{q.chapterTitle}</span>
            </div>
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-extrabold tabular-nums ${remainingSec < 60 ? 'bg-rose-50 text-rose-700' : 'bg-teal-50 text-[#0F766E]'}`}>
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTimer(remainingSec)}</span>
            </div>
          </div>

          <p className="text-base font-bold text-slate-900 leading-snug">{q.question[lang]}</p>

          <div className="space-y-2.5">
            {q.options.map((opt, oi) => {
              let cls = 'bg-[#FAF8F4] border-stone-200 text-slate-800 hover:bg-stone-100';
              if (showFeedback) {
                if (oi === q.correctIndex) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold';
                else if (oi === sel) cls = 'bg-rose-50 border-rose-300 text-rose-900';
              } else if (sel === oi) {
                cls = 'bg-teal-50 border-[#0F766E] text-teal-900 font-semibold';
              }
              return (
                <button
                  key={oi}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left text-sm cursor-pointer transition-colors ${cls}`}
                >
                  <span className="w-6 h-6 rounded-full bg-white border border-slate-300 flex items-center justify-center text-xs font-bold shrink-0">
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span>{opt[lang]}</span>
                </button>
              );
            })}
          </div>

          {showFeedback && (
            <div className={`rounded-xl p-3 text-xs flex items-start gap-2 ${sel === q.correctIndex ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
              {sel === q.correctIndex ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
              <span>{q.explanation[lang]}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-stone-100">
            <button
              type="button"
              onClick={() => setMarked((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                isMarked
                  ? 'bg-amber-100 border-amber-400 text-amber-900'
                  : 'bg-white border-stone-200 text-slate-700 hover:bg-amber-50'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{isMarked ? (lang === 'gu' ? 'માર્ક કરેલ' : 'Marked') : (lang === 'gu' ? 'રિવ્યુ માટે માર્ક' : 'Mark for Review')}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-stone-200 text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{lang === 'gu' ? 'પાછળ' : 'Prev'}</span>
              </button>
              {currentIdx < sessionQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(sessionQuestions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
                >
                  <span>{lang === 'gu' ? 'આગળ' : 'Next'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold cursor-pointer"
                >
                  {lang === 'gu' ? 'ટેસ્ટ સબમિટ કરો' : 'Submit Test'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question Palette */}
        <aside className="bg-white rounded-2xl border border-stone-200 p-4 shadow-2xs space-y-4 h-fit">
          <div className="text-xs font-extrabold text-slate-900">
            {lang === 'gu'
              ? `પ્રશ્ન પેલેટ (${answeredCount}/${sessionQuestions.length})`
              : `Question Palette (${answeredCount}/${sessionQuestions.length})`}
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {sessionQuestions.map((item, idx) => {
              const isAns = typeof answers[item.id] === 'number';
              const isFlag = Boolean(marked[item.id]);
              let cls = 'bg-stone-100 text-slate-700 border-stone-200';
              if (isFlag) cls = 'bg-amber-400 text-amber-950 border-amber-500';
              else if (isAns) cls = 'bg-emerald-600 text-white border-emerald-600';
              if (idx === currentIdx) cls += ' ring-2 ring-[#0F766E] ring-offset-1';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-lg border text-xs font-bold cursor-pointer tabular-nums ${cls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="space-y-1 text-[11px] text-slate-600 border-t border-stone-100 pt-3">
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-emerald-600" /> {lang === 'gu' ? 'ઉત્તર આપેલ' : 'Answered'}</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-amber-400" /> {lang === 'gu' ? 'રિવ્યુ માટે માર્ક' : 'Marked for Review'}</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-stone-200" /> {lang === 'gu' ? 'બાકી' : 'Unattempted'}</div>
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold cursor-pointer"
          >
            {lang === 'gu' ? 'ટેસ્ટ પૂર્ણ & સબમિટ' : 'Submit Test Now'}
          </button>
        </aside>
      </div>
    );
  }

  // RESULT ANALYSIS
  if (!result) return null;

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-2xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                {lang === 'gu' ? 'ટેસ્ટ પરિણામ વિશ્લેષણ' : 'Test Result Analysis'}
              </h2>
              <p className="text-xs text-slate-500">
                {result.title} · {formatTimer(result.timeTakenSec)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'gu' ? 'ફરીથી ટેસ્ટ આપો' : 'Retake Test'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="rounded-xl bg-[#EEF7F5] border border-teal-200 p-3.5">
            <div className="text-[11px] font-bold text-[#0F766E]">{lang === 'gu' ? 'ટકાવારી' : 'Percentage'}</div>
            <div className="text-2xl font-extrabold text-[#0F766E] tabular-nums">{result.percentage}%</div>
          </div>
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-3.5">
            <div className="text-[11px] font-bold text-slate-600">{lang === 'gu' ? 'સ્કોર' : 'Score'}</div>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">{result.score}/{result.maxScore}</div>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5">
            <div className="text-[11px] font-bold text-emerald-700">{lang === 'gu' ? 'સાચા' : 'Correct'}</div>
            <div className="text-2xl font-extrabold text-emerald-700 tabular-nums">{result.correct}</div>
          </div>
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5">
            <div className="text-[11px] font-bold text-rose-700">{lang === 'gu' ? 'ખોટા' : 'Incorrect'}</div>
            <div className="text-2xl font-extrabold text-rose-700 tabular-nums">{result.wrong}</div>
          </div>
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 col-span-2 sm:col-span-1">
            <div className="text-[11px] font-bold text-amber-700">{lang === 'gu' ? 'બાકી' : 'Unattempted'}</div>
            <div className="text-2xl font-extrabold text-amber-700 tabular-nums">{result.unattempted}</div>
          </div>
        </div>

        {/* Chapter-wise breakdown */}
        {result.chapterBreakdown.length > 0 && (
          <div className="space-y-3 border-t border-stone-100 pt-4">
            <h3 className="text-sm font-extrabold text-slate-900">
              {lang === 'gu' ? 'પ્રકરણ મુજબ પ્રદર્શન' : 'Chapter-wise Performance'}
            </h3>
            <div className="space-y-2.5">
              {result.chapterBreakdown.map((ch) => (
                <div key={ch.chapterId} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800 truncate max-w-[70%]">{ch.chapterTitle}</span>
                    <span className="text-slate-600 tabular-nums">
                      {ch.correct}/{ch.total} · {ch.accuracy}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${ch.accuracy >= 70 ? 'bg-emerald-500' : ch.accuracy >= 40 ? 'bg-amber-500' : 'bg-rose-500'}`}
                      style={{ width: `${ch.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Answer Key Review */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3">
        <h3 className="text-base font-extrabold text-slate-900">
          {lang === 'gu' ? 'ઉત્તરવહી અને સમજૂતી' : 'Answer Key & Detailed Explanations'}
        </h3>
        {sessionQuestions.map((q, qi) => {
          const picked = answers[q.id];
          const ok = picked === q.correctIndex;
          return (
            <div key={q.id} className="rounded-xl border border-stone-200 p-4 space-y-2">
              <p className="text-sm font-bold text-slate-900">
                <span className="text-[#0F766E] mr-1.5">Q{qi + 1}.</span>
                {q.question[lang]}
              </p>
              <div className="text-xs font-semibold flex flex-wrap gap-3">
                <span className="text-emerald-700">
                  {lang === 'gu' ? 'સાચો જવાબ:' : 'Correct:'} {String.fromCharCode(65 + q.correctIndex)} — {q.options[q.correctIndex][lang]}
                </span>
                <span className={typeof picked !== 'number' ? 'text-amber-700' : ok ? 'text-emerald-700' : 'text-rose-700'}>
                  {typeof picked !== 'number'
                    ? lang === 'gu'
                      ? 'પ્રયાસ નથી કર્યો'
                      : 'Unattempted'
                    : `${lang === 'gu' ? 'તમારો જવાબ:' : 'Your Answer:'} ${String.fromCharCode(65 + picked)}`}
                </span>
              </div>
              <p className="text-xs text-slate-600 bg-[#FAF8F4] rounded-lg p-2.5">{q.explanation[lang]}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
