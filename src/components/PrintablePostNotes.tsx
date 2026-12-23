import { Download, Printer, X } from 'lucide-react';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Article, Exam, Language, MCQ, Topic } from '../types/portal';
import { BrandMark, BrandWordmark } from './BrandLogo';

export type PdfEdition = 'both' | 'gu' | 'en';

interface PdfNotesPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  dateLabel: string;
  articles: Article[];
  topics: Topic[];
  exams: Exam[];
  initialEdition?: PdfEdition;
  uiLang: Language;
  onDownloadTxt?: () => void;
}

function WatermarkLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden z-0"
    >
      <div className="flex items-center gap-4 -rotate-[38deg] opacity-[0.045] whitespace-nowrap">
        <BrandMark size={64} variant="monochrome" className="text-slate-900" />
        <span className="text-[48px] font-extrabold tracking-[0.14em] text-slate-900 uppercase">
          BHARATGYANPATH
        </span>
      </div>
    </div>
  );
}

interface PdfPageFrameProps {
  dateText: string;
  pageNumber: number;
  totalPages: number;
  children: ReactNode;
}

function PdfPageFrame({ dateText, pageNumber, totalPages, children }: PdfPageFrameProps) {
  return (
    <section className="pdf-sheet shadow-xl rounded-sm mx-auto">
      <WatermarkLayer />

      {/* Top Running Header + Signature Accent Bar */}
      <div className="relative z-10 px-[13mm] pt-[8mm]">
        <div className="flex items-center justify-between pb-2.5">
          <div className="flex items-center gap-2">
            <BrandMark size={24} />
            <BrandWordmark size="sm" />
          </div>
          <div className="text-[9.5px] font-bold tracking-[0.08em] uppercase text-slate-500">
            <span className="text-[#D97706]">POST NOTES</span>
            <span className="mx-1.5 text-slate-300">·</span>
            <span className="normal-case font-semibold tracking-normal text-slate-600">
              {dateText}
            </span>
          </div>
        </div>
        <div className="flex h-[3px] w-full rounded-full overflow-hidden bg-gradient-to-r from-[#F59E0B] via-[#0F766E] to-[#2DD4BF]" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 px-[13mm] py-[5.5mm] text-slate-900 overflow-hidden">
        {children}
      </div>

      {/* Bottom Running Footer */}
      <div className="relative z-10 px-[13mm] pb-[8mm]">
        <div className="border-t border-stone-200 pt-2.5 flex items-center justify-between">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-[#EEF7F5] border border-teal-200/80 text-[9.5px] font-bold text-[#0F5C52] tabular-nums">
            Page {pageNumber} / {totalPages}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border border-stone-200 bg-[#FAF9F6] text-[9.5px] font-semibold text-slate-600">
            <BrandMark size={13} />
            <span>
              Downloaded from{' '}
              <strong className="text-slate-900 font-bold">bharatgyanpathclasses.com</strong>
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

interface PageEntry {
  key: string;
  dateText: string;
  node: ReactNode;
}

function chunkArray<T>(items: T[], size: number): T[][] {
  if (items.length === 0) return [];
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size));
  }
  return out;
}

function shouldStackOptions(q: MCQ, lang: Language): boolean {
  return q.options.some((opt) => opt[lang].length > 36);
}

function buildArticlePages(
  article: Article,
  lang: Language,
  topicMap: Map<string, Topic>,
  examMap: Map<string, Exam>,
): PageEntry[] {
  const pages: PageEntry[] = [];
  const topic = topicMap.get(article.topicId);
  const isGu = lang === 'gu';

  const metaParts = [
    article.longDate,
    topic?.name[lang] ?? (isGu ? 'કરંટ અફેર્સ' : 'Current Affairs'),
    isGu
      ? `${article.mcqs.length} પ્રેક્ટિસ પ્રશ્નો`
      : `${article.mcqs.length} practice questions`,
    isGu ? 'Gujarati' : 'English',
  ];

  // Page A: Hero + In Short + Detailed Story
  pages.push({
    key: `${article.id}-${lang}-story`,
    dateText: article.longDate,
    node: (
      <div className="space-y-4">
        {/* Hero Block */}
        <div className="flex items-start justify-between gap-5">
          <div className="min-w-0 flex-1 space-y-2.5">
            <p className="text-[9.5px] font-extrabold tracking-[0.12em] uppercase text-[#E11D48]">
              POST NOTES · BHARATGYANPATH CURRENT AFFAIRS
            </p>
            <h1 className="text-[22px] font-extrabold text-slate-900 leading-[1.28]">
              {article.title[lang]}
            </h1>
            <p className="text-[10.5px] italic text-slate-500 font-medium">
              {metaParts.join(' · ')}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {article.examIds.map((exId) => {
                const ex = examMap.get(exId);
                return (
                  <span
                    key={exId}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-slate-300 bg-white text-[9px] font-semibold text-slate-800 leading-tight"
                  >
                    {ex ? ex.fullLabel[lang] : exId}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col items-center shrink-0 pt-3">
            <BrandMark size={62} className="drop-shadow-sm" />
            <span className="mt-1.5 text-[8.5px] font-extrabold tracking-[0.06em] uppercase text-slate-700 whitespace-nowrap">
              BHARATGYANPATH
            </span>
          </div>
        </div>

        {/* Strong Editorial Divider */}
        <div className="h-[2.5px] w-full bg-slate-900 rounded-full" />

        {/* In Short Summary Box */}
        <div className="bg-[#EEF7F5] border-l-[4px] border-[#0F766E] rounded-r-md px-4 py-3 space-y-1">
          <p className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-[#0F766E]">
            {isGu ? 'ટૂંકમાં' : 'IN SHORT'}
          </p>
          <p className="text-[11px] leading-[1.68] text-slate-800 font-medium">
            {article.inShort[lang]}
          </p>
        </div>

        {/* Detailed Story */}
        <div className="space-y-3 pt-1">
          <h2 className="text-[15.5px] font-extrabold text-slate-900 border-b border-stone-200 pb-1">
            {isGu ? 'સમાચાર વિગતવાર' : 'The news in detail'}
          </h2>

          {article.story.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-1.5">
              <h3 className="text-[11.5px] font-extrabold text-slate-900">
                {sec.heading[lang]}
              </h3>
              {sec.paragraphs?.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-[10.8px] leading-[1.65] text-slate-800"
                >
                  {p[lang]}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1 text-[10.8px] leading-[1.62] text-slate-800">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b[lang]}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
  });

  // Page B: Key Facts Table + Exam Points Callout
  pages.push({
    key: `${article.id}-${lang}-facts`,
    dateText: article.longDate,
    node: (
      <div className="space-y-5">
        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between border-b border-stone-200 pb-1.5">
            <h2 className="text-[15.5px] font-extrabold text-slate-900">
              {isGu ? 'મુખ્ય તથ્યો' : 'Key facts'}
            </h2>
            <span className="text-[9.5px] font-semibold text-slate-500">
              {article.sourceNote[lang]}
            </span>
          </div>

          <table className="w-full border-collapse text-left text-[10.4px]">
            <thead>
              <tr className="bg-[#F1F5F9] border-t border-b border-slate-300">
                <th className="py-2 px-3 w-[32%] font-extrabold text-slate-700 uppercase tracking-wide text-[9.5px]">
                  {isGu ? 'મુદ્દો' : 'FACT'}
                </th>
                <th className="py-2 px-3 font-extrabold text-slate-700 uppercase tracking-wide text-[9.5px]">
                  {isGu ? 'વિગત' : 'DETAIL'}
                </th>
              </tr>
            </thead>
            <tbody>
              {article.keyFacts.map((kf, idx) => (
                <tr key={idx} className="border-b border-stone-200 align-top">
                  <td className="py-2.5 px-3 font-bold text-slate-900 leading-[1.5]">
                    {kf.term[lang]}
                  </td>
                  <td className="py-2.5 px-3 text-slate-800 leading-[1.55]">
                    {isGu ? (
                      <>
                        <span>{kf.definition.gu}</span>
                        {kf.definition.en && kf.definition.en !== kf.definition.gu && (
                          <span className="text-slate-500"> / {kf.definition.en}</span>
                        )}
                      </>
                    ) : (
                      <>
                        <span>{kf.definition.en}</span>
                        {kf.definition.gu && kf.definition.gu !== kf.definition.en && (
                          <span className="text-slate-500"> / {kf.definition.gu}</span>
                        )}
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Points for the Exam Box */}
        <div className="bg-[#EEF7F5] border-l-[4px] border-[#0F766E] rounded-r-md p-4 space-y-2.5">
          <div className="flex flex-wrap items-baseline gap-2">
            <h3 className="text-[12.5px] font-extrabold text-[#0F5C52]">
              {isGu ? 'પરીક્ષા માટે મહત્વના મુદ્દા' : 'Points for the exam'}
            </h3>
            <span className="text-[9.5px] font-medium text-slate-500">
              {isGu
                ? 'પરીક્ષાની આગલી રાત્રે વાંચો'
                : 'Read these the night before the exam'}
            </span>
          </div>
          <ol className="space-y-1.5">
            {article.examPoints.map((pt, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-[10.8px] leading-[1.6] text-slate-900"
              >
                <span className="font-extrabold text-[#0F766E] tabular-nums shrink-0 min-w-[14px]">
                  {idx + 1}.
                </span>
                <span>{pt[lang]}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Quick Revision Hashtags & Source Note */}
        {article.hashtags.length > 0 && (
          <div className="pt-2 border-t border-stone-100 flex flex-wrap gap-1.5">
            {article.hashtags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded bg-stone-100 text-[9px] font-semibold text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    ),
  });

  // Pages C: Practice Questions (chunked cleanly at 5 questions per page)
  const questionChunks = chunkArray(article.mcqs, 5);
  questionChunks.forEach((chunk, cIdx) => {
    const startIdx = cIdx * 5;
    pages.push({
      key: `${article.id}-${lang}-mcqs-${cIdx}`,
      dateText: article.longDate,
      node: (
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline gap-2.5 border-b border-stone-200 pb-1.5">
            <h2 className="text-[16px] font-extrabold text-slate-900">
              {isGu ? 'પ્રેક્ટિસ પ્રશ્નો' : 'Practice questions'}
            </h2>
            <span className="text-[9.5px] font-semibold text-[#0F766E]">
              {isGu
                ? 'પહેલાં જાતે ઉકેલો, પછી જવાબ જુઓ →'
                : 'Try these first, then check the answers →'}
            </span>
          </div>

          <div className="divide-y divide-slate-200">
            {chunk.map((q, localIdx) => {
              const qNum = startIdx + localIdx + 1;
              const stacked = shouldStackOptions(q, lang);
              return (
                <div key={q.id} className="py-3.5 first:pt-1 space-y-2.5">
                  <p className="text-[11px] font-bold text-slate-900 leading-[1.58]">
                    <span className="text-[#0F766E] font-extrabold mr-1.5 tabular-nums">
                      Q{qNum}.
                    </span>
                    {q.question[lang]}
                  </p>
                  <div
                    className={`grid gap-x-6 gap-y-2 pl-3 ${
                      stacked ? 'grid-cols-1' : 'grid-cols-2'
                    }`}
                  >
                    {q.options.map((opt, optIdx) => {
                      const letter = String.fromCharCode(65 + optIdx);
                      return (
                        <div
                          key={optIdx}
                          className="flex items-start gap-2 text-[10.5px] text-slate-800 leading-[1.45]"
                        >
                          <span className="w-[17px] h-[17px] rounded-full border border-slate-400 text-[9px] font-bold text-slate-700 flex items-center justify-center shrink-0 mt-[1px]">
                            {letter}
                          </span>
                          <span>{opt[lang]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ),
    });
  });

  // Pages D: Answers and Explanations (green circular answer badges!)
  const answerChunks = chunkArray(article.mcqs, 8);
  answerChunks.forEach((chunk, cIdx) => {
    const startIdx = cIdx * 8;
    pages.push({
      key: `${article.id}-${lang}-answers-${cIdx}`,
      dateText: article.longDate,
      node: (
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline gap-2.5 border-b border-stone-200 pb-1.5">
            <h2 className="text-[16px] font-extrabold text-slate-900">
              {isGu ? 'જવાબ અને સમજૂતી' : 'Answers and explanations'}
            </h2>
            <span className="text-[9.5px] font-medium text-slate-500">
              {isGu
                ? 'દરેક પ્રશ્નનો સાચો વિકલ્પ અને સંક્ષિપ્ત સમજૂતી'
                : 'Correct option and concise rationale for each question'}
            </span>
          </div>

          <table className="w-full border-collapse text-left text-[10.4px]">
            <thead>
              <tr className="bg-[#F1F5F9] border-t border-b border-slate-300">
                <th className="py-2 px-3 w-[10%] font-extrabold text-slate-700 uppercase tracking-wide text-[9.5px]">
                  {isGu ? 'પ્રશ્ન' : 'Q'}
                </th>
                <th className="py-2 px-3 w-[14%] font-extrabold text-slate-700 uppercase tracking-wide text-[9.5px]">
                  {isGu ? 'જવાબ' : 'ANSWER'}
                </th>
                <th className="py-2 px-3 font-extrabold text-slate-700 uppercase tracking-wide text-[9.5px]">
                  {isGu ? 'સમજૂતી' : 'WHY'}
                </th>
              </tr>
            </thead>
            <tbody>
              {chunk.map((q, localIdx) => {
                const qNum = startIdx + localIdx + 1;
                const letter = String.fromCharCode(65 + q.correctIndex);
                const correctText = q.options[q.correctIndex]?.[lang] ?? '';
                return (
                  <tr key={q.id} className="border-b border-stone-200 align-top">
                    <td className="py-2.5 px-3 font-extrabold text-slate-900 tabular-nums">
                      {qNum}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="w-[21px] h-[21px] rounded-full bg-[#16A34A] text-white text-[10px] font-extrabold inline-flex items-center justify-center">
                        {letter}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 leading-[1.58] text-slate-800">
                      <strong className="font-bold text-slate-900">{correctText}.</strong>{' '}
                      {q.explanation[lang]}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ),
    });
  });

  return pages;
}

export function PdfNotesPreviewModal({
  isOpen,
  onClose,
  title,
  dateLabel,
  articles,
  topics,
  exams,
  initialEdition = 'both',
  uiLang,
  onDownloadTxt,
}: PdfNotesPreviewModalProps) {
  const [edition, setEdition] = useState<PdfEdition>(initialEdition);

  useEffect(() => {
    setEdition(initialEdition);
  }, [initialEdition, isOpen]);

  const topicMap = useMemo(() => new Map(topics.map((t) => [t.id, t])), [topics]);
  const examMap = useMemo(() => new Map(exams.map((e) => [e.id, e])), [exams]);

  const pages = useMemo<PageEntry[]>(() => {
    if (!isOpen || articles.length === 0) return [];
    const list: PageEntry[] = [];

    // Daily Digest Magazine Index Page when printing multiple articles
    if (articles.length > 1) {
      const totalMcqs = articles.reduce((sum, a) => sum + a.mcqs.length, 0);
      list.push({
        key: `digest-cover-${dateLabel}`,
        dateText: dateLabel,
        node: (
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-6 pt-3">
              <div className="space-y-3">
                <p className="text-[10px] font-extrabold tracking-[0.14em] uppercase text-[#E11D48]">
                  DAILY CURRENT AFFAIRS DIGEST · POST NOTES
                </p>
                <h1 className="text-[28px] font-extrabold text-slate-900 leading-tight">
                  {title}
                </h1>
                <p className="text-[12px] text-slate-600 font-medium">
                  {dateLabel} · {articles.length}{' '}
                  {uiLang === 'gu' ? 'વિગતવાર આર્ટિકલ્સ' : 'Articles'} · {totalMcqs} MCQs
                </p>
              </div>
              <div className="flex flex-col items-center shrink-0 pt-2">
                <BrandMark size={72} className="drop-shadow-sm" />
                <span className="mt-1.5 text-[10px] font-extrabold tracking-[0.08em] uppercase text-slate-700">
                  BHARATGYANPATH
                </span>
              </div>
            </div>

            <div className="h-[2.5px] w-full bg-slate-900 rounded-full" />

            <div className="bg-[#EEF7F5] border-l-[4px] border-[#0F766E] rounded-r-md p-4">
              <p className="text-[11px] font-bold text-[#0F5C52] leading-relaxed">
                GPSC, UPSC, GSSSB (CCE), GPSSB, Police (PSI / Constable), Talati, SSC અને Railway પરીક્ષાઓ માટે દ્વિભાષી (ગુજરાતી + English) સારાંશ, મુખ્ય તથ્યો, પરીક્ષાલક્ષી મુદ્દાઓ અને પ્રેક્ટિસ MCQs.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-[14px] font-extrabold text-slate-900 border-b border-stone-200 pb-1">
                {uiLang === 'gu' ? 'આજની અનુક્રમણિકા' : 'Inside This Digest'}
              </h2>
              <table className="w-full border-collapse text-left text-[10.5px]">
                <thead>
                  <tr className="bg-[#F1F5F9] border-t border-b border-slate-300">
                    <th className="py-2 px-3 w-[8%] font-extrabold text-slate-700 text-[9.5px]">#</th>
                    <th className="py-2 px-3 font-extrabold text-slate-700 text-[9.5px]">
                      {uiLang === 'gu' ? 'વિષય / શીર્ષક' : 'TOPIC & HEADLINE'}
                    </th>
                    <th className="py-2 px-3 w-[16%] font-extrabold text-slate-700 text-[9.5px] text-right">
                      MCQs
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {articles.map((art, idx) => (
                    <tr key={art.id} className="border-b border-stone-200 align-top">
                      <td className="py-2.5 px-3 font-extrabold text-[#0F766E] tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="py-2.5 px-3 space-y-0.5">
                        <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                          {topicMap.get(art.topicId)?.name.gu} · {art.displayDate}
                        </div>
                        <div className="font-bold text-slate-900">{art.title.gu}</div>
                        <div className="text-[9.5px] text-slate-500">{art.title.en}</div>
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-700 text-right tabular-nums">
                        {art.mcqs.length} Qs
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ),
      });
    }

    const langs: Language[] =
      edition === 'both' ? ['gu', 'en'] : edition === 'gu' ? ['gu'] : ['en'];

    for (const art of articles) {
      for (const l of langs) {
        list.push(...buildArticlePages(art, l, topicMap, examMap));
      }
    }

    return list;
  }, [isOpen, articles, edition, topicMap, examMap, title, dateLabel, uiLang]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handlePrintPdf = () => {
    document.body.classList.add('bgp-printing-pdf');
    const cleanup = () => {
      document.body.classList.remove('bgp-printing-pdf');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.setTimeout(() => {
      window.print();
      window.setTimeout(cleanup, 1200);
    }, 60);
  };

  if (!isOpen) return null;

  const totalPages = pages.length;
  const renderedSheets = pages.map((entry, idx) => (
    <PdfPageFrame
      key={entry.key}
      dateText={entry.dateText}
      pageNumber={idx + 1}
      totalPages={totalPages}
    >
      {entry.node}
    </PdfPageFrame>
  ));

  return (
    <>
      {/* Interactive On-Screen A4 Preview Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="no-print fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex flex-col"
      >
        {/* Top Toolbar */}
        <div className="bg-white border-b border-stone-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0 shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandMark size={28} />
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-slate-900 truncate max-w-[260px] sm:max-w-[380px]">
                {title}
              </div>
              <div className="text-[11px] font-medium text-slate-500 tabular-nums">
                {totalPages} {uiLang === 'gu' ? 'A4 પેજ' : 'A4 pages'} ·{' '}
                {edition === 'both'
                  ? 'ગુજરાતી + English'
                  : edition === 'gu'
                    ? 'ફક્ત ગુજરાતી'
                    : 'English Only'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Edition Selector */}
            <div
              role="group"
              aria-label="PDF language edition"
              className="inline-flex bg-stone-100 rounded-lg p-0.5 text-[11px] font-bold"
            >
              {(
                [
                  { id: 'both', label: 'GU + EN' },
                  { id: 'gu', label: 'ગુજરાતી' },
                  { id: 'en', label: 'English' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setEdition(opt.id)}
                  className={`px-2.5 py-1.5 rounded-md transition-colors cursor-pointer ${
                    edition === opt.id
                      ? 'bg-white text-[#0F766E] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {onDownloadTxt && (
              <button
                type="button"
                onClick={onDownloadTxt}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-[#FAF9F6] text-xs font-bold text-slate-700 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">.txt</span>
              </button>
            )}

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{uiLang === 'gu' ? 'PDF સેવ / પ્રિન્ટ' : 'Save as PDF'}</span>
            </button>

            <button
              type="button"
              aria-label="Close PDF preview"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-stone-100 text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Desk Preview of Stacked A4 Pages */}
        <div className="flex-1 overflow-y-auto bg-slate-200/90 py-6 px-3 sm:px-6 space-y-6">
          <div className="overflow-x-auto flex flex-col items-center gap-6">
            {renderedSheets}
          </div>
          <p className="text-center text-[11px] font-medium text-slate-600 pb-4">
            {uiLang === 'gu'
              ? 'ટિપ: Print વિન્ડોમાં "Save as PDF" પસંદ કરો અને રંગીન PDF માટે "Background graphics" ચાલુ રાખો.'
              : 'Tip: Choose "Save as PDF" in Print dialog and keep "Background graphics" enabled for full color.'}
          </p>
        </div>
      </div>

      {/* Dedicated Clean Print Portal (Printed Alone at Exact A4 Scale) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <div className="pdf-print-portal">{renderedSheets}</div>,
          document.body,
        )}
    </>
  );
}
