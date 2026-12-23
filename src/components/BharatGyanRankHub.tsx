import { type User } from 'firebase/auth';
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  Code2,
  ExternalLink,
  Link2,
  Loader2,
  Lock,
  Printer,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Upload,
  Users,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  loadCbrtExams,
  loadCbrtExamStats,
  loadMyRankSubmissions,
  submitCbrtRankEntry,
} from '../firebase';
import type {
  CbrtCategory,
  CbrtExamConfig,
  CbrtExamStats,
  CbrtGender,
  CbrtHorizontalCategory,
  CbrtSectionInput,
  CbrtSubmission,
  Language,
} from '../types/portal';
import { normalizeAttachmentUrl } from '../utils/attachmentUtils';
import {
  calculateCbrtScore,
  CBRT_CATEGORIES,
  CBRT_GENDERS,
  CBRT_HORIZONTAL_CATEGORIES,
  DEFAULT_CBRT_EXAMS,
  maskRollNumber,
  matchExamFromParsedSheet,
  parseCbrtHtmlResponse,
  type ParsedCbrtSheet,
  predictRankAndNormalization,
  validateCbrtUrl,
} from '../utils/rankEngine';

interface BharatGyanRankHubProps {
  lang: Language;
  firebaseUser: User | null;
  studentName?: string | null;
  onBack: () => void;
  onOpenSignIn: () => void;
}

type InputMode = 'link' | 'html' | 'manual';

export function BharatGyanRankHub({
  lang,
  firebaseUser,
  studentName,
  onBack,
  onOpenSignIn,
}: BharatGyanRankHubProps) {
  const [exams, setExams] = useState<CbrtExamConfig[]>(DEFAULT_CBRT_EXAMS);
  const [selectedExamId, setSelectedExamId] = useState<string>(DEFAULT_CBRT_EXAMS[0].id);
  const [stats, setStats] = useState<CbrtExamStats | null>(null);
  const [myHistory, setMyHistory] = useState<CbrtSubmission[]>([]);
  const [loadingStats, setLoadingStats] = useState(false);

  const [inputMode, setInputMode] = useState<InputMode>('link');
  const [responseUrl, setResponseUrl] = useState('');
  const [htmlPaste, setHtmlPaste] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [category, setCategory] = useState<CbrtCategory>('UR');
  const [gender, setGender] = useState<CbrtGender>('M');
  const [horizontalCategory, setHorizontalCategory] = useState<CbrtHorizontalCategory>('NONE');
  const [shiftId, setShiftId] = useState<string>('not_selected');

  const [correct, setCorrect] = useState<number>(68);
  const [wrong, setWrong] = useState<number>(16);
  const [unattempted, setUnattempted] = useState<number>(16);
  const [parsedSections, setParsedSections] = useState<CbrtSectionInput[]>([]);
  const [detectedMeta, setDetectedMeta] = useState<ParsedCbrtSheet | null>(null);

  const [busyFetch, setBusyFetch] = useState(false);
  const [busySave, setBusySave] = useState(false);
  const [parseMsg, setParseMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [showScorecard, setShowScorecard] = useState(false);
  const [savedIntoStats, setSavedIntoStats] = useState(false);
  const lastAutoFetchedUrlRef = useRef<string>('');
  const htmlFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.title =
      lang === 'gu'
        ? 'BharatGyanRank — લાઈવ CBRT માર્ક્સ, કેટેગરી રેંક & મેરિટ કેલ્ક્યુલેટર | BharatGyanPath'
        : 'BharatGyanRank — Live CBRT Marks, Answer Key & Rank Calculator | BharatGyanPath';
  }, [lang]);

  useEffect(() => {
    let active = true;
    loadCbrtExams(true)
      .then((list) => {
        if (!active || list.length === 0) return;
        setExams(list);
        setSelectedExamId((prev) => (list.some((e) => e.id === prev) ? prev : list[0].id));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const activeExam = useMemo(
    () => exams.find((e) => e.id === selectedExamId) ?? exams[0] ?? DEFAULT_CBRT_EXAMS[0],
    [exams, selectedExamId],
  );

  // When a response sheet provides a different total question count than the dropdown exam,
  // adapt max marks & default cut-off estimation to match the parsed sheet accurately.
  const effectiveExamForAnalysis = useMemo<CbrtExamConfig>(() => {
    const parsedTotal = detectedMeta
      ? detectedMeta.correct + detectedMeta.wrong + detectedMeta.unattempted
      : 0;
    if (parsedTotal >= 10 && parsedTotal !== activeExam.totalQuestions) {
      return {
        ...activeExam,
        totalQuestions: parsedTotal,
        nameGu: detectedMeta?.detectedExamName || activeExam.nameGu,
        nameEn: detectedMeta?.detectedExamName || activeExam.nameEn,
        expectedCutoffs: undefined,
      };
    }
    return activeExam;
  }, [activeExam, detectedMeta]);

  const effectiveShiftId =
    shiftId && shiftId !== 'not_selected' ? shiftId : activeExam.shifts[0]?.id || 'shift_1';

  useEffect(() => {
    if (!activeExam) return;
    setShiftId((prev) =>
      prev === 'not_selected' || activeExam.shifts.some((s) => s.id === prev)
        ? prev
        : activeExam.shifts[0]?.id || 'shift_1',
    );
    setSavedIntoStats(false);
    setSaveNotice(null);
    setLoadingStats(true);
    loadCbrtExamStats(activeExam.id)
      .then((st) => setStats(st))
      .finally(() => setLoadingStats(false));
  }, [activeExam.id]);

  useEffect(() => {
    if (!firebaseUser?.uid || !firebaseUser.emailVerified) {
      setMyHistory([]);
      return;
    }
    loadMyRankSubmissions(firebaseUser.uid)
      .then(setMyHistory)
      .catch(() => {});
  }, [firebaseUser?.uid, firebaseUser?.emailVerified]);

  const scoreResult = useMemo(
    () =>
      calculateCbrtScore({
        correct,
        wrong,
        unattempted,
        marksPerCorrect: effectiveExamForAnalysis.marksPerCorrect,
        negativePerWrong: effectiveExamForAnalysis.negativePerWrong,
        sections: parsedSections,
      }),
    [
      correct,
      wrong,
      unattempted,
      effectiveExamForAnalysis.marksPerCorrect,
      effectiveExamForAnalysis.negativePerWrong,
      parsedSections,
    ],
  );

  const prediction = useMemo(
    () =>
      predictRankAndNormalization(
        scoreResult.rawScore,
        category,
        gender,
        effectiveShiftId,
        stats,
        effectiveExamForAnalysis,
        savedIntoStats,
      ),
    [scoreResult.rawScore, category, gender, effectiveShiftId, stats, effectiveExamForAnalysis, savedIntoStats],
  );

  const applyParsedResult = (parsed: ParsedCbrtSheet) => {
    const matchedExam = matchExamFromParsedSheet(exams, parsed);
    if (matchedExam) {
      setSelectedExamId(matchedExam.id);
      if (parsed.detectedShift) {
        const sNeedle = parsed.detectedShift.toLowerCase();
        const matchedShift = matchedExam.shifts.find((sh) => {
          const lbl = sh.label.toLowerCase();
          return (
            sNeedle.includes(lbl.slice(0, 7)) ||
            (sNeedle.includes('9:') || sNeedle.includes('morning') || sNeedle.includes('am')) && lbl.includes('morning') ||
            (sNeedle.includes('1:') || sNeedle.includes('2:') || sNeedle.includes('afternoon')) && lbl.includes('afternoon') ||
            (sNeedle.includes('4:') || sNeedle.includes('5:') || sNeedle.includes('evening')) && lbl.includes('evening')
          );
        });
        if (matchedShift) setShiftId(matchedShift.id);
      }
    }
    setCorrect(parsed.correct);
    setWrong(parsed.wrong);
    setUnattempted(parsed.unattempted);
    setParsedSections(parsed.sections || []);
    setDetectedMeta(parsed);
    if (parsed.detectedRollMasked && !rollNumber.trim()) {
      setRollNumber(parsed.detectedRollMasked);
    }
    setShowScorecard(true);
    setSavedIntoStats(false);
    setParseMsg({
      ok: true,
      text:
        lang === 'gu'
          ? `✅ ${parsed.message}${parsed.detectedExamName ? ` · પરીક્ષા: ${parsed.detectedExamName}` : ''}`
          : `✅ ${parsed.message}${parsed.detectedExamName ? ` · Exam: ${parsed.detectedExamName}` : ''}`,
    });
  };

  const handleFetchFromLink = async (overrideUrl?: string) => {
    const rawTarget = (overrideUrl ?? responseUrl).trim();
    const check = validateCbrtUrl(rawTarget);
    if (!check.ok) {
      setParseMsg({ ok: false, text: check.error || 'Invalid URL' });
      return;
    }
    lastAutoFetchedUrlRef.current = check.normalized;
    setBusyFetch(true);
    setParseMsg(null);
    setSaveNotice(null);
    try {
      const res = await fetch('/api/cbrt/fetch-sheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: check.normalized }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          lang === 'gu'
            ? 'સીધી લિંક ઓટો-રીડ હાલ ઉપલબ્ધ નથી. કૃપા કરીને HTML Paste / File Upload અથવા Manual Counts ટેબ વાપરો.'
            : 'Direct URL fetch is unavailable on this host. Switch to Paste HTML / Upload HTML or Manual Counts for instant results.',
        );
      }
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        parsed?: ParsedCbrtSheet;
      };
      if (!res.ok || !json.ok || !json.parsed) {
        setParseMsg({
          ok: false,
          text:
            json.error ||
            (lang === 'gu'
              ? 'લિંકમાંથી આન્સર કી વાંચી શકાઈ નથી. HTML પેસ્ટ / અપલોડ અથવા Manual Counts વાપરો.'
              : 'Could not parse response link. Try Paste HTML / File Upload or Manual Counts.'),
        });
        return;
      }
      applyParsedResult(json.parsed);
    } catch (err) {
      setParseMsg({
        ok: false,
        text:
          err instanceof Error
            ? err.message
            : lang === 'gu'
              ? 'લિંક વાંચવામાં સમસ્યા આવી. કૃપા કરીને Manual Counts ટેબ વાપરો.'
              : 'Unable to fetch link. Please use Paste HTML or Manual Counts.',
      });
    } finally {
      setBusyFetch(false);
    }
  };

  const handleParseHtml = (rawHtml?: string) => {
    const content = rawHtml ?? htmlPaste;
    const parsed = parseCbrtHtmlResponse(content);
    if (!parsed.ok) {
      setParseMsg({ ok: false, text: parsed.message });
      return;
    }
    applyParsedResult(parsed);
  };

  const handleHtmlFileUpload = (file: File | null | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      setHtmlPaste(text);
      setInputMode('html');
      handleParseHtml(text);
    };
    reader.readAsText(file);
  };

  const handleCalculateAndSave = async () => {
    setShowScorecard(true);
    setSaveNotice(null);
    if (!firebaseUser || !firebaseUser.emailVerified) {
      setSaveNotice(
        lang === 'gu'
          ? 'તમારો સ્કોર અને રેંક તરત ગણાઈ ગયો છે. લાઇવ રેંકિંગ પૂલમાં સેવ કરવા માટે કૃપા કરીને સાઇન ઇન કરો.'
          : 'Instant score calculated! Sign in to save your score safely into the live ranking pool.',
      );
      return;
    }
    setBusySave(true);
    try {
      const safeUrl = responseUrl.trim() ? normalizeAttachmentUrl(responseUrl) : '';
      const result = await submitCbrtRankEntry({
        examId: activeExam.id,
        uid: firebaseUser.uid,
        studentName: studentName || firebaseUser.displayName || 'Student',
        rollMasked: maskRollNumber(rollNumber),
        category,
        gender,
        horizontalCategory,
        shiftId: effectiveShiftId,
        responseUrl: safeUrl,
        correct: scoreResult.correct,
        wrong: scoreResult.wrong,
        unattempted: scoreResult.unattempted,
        positiveMarks: scoreResult.positiveMarks,
        negativeDeducted: scoreResult.negativeDeducted,
        rawScore: scoreResult.rawScore,
        normalizedScore: prediction.normalizedScore,
      });
      setStats(result.stats);
      setSavedIntoStats(true);
      setMyHistory(await loadMyRankSubmissions(firebaseUser.uid));
      setSaveNotice(
        lang === 'gu'
          ? '✅ તમારો સ્કોર સુરક્ષિત રીતે સેવ થઈ ગયો અને લાઇવ રેંક અપડેટ થયો!'
          : '✅ Score saved securely and live cohort rank updated!',
      );
    } catch (err) {
      setSaveNotice(
        err instanceof Error ? err.message : 'Score calculated locally; cloud save failed.',
      );
    } finally {
      setBusySave(false);
    }
  };

  const safePromoUrl = activeExam.promoUrl ? normalizeAttachmentUrl(activeExam.promoUrl) : '';

  return (
    <div className="max-w-[1220px] mx-auto px-4 lg:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Breadcrumb & Back */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#0F766E] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'gu' ? 'પાછા જાઓ' : 'Back'}</span>
        </button>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
          <Lock className="w-3.5 h-3.5" />
          <span>
            {lang === 'gu'
              ? '100% સુરક્ષિત & ખાનગી ડેટા — કોઈ અન્ય વિદ્યાર્થી તમારો ડેટા જોઈ શકશે નહીં'
              : '100% Private & Safe — Personal details are never shown to other students'}
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="rounded-3xl bg-gradient-to-br from-[#0F766E] via-[#0D5F59] to-slate-900 text-white p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {lang === 'gu'
                  ? 'BharatGyanRank · GSSSB / GPSSB / GPSC લાઈવ CBRT ટૂલ'
                  : 'BharatGyanRank · Live CBRT Answer Key & Merit Calculator'}
              </span>
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {lang === 'gu'
                ? 'લાઇવ CBRT માર્ક્સ, કેટેગરી રેંક & નોર્મલાઇઝેશન કેલ્ક્યુલેટર'
                : 'Live CBRT Marks, Category Rank & Normalization Calculator'}
            </h1>
            <p className="text-xs sm:text-sm text-teal-50/90 leading-relaxed">
              {lang === 'gu'
                ? 'CBRT આન્સર કી લિંક પેસ્ટ કરો, કેટેગરી (UR/EWS/SEBC/SC/ST) અને જાતિ (Male/Female) પસંદ કરો — તરત સાચા/ખોટા જવાબ, કપાયેલા નેગેટિવ માર્ક્સ, ઓવરઓલ રેંક, કેટેગરી રેંક અને નોર્મલાઇઝ્ડ સ્કોર જુઓ.'
                : 'Paste your official CBRT response sheet link, choose category & gender, and instantly view correct/wrong breakdown, negative marks deducted, overall rank, category rank, and normalized score.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0 min-w-[230px]">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <p className="text-[10px] font-bold uppercase text-teal-200">
                {lang === 'gu' ? 'કુલ ડેટાબેઝ સ્કેલ' : 'Cohort Capacity'}
              </p>
              <p className="text-xl font-extrabold tabular-nums mt-0.5">25,000+</p>
              <p className="text-[10px] text-teal-100/80">
                {lang === 'gu' ? 'એકસાથે વિદ્યાર્થીઓ' : 'Students Supported'}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <p className="text-[10px] font-bold uppercase text-teal-200">
                {lang === 'gu' ? 'આ પરીક્ષામાં હાલ' : 'Live Entries'}
              </p>
              <p className="text-xl font-extrabold tabular-nums mt-0.5">
                {loadingStats ? '…' : (stats?.totalCount ?? 0).toLocaleString('en-IN')}
              </p>
              <p className="text-[10px] text-teal-100/80">
                {lang === 'gu' ? 'સુરક્ષિત એન્ટ્રી' : 'Verified Scores'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)] gap-5 items-start">
        {/* Left: Input Card */}
        <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 space-y-5 shadow-2xs">
          {/* Step 1: Select Exam */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold text-slate-900">
              {lang === 'gu' ? '1. પરીક્ષા પસંદ કરો (Exam Selector)' : '1. Select Exam'}
            </label>
            <select
              aria-label="Select CBRT exam"
              value={selectedExamId}
              onChange={(e) => setSelectedExamId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-[#FAF8F4] text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
            >
              {exams.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {lang === 'gu' ? ex.nameGu : ex.nameEn}
                </option>
              ))}
            </select>
            <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 px-3.5 py-2.5 text-[11px] text-amber-950 space-y-1">
              <p className="font-bold">
                {lang === 'gu' ? 'માર્કિંગ નિયમ:' : 'Marking Scheme:'}{' '}
                <span className="text-emerald-800">+{activeExam.marksPerCorrect}</span>{' '}
                {lang === 'gu' ? 'સાચા જવાબ માટે' : 'per right'} ·{' '}
                <span className="text-rose-700">-{activeExam.negativePerWrong}</span>{' '}
                {lang === 'gu' ? 'ખોટા જવાબ માટે' : 'per wrong'} ·{' '}
                <span>{activeExam.totalQuestions}</span>{' '}
                {lang === 'gu' ? 'કુલ પ્રશ્નો' : 'questions'}
              </p>
              {(activeExam.syllabusGu || activeExam.syllabusEn) && (
                <p className="text-amber-900/90 leading-relaxed">
                  {lang === 'gu' ? activeExam.syllabusGu || activeExam.syllabusEn : activeExam.syllabusEn || activeExam.syllabusGu}
                </p>
              )}
            </div>
          </div>

          {/* Step 2: Input Mode Switch */}
          <div className="space-y-3">
            <p className="text-xs font-extrabold text-slate-900">
              {lang === 'gu' ? '2. તમારી આન્સર કી / માર્ક્સ કેવી રીતે ઉમેરવા?' : '2. Choose Input Method'}
            </p>
            <div className="grid grid-cols-3 gap-1.5 bg-stone-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setInputMode('link')}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  inputMode === 'link' ? 'bg-white text-[#0F766E] shadow-xs' : 'text-slate-600'
                }`}
              >
                <Link2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{lang === 'gu' ? 'CBRT લિંક' : 'Paste Link'}</span>
              </button>
              <button
                type="button"
                onClick={() => setInputMode('html')}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  inputMode === 'html' ? 'bg-white text-[#0F766E] shadow-xs' : 'text-slate-600'
                }`}
              >
                <Code2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{lang === 'gu' ? 'HTML પેસ્ટ' : 'Paste HTML'}</span>
              </button>
              <button
                type="button"
                onClick={() => setInputMode('manual')}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  inputMode === 'manual' ? 'bg-white text-[#0F766E] shadow-xs' : 'text-slate-600'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{lang === 'gu' ? 'જાતે માર્ક્સ' : 'Manual'}</span>
              </button>
            </div>

            {inputMode === 'link' && (
              <div className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    value={responseUrl}
                    onChange={(e) => setResponseUrl(e.target.value)}
                    onPaste={(e) => {
                      const pasted = e.clipboardData?.getData('text')?.trim() || '';
                      if (pasted && /^https?:\/\//i.test(pasted) && pasted !== lastAutoFetchedUrlRef.current) {
                        setResponseUrl(pasted);
                        window.setTimeout(() => void handleFetchFromLink(pasted), 80);
                      }
                    }}
                    placeholder="https://cdn.digialm.com/.../response_sheet.html"
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/30"
                  />
                  <button
                    type="button"
                    disabled={busyFetch}
                    onClick={() => void handleFetchFromLink()}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer inline-flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0"
                  >
                    {busyFetch && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{lang === 'gu' ? 'ઓટો ગણતરી કરો' : 'Auto Calculate'}</span>
                  </button>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span>
                    {lang === 'gu'
                      ? '⚡ TCS iON / DigiALM HTML લિંક પેસ્ટ કરતાં જ તરત ઓટો-રીડ અને માર્ક્સ-કટઓફ એનાલિસિસ થઈ જશે.'
                      : '⚡ Paste any TCS iON / DigiALM HTML link to auto-read, calculate marks, and view exam cut-off analysis immediately.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => htmlFileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-stone-200 bg-[#FAF8F4] text-slate-700 font-bold hover:border-teal-400 cursor-pointer shrink-0"
                  >
                    <Upload className="w-3 h-3" />
                    <span>{lang === 'gu' ? '.HTML ફાઇલ' : 'Upload .HTML'}</span>
                  </button>
                  <input
                    ref={htmlFileInputRef}
                    type="file"
                    accept=".html,.htm,text/html"
                    className="hidden"
                    onChange={(e) => {
                      handleHtmlFileUpload(e.target.files?.[0]);
                      e.currentTarget.value = '';
                    }}
                  />
                </div>
              </div>
            )}

            {inputMode === 'html' && (
              <div className="space-y-2">
                <textarea
                  rows={4}
                  value={htmlPaste}
                  onChange={(e) => setHtmlPaste(e.target.value)}
                  onPaste={(e) => {
                    const pasted = e.clipboardData?.getData('text') || '';
                    if (pasted.length > 200 && /<(?:table|div|html)/i.test(pasted)) {
                      window.setTimeout(() => handleParseHtml(pasted), 60);
                    }
                  }}
                  placeholder={
                    lang === 'gu'
                      ? 'તમારી આન્સર કી પેજ પર Ctrl+U / View Source કરી HTML અહીં પેસ્ટ કરો (તરત ઓટો ગણતરી થશે)...'
                      : 'Paste TCS iON / DigiALM response sheet HTML source here (auto-parses locally in your browser)...'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-mono bg-white"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleParseHtml()}
                    className="px-4 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
                  >
                    {lang === 'gu' ? 'HTML માંથી માર્ક્સ ગણો' : 'Parse HTML Sheet'}
                  </button>
                  <button
                    type="button"
                    onClick={() => htmlFileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 bg-white text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{lang === 'gu' ? 'સેવ કરેલ .HTML ફાઇલ અપલોડ' : 'Upload Saved .HTML'}</span>
                  </button>
                </div>
              </div>
            )}

            {parseMsg && (
              <div
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold border ${
                  parseMsg.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                {parseMsg.text}
              </div>
            )}

            {/* Live Adjustable Question Counts */}
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <label className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5 space-y-1">
                <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {lang === 'gu' ? 'સાચા (Right)' : 'Correct'}
                </span>
                <input
                  type="number"
                  min={0}
                  max={activeExam.totalQuestions}
                  value={correct}
                  onChange={(e) => {
                    setParsedSections([]);
                    setCorrect(Math.max(0, Number(e.target.value) || 0));
                    setSavedIntoStats(false);
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-white text-sm font-extrabold text-emerald-900 tabular-nums"
                />
              </label>

              <label className="rounded-xl border border-rose-200 bg-rose-50/50 p-2.5 space-y-1">
                <span className="text-[11px] font-bold text-rose-800 flex items-center gap-1">
                  <XCircle className="w-3.5 h-3.5" />
                  {lang === 'gu' ? 'ખોટા (Wrong)' : 'Wrong'}
                </span>
                <input
                  type="number"
                  min={0}
                  max={activeExam.totalQuestions}
                  value={wrong}
                  onChange={(e) => {
                    setParsedSections([]);
                    setWrong(Math.max(0, Number(e.target.value) || 0));
                    setSavedIntoStats(false);
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-rose-200 bg-white text-sm font-extrabold text-rose-900 tabular-nums"
                />
              </label>

              <label className="rounded-xl border border-stone-200 bg-stone-50 p-2.5 space-y-1">
                <span className="text-[11px] font-bold text-slate-600">
                  {lang === 'gu' ? 'છોડેલા (Skip)' : 'Unattempted'}
                </span>
                <input
                  type="number"
                  min={0}
                  max={activeExam.totalQuestions}
                  value={unattempted}
                  onChange={(e) => {
                    setParsedSections([]);
                    setUnattempted(Math.max(0, Number(e.target.value) || 0));
                    setSavedIntoStats(false);
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-sm font-extrabold text-slate-800 tabular-nums"
                />
              </label>
            </div>
          </div>

          {/* Step 3: Category, Gender, Shift */}
          <div className="space-y-3 pt-2 border-t border-stone-100">
            <p className="text-xs font-extrabold text-slate-900">
              {lang === 'gu' ? '3. કેટેગરી, જાતિ અને શિફ્ટ પસંદ કરો' : '3. Category, Gender & Shift'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-bold text-slate-700">{lang === 'gu' ? 'કેટેગરી (Category)' : 'Category'}</span>
                <select
                  aria-label="Category"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value as CbrtCategory);
                    setSavedIntoStats(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white font-bold"
                >
                  {CBRT_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {lang === 'gu' ? c.labelGu : c.labelEn}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-bold text-slate-700">{lang === 'gu' ? 'જાતિ (Gender)' : 'Gender'}</span>
                <select
                  aria-label="Gender"
                  value={gender}
                  onChange={(e) => {
                    setGender(e.target.value as CbrtGender);
                    setSavedIntoStats(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white font-bold"
                >
                  {CBRT_GENDERS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {lang === 'gu' ? g.labelGu : g.labelEn}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-bold text-slate-700">{lang === 'gu' ? 'શિફ્ટ (Shift — વૈકલ્પિક)' : 'Exam Shift (Optional)'}</span>
                <select
                  aria-label="Exam Shift"
                  value={shiftId}
                  onChange={(e) => {
                    setShiftId(e.target.value);
                    setSavedIntoStats(false);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white font-bold"
                >
                  <option value="not_selected">
                    {lang === 'gu' ? 'Not Selected / ઓટો પસંદ' : 'Not Selected (Auto)'}
                  </option>
                  {activeExam.shifts.map((sh) => (
                    <option key={sh.id} value={sh.id}>
                      {sh.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-bold text-slate-700">
                  {lang === 'gu' ? 'હોરિઝોન્ટલ કેટેગરી (વૈકલ્પિક)' : 'Horizontal Category (Optional)'}
                </span>
                <select
                  aria-label="Horizontal Category"
                  value={horizontalCategory}
                  onChange={(e) => setHorizontalCategory(e.target.value as CbrtHorizontalCategory)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white font-semibold"
                >
                  {CBRT_HORIZONTAL_CATEGORIES.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.id === 'NONE'
                        ? lang === 'gu'
                          ? 'Not Selected / કોઈ નહીં (None)'
                          : 'Not Selected (None)'
                        : lang === 'gu'
                          ? h.labelGu
                          : h.labelEn}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-bold text-slate-700">
                  {lang === 'gu'
                    ? 'રોલ નંબર (વૈકલ્પિક — ફક્ત છેલ્લા 4 અંક સુરક્ષિત માસ્ક કરીને રખાશે)'
                    : 'Roll Number (optional — stored masked as ****1234)'}
                </span>
                <input
                  type="text"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  placeholder="e.g. 12345678"
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white"
                />
              </label>
            </div>
          </div>

          <button
            type="button"
            disabled={busySave}
            onClick={() => void handleCalculateAndSave()}
            className="w-full py-3.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-extrabold cursor-pointer inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
          >
            {busySave ? <Loader2 className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
            <span>
              {firebaseUser?.emailVerified
                ? lang === 'gu'
                  ? 'મારા માર્ક્સ, લાઇવ રેંક & નોર્મલાઇઝેશન જુઓ (સેવ કરો)'
                  : 'Calculate & Save Live Rank'
                : lang === 'gu'
                  ? 'તરત માર્ક્સ & રેંક ગણો'
                  : 'Calculate Instant Score & Rank'}
            </span>
          </button>

          {saveNotice && (
            <div className="rounded-xl bg-teal-50 border border-teal-200 px-3.5 py-2.5 text-xs font-semibold text-teal-900 flex items-center justify-between gap-2">
              <span>{saveNotice}</span>
              {!firebaseUser?.emailVerified && (
                <button
                  type="button"
                  onClick={onOpenSignIn}
                  className="px-2.5 py-1 rounded-lg bg-[#0F766E] text-white text-[11px] font-bold cursor-pointer shrink-0"
                >
                  {lang === 'gu' ? 'સાઇન ઇન' : 'Sign In'}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right: Live Scorecard & Rank Prediction */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 space-y-5 shadow-2xs">
            <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-3">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                  {lang === 'gu' ? 'લાઇવ પરિણામ કાર્ડ' : 'Live Scorecard'}
                </p>
                <h2 className="text-lg font-extrabold text-slate-950">
                  {showScorecard
                    ? lang === 'gu'
                      ? 'તમારો CBRT માર્ક્સ & રેંક'
                      : 'Your CBRT Score & Rank'
                    : lang === 'gu'
                      ? 'ત્વરિત પ્રીવ્યૂ (લાઇવ અપડેટ)'
                      : 'Live Preview Scorecard'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>PDF</span>
              </button>
            </div>

            {/* Detected Exam & Candidate Summary (Masked Roll Last 4 Only) */}
            {(detectedMeta || rollNumber.trim()) && (
              <div className="rounded-xl bg-teal-50/50 border border-teal-200/80 p-3 text-[11px] space-y-1">
                <p className="font-extrabold text-[#0F766E]">
                  {detectedMeta?.detectedExamName || (lang === 'gu' ? activeExam.nameGu : activeExam.nameEn)}
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-slate-600 font-semibold">
                  {detectedMeta?.detectedBoard && <span>Board: {detectedMeta.detectedBoard}</span>}
                  {detectedMeta?.detectedDate && <span>Date: {detectedMeta.detectedDate}</span>}
                  {detectedMeta?.detectedShift && <span>Shift: {detectedMeta.detectedShift}</span>}
                  {(detectedMeta?.detectedRollMasked || rollNumber.trim()) && (
                    <span className="font-mono text-slate-900">
                      Roll: {maskRollNumber(detectedMeta?.detectedRollMasked || rollNumber)}
                    </span>
                  )}
                  {detectedMeta?.detectedVenue && <span className="truncate max-w-full">Center: {detectedMeta.detectedVenue}</span>}
                </div>
              </div>
            )}

            {/* Big Raw & Normalized Score */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#FAF8F4] border border-stone-200 p-4 text-center">
                <p className="text-[11px] font-bold text-slate-500">
                  {lang === 'gu' ? 'મૂળ સ્કોર (Raw Score)' : 'Raw Score'}
                </p>
                <p className="text-3xl font-extrabold text-slate-950 tabular-nums mt-1">
                  {scoreResult.rawScore}
                </p>
                <p className="text-[11px] text-slate-500 tabular-nums">
                  / {Math.round(Math.max(scoreResult.maxMarks, effectiveExamForAnalysis.totalQuestions * effectiveExamForAnalysis.marksPerCorrect) * 100) / 100}{' '}
                  {lang === 'gu' ? 'માર્ક્સ' : 'marks'}
                </p>
              </div>
              <div className="rounded-2xl bg-teal-50/90 border border-teal-200 p-4 text-center">
                <p className="text-[11px] font-bold text-[#0F766E]">
                  {lang === 'gu' ? 'નોર્મલાઇઝ્ડ સ્કોર' : 'Normalized Score'}
                </p>
                <p className="text-3xl font-extrabold text-[#0F766E] tabular-nums mt-1">
                  {prediction.normalizedScore}
                </p>
                <p className="text-[10px] font-semibold text-teal-800 mt-0.5">
                  {prediction.isNormalizedMultiShift
                    ? `${prediction.shiftAdjustment >= 0 ? '+' : ''}${prediction.shiftAdjustment} shift adj.`
                    : lang === 'gu'
                      ? 'મલ્ટી-શિફ્ટ ડેટા પછી ઓટો'
                      : 'Updates after multi-shift data'}
                </p>
              </div>
            </div>

            {/* Transparent +/- Marks Breakdown */}
            <div className="rounded-xl bg-stone-50 border border-stone-200/80 p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              <div>
                <p className="text-[10px] font-bold text-emerald-700">{lang === 'gu' ? 'સાચા જવાબ' : 'Correct'}</p>
                <p className="font-extrabold text-emerald-900 tabular-nums">{scoreResult.correct} (+{scoreResult.positiveMarks})</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-rose-700">{lang === 'gu' ? 'ખોટા / કપાયા' : 'Wrong / Cut'}</p>
                <p className="font-extrabold text-rose-800 tabular-nums">{scoreResult.wrong} (-{scoreResult.negativeDeducted})</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500">{lang === 'gu' ? 'છોડેલા' : 'Skipped'}</p>
                <p className="font-extrabold text-slate-800 tabular-nums">{scoreResult.unattempted}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500">{lang === 'gu' ? 'ચોકસાઈ' : 'Accuracy'}</p>
                <p className="font-extrabold text-slate-900 tabular-nums">{scoreResult.accuracyPct}%</p>
              </div>
            </div>

            {/* Section-Wise Marks Analysis Table (GujRank-style) */}
            {scoreResult.sections.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-extrabold text-slate-800 uppercase tracking-wider">
                  {lang === 'gu' ? 'વિભાગવાર માર્ક્સ એનાલિસિસ (Section-Wise)' : 'Section-Wise Score Analysis'}
                </p>
                <div className="overflow-x-auto rounded-xl border border-stone-200">
                  <table className="w-full text-left text-[11px] border-collapse">
                    <thead className="bg-stone-100 text-slate-600">
                      <tr>
                        <th className="py-1.5 px-2.5">{lang === 'gu' ? 'વિભાગ' : 'Section'}</th>
                        <th className="py-1.5 px-1.5 text-right text-emerald-700">R</th>
                        <th className="py-1.5 px-1.5 text-right text-rose-700">W</th>
                        <th className="py-1.5 px-1.5 text-right text-slate-500">S</th>
                        <th className="py-1.5 px-2 text-right">{lang === 'gu' ? 'માર્ક્સ' : 'Marks'}</th>
                        <th className="py-1.5 px-2.5 text-right">{lang === 'gu' ? 'ચોક.' : 'Acc.'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 bg-white">
                      {scoreResult.sections.map((sec, idx) => {
                        const att = sec.correct + sec.wrong;
                        const acc = att > 0 ? Math.round((sec.correct / att) * 100) : 0;
                        return (
                          <tr key={`${sec.name}_${idx}`}>
                            <td className="py-1.5 px-2.5 font-bold text-slate-800 max-w-[140px] truncate">{sec.name}</td>
                            <td className="py-1.5 px-1.5 text-right font-bold text-emerald-700 tabular-nums">{sec.correct}</td>
                            <td className="py-1.5 px-1.5 text-right font-bold text-rose-700 tabular-nums">{sec.wrong}</td>
                            <td className="py-1.5 px-1.5 text-right text-slate-500 tabular-nums">{sec.unattempted}</td>
                            <td className="py-1.5 px-2 text-right font-extrabold text-[#0F766E] tabular-nums">{sec.marks}</td>
                            <td className="py-1.5 px-2.5 text-right text-slate-600 tabular-nums">{acc}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Rank Predictions */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-stone-200 p-3 text-center">
                <p className="text-[10px] font-bold text-slate-500 uppercase">
                  {lang === 'gu' ? 'ઓવરઓલ રેંક' : 'Overall Rank'}
                </p>
                <p className="text-lg font-extrabold text-slate-950 tabular-nums mt-0.5">
                  #{prediction.overallRank}
                </p>
                <p className="text-[10px] text-slate-400">
                  / {prediction.totalCandidates.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-3 text-center">
                <p className="text-[10px] font-bold text-[#0F766E] uppercase">
                  {category} {lang === 'gu' ? 'રેંક' : 'Rank'}
                </p>
                <p className="text-lg font-extrabold text-[#0F766E] tabular-nums mt-0.5">
                  #{prediction.categoryRank}
                </p>
                <p className="text-[10px] text-slate-500">
                  / {prediction.categoryTotal.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3 text-center">
                <p className="text-[10px] font-bold text-amber-800 uppercase">
                  {category} ({gender})
                </p>
                <p className="text-lg font-extrabold text-amber-900 tabular-nums mt-0.5">
                  #{prediction.genderCategoryRank}
                </p>
                <p className="text-[10px] text-slate-500">
                  {prediction.percentile}%ile
                </p>
              </div>
            </div>

            {/* Cut-off Status */}
            <div
              className={`rounded-xl p-3.5 border flex items-center justify-between gap-3 ${
                prediction.status === 'safe'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : prediction.status === 'borderline'
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              <div className="text-xs">
                <p className="font-extrabold flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 shrink-0" />
                  <span>
                    {prediction.status === 'safe'
                      ? lang === 'gu'
                        ? 'સુરક્ષિત ઝોન (Safe Zone)'
                        : 'Safe Zone'
                      : prediction.status === 'borderline'
                        ? lang === 'gu'
                          ? 'બોર્ડરલાઇન ઝોન (Borderline)'
                          : 'Borderline Zone'
                        : lang === 'gu'
                          ? 'વધુ મહેનતની જરૂર'
                          : 'Below Est. Cut-off'}
                  </span>
                </p>
                <p className="text-[11px] opacity-90 mt-0.5">
                  {lang === 'gu'
                    ? `${category} (${gender}) અંદાજિત કટ-ઓફ: ${prediction.estimatedCutoff} · તફાવત: ${prediction.cutoffGap >= 0 ? '+' : ''}${prediction.cutoffGap}`
                    : `Est. ${category} (${gender}) Cut-off: ${prediction.estimatedCutoff} · Gap: ${prediction.cutoffGap >= 0 ? '+' : ''}${prediction.cutoffGap}`}
                </p>
              </div>
            </div>

            {/* Category-Wise Expected Cut-Off Analysis Table (Male & Female) */}
            <div className="space-y-1.5">
              <p className="text-[11px] font-extrabold text-slate-800 uppercase tracking-wider">
                {lang === 'gu'
                  ? 'કેટેગરી મુજબ અંદાજિત કટ-ઓફ (Male / Female)'
                  : 'Expected Category-Wise Cut-Offs (M / F)'}
              </p>
              <div className="overflow-x-auto rounded-xl border border-stone-200">
                <table className="w-full text-left text-[11px] border-collapse">
                  <thead className="bg-stone-100 text-slate-600">
                    <tr>
                      <th className="py-1.5 px-2.5">{lang === 'gu' ? 'કેટેગરી' : 'Category'}</th>
                      <th className="py-1.5 px-2 text-right">{lang === 'gu' ? 'પુરુષ (M)' : 'Male'}</th>
                      <th className="py-1.5 px-2 text-right">{lang === 'gu' ? 'મહિલા (F)' : 'Female'}</th>
                      <th className="py-1.5 px-2.5 text-right">{lang === 'gu' ? 'તમારો ગેપ' : 'Your Gap'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 bg-white">
                    {CBRT_CATEGORIES.map((c) => {
                      const base = prediction.categoryCutoffs[c.id] ?? 0;
                      const maxM = Math.max(1, effectiveExamForAnalysis.totalQuestions * effectiveExamForAnalysis.marksPerCorrect);
                      const femaleCut = Math.max(0, Math.round((base - maxM * 0.03) * 100) / 100);
                      const targetCut = gender === 'F' ? femaleCut : base;
                      const gap = Math.round((prediction.normalizedScore - targetCut) * 100) / 100;
                      const isMine = c.id === category;
                      return (
                        <tr key={c.id} className={isMine ? 'bg-teal-50/70 font-bold' : ''}>
                          <td className="py-1.5 px-2.5 text-slate-900">
                            {c.id} {isMine ? '◀' : ''}
                          </td>
                          <td className="py-1.5 px-2 text-right tabular-nums text-slate-800">{base}</td>
                          <td className="py-1.5 px-2 text-right tabular-nums text-slate-700">{femaleCut}</td>
                          <td
                            className={`py-1.5 px-2.5 text-right tabular-nums font-extrabold ${
                              gap >= 0 ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {gap >= 0 ? `+${gap}` : gap}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Privacy Assurance */}
            <div className="rounded-xl bg-slate-50 border border-stone-200 p-3 flex items-start gap-2.5 text-[11px] text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                {lang === 'gu'
                  ? 'તમારી આન્સર કી લિંક, ઈમેઇલ અને રોલ નંબર સુરક્ષિત રીતે ખાનગી રાખવામાં આવે છે (ફક્ત છેલ્લા 4 અંક માસ્ક સ્વરૂપે ****1234). અન્ય વિદ્યાર્થીઓ ફક્ત કુલ સંખ્યા અને સરેરાશ રેંક જ જોઈ શકે છે.'
                  : 'Your response link, email, and roll number are strictly private (masked to last 4 digits ****1234). Other students see only anonymized aggregate counts.'}
              </p>
            </div>
          </div>

          {/* Admin-Configured Exam Promo Banner */}
          {activeExam.promoTitle && (
            <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50/70 p-4 flex items-center justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                {activeExam.promoBadge && (
                  <span className="inline-block px-2 py-0.5 rounded bg-amber-600 text-white text-[10px] font-extrabold">
                    {activeExam.promoBadge}
                  </span>
                )}
                <p className="text-sm font-extrabold text-slate-900">{activeExam.promoTitle}</p>
              </div>
              {safePromoUrl && (
                <a
                  href={safePromoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold shrink-0"
                >
                  <span>{lang === 'gu' ? 'જુઓ' : 'Open'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}

          {/* My Private Saved History */}
          {myHistory.length > 0 && (
            <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-2.5">
              <p className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#0F766E]" />
                <span>{lang === 'gu' ? 'મારા સાચવેલા સ્કોર' : 'My Saved Scores'}</span>
              </p>
              <div className="divide-y divide-stone-100 text-xs">
                {myHistory.slice(0, 4).map((h) => (
                  <div key={h.id} className="py-2 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 truncate">{h.examId}</p>
                      <p className="text-[10px] text-slate-500">
                        {h.category}/{h.gender} · {h.correct}R / {h.wrong}W
                      </p>
                    </div>
                    <span className="font-extrabold text-[#0F766E] tabular-nums shrink-0">
                      {h.rawScore}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
