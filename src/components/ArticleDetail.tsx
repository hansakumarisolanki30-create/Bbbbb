import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Printer,
  RotateCcw,
  Share2,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { TOPIC_IMAGE_MAP } from '../data/visualNotesData';
import { Article, Exam, Language, Topic, ViewRoute } from '../types/portal';
import { formatStudyNotesText, inferMcqType } from '../utils/portalLogic';
import {
  buildArticleShareText,
  buildTelegramHref,
  buildWhatsAppHref,
} from '../utils/shareUtils';
import { ArticleThumbnail } from './ArticleThumbnail';
import { AttachmentGallery } from './AttachmentGallery';
import { LockedContentCard } from './LockedContentCard';
import { PdfNotesPreviewModal } from './PrintablePostNotes';

const MCQ_TYPE_BADGE = {
  factual: { gu: 'તથ્યાત્મક', en: 'Factual', cls: 'bg-stone-100 text-slate-700' },
  statement: { gu: 'વિધાન આધારિત', en: 'Statement', cls: 'bg-teal-50/80 text-teal-800' },
  assertion: { gu: 'વિધાન & કારણ', en: 'Assertion-Reason', cls: 'bg-amber-50 text-amber-700' },
  matching: { gu: 'જોડકાં જોડો', en: 'Match Pairs', cls: 'bg-teal-50 text-teal-700' },
  negative: { gu: 'અસત્ય / નથી', en: 'Elimination', cls: 'bg-rose-50 text-rose-700' },
};

interface ArticleDetailProps {
  article: Article;
  relatedArticles: Article[];
  topics: Topic[];
  exams: Exam[];
  lang: Language;
  isSaved: boolean;
  onToggleSave: (articleId: string) => void;
  onBack: () => void;
  onOpenArticle: (article: Article) => void;
  onSearchHashtag: (tag: string) => void;
  onFilterExam: (examId: string) => void;
  onTakeDailyQuiz: (date: string) => void;
  onNavigate: (route: ViewRoute) => void;
  canAccessFull?: boolean;
  isSignedIn?: boolean;
  onViewPlans?: () => void;
  onOpenSignIn?: () => void;
}

export function ArticleDetail({
  article,
  relatedArticles,
  topics,
  exams,
  lang,
  isSaved,
  onToggleSave,
  onBack,
  onOpenArticle,
  onSearchHashtag,
  onFilterExam,
  onTakeDailyQuiz,
  onNavigate,
  canAccessFull = true,
  isSignedIn = false,
  onViewPlans,
  onOpenSignIn,
}: ArticleDetailProps) {
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);

  const topic = topics.find((t) => t.id === article.topicId);
  const topicLabel =
    topic?.name[lang] ??
    (article.topicId === 'all'
      ? lang === 'gu'
        ? 'બધા વિષય (All)'
        : 'All Subjects'
      : article.topicId === 'not_selected'
        ? lang === 'gu'
          ? 'સામાન્ય (General)'
          : 'General'
        : article.topicId);
  const examMap = new Map(exams.map((e) => [e.id, e]));

  const sharePayload = buildArticleShareText(article, lang);
  const whatsappUrl = buildWhatsAppHref(sharePayload.text, sharePayload.url);
  const telegramUrl = buildTelegramHref(sharePayload.text, sharePayload.url);

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: article.title[lang],
          text: sharePayload.text,
          url: sharePayload.url,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(`${sharePayload.text} ${sharePayload.url}`);
    } catch {
      // Ignore if clipboard blocked
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadNote = () => {
    const content = formatStudyNotesText(article, lang);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${article.slug}-notes.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1380px] mx-auto px-4 lg:px-6 py-6 grid grid-cols-1 lg:grid-cols-[210px_minmax(0,1fr)_300px] gap-6 items-start">
      {/* Left Sticky TOC */}
      <nav
        aria-label="On this page"
        className="no-print hidden lg:block sticky top-20 bg-white rounded-2xl border border-stone-200/85 p-4 shadow-2xs space-y-3"
      >
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{lang === 'gu' ? 'ફીડ પર પાછા જાઓ' : 'Back to feed'}</span>
        </button>

        <div className="border-t border-stone-100 pt-3">
          <h2 className="text-[11px] font-bold tracking-wider uppercase text-slate-500 mb-2">
            {lang === 'gu' ? 'આ પેજ પર' : 'On this page'}
          </h2>
          <ul className="space-y-1.5 text-xs font-medium text-slate-600">
            <li>
              <a href="#summary" className="block py-1 hover:text-teal-700">
                {lang === 'gu' ? 'મુખ્ય સારાંશ' : 'Quick Brief'}
              </a>
            </li>
            <li>
              <a href="#key-facts" className="block py-1 hover:text-teal-700">
                {lang === 'gu' ? 'મુખ્ય તથ્યો' : 'Key facts'}
              </a>
            </li>
            <li>
              <a href="#analysis" className="block py-1 hover:text-teal-700">
                {lang === 'gu' ? 'વિગતવાર વિશ્લેષણ' : 'Detailed Analysis'}
              </a>
            </li>
            <li>
              <a href="#exam-points" className="block py-1 hover:text-teal-700">
                {lang === 'gu' ? 'પરીક્ષાલક્ષી મુદ્દાઓ' : 'Exam Takeaways'}
              </a>
            </li>
            <li>
              <a href="#mcqs" className="block py-1 hover:text-teal-700">
                MCQs ({article.mcqs.length})
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Center Article Body */}
      <article className="bg-white rounded-2xl border border-stone-200/85 p-5 sm:p-8 shadow-2xs space-y-6">
        <div className="space-y-3">
          {/* Mobile Back Button */}
          <button
            type="button"
            onClick={onBack}
            className="no-print lg:hidden inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === 'gu' ? 'બધા આર્ટિકલ્સ' : 'All articles'}</span>
          </button>

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
            <button
              type="button"
              onClick={onBack}
              className="hover:text-slate-900 cursor-pointer"
            >
              {lang === 'gu' ? 'હોમ' : 'Home'}
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-teal-700">{topicLabel}</span>
            {article.studyModeLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold">
                  {article.studyModeLabel[lang]}
                </span>
              </>
            )}
          </nav>

          {/* Relevant Exams */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {article.examIds.slice(0, 5).map((exId) => (
              <button
                key={exId}
                type="button"
                onClick={() => onFilterExam(exId)}
                className="px-2.5 py-0.5 rounded-md bg-stone-100 hover:bg-teal-50 hover:text-teal-700 text-slate-700 font-semibold transition-colors cursor-pointer"
              >
                {examMap.get(exId)?.shortLabel ?? exId}
              </button>
            ))}
            {article.examIds.length > 5 && (
              <span className="text-slate-500 font-medium px-1">
                +{article.examIds.length - 5} exams
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-[28px] font-extrabold text-slate-900 leading-snug">
            {article.title[lang]}
          </h1>

          {/* Metadata Line */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
            <time dateTime={article.date} className="tabular-nums font-medium">
              {article.longDate}
            </time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readMinutes} {lang === 'gu' ? 'મિનિટ વાંચન' : 'min read'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              {article.sourceNote[lang]}
            </span>
          </div>

          {/* Action Row */}
          <div className="no-print flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-teal-50 border-teal-200 text-teal-700'
                  : 'bg-white border-stone-200 text-slate-700 hover:bg-[#FAF9F6]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-teal-700' : ''}`} />
              <span>
                {isSaved
                  ? lang === 'gu'
                    ? 'સાચવેલ છે'
                    : 'Saved'
                  : lang === 'gu'
                    ? 'સાચવો'
                    : 'Save'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-200 bg-white hover:bg-[#FAF9F6] text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">
                    {lang === 'gu' ? 'લિંક કોપી થઈ' : 'Copied'}
                  </span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'શેર કરો' : 'Share'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setPdfOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-200 bg-white hover:bg-[#FAF9F6] text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? 'પ્રિન્ટ / PDF' : 'Print / PDF'}</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
            >
              <span>WhatsApp</span>
            </a>

            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors"
            >
              <span>Telegram</span>
            </a>
          </div>
        </div>

        {/* Hero Visual */}
        <figure>
          <ArticleThumbnail article={article} lang={lang} variant="hero" />
        </figure>

        {/* Quick Brief Callout */}
        <section
          id="summary"
          className="rounded-2xl bg-teal-50/75 border border-teal-200/80 p-5 space-y-2"
        >
          <p className="text-[11px] font-bold tracking-wider uppercase text-teal-800">
            {lang === 'gu' ? 'મુખ્ય સારાંશ (Quick Brief)' : 'Quick Brief'}
          </p>
          <p className="text-[15px] text-slate-800 leading-relaxed font-medium">
            {article.inShort[lang]}
          </p>
        </section>

        {!canAccessFull ? (
          <LockedContentCard
            lang={lang}
            title={article.title[lang]}
            previewSummary={article.inShort[lang]}
            mcqCount={article.mcqs.length}
            attachmentCount={article.attachments?.length ?? 0}
            isSignedIn={isSignedIn}
            onViewPlans={() => (onViewPlans ? onViewPlans() : onNavigate('plans'))}
            onOpenSignIn={() => onOpenSignIn?.()}
          />
        ) : (
          <>
        {/* Attached Multiple Images, PDFs, PPTs & Other Resources */}
        <AttachmentGallery attachments={article.attachments} lang={lang} />

        {/* Image-Based Visual Revision Card */}
        {TOPIC_IMAGE_MAP[article.topicId] && (
          <section className="rounded-2xl border border-stone-200 overflow-hidden bg-[#FAF9F6]">
            <div className="relative aspect-[16/7] min-h-[160px] w-full overflow-hidden">
              <img
                src={TOPIC_IMAGE_MAP[article.topicId]}
                alt={topic?.name[lang] ?? article.topicId}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-transparent" />
              <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between text-white">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                  {lang === 'gu' ? 'ઈમેજ-બેઝ્ડ રિવિઝન નોટ' : 'Visual Revision Card'}
                </div>
                <div className="space-y-1 max-w-[75%]">
                  <div className="text-xl sm:text-2xl font-extrabold leading-none">
                    {article.visualTheme.highlightValue}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
                    {article.visualTheme.subCaption[lang]}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('notes')}
                    className="no-print px-3 py-1.5 rounded-lg bg-white/95 hover:bg-white text-slate-900 text-[11px] font-bold cursor-pointer"
                  >
                    {lang === 'gu' ? 'તમામ ઈમેજ નોટ્સ જુઓ' : 'All Visual Notes'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('quiz')}
                    className="no-print px-3 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-[11px] font-bold cursor-pointer"
                  >
                    {lang === 'gu' ? 'બધા પ્રકારના MCQs પ્રેક્ટિસ' : 'Practice All MCQ Types'}
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Key Facts */}
        <section id="key-facts" className="space-y-3 pt-2">
          <h2 className="text-lg font-bold text-slate-900">
            {lang === 'gu' ? 'મુખ્ય તથ્યો (Key Facts)' : 'Key facts'}
          </h2>
          <dl className="divide-y divide-slate-100 border border-stone-200/80 rounded-2xl overflow-hidden">
            {article.keyFacts.map((kf, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-4 px-4 py-3 bg-white"
              >
                <dt className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  {kf.term[lang]}
                </dt>
                <dd className="text-sm text-slate-900 font-medium leading-relaxed">
                  {kf.definition[lang]}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Full Story & Background */}
        <section id="analysis" className="space-y-4 pt-2">
          <h2 className="text-lg font-bold text-slate-900">
            {lang === 'gu' ? 'વિગતવાર વિશ્લેષણ અને પૃષ્ઠભૂમિ' : 'Detailed Analysis & Background'}
          </h2>
          {article.story.map((sec, idx) => (
            <div key={idx} className="space-y-2.5">
              <h3 className="text-base font-bold text-slate-800">{sec.heading[lang]}</h3>
              {sec.paragraphs?.map((p, pIdx) => (
                <p key={pIdx} className="text-[15px] text-slate-700 leading-relaxed">
                  {p[lang]}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-[15px] text-slate-700 leading-relaxed">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b[lang]}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        {/* Exam Takeaways */}
        <section
          id="exam-points"
          className="rounded-2xl bg-[#FAF9F6] border border-stone-200/80 p-5 space-y-3"
        >
          <h2 className="text-base font-bold text-slate-900">
            {lang === 'gu' ? 'પરીક્ષાલક્ષી મુખ્ય મુદ્દાઓ' : 'Key Exam Takeaways'}
          </h2>
          <ol className="space-y-2.5">
            {article.examPoints.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-800">
                <span className="w-6 h-6 rounded-full bg-[#0F766E] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{pt[lang]}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Interactive Practice MCQs */}
        <section id="mcqs" className="space-y-4 pt-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'gu'
                ? `પ્રેક્ટિસ MCQs · ${article.mcqs.length}`
                : `Practice MCQs · ${article.mcqs.length}`}
            </h2>
            {Object.keys(mcqAnswers).length > 0 && (
              <button
                type="button"
                onClick={() => setMcqAnswers({})}
                className="no-print inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-teal-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'gu' ? 'ફરી પ્રયાસ કરો' : 'Reset'}</span>
              </button>
            )}
          </div>

          <div className="space-y-4">
            {article.mcqs.map((q, qIdx) => {
              const selected = mcqAnswers[q.id];
              const isAnswered = typeof selected === 'number';
              const isCorrect = isAnswered && selected === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-stone-200/90 p-4 sm:p-5 space-y-3 bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${MCQ_TYPE_BADGE[inferMcqType(q)].cls}`}>
                      {MCQ_TYPE_BADGE[inferMcqType(q)][lang]}
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] font-bold text-slate-900 leading-snug whitespace-pre-line">
                    <span className="text-teal-700 mr-1.5 tabular-nums">Q{qIdx + 1}.</span>
                    {q.question[lang]}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const letter = String.fromCharCode(65 + optIdx);
                      const isThisSelected = selected === optIdx;
                      const isThisCorrect = optIdx === q.correctIndex;

                      let btnStyle =
                        'bg-[#FAF9F6] border-stone-200 text-slate-800 hover:bg-stone-100';
                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle =
                            'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold';
                        } else if (isThisSelected && !isThisCorrect) {
                          btnStyle = 'bg-rose-50 border-rose-300 text-rose-900';
                        } else {
                          btnStyle = 'bg-white border-stone-200 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm transition-colors cursor-pointer ${btnStyle}`}
                        >
                          <span className="w-6 h-6 rounded-lg bg-white border border-stone-200/90 flex items-center justify-center text-xs font-bold shrink-0">
                            {letter}
                          </span>
                          <span className="flex-1">{opt[lang]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`rounded-xl p-3 text-xs leading-relaxed flex items-start gap-2 ${
                        isCorrect
                          ? 'bg-emerald-50/80 text-emerald-900 border border-emerald-200'
                          : 'bg-rose-50/80 text-rose-900 border border-rose-200'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="font-bold mr-1">
                          {isCorrect
                            ? lang === 'gu'
                              ? 'સાચો જવાબ!'
                              : 'Correct!'
                            : lang === 'gu'
                              ? `ખોટો જવાબ · સાચો વિકલ્પ ${String.fromCharCode(65 + q.correctIndex)}:`
                              : `Incorrect · Answer ${String.fromCharCode(65 + q.correctIndex)}:`}
                        </span>
                        <span>{q.explanation[lang]}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Hashtags */}
        <div className="no-print pt-3 border-t border-stone-100 flex flex-wrap gap-2">
          {article.hashtags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onSearchHashtag(tag.replace(/^#/, ''))}
              className="text-xs font-medium text-slate-600 hover:text-teal-700 cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>
          </>
        )}
      </article>

      {/* Right Rail */}
      <aside className="no-print lg:sticky lg:top-20 space-y-4">
        <button
          type="button"
          onClick={() => onTakeDailyQuiz(article.date)}
          className="w-full text-left rounded-2xl bg-gradient-to-br from-[#0F5C52] to-[#0F766E] text-white p-5 shadow-sm hover:opacity-95 transition-opacity cursor-pointer space-y-1.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold">
              {lang === 'gu' ? 'આ દિવસની ક્વિઝ આપો' : "Take this day's quiz"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </div>
          <p className="text-xs text-teal-100">
            {lang === 'gu'
              ? `${article.displayDate} ના તમામ કરંટ અફેર્સ MCQs`
              : `All MCQs from ${article.displayDate}`}
          </p>
        </button>

        <div className="bg-white rounded-2xl border border-stone-200/85 p-4 shadow-2xs space-y-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-teal-700" />
            <h2 className="text-sm font-bold text-slate-900">
              {lang === 'gu' ? 'PDF નોટ્સ ડાઉનલોડ' : 'Download Study Notes'}
            </h2>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {lang === 'gu'
              ? 'પ્રિન્ટ-રેડી દ્વિભાષી નોટ્સ: સારાંશ, મુખ્ય તથ્યો, પરીક્ષા મુદ્દાઓ અને MCQs.'
              : 'Print-ready bilingual study note: brief, key facts, exam takeaways, and MCQs.'}
          </p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setPdfOpen(true)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? 'PDF નોટ્સ ડાઉનલોડ' : 'Download PDF Notes'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="w-full py-2 px-3 rounded-xl border border-stone-200 hover:bg-[#FAF9F6] text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              {lang === 'gu' ? 'તમામ PDF નોટ્સ જુઓ' : 'Browse all PDF notes'}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/85 p-4 shadow-2xs space-y-3">
          <h2 className="text-[11px] font-bold tracking-wider uppercase text-slate-500">
            {lang === 'gu' ? 'સંબંધિત વાંચન' : 'Related reads'}
          </h2>
          <ul className="divide-y divide-slate-100">
            {relatedArticles.map((rel) => {
              const relTopic = topics.find((t) => t.id === rel.topicId);
              return (
                <li key={rel.id} className="py-2.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(rel)}
                    className="w-full text-left group cursor-pointer space-y-1"
                  >
                    <div className="text-[11px] font-semibold text-teal-700">
                      {relTopic?.name[lang]} · {rel.displayDate}
                    </div>
                    <div className="text-xs font-bold text-slate-900 group-hover:text-teal-700 leading-snug line-clamp-2">
                      {rel.title[lang]}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      <PdfNotesPreviewModal
        isOpen={pdfOpen}
        onClose={() => setPdfOpen(false)}
        title={article.title[lang]}
        dateLabel={article.longDate}
        articles={[article]}
        topics={topics}
        exams={exams}
        initialEdition="both"
        uiLang={lang}
        onDownloadTxt={handleDownloadNote}
      />
    </div>
  );
}
