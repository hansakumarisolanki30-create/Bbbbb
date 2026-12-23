import { CalendarDays, Download, Eye, FileText, Image as ImageIcon, Printer } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Article, Exam, Language, Topic } from '../types/portal';
import { computeDaySummaries, formatStudyNotesText } from '../utils/portalLogic';
import { PdfNotesPreviewModal } from './PrintablePostNotes';
import { VisualNotesGallery } from './VisualNotesGallery';

interface NotesCenterProps {
  articles: Article[];
  topics: Topic[];
  exams: Exam[];
  lang: Language;
}

export function NotesCenter({ articles, topics, exams, lang }: NotesCenterProps) {
  const [tab, setTab] = useState<'daily' | 'posts' | 'visual'>('visual');
  const [previewDate, setPreviewDate] = useState<string | null>(null);
  const [previewArticle, setPreviewArticle] = useState<Article | null>(null);

  const days = useMemo(() => computeDaySummaries(articles, null), [articles]);
  const topicMap = useMemo(() => new Map(topics.map((t) => [t.id, t])), [topics]);

  const downloadDailyDigest = (date: string) => {
    const dayArts = articles.filter((a) => a.date === date);
    const body = dayArts.map((a) => formatStudyNotesText(a, lang)).join('\n\n');
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BharatGyanPath-Daily-Notes-${date}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const downloadArticleNote = (article: Article) => {
    const body = formatStudyNotesText(article, lang);
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${article.slug}-notes.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const previewDayArticles = previewDate
    ? articles.filter((a) => a.date === previewDate)
    : [];

  return (
    <div className="max-w-[1140px] mx-auto px-4 lg:px-6 py-6 space-y-6">
      <div className="no-print bg-white rounded-2xl border border-stone-200/85 p-6 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
            {lang === 'gu' ? 'રિવિઝન સ્ટડી મટીરીયલ' : 'Print-Ready Study Notes'}
          </p>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {lang === 'gu'
              ? 'દૈનિક અને પોસ્ટ-વાઈઝ PDF નોટ્સ'
              : 'Daily & Article-Wise PDF Notes'}
          </h1>
          <p className="text-sm text-slate-600">
            {lang === 'gu'
              ? 'ગુજરાતી અને અંગ્રેજી સારાંશ, મુખ્ય તથ્યો, પરીક્ષાના મુદ્દાઓ અને MCQs સાથે પ્રિન્ટ અથવા ડાઉનલોડ કરો.'
              : 'Preview, print as PDF, or download bilingual digests, key facts, exam takeaways, and MCQs.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Notes type"
          className="inline-flex items-center bg-stone-100 rounded-xl p-1 self-start md:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'visual'}
            onClick={() => setTab('visual')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'visual'
                ? 'bg-white text-teal-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{lang === 'gu' ? 'ઈમેજ નોટ્સ' : 'Visual Notes'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'daily'}
            onClick={() => setTab('daily')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'daily'
                ? 'bg-white text-teal-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'gu' ? 'દૈનિક નોટ્સ' : 'Daily Notes'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'posts'}
            onClick={() => setTab('posts')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'posts'
                ? 'bg-white text-teal-700 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'gu' ? 'આર્ટિકલ નોટ્સ' : 'Article Notes'}
          </button>
        </div>
      </div>

      {/* Image-Based Visual Revision Notes */}
      {tab === 'visual' && (
        <VisualNotesGallery topics={topics} lang={lang} />
      )}

      {/* Daily Digest Cards */}
      {tab === 'daily' && (
        <div className="no-print grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {days.map((d) => {
            const dayArts = articles.filter((a) => a.date === d.date);
            const mcqTotal = dayArts.reduce((acc, a) => acc + a.mcqs.length, 0);
            return (
              <div
                key={d.date}
                className="bg-white rounded-2xl border border-stone-200/85 p-5 shadow-2xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-teal-700">
                      <CalendarDays className="w-3.5 h-3.5" />
                      {d.dayShort}, {d.dateLabel} 2026
                    </span>
                    <span className="tabular-nums font-medium">{d.count} articles</span>
                  </div>
                  <h2 className="text-base font-bold text-slate-900">
                    {lang === 'gu'
                      ? `${d.dateLabel} દૈનિક કરંટ અફેર્સ ડાયજેસ્ટ`
                      : `${d.dateLabel} Daily Current Affairs Digest`}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {dayArts.map((a) => a.title[lang]).join(' · ')}
                  </p>
                  <p className="text-xs font-semibold text-slate-500 tabular-nums">
                    {mcqTotal} MCQs included · Bilingual GU/EN
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewArticle(null);
                      setPreviewDate(d.date);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 hover:bg-[#FAF9F6] text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{lang === 'gu' ? 'PDF જુઓ' : 'View PDF'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewArticle(null);
                      setPreviewDate(d.date);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>{lang === 'gu' ? 'PDF ડાઉનલોડ' : 'Save PDF'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Post Notes List */}
      {tab === 'posts' && (
        <div className="no-print bg-white rounded-2xl border border-stone-200/85 divide-y divide-slate-100 shadow-2xs">
          {articles.map((art) => {
            const topic = topicMap.get(art.topicId);
            return (
              <div
                key={art.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-teal-700">{topic?.name[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{art.displayDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{art.mcqs.length} MCQs</span>
                  </div>
                  <h2 className="text-sm sm:text-base font-bold text-slate-900">
                    {art.title[lang]}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewDate(null);
                      setPreviewArticle(art);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 hover:bg-[#FAF9F6] text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{lang === 'gu' ? 'વાંચો / પ્રિન્ટ' : 'Read / Print'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadArticleNote(art)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{lang === 'gu' ? 'નોટ્સ' : 'Save'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Styled BharatGyanPath A4 PDF Preview Modal */}
      <PdfNotesPreviewModal
        isOpen={Boolean(previewDate || previewArticle)}
        onClose={() => {
          setPreviewDate(null);
          setPreviewArticle(null);
        }}
        title={
          previewDate
            ? lang === 'gu'
              ? `${previewDayArticles[0]?.displayDate ?? previewDate} દૈનિક કરંટ અફેર્સ ડાયજેસ્ટ`
              : `Daily Current Affairs Digest — ${previewDayArticles[0]?.displayDate ?? previewDate}`
            : (previewArticle?.title[lang] ?? 'BharatGyanPath Post Notes')
        }
        dateLabel={
          previewDate
            ? (previewDayArticles[0]?.longDate ?? previewDate)
            : (previewArticle?.longDate ?? '')
        }
        articles={previewArticle ? [previewArticle] : previewDayArticles}
        topics={topics}
        exams={exams}
        initialEdition="both"
        uiLang={lang}
        onDownloadTxt={
          previewDate
            ? () => downloadDailyDigest(previewDate)
            : previewArticle
              ? () => downloadArticleNote(previewArticle)
              : undefined
        }
      />
    </div>
  );
}
