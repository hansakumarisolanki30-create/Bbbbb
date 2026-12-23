import {
  CheckCircle2,
  Eye,
  Lock,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { useState } from 'react';
import { BOARD_SUBJECTS } from '../data/gshsebCatalog';
import {
  BoardStandard,
  BoardStream,
  GcertAdminContentItem,
} from '../types/gshseb';
import { AccessTier, Language } from '../types/portal';
import { ACCESS_TIER_OPTIONS, normalizeAccessTier } from '../utils/entitlementUtils';
import {
  validateBulkQuestionsCsv,
  validateBulkQuestionsJson,
} from '../utils/gcertEngine';

interface GcertAdminPanelProps {
  lang: Language;
  isAdmin: boolean;
  adminEmail: string;
  items: GcertAdminContentItem[];
  onSaveItem: (item: GcertAdminContentItem) => Promise<void> | void;
  onDeleteItem: (id: string) => Promise<void> | void;
  onBulkImport: (items: GcertAdminContentItem[]) => Promise<void> | void;
}

const SAMPLE_CSV = `standard,stream,subjectId,questionGu,questionEn,opt1,opt2,opt3,opt4,correctIndex,explanationGu,explanationEn,difficulty
10,general,science,પાણીનું રાસાયણિક સૂત્ર શું છે?,What is the chemical formula of water?,H2O,CO2,O2,NaCl,0,પાણીમાં 2 હાઇડ્રોજન અને 1 ઓક્સિજન પરમાણુ હોય છે.,Water contains 2 H and 1 O atoms.,easy`;

const SAMPLE_JSON = JSON.stringify(
  [
    {
      standard: 12,
      stream: 'arts',
      subjectId: 'psychology',
      questionGu: 'IQ નું સૂત્ર કોણે લોકપ્રિય બનાવ્યું?',
      questionEn: 'Which formula defines Intelligence Quotient (IQ)?',
      options: ['(MA / CA) × 100', '(CA / MA) × 100', 'MA + CA', 'MA × CA'],
      correctIndex: 0,
      explanationGu: 'IQ = (માનસિક વય / શારીરિક વય) × 100.',
      explanationEn: 'IQ equals Mental Age divided by Chronological Age times 100.',
      difficulty: 'easy',
    },
  ],
  null,
  2,
);

export function GcertAdminPanel({
  lang,
  isAdmin,
  adminEmail,
  items,
  onSaveItem,
  onDeleteItem,
  onBulkImport,
}: GcertAdminPanelProps) {
  const [contentType, setContentType] = useState<'chapter' | 'mcq' | 'paper'>('mcq');
  const [standard, setStandard] = useState<BoardStandard>(10);
  const [stream, setStream] = useState<BoardStream>('general');
  const [subjectId, setSubjectId] = useState('science');
  const [titleGu, setTitleGu] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [bodyGu, setBodyGu] = useState('');
  const [bodyEn, setBodyEn] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [accessTier, setAccessTier] = useState<AccessTier>('locked');
  const [publishDate, setPublishDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [textbookEdition, setTextbookEdition] = useState('GCERT 2025-26');
  const [imageUrl, setImageUrl] = useState('');
  const [opts, setOpts] = useState(['', '', '', '']);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [formMsg, setFormMsg] = useState<string | null>(null);

  const [bulkMode, setBulkMode] = useState<'csv' | 'json'>('csv');
  const [bulkText, setBulkText] = useState(SAMPLE_CSV);
  const [bulkErrors, setBulkErrors] = useState<string[]>([]);
  const [bulkPreview, setBulkPreview] = useState<GcertAdminContentItem[]>([]);

  if (!isAdmin) {
    return (
      <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-3 shadow-2xs">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 mx-auto flex items-center justify-center">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-extrabold text-slate-900">
          {lang === 'gu' ? 'એડમિન CMS — સુરક્ષિત વિભાગ' : 'Admin CMS — Restricted Access'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
          {lang === 'gu'
            ? `પ્રકરણો, નોટ્સ, MCQs, મોડેલ પેપર અને CSV/JSON બલ્ક અપલોડ ફક્ત અધિકૃત એડમિન (${adminEmail}) માટે જ ઉપલબ્ધ છે.`
            : `Managing standards, subjects, chapters, MCQs, model papers, and bulk CSV/JSON uploads requires verified admin sign-in (${adminEmail}).`}
        </p>
      </div>
    );
  }

  const effectiveStream: BoardStream = standard >= 11 ? stream : 'general';
  const subjectChoices = BOARD_SUBJECTS.filter(
    (s) => s.standards.includes(standard) && s.stream === effectiveStream,
  );

  const handleAddSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleGu.trim() && !titleEn.trim()) {
      setFormMsg(lang === 'gu' ? 'કૃપા કરીને ગુજરાતી અથવા અંગ્રેજી શીર્ષક લખો.' : 'Please enter a Gujarati or English title.');
      return;
    }
    if (contentType === 'mcq' && opts.some((o) => !o.trim())) {
      setFormMsg(lang === 'gu' ? 'MCQ માટે ચારેય વિકલ્પો જરૂરી છે.' : 'All 4 options are required for an MCQ.');
      return;
    }

    const newItem: GcertAdminContentItem = {
      id: `cms_${Date.now()}`,
      contentType,
      standard,
      stream: effectiveStream,
      subjectId: subjectChoices.some((s) => s.id === subjectId) ? subjectId : subjectChoices[0]?.id ?? 'maths',
      titleGu: titleGu.trim() || titleEn.trim(),
      titleEn: titleEn.trim() || titleGu.trim(),
      bodyGu: bodyGu.trim() || titleGu.trim(),
      bodyEn: bodyEn.trim() || titleEn.trim(),
      ...(contentType === 'mcq'
        ? {
            optionsGu: opts.map((o) => o.trim()),
            optionsEn: opts.map((o) => o.trim()),
            correctIndex,
            explanationGu: bodyGu.trim(),
            explanationEn: bodyEn.trim(),
          }
        : {}),
      status,
      accessTier,
      publishDate,
      textbookEdition: textbookEdition.trim() || undefined,
      imageUrl: imageUrl.trim() || undefined,
      updatedAt: new Date().toISOString(),
    };

    await onSaveItem(newItem);
    setTitleGu('');
    setTitleEn('');
    setBodyGu('');
    setBodyEn('');
    setOpts(['', '', '', '']);
    setFormMsg(lang === 'gu' ? 'સામગ્રી સફળતાપૂર્વક સેવ થઈ!' : 'Content item saved!');
  };

  const handleValidateBulk = () => {
    const res =
      bulkMode === 'csv'
        ? validateBulkQuestionsCsv(bulkText)
        : validateBulkQuestionsJson(bulkText);
    setBulkErrors(res.errors);
    setBulkPreview(res.items);
  };

  const handleCommitBulk = async () => {
    if (bulkPreview.length === 0) return;
    await onBulkImport(bulkPreview);
    setFormMsg(
      lang === 'gu'
        ? `${bulkPreview.length} પ્રશ્નો સફળતાપૂર્વક ઉમેરાયા!`
        : `Imported ${bulkPreview.length} validated questions!`,
    );
    setBulkPreview([]);
  };

  return (
    <div className="space-y-5">
      {/* Add Single Item Form */}
      <form
        onSubmit={handleAddSingle}
        className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-2xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
              {lang === 'gu' ? 'Admin CMS · સામગ્રી વ્યવસ્થાપન' : 'Admin CMS · Content Manager'}
            </div>
            <h2 className="text-lg font-extrabold text-slate-900">
              {lang === 'gu' ? 'નવું પ્રકરણ / MCQ / મોડેલ પેપર ઉમેરો' : 'Add Chapter / MCQ / Model Paper'}
            </h2>
          </div>
          {formMsg && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {formMsg}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <select value={contentType} onChange={(e) => setContentType(e.target.value as 'chapter' | 'mcq' | 'paper')} className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2 font-semibold">
            <option value="mcq">MCQ Question</option>
            <option value="chapter">Chapter / Note</option>
            <option value="paper">Model Paper</option>
          </select>

          <select value={standard} onChange={(e) => setStandard(Number(e.target.value) as BoardStandard)} className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2 font-semibold">
            {[6, 7, 8, 9, 10, 11, 12].map((s) => (
              <option key={s} value={s}>Std {s}</option>
            ))}
          </select>

          {standard >= 11 && (
            <select value={stream} onChange={(e) => setStream(e.target.value as BoardStream)} className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2 font-semibold">
              <option value="general">{lang === 'gu' ? 'Not Selected / સામાન્ય' : 'Not Selected (General)'}</option>
              <option value="science">Science</option>
              <option value="commerce">Commerce</option>
              <option value="arts">Arts</option>
            </select>
          )}

          <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2 font-semibold">
            {subjectChoices.map((s) => (
              <option key={s.id} value={s.id}>{s.name[lang]}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input value={titleGu} onChange={(e) => setTitleGu(e.target.value)} placeholder="ગુજરાતી શીર્ષક / પ્રશ્ન" className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2 text-xs" />
          <input value={titleEn} onChange={(e) => setTitleEn(e.target.value)} placeholder="English Title / Question" className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2 text-xs" />
          <textarea value={bodyGu} onChange={(e) => setBodyGu(e.target.value)} rows={2} placeholder="ગુજરાતી નોટ્સ / સમજૂતી" className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2 text-xs" />
          <textarea value={bodyEn} onChange={(e) => setBodyEn(e.target.value)} rows={2} placeholder="English Notes / Explanation" className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2 text-xs" />
        </div>

        {contentType === 'mcq' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs">
            {opts.map((val, i) => (
              <input
                key={i}
                value={val}
                onChange={(e) => setOpts((prev) => prev.map((v, idx) => (idx === i ? e.target.value : v)))}
                placeholder={`Option ${String.fromCharCode(65 + i)}`}
                className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2"
              />
            ))}
            <select value={correctIndex} onChange={(e) => setCorrectIndex(Number(e.target.value))} className="rounded-xl border border-stone-200 bg-emerald-50 px-3 py-2 font-bold text-emerald-900">
              <option value={0}>Correct: A</option>
              <option value={1}>Correct: B</option>
              <option value={2}>Correct: C</option>
              <option value={3}>Correct: D</option>
            </select>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          <input value={textbookEdition} onChange={(e) => setTextbookEdition(e.target.value)} placeholder="Textbook Edition" className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2" />
          <input type="date" value={publishDate} onChange={(e) => setPublishDate(e.target.value)} className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2" />
          <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="Diagram/Image URL (optional)" className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2" />
          <select aria-label="Content access tier" value={accessTier} onChange={(e) => setAccessTier(normalizeAccessTier(e.target.value))} className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2 font-bold">
            {ACCESS_TIER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {lang === 'gu' ? opt.labelGu : opt.labelEn}
              </option>
            ))}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value as 'draft' | 'published')} className="rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2 font-bold">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold cursor-pointer">
          <Plus className="w-4 h-4" />
          <span>{lang === 'gu' ? 'સેવ કરો' : 'Save Item'}</span>
        </button>
      </form>

      {/* Bulk CSV / JSON Upload */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              {lang === 'gu' ? 'બલ્ક MCQ અપલોડ (CSV / JSON)' : 'Bulk Question Upload (Validated CSV / JSON)'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'gu' ? 'આયાત પહેલા દરેક લાઇન ચકાસાશે.' : 'Every row is validated before publishing.'}
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-stone-200 p-0.5 bg-[#FAF8F4] text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setBulkMode('csv');
                setBulkText(SAMPLE_CSV);
                setBulkErrors([]);
                setBulkPreview([]);
              }}
              className={`px-3 py-1 rounded-md cursor-pointer ${bulkMode === 'csv' ? 'bg-white text-[#0F766E]' : 'text-slate-600'}`}
            >
              CSV
            </button>
            <button
              type="button"
              onClick={() => {
                setBulkMode('json');
                setBulkText(SAMPLE_JSON);
                setBulkErrors([]);
                setBulkPreview([]);
              }}
              className={`px-3 py-1 rounded-md cursor-pointer ${bulkMode === 'json' ? 'bg-white text-[#0F766E]' : 'text-slate-600'}`}
            >
              JSON
            </button>
          </div>
        </div>

        <textarea
          value={bulkText}
          onChange={(e) => setBulkText(e.target.value)}
          rows={5}
          className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-3 py-2.5 font-mono text-xs"
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleValidateBulk}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{lang === 'gu' ? 'ચકાસો & પ્રિવ્યૂ' : 'Validate & Preview'}</span>
          </button>
          {bulkPreview.length > 0 && (
            <button
              type="button"
              onClick={handleCommitBulk}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? `${bulkPreview.length} પ્રશ્નો અપલોડ કરો` : `Import ${bulkPreview.length} Questions`}</span>
            </button>
          )}
        </div>

        {bulkErrors.length > 0 && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800 space-y-1">
            {bulkErrors.map((err, i) => (
              <div key={i}>• {err}</div>
            ))}
          </div>
        )}

        {bulkPreview.length > 0 && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900">
            <strong>{bulkPreview.length}</strong> valid question(s) ready to import (first: &ldquo;{bulkPreview[0].titleEn}&rdquo;).
          </div>
        )}
      </div>

      {/* Existing Managed Items */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-2xs space-y-3">
        <h3 className="text-base font-extrabold text-slate-900">
          {lang === 'gu' ? `CMS સામગ્રી યાદી (${items.length})` : `Managed CMS Items (${items.length})`}
        </h3>
        {items.length === 0 ? (
          <p className="text-xs text-slate-500">{lang === 'gu' ? 'હજી કોઈ કસ્ટમ CMS આઇટમ નથી.' : 'No custom CMS items created yet.'}</p>
        ) : (
          <div className="divide-y divide-stone-100">
            {items.map((item) => (
              <div key={item.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 truncate max-w-md">{item[lang === 'gu' ? 'titleGu' : 'titleEn']}</div>
                  <div className="text-slate-500">
                    {item.contentType.toUpperCase()} · Std {item.standard} · {item.subjectId} ·{' '}
                    <span className={item.status === 'published' ? 'text-emerald-700 font-bold' : 'text-amber-700 font-bold'}>
                      {item.status}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSaveItem({ ...item, status: item.status === 'published' ? 'draft' : 'published' })}
                    className="px-2.5 py-1 rounded-lg border border-stone-200 font-bold text-slate-700 hover:bg-stone-50 cursor-pointer"
                  >
                    {item.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteItem(item.id)}
                    aria-label={`Delete ${item.titleEn}`}
                    className="p-1.5 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
