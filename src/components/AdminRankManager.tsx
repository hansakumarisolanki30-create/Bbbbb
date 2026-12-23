import {
  BarChart3,
  CheckCircle2,
  Code2,
  Download,
  Link2,
  Loader2,
  Pencil,
  Plus,
  Printer,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  deleteCbrtExam,
  loadCbrtExams,
  loadCbrtExamStats,
  loadRankSubmissionsForAdmin,
  resetCbrtExamStats,
  saveCbrtExam,
} from '../firebase';
import type { CbrtCategory, CbrtExamConfig, CbrtExamStats, CbrtSubmission, Language } from '../types/portal';
import { normalizeAttachmentUrl } from '../utils/attachmentUtils';
import {
  CBRT_CATEGORIES,
  computeHistogramBars,
  createEmptyExamStats,
  maskRollNumber,
  parseGujRankExamList,
  predictRankAndNormalization,
  validateCbrtUrl,
} from '../utils/rankEngine';

interface AdminRankManagerProps {
  lang: Language;
  onExamsUpdated?: () => void;
}

function csvCell(v: unknown): string {
  return `"${String(v ?? '').replace(/"/g, '""')}"`;
}

function exportCsv(filename: string, headers: string[], rows: unknown[][]) {
  const lines = [headers.map(csvCell).join(','), ...rows.map((r) => r.map(csvCell).join(','))];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const DEFAULT_FORM = {
  id: '',
  nameGu: '',
  nameEn: '',
  boardName: 'GSSSB',
  examDate: '2026-12-15',
  totalQuestions: 100,
  marksPerCorrect: 1,
  negativePerWrong: 0.25,
  syllabusGu: '',
  syllabusEn: '',
  shiftsText: 'Shift 1 (Morning), Shift 2 (Afternoon)',
  promoTitle: '',
  promoUrl: '',
  promoBadge: 'NEW',
  cutUR: 64,
  cutEWS: 58,
  cutSEBC: 59,
  cutSC: 54,
  cutST: 48,
  active: true,
};

export function AdminRankManager({ lang, onExamsUpdated }: AdminRankManagerProps) {
  const [exams, setExams] = useState<CbrtExamConfig[]>([]);
  const [selectedExamId, setSelectedExamId] = useState<string>('');
  const [stats, setStats] = useState<CbrtExamStats | null>(null);
  const [submissions, setSubmissions] = useState<CbrtSubmission[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showPrintReport, setShowPrintReport] = useState(false);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // GujRank / Portal Auto-Import State
  const [importUrl, setImportUrl] = useState('');
  const [importRawText, setImportRawText] = useState('');
  const [showPasteFallback, setShowPasteFallback] = useState(false);
  const [importing, setImporting] = useState(false);
  const [savingBatch, setSavingBatch] = useState(false);
  const [importedPreview, setImportedPreview] = useState<
    Array<{ selected: boolean; exam: CbrtExamConfig }>
  >([]);

  const loadExamsList = useCallback(async () => {
    setLoading(true);
    try {
      const list = await loadCbrtExams(false);
      setExams(list);
      setSelectedExamId((prev) => (prev && list.some((e) => e.id === prev) ? prev : list[0]?.id || ''));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load exams.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadExamsList();
  }, [loadExamsList]);

  const loadExamAnalytics = useCallback(async (examId: string) => {
    if (!examId) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const [st, subs] = await Promise.all([
        loadCbrtExamStats(examId),
        loadRankSubmissionsForAdmin(examId, 500),
      ]);
      setStats(st);
      setSubmissions(subs);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load analytics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedExamId) {
      void loadExamAnalytics(selectedExamId);
    }
  }, [selectedExamId, loadExamAnalytics]);

  const activeExam = useMemo(
    () => exams.find((e) => e.id === selectedExamId) ?? exams[0] ?? null,
    [exams, selectedExamId],
  );

  const maxMarks = activeExam ? activeExam.totalQuestions * activeExam.marksPerCorrect : 100;
  const meanScore =
    stats && stats.totalCount > 0 ? Math.round((stats.sumRaw / stats.totalCount) * 100) / 100 : 0;

  const histogramBars = useMemo(
    () => computeHistogramBars(stats, maxMarks, 10),
    [stats, maxMarks],
  );
  const maxBarCount = Math.max(1, ...histogramBars.map((b) => b.count));

  const cutoffPreview = useMemo(() => {
    if (!activeExam) return null;
    return predictRankAndNormalization(
      meanScore,
      'UR',
      'M',
      activeExam.shifts[0]?.id || 'shift_1',
      stats,
      activeExam,
      true,
    ).categoryCutoffs;
  }, [activeExam, stats, meanScore]);

  const openEditForm = (exam: CbrtExamConfig) => {
    setForm({
      id: exam.id,
      nameGu: exam.nameGu,
      nameEn: exam.nameEn,
      boardName: exam.boardName,
      examDate: exam.examDate,
      totalQuestions: exam.totalQuestions,
      marksPerCorrect: exam.marksPerCorrect,
      negativePerWrong: exam.negativePerWrong,
      syllabusGu: exam.syllabusGu,
      syllabusEn: exam.syllabusEn,
      shiftsText: exam.shifts.map((s) => s.label).join(', '),
      promoTitle: exam.promoTitle || '',
      promoUrl: exam.promoUrl || '',
      promoBadge: exam.promoBadge || '',
      cutUR: exam.expectedCutoffs?.UR ?? 0,
      cutEWS: exam.expectedCutoffs?.EWS ?? 0,
      cutSEBC: exam.expectedCutoffs?.SEBC ?? 0,
      cutSC: exam.expectedCutoffs?.SC ?? 0,
      cutST: exam.expectedCutoffs?.ST ?? 0,
      active: exam.active,
    });
    setShowForm(true);
  };

  const handleSaveExam = async () => {
    if (!form.nameGu.trim() && !form.nameEn.trim()) {
      setErrorMsg(lang === 'gu' ? 'પરીક્ષાનું નામ લખો.' : 'Exam name is required.');
      return;
    }
    const safePromoUrl = form.promoUrl.trim() ? normalizeAttachmentUrl(form.promoUrl) : '';
    if (form.promoUrl.trim() && !safePromoUrl) {
      setErrorMsg(lang === 'gu' ? 'યોગ્ય https:// Promo URL નાખો.' : 'Enter a valid https:// Promo URL.');
      return;
    }
    const shifts = form.shiftsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 20)
      .map((label, idx) => ({ id: `shift_${idx + 1}`, label }));

    const slugId =
      form.id.trim() ||
      (form.nameEn || form.nameGu)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_|_$/g, '')
        .slice(0, 36) ||
      `exam_${Date.now().toString(36)}`;

    const payload: CbrtExamConfig = {
      id: slugId,
      nameGu: form.nameGu.trim() || form.nameEn.trim(),
      nameEn: form.nameEn.trim() || form.nameGu.trim(),
      boardName: form.boardName.trim() || 'GSSSB',
      examDate: form.examDate || new Date().toISOString().slice(0, 10),
      totalQuestions: Math.max(10, Math.min(400, Number(form.totalQuestions) || 100)),
      marksPerCorrect: Math.max(0.1, Math.min(10, Number(form.marksPerCorrect) || 1)),
      negativePerWrong: Math.max(0, Math.min(5, Number(form.negativePerWrong) || 0)),
      syllabusGu: form.syllabusGu.trim(),
      syllabusEn: form.syllabusEn.trim(),
      shifts: shifts.length > 0 ? shifts : [{ id: 'shift_1', label: 'Shift 1' }],
      promoTitle: form.promoTitle.trim() || undefined,
      promoUrl: safePromoUrl || undefined,
      promoBadge: form.promoBadge.trim() || undefined,
      expectedCutoffs: {
        UR: Number(form.cutUR) || undefined,
        EWS: Number(form.cutEWS) || undefined,
        SEBC: Number(form.cutSEBC) || undefined,
        SC: Number(form.cutSC) || undefined,
        ST: Number(form.cutST) || undefined,
      },
      active: form.active,
    };

    setSaving(true);
    setErrorMsg(null);
    setNotice(null);
    try {
      const id = await saveCbrtExam(payload);
      setShowForm(false);
      setForm(DEFAULT_FORM);
      await loadExamsList();
      setSelectedExamId(id);
      onExamsUpdated?.();
      setNotice(lang === 'gu' ? '✅ પરીક્ષા સેટિંગ્સ સેવ થઈ ગયા!' : '✅ CBRT exam saved!');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save exam.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteExam = async (examId: string) => {
    if (!window.confirm(lang === 'gu' ? 'શું આ પરીક્ષા દૂર કરવી છે?' : 'Delete this CBRT exam?')) return;
    try {
      await deleteCbrtExam(examId);
      await loadExamsList();
      onExamsUpdated?.();
      setNotice(lang === 'gu' ? 'પરીક્ષા દૂર કરવામાં આવી.' : 'Exam deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete exam.');
    }
  };

  const handleResetStats = async () => {
    if (!activeExam) return;
    if (
      !window.confirm(
        lang === 'gu'
          ? 'આ પરીક્ષાના કુલ રેંક આંકડા (histogram stats) 0 પર રીસેટ કરવા છે?'
          : 'Reset aggregate rank histogram stats for this exam to 0?',
      )
    ) {
      return;
    }
    try {
      await resetCbrtExamStats(activeExam.id);
      setStats(createEmptyExamStats(activeExam.id));
      setNotice(lang === 'gu' ? 'આંકડા રીસેટ થઈ ગયા.' : 'Aggregate stats reset.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to reset stats.');
    }
  };

  const handleAutoReadGujRankUrl = async () => {
    const check = validateCbrtUrl(importUrl);
    if (!check.ok) {
      setErrorMsg(check.error || 'Enter a valid https:// URL.');
      return;
    }
    setImporting(true);
    setErrorMsg(null);
    setNotice(null);
    try {
      const res = await fetch('/api/cbrt/import-gujrank', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: check.normalized }),
      });
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      if (!ct.includes('application/json')) {
        setShowPasteFallback(true);
        throw new Error(
          lang === 'gu'
            ? 'આ સ્ટેટિક હોસ્ટ પર સીધી લિંક ઓટો-રીડ બંધ છે. નીચેના "HTML / JSON / લખાણ પેસ્ટ" બોક્સમાં પેજનો ડેટા પેસ્ટ કરો અને "લોકલ ઓટો-પાર્સ" દબાવો.'
            : 'Direct link fetch is unavailable on this static host. Paste HTML/JSON or exam lines below and click Local Auto-Parse.',
        );
      }
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        exams?: CbrtExamConfig[];
        message?: string;
      };
      if (!res.ok || !json.ok || !Array.isArray(json.exams) || json.exams.length === 0) {
        setShowPasteFallback(true);
        throw new Error(
          json.error ||
            (lang === 'gu'
              ? 'લિંકમાંથી પરીક્ષાઓની યાદી મળી શકી નથી. નીચે HTML/JSON અથવા એક-એક લીટીમાં પરીક્ષાના નામ પેસ્ટ કરો.'
              : 'Could not detect exams from link. Paste HTML/JSON or one exam per line below.'),
        );
      }
      setImportedPreview(json.exams.map((exam) => ({ selected: true, exam })));
      setNotice(
        lang === 'gu'
          ? `✅ ${json.exams.length} અલગ-અલગ પરીક્ષાઓ ઓટો-રીડ થઈ ગઈ! નીચે સુધારો કરીને "Dropdown માં સેવ કરો" દબાવો.`
          : `✅ Auto-detected ${json.exams.length} separate exam(s)! Edit below if needed and click Save Selected.`,
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Auto-import failed.');
    } finally {
      setImporting(false);
    }
  };

  const handleLocalParseGujRank = () => {
    setErrorMsg(null);
    setNotice(null);
    const parsed = parseGujRankExamList(importRawText, importUrl.trim() || undefined);
    if (!parsed.ok || parsed.exams.length === 0) {
      setErrorMsg(parsed.message);
      return;
    }
    setImportedPreview(parsed.exams.map((exam) => ({ selected: true, exam })));
    setNotice(
      lang === 'gu'
        ? `✅ ${parsed.exams.length} અલગ-અલગ પરીક્ષાઓ પાર્સ થઈ ગઈ! નીચે તપાસી/સુધારીને સેવ કરો.`
        : `✅ Parsed ${parsed.exams.length} separate exam(s)! Review/edit below and save.`,
    );
  };

  const updatePreviewRow = (
    idx: number,
    patch: Partial<CbrtExamConfig> & { selected?: boolean },
  ) => {
    setImportedPreview((prev) =>
      prev.map((row, i) => {
        if (i !== idx) return row;
        const { selected, ...examPatch } = patch;
        const nextExam: CbrtExamConfig = { ...row.exam, ...examPatch };
        if (examPatch.nameGu !== undefined && examPatch.nameEn === undefined) {
          nextExam.nameEn = examPatch.nameGu;
        }
        return {
          selected: selected ?? row.selected,
          exam: nextExam,
        };
      }),
    );
  };

  const handleSaveImportedExams = async () => {
    const selected = importedPreview.filter((r) => r.selected).map((r) => r.exam);
    if (selected.length === 0) {
      setErrorMsg(lang === 'gu' ? 'ઓછામાં ઓછી એક પરીક્ષા પસંદ કરો.' : 'Select at least one exam.');
      return;
    }
    setSavingBatch(true);
    setErrorMsg(null);
    setNotice(null);
    try {
      let lastId = '';
      for (const exam of selected) {
        lastId = await saveCbrtExam(exam);
      }
      setImportedPreview([]);
      setImportRawText('');
      setShowPasteFallback(false);
      await loadExamsList();
      if (lastId) setSelectedExamId(lastId);
      onExamsUpdated?.();
      setNotice(
        lang === 'gu'
          ? `✅ ${selected.length} અલગ-અલગ પરીક્ષાઓ સફળતાપૂર્વક Dropdown માં ઉમેરાઈ ગઈ! હવે તમે કોઈપણ પરીક્ષા પસંદ કરી એડિટ કરી શકો છો.`
          : `✅ Saved ${selected.length} separate exam(s) to the dropdown! Select any exam to edit details anytime.`,
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save imported exams.');
    } finally {
      setSavingBatch(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Security & Selector Header */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#0F766E]" />
              <span>
                {lang === 'gu'
                  ? 'BharatGyanRank — એડમિન-ઓન્લી CBRT એનાલિટિક્સ & PDF રિપોર્ટ'
                  : 'BharatGyanRank — Admin-Only CBRT Analytics & PDF Reports'}
              </span>
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>
                {lang === 'gu'
                  ? '25,000+ વિદ્યાર્થીઓ માટે 1-ડોક હિસ્ટોગ્રામ સ્કેલ · વ્યક્તિગત ડેટા ફક્ત એડમિન લોગિન પછી જ ખુલે છે.'
                  : '25,000+ student scale via compact histogram aggregate · personal student data restricted strictly to verified Admin.'}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setForm(DEFAULT_FORM);
                setShowForm((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? 'નવી CBRT પરીક્ષા ઉમેરો' : 'Add CBRT Exam'}</span>
            </button>
            <button
              type="button"
              onClick={() => selectedExamId && void loadExamAnalytics(selectedExamId)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Exam Dropdown + Quick Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select CBRT Exam"
            value={selectedExamId}
            onChange={(e) => setSelectedExamId(e.target.value)}
            className="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-stone-300 bg-[#FAF8F4] text-xs font-bold text-slate-900"
          >
            {exams.length === 0 && (
              <option value="">{lang === 'gu' ? 'Not Selected / કોઈ પરીક્ષા નથી' : 'Not Selected'}</option>
            )}
            {exams.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.nameGu} ({ex.totalQuestions} Qs · +{ex.marksPerCorrect} / -{ex.negativePerWrong}) {ex.active ? '● LIVE' : '○ CLOSED'}
              </option>
            ))}
          </select>

          {activeExam && (
            <>
              <button
                type="button"
                onClick={() => openEditForm(activeExam)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>{lang === 'gu' ? 'એડિટ / સિલેબસ / કટ-ઓફ' : 'Edit Scheme'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPrintReport(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{lang === 'gu' ? 'PDF રિપોર્ટ પ્રિન્ટ' : 'PDF Report'}</span>
              </button>
              <button
                type="button"
                disabled={submissions.length === 0}
                onClick={() =>
                  exportCsv(
                    `bharatgyanrank_${activeExam.id}.csv`,
                    ['Name', 'Roll No (Last 4 Digits)', 'Category', 'Gender', 'Horizontal', 'Shift', 'Correct', 'Wrong', 'Unattempted', 'Raw Score', 'Normalized'],
                    submissions.map((s) => [
                      s.studentName,
                      maskRollNumber(s.rollMasked),
                      s.category,
                      s.gender,
                      s.horizontalCategory,
                      s.shiftId,
                      s.correct,
                      s.wrong,
                      s.unattempted,
                      s.rawScore,
                      s.normalizedScore,
                    ]),
                  )
                }
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-bold text-slate-700 cursor-pointer disabled:opacity-40"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CSV</span>
              </button>
            </>
          )}
        </div>

        {notice && <p className="text-xs font-bold text-emerald-700">{notice}</p>}
        {errorMsg && <p className="text-xs font-bold text-rose-700">{errorMsg}</p>}
      </div>

      {/* GujRank / Exam Portal Auto-Import Card */}
      <div className="bg-white rounded-2xl border border-teal-200 p-4 sm:p-5 space-y-3 text-xs">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h4 className="font-extrabold text-[#0F766E] flex items-center gap-1.5 text-sm">
              <Link2 className="w-4 h-4" />
              <span>
                {lang === 'gu'
                  ? 'GujRank / પરીક્ષા લિંક ઓટો-રીડ → અલગ-અલગ Dropdown Exams'
                  : 'Auto-Import Exams from GujRank Link / HTML / JSON'}
              </span>
            </h4>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              {lang === 'gu'
                ? 'અહીં GujRank અથવા કોઈપણ આન્સર કી પોર્ટલની લિંક પેસ્ટ કરો — દરેક પરીક્ષા અલગ-અલગ Dropdown માં પોતાની માર્કિંગ સ્કીમ સાથે આવી જશે અને પછી તમે તેમાં કોઈપણ સુધારો કરી શકશો.'
                : 'Paste a GujRank or exam portal URL to automatically split exams into separate editable dropdown entries with independent marking schemes.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPasteFallback((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-200 bg-[#FAF8F4] text-slate-700 font-bold text-[11px] cursor-pointer"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>
              {showPasteFallback
                ? lang === 'gu'
                  ? 'પેસ્ટ બોક્સ બંધ કરો'
                  : 'Hide Paste Box'
                : lang === 'gu'
                  ? 'HTML / JSON / લખાણ પેસ્ટ કરો'
                  : 'Paste HTML / JSON / List'}
            </span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="url"
            value={importUrl}
            onChange={(e) => setImportUrl(e.target.value)}
            placeholder="https://share.google/A0JWIadCoiyqEJnWH"
            className="flex-1 px-3.5 py-2 rounded-xl border border-stone-300 bg-[#FAF8F4] text-xs font-medium"
          />
          <button
            type="button"
            disabled={importing || !importUrl.trim()}
            onClick={() => void handleAutoReadGujRankUrl()}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer disabled:opacity-50 shrink-0"
          >
            {importing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Link2 className="w-3.5 h-3.5" />}
            <span>{lang === 'gu' ? 'લિંક ઓટો-રીડ કરો' : 'Auto-Read Link'}</span>
          </button>
        </div>

        {showPasteFallback && (
          <div className="space-y-2 rounded-xl bg-[#FAF8F4] border border-stone-200 p-3">
            <textarea
              rows={4}
              value={importRawText}
              onChange={(e) => setImportRawText(e.target.value)}
              placeholder={
                lang === 'gu'
                  ? 'GujRank પેજનું HTML/JSON અથવા એક લીટીમાં એક પરીક્ષા પેસ્ટ કરો:\nGSSSB CCE 2026 | 100 | +1 | -0.25\nGPSSB Talati 2026 | 100 | +1 | -0.33\nGPRB LRD Constable 2026 | 200 | +1 | -0.25'
                  : 'Paste GujRank HTML/JSON or one exam per line:\nGSSSB CCE 2026 | 100 | +1 | -0.25\nGPSSB Talati 2026 | 100 | +1 | -0.33'
              }
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-mono text-[11px]"
            />
            <button
              type="button"
              disabled={!importRawText.trim()}
              onClick={handleLocalParseGujRank}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white font-bold cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? 'લોકલ ઓટો-પાર્સ (અલગ પરીક્ષાઓ બનાવો)' : 'Local Auto-Parse Exams'}</span>
            </button>
          </div>
        )}

        {importedPreview.length > 0 && (
          <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-extrabold text-emerald-900">
                {lang === 'gu'
                  ? `મળેલી પરીક્ષાઓ (${importedPreview.filter((r) => r.selected).length}/${importedPreview.length} પસંદ કરેલ) — સેવ કરતાં પહેલાં કોઈપણ સુધારો કરો:`
                  : `Detected Exams (${importedPreview.filter((r) => r.selected).length}/${importedPreview.length} selected) — edit any field before saving:`}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setImportedPreview([])}
                  className="px-2.5 py-1 rounded-lg bg-white border border-stone-300 text-slate-600 font-bold cursor-pointer"
                >
                  {lang === 'gu' ? 'રદ કરો' : 'Clear'}
                </button>
                <button
                  type="button"
                  disabled={savingBatch}
                  onClick={() => void handleSaveImportedExams()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold cursor-pointer disabled:opacity-50"
                >
                  {savingBatch ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                  <span>
                    {lang === 'gu'
                      ? 'પસંદ કરેલી પરીક્ષાઓ Dropdown માં સેવ કરો'
                      : 'Save Selected to Dropdown'}
                  </span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto max-h-72 overflow-y-auto">
              <table className="w-full text-left text-[11px] border-collapse">
                <thead className="sticky top-0 bg-emerald-100/80 text-emerald-950">
                  <tr>
                    <th className="p-1.5 w-8">✓</th>
                    <th className="p-1.5 min-w-[200px]">{lang === 'gu' ? 'પરીક્ષાનું નામ' : 'Exam Name'}</th>
                    <th className="p-1.5 min-w-[95px]">{lang === 'gu' ? 'બોર્ડ' : 'Board'}</th>
                    <th className="p-1.5 w-16">{lang === 'gu' ? 'પ્રશ્નો' : 'Qs'}</th>
                    <th className="p-1.5 w-14">+</th>
                    <th className="p-1.5 w-14">-</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100 bg-white">
                  {importedPreview.map((row, idx) => (
                    <tr key={`${row.exam.id}_${idx}`}>
                      <td className="p-1.5">
                        <input
                          type="checkbox"
                          checked={row.selected}
                          onChange={(e) => updatePreviewRow(idx, { selected: e.target.checked })}
                        />
                      </td>
                      <td className="p-1.5">
                        <input
                          type="text"
                          value={row.exam.nameGu}
                          onChange={(e) => updatePreviewRow(idx, { nameGu: e.target.value })}
                          className="w-full px-2 py-1 rounded border border-stone-200 font-semibold"
                        />
                      </td>
                      <td className="p-1.5">
                        <input
                          type="text"
                          value={row.exam.boardName}
                          onChange={(e) => updatePreviewRow(idx, { boardName: e.target.value })}
                          className="w-full px-2 py-1 rounded border border-stone-200"
                        />
                      </td>
                      <td className="p-1.5">
                        <input
                          type="number"
                          min={10}
                          max={400}
                          value={row.exam.totalQuestions}
                          onChange={(e) =>
                            updatePreviewRow(idx, {
                              totalQuestions: Math.max(10, Math.min(400, Number(e.target.value) || 100)),
                            })
                          }
                          className="w-full px-1.5 py-1 rounded border border-stone-200 tabular-nums"
                        />
                      </td>
                      <td className="p-1.5">
                        <input
                          type="number"
                          step="0.25"
                          min={0.1}
                          max={10}
                          value={row.exam.marksPerCorrect}
                          onChange={(e) =>
                            updatePreviewRow(idx, {
                              marksPerCorrect: Math.max(0.1, Number(e.target.value) || 1),
                            })
                          }
                          className="w-full px-1.5 py-1 rounded border border-stone-200 tabular-nums"
                        />
                      </td>
                      <td className="p-1.5">
                        <input
                          type="number"
                          step="0.01"
                          min={0}
                          max={5}
                          value={row.exam.negativePerWrong}
                          onChange={(e) =>
                            updatePreviewRow(idx, {
                              negativePerWrong: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-full px-1.5 py-1 rounded border border-stone-200 tabular-nums"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Exam Config Form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-teal-200 p-4 sm:p-5 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <h4 className="font-extrabold text-[#0F766E]">
              {form.id ? (lang === 'gu' ? 'CBRT પરીક્ષા સુધારો' : 'Edit CBRT Exam') : lang === 'gu' ? 'નવી CBRT પરીક્ષા ઉમેરો' : 'Create New CBRT Exam'}
            </h4>
            <button type="button" onClick={() => setShowForm(false)} className="p-1 cursor-pointer">
              <X className="w-4 h-4 text-slate-500" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'પરીક્ષાનું નામ (ગુજરાતી) *' : 'Exam Name (GU) *'}</span>
              <input type="text" value={form.nameGu} onChange={(e) => setForm({ ...form, nameGu: e.target.value })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'પરીક્ષાનું નામ (English)' : 'Exam Name (EN)'}</span>
              <input type="text" value={form.nameEn} onChange={(e) => setForm({ ...form, nameEn: e.target.value })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'બોર્ડ (GSSSB/GPSSB/GPSC)' : 'Board Name'}</span>
              <input type="text" value={form.boardName} onChange={(e) => setForm({ ...form, boardName: e.target.value })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'કુલ પ્રશ્નો' : 'Total Questions'}</span>
              <input type="number" min={10} max={400} value={form.totalQuestions} onChange={(e) => setForm({ ...form, totalQuestions: Number(e.target.value) })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'સાચા જવાબના માર્ક્સ (+)' : 'Marks per Correct (+)'}</span>
              <input type="number" step="0.25" min={0.1} max={10} value={form.marksPerCorrect} onChange={(e) => setForm({ ...form, marksPerCorrect: Number(e.target.value) })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'ખોટા જવાબના કપાતા માર્ક્સ (-)' : 'Negative per Wrong (-)'}</span>
              <input type="number" step="0.01" min={0} max={5} value={form.negativePerWrong} onChange={(e) => setForm({ ...form, negativePerWrong: Number(e.target.value) })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'પરીક્ષા તારીખ' : 'Exam Date'}</span>
              <input type="date" value={form.examDate} onChange={(e) => setForm({ ...form, examDate: e.target.value })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1 md:col-span-2">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'શિફ્ટ યાદી (અલ્પવિરામથી અલગ)' : 'Shifts (comma-separated)'}</span>
              <input type="text" value={form.shiftsText} onChange={(e) => setForm({ ...form, shiftsText: e.target.value })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1 md:col-span-3">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'સિલેબસ અને માર્કિંગ નિયમ (GU)' : 'Syllabus & Marking Summary (GU)'}</span>
              <textarea rows={2} value={form.syllabusGu} onChange={(e) => setForm({ ...form, syllabusGu: e.target.value })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'ભવિષ્યની પરીક્ષા જાહેરાત શીર્ષક' : 'Exam Promo Banner Title'}</span>
              <input type="text" value={form.promoTitle} onChange={(e) => setForm({ ...form, promoTitle: e.target.value })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'જાહેરાત લિંક (URL)' : 'Promo Link URL'}</span>
              <input type="url" value={form.promoUrl} onChange={(e) => setForm({ ...form, promoUrl: e.target.value })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">{lang === 'gu' ? 'જાહેરાત બેજ' : 'Promo Badge'}</span>
              <input type="text" value={form.promoBadge} onChange={(e) => setForm({ ...form, promoBadge: e.target.value })} className="w-full px-3 py-1.5 rounded-lg border border-stone-300" />
            </label>
          </div>
          <div className="grid grid-cols-5 gap-2 pt-1">
            {(['cutUR', 'cutEWS', 'cutSEBC', 'cutSC', 'cutST'] as const).map((k) => (
              <label key={k} className="space-y-1">
                <span className="text-[10px] font-bold text-slate-600">{k.replace('cut', '')} Cut-off</span>
                <input
                  type="number"
                  step="0.5"
                  value={form[k]}
                  onChange={(e) => setForm({ ...form, [k]: Number(e.target.value) })}
                  className="w-full px-2 py-1.5 rounded-lg border border-stone-300"
                />
              </label>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100">
            <label className="inline-flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
              <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
              <span>{lang === 'gu' ? 'વિદ્યાર્થીઓ માટે સક્રિય રાખો' : 'Active for students'}</span>
            </label>
            <div className="flex items-center gap-2">
              {form.id && (
                <button
                  type="button"
                  onClick={() => void handleDeleteExam(form.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 font-bold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'ડિલીટ' : 'Delete'}</span>
                </button>
              )}
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSaveExam()}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#0F766E] text-white font-bold cursor-pointer disabled:opacity-50"
              >
                {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{lang === 'gu' ? 'પરીક્ષા સેવ કરો' : 'Save Exam'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Analytics KPI Summary */}
      {activeExam && stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-white rounded-xl border border-stone-200 p-3.5">
            <p className="text-[11px] font-bold text-slate-500">{lang === 'gu' ? 'કુલ વિદ્યાર્થીઓ' : 'Total Candidates'}</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">{stats.totalCount.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-teal-50 rounded-xl border border-teal-200 p-3.5">
            <p className="text-[11px] font-bold text-teal-800">{lang === 'gu' ? 'સરેરાશ માર્ક્સ' : 'Average Score'}</p>
            <p className="text-2xl font-extrabold text-[#0F766E] tabular-nums mt-1">{meanScore} / {maxMarks}</p>
          </div>
          <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-3.5">
            <p className="text-[11px] font-bold text-emerald-800">{lang === 'gu' ? 'સૌથી વધુ માર્ક્સ' : 'Highest Score'}</p>
            <p className="text-2xl font-extrabold text-emerald-900 tabular-nums mt-1">{stats.totalCount > 0 ? stats.maxRaw : 0}</p>
          </div>
          <div className="bg-amber-50 rounded-xl border border-amber-200 p-3.5 flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold text-amber-800">{lang === 'gu' ? 'માર્કિંગ સ્કીમ' : 'Scheme'}</p>
              <p className="text-lg font-extrabold text-amber-900 mt-1">+{activeExam.marksPerCorrect} / -{activeExam.negativePerWrong}</p>
            </div>
            <button
              type="button"
              onClick={() => void handleResetStats()}
              title="Reset stats"
              className="p-2 rounded-lg bg-white border border-amber-200 text-amber-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Score Distribution Histogram + Category/Cutoff Breakdown */}
      {activeExam && stats && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-3">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
              {lang === 'gu' ? 'માર્ક્સ વિતરણ (Score Distribution)' : 'Score Distribution Histogram'}
            </h4>
            <div className="space-y-1.5">
              {histogramBars.map((bar) => (
                <div key={bar.label} className="grid grid-cols-[64px_1fr_42px] items-center gap-2 text-[11px]">
                  <span className="font-mono font-bold text-slate-600">{bar.label}</span>
                  <div className="h-4 bg-stone-100 rounded-md overflow-hidden">
                    <div
                      className="h-full bg-[#0F766E] rounded-md transition-all"
                      style={{ width: `${(bar.count / maxBarCount) * 100}%` }}
                    />
                  </div>
                  <span className="font-bold text-slate-800 text-right tabular-nums">{bar.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-3">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
              {lang === 'gu' ? 'કેટેગરી મુજબ અંદાજિત કટ-ઓફ & વિદ્યાર્થી સંખ્યા' : 'Category Counts & Estimated Cut-Offs'}
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 text-slate-500">
                    <th className="py-1.5">Category</th>
                    <th className="py-1.5 text-right">Candidates</th>
                    <th className="py-1.5 text-right">Avg Score</th>
                    <th className="py-1.5 text-right">Est. Cut-off</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {CBRT_CATEGORIES.map((cat) => {
                    const g = stats.categoryStats[cat.id];
                    const avg = g && g.count > 0 ? Math.round((g.sum / g.count) * 100) / 100 : '—';
                    return (
                      <tr key={cat.id}>
                        <td className="py-2 font-bold text-slate-800">{cat.labelEn}</td>
                        <td className="py-2 text-right tabular-nums">{g?.count ?? 0}</td>
                        <td className="py-2 text-right tabular-nums">{avg}</td>
                        <td className="py-2 text-right font-extrabold text-[#0F766E] tabular-nums">
                          {cutoffPreview?.[cat.id as CbrtCategory] ?? '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Recent Submissions Table (Bounded to 500 rows for speed) */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
            {lang === 'gu'
              ? `તાજેતરના વિદ્યાર્થી સ્કોર (${submissions.length} બતાવેલ · ફક્ત એડમિન માટે)`
              : `Recent Submissions (${submissions.length} shown · Admin only)`}
          </h4>
        </div>
        {submissions.length === 0 ? (
          <p className="text-xs text-slate-500 py-6 text-center">
            {lang === 'gu' ? 'આ પરીક્ષા માટે હજી કોઈ વિદ્યાર્થીએ સ્કોર સેવ કર્યો નથી.' : 'No student submissions saved for this exam yet.'}
          </p>
        ) : (
          <div className="overflow-x-auto max-h-72 overflow-y-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="sticky top-0 bg-stone-50">
                <tr className="border-b border-stone-200 text-slate-500">
                  <th className="py-2 pr-3">#</th>
                  <th className="py-2 pr-3">Student</th>
                  <th className="py-2 pr-3">Cat / Gender</th>
                  <th className="py-2 pr-3">Shift</th>
                  <th className="py-2 pr-3 text-right">Right / Wrong</th>
                  <th className="py-2 pr-3 text-right">Raw</th>
                  <th className="py-2 text-right">Norm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {submissions.slice(0, 100).map((s, idx) => (
                  <tr key={s.id}>
                    <td className="py-2 pr-3 font-mono text-slate-500">{idx + 1}</td>
                    <td className="py-2 pr-3">
                      <span className="font-bold text-slate-900">{s.studentName}</span>
                      <span className="ml-1.5 text-[10px] font-mono text-slate-500">{maskRollNumber(s.rollMasked)}</span>
                    </td>
                    <td className="py-2 pr-3 font-semibold">{s.category} / {s.gender}</td>
                    <td className="py-2 pr-3 text-slate-600">{s.shiftId}</td>
                    <td className="py-2 pr-3 text-right tabular-nums">
                      <span className="text-emerald-700 font-bold">{s.correct}</span> /{' '}
                      <span className="text-rose-700 font-bold">{s.wrong}</span>
                    </td>
                    <td className="py-2 pr-3 text-right font-extrabold text-slate-900 tabular-nums">{s.rawScore}</td>
                    <td className="py-2 text-right font-bold text-[#0F766E] tabular-nums">{s.normalizedScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Print-Ready PDF Report Modal */}
      {showPrintReport && activeExam && stats && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="no-print flex items-center justify-between border-b border-stone-200 pb-3">
              <span className="text-sm font-extrabold text-slate-900">
                {lang === 'gu' ? 'BharatGyanRank — PDF એનાલિસિસ રિપોર્ટ' : 'BharatGyanRank — Printable PDF Report'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'PDF સેવ / પ્રિન્ટ' : 'Print / Save PDF'}</span>
                </button>
                <button type="button" onClick={() => setShowPrintReport(false)} className="p-1.5 rounded-lg hover:bg-stone-100 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4 text-xs text-slate-800">
              <div className="border-b-2 border-[#0F766E] pb-3">
                <h2 className="text-xl font-extrabold text-slate-950">BharatGyanPath — BharatGyanRank Analysis Report</h2>
                <p className="text-sm font-bold text-[#0F766E] mt-0.5">{activeExam.nameGu}</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Board: {activeExam.boardName} · Date: {activeExam.examDate} · Questions: {activeExam.totalQuestions} · Marking: +{activeExam.marksPerCorrect} / -{activeExam.negativePerWrong} · Generated: {new Date().toLocaleDateString('en-IN')}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                  <ShieldCheck className="w-3 h-3" />
                  <span>
                    {lang === 'gu'
                      ? 'ગોપનીયતા સુરક્ષા: રોલ નંબરના ફક્ત છેલ્લા 4 અંક (****1234) જ દર્શાવેલ છે.'
                      : 'Privacy Protected: Only the last 4 digits of Roll Numbers (****1234) are shown.'}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                  <p className="text-[10px] font-bold text-slate-500">TOTAL CANDIDATES</p>
                  <p className="text-xl font-extrabold">{stats.totalCount.toLocaleString('en-IN')}</p>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                  <p className="text-[10px] font-bold text-slate-500">AVERAGE SCORE</p>
                  <p className="text-xl font-extrabold">{meanScore} / {maxMarks}</p>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                  <p className="text-[10px] font-bold text-slate-500">HIGHEST SCORE</p>
                  <p className="text-xl font-extrabold">{stats.totalCount > 0 ? stats.maxRaw : 0}</p>
                </div>
              </div>

              <div>
                <h3 className="font-extrabold text-slate-900 mb-1.5">Category-Wise Summary & Cut-Off Estimate</h3>
                <table className="w-full border border-stone-200 text-left text-xs">
                  <thead className="bg-stone-100">
                    <tr>
                      <th className="p-2 border-b border-stone-200">Category</th>
                      <th className="p-2 border-b border-stone-200 text-right">Candidates</th>
                      <th className="p-2 border-b border-stone-200 text-right">Avg Raw Score</th>
                      <th className="p-2 border-b border-stone-200 text-right">Est. Cut-off</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CBRT_CATEGORIES.map((cat) => {
                      const g = stats.categoryStats[cat.id];
                      const avg = g && g.count > 0 ? Math.round((g.sum / g.count) * 100) / 100 : '—';
                      return (
                        <tr key={cat.id} className="border-b border-stone-100">
                          <td className="p-2 font-bold">{cat.labelEn}</td>
                          <td className="p-2 text-right">{g?.count ?? 0}</td>
                          <td className="p-2 text-right">{avg}</td>
                          <td className="p-2 text-right font-bold">{cutoffPreview?.[cat.id as CbrtCategory] ?? '—'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {Object.keys(stats.shiftStats).length > 0 && (
                <div>
                  <h3 className="font-extrabold text-slate-900 mb-1.5">Shift-Wise Normalization Stats</h3>
                  <table className="w-full border border-stone-200 text-left text-xs">
                    <thead className="bg-stone-100">
                      <tr>
                        <th className="p-2 border-b border-stone-200">Shift</th>
                        <th className="p-2 border-b border-stone-200 text-right">Count</th>
                        <th className="p-2 border-b border-stone-200 text-right">Mean</th>
                        <th className="p-2 border-b border-stone-200 text-right">Max</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(stats.shiftStats).map(([shId, s]) => (
                        <tr key={shId} className="border-b border-stone-100">
                          <td className="p-2 font-bold">{shId}</td>
                          <td className="p-2 text-right">{s.count}</td>
                          <td className="p-2 text-right">{s.count > 0 ? Math.round((s.sum / s.count) * 100) / 100 : 0}</td>
                          <td className="p-2 text-right">{s.max}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {submissions.length > 0 && (
                <div>
                  <h3 className="font-extrabold text-slate-900 mb-1.5">
                    {lang === 'gu'
                      ? `વિદ્યાર્થી મેરિટ લિસ્ટ (રોલ નંબરના ફક્ત છેલ્લા 4 અંક · કુલ ${submissions.length})`
                      : `Candidate Merit List (Last 4 Digits of Roll No. Only · ${submissions.length} Shown)`}
                  </h3>
                  <table className="w-full border border-stone-200 text-left text-[11px]">
                    <thead className="bg-stone-100">
                      <tr>
                        <th className="p-1.5 border-b border-stone-200">#</th>
                        <th className="p-1.5 border-b border-stone-200">Roll No. (Last 4)</th>
                        <th className="p-1.5 border-b border-stone-200">Cat / Gender</th>
                        <th className="p-1.5 border-b border-stone-200">Shift</th>
                        <th className="p-1.5 border-b border-stone-200 text-right">R / W / S</th>
                        <th className="p-1.5 border-b border-stone-200 text-right">Raw</th>
                        <th className="p-1.5 border-b border-stone-200 text-right">Normalized</th>
                      </tr>
                    </thead>
                    <tbody>
                      {submissions.map((s, idx) => (
                        <tr key={s.id} className="border-b border-stone-100">
                          <td className="p-1.5 font-mono text-slate-500">{idx + 1}</td>
                          <td className="p-1.5 font-mono font-bold text-slate-900">{maskRollNumber(s.rollMasked)}</td>
                          <td className="p-1.5 font-semibold">{s.category} / {s.gender}</td>
                          <td className="p-1.5 text-slate-600">{s.shiftId}</td>
                          <td className="p-1.5 text-right tabular-nums">
                            {s.correct} / {s.wrong} / {s.unattempted}
                          </td>
                          <td className="p-1.5 text-right font-bold tabular-nums">{s.rawScore}</td>
                          <td className="p-1.5 text-right font-extrabold text-[#0F766E] tabular-nums">{s.normalizedScore}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <p className="text-[10px] text-slate-500 pt-2 border-t border-stone-200">
                Confidential Admin Report — BharatGyanPath (bharatgyanpathclasses.com). For student privacy, only the last 4 digits of Roll Numbers are displayed (no full roll numbers, emails, or answer-key URLs).
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
