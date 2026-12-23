import { Printer, X } from 'lucide-react';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { BoardChapter, BoardExamPaper, BoardSubject } from '../types/gshseb';
import { Language } from '../types/portal';

type Edition = 'both' | 'gu' | 'en';

interface BoardPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  chapter?: BoardChapter | null;
  paper?: BoardExamPaper | null;
  subjects: BoardSubject[];
  uiLang: Language;
}

function BrandEmblem({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="6" y="13" width="12" height="21" rx="3" fill="#EF4444" />
      <rect x="21" y="5" width="13" height="29" rx="3" fill="#0F766E" />
      <rect x="21" y="5" width="13" height="9" rx="3" fill="#0EA5E9" />
    </svg>
  );
}

function PageFrame({
  headerTag,
  metaRight,
  pageNumber,
  totalPages,
  children,
}: {
  headerTag: string;
  metaRight: string;
  pageNumber: number;
  totalPages: number;
  children: ReactNode;
}) {
  return (
    <section className="pdf-sheet shadow-xl rounded-sm mx-auto">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden z-0"
      >
        <div className="flex items-center gap-4 -rotate-[38deg] opacity-[0.045] whitespace-nowrap">
          <BrandEmblem size={64} />
          <span className="text-[48px] font-extrabold tracking-[0.14em] text-slate-900 uppercase">
            BHARATGYANPATH
          </span>
        </div>
      </div>

      <div className="relative z-10 px-[13mm] pt-[8mm]">
        <div className="flex items-center justify-between pb-2.5">
          <div className="flex items-center gap-2">
            <BrandEmblem size={22} />
            <span className="text-[15px] font-extrabold tracking-tight text-slate-900 leading-none">
              Bharat<span className="text-[#0F766E]">Gyan</span>Path
            </span>
          </div>
          <div className="text-[9.5px] font-bold tracking-[0.08em] uppercase text-slate-500">
            <span className="text-[#E11D48]">{headerTag}</span>
            <span className="mx-1.5 text-slate-300">·</span>
            <span className="normal-case font-semibold tracking-normal text-slate-600">{metaRight}</span>
          </div>
        </div>
        <div className="flex h-[3px] w-full rounded-full overflow-hidden">
          <div className="w-[48%] bg-[#EF4444]" />
          <div className="w-[52%] bg-[#0EA5E9]" />
        </div>
      </div>

      <div className="relative z-10 flex-1 px-[13mm] py-[5.5mm] text-slate-900 overflow-hidden">
        {children}
      </div>

      <div className="relative z-10 px-[13mm] pb-[8mm]">
        <div className="border-t border-stone-200 pt-2.5 flex items-center justify-between">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-[#EEF7F5] border border-teal-200/80 text-[9.5px] font-bold text-[#0F5C52] tabular-nums">
            Page {pageNumber} / {totalPages}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border border-stone-200 bg-[#FAF9F6] text-[9.5px] font-semibold text-slate-600">
            <BrandEmblem size={12} />
            <span>
              Downloaded from <strong className="text-slate-900 font-bold">bharatgyanpathclasses.com</strong>
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

const STREAM_LABEL = {
  general: { gu: 'GCERT / GSEB', en: 'GCERT / GSEB' },
  science: { gu: 'Science (વિજ્ઞાન)', en: 'Science Stream' },
  commerce: { gu: 'Commerce (વાણિજ્ય)', en: 'Commerce Stream' },
  arts: { gu: 'Arts (વિનયન)', en: 'Arts Stream' },
};

const THEME_LABEL = {
  formula: { gu: 'સૂત્ર / Formula', en: 'FORMULA' },
  concept: { gu: 'મુખ્ય ખ્યાલ / Concept', en: 'CONCEPT' },
  timeline: { gu: 'ટાઇમલાઇન / Dates', en: 'TIMELINE' },
  trap: { gu: 'પરીક્ષા ટ્રેપ / Alert', en: 'BOARD TRAP' },
  oneliner: { gu: 'વન-લાઇનર / Quick', en: 'ONE-LINER' },
};

export function BoardPdfModal({
  isOpen,
  onClose,
  chapter,
  paper,
  subjects,
  uiLang,
}: BoardPdfModalProps) {
  const [edition, setEdition] = useState<Edition>('both');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const subjectMap = useMemo(() => new Map(subjects.map((s) => [s.id, s])), [subjects]);

  const pages = useMemo(() => {
    if (!isOpen) return [];
    const langs: Language[] = edition === 'both' ? ['gu', 'en'] : [edition];
    const result: { key: string; headerTag: string; metaRight: string; node: ReactNode }[] = [];

    if (chapter) {
      const subj = subjectMap.get(chapter.subjectId);
      const streamTag = STREAM_LABEL[chapter.stream];

      for (const l of langs) {
        const isGu = l === 'gu';
        const headerTag = `STD ${chapter.standard} · GSHSEB NOTES`;
        const metaRight = subj?.name[l] ?? '';

        // Sheet 1: Chapter Hero + Quick Brief + Theory + Key Concepts
        result.push({
          key: `${chapter.id}-${l}-1`,
          headerTag,
          metaRight,
          node: (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-5">
                <div className="space-y-2 min-w-0 flex-1">
                  <p className="text-[9.5px] font-extrabold tracking-[0.12em] uppercase text-[#E11D48]">
                    {isGu
                      ? `ધોરણ ${chapter.standard} · ${streamTag.gu} · પ્રકરણ ${chapter.chapterNo}`
                      : `STD ${chapter.standard} · ${streamTag.en} · CHAPTER ${chapter.chapterNo}`}
                  </p>
                  <h1 className="text-[22px] font-extrabold text-slate-900 leading-[1.28]">
                    {chapter.title[l]}
                  </h1>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    <span className="px-2.5 py-0.5 rounded-full border border-slate-300 text-[9px] font-semibold text-slate-800">
                      {subj?.name[l]}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full border border-slate-300 text-[9px] font-semibold text-slate-800">
                      {chapter.mcqs.length} MCQs · {chapter.theoryQuestions.length} {isGu ? 'પ્રશ્નો' : 'Q&A'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full border border-slate-300 text-[9px] font-semibold text-slate-800">
                      {isGu ? 'Gujarati Edition' : 'English Edition'}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-center shrink-0 pt-2">
                  <BrandEmblem size={58} />
                  <span className="mt-1 text-[8px] font-extrabold tracking-[0.06em] uppercase text-slate-700">
                    BHARATGYANPATH
                  </span>
                </div>
              </div>

              <div className="h-[2.5px] w-full bg-slate-900 rounded-full" />

              <div className="bg-[#EEF7F5] border-l-[4px] border-[#0F766E] rounded-r-md px-4 py-3 space-y-1">
                <p className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-[#0F766E]">
                  {isGu ? 'ટૂંકમાં સારાંશ' : 'QUICK BRIEF'}
                </p>
                <p className="text-[11px] leading-[1.68] text-slate-800 font-medium">
                  {chapter.quickBrief[l]}
                </p>
              </div>

              <div className="space-y-2.5">
                <h2 className="text-[15px] font-extrabold text-slate-900 border-b border-stone-200 pb-1">
                  {isGu ? 'મુખ્ય ખ્યાલો અને સૂત્રો' : 'Key Concepts & Formulas'}
                </h2>
                <table className="w-full border-collapse text-left text-[10.3px]">
                  <thead>
                    <tr className="bg-[#F1F5F9] border-y border-slate-300">
                      <th className="py-1.5 px-3 w-[32%] font-extrabold text-slate-700 text-[9.5px] uppercase">
                        {isGu ? 'મુદ્દો' : 'TERM'}
                      </th>
                      <th className="py-1.5 px-3 font-extrabold text-slate-700 text-[9.5px] uppercase">
                        {isGu ? 'સમજૂતી / સૂત્ર' : 'DETAIL'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {chapter.keyConcepts.map((kc, i) => (
                      <tr key={i} className="border-b border-stone-200 align-top">
                        <td className="py-2 px-3 font-bold text-slate-900">{kc.term[l]}</td>
                        <td className="py-2 px-3 text-slate-800 leading-[1.5]">{kc.detail[l]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-2.5">
                <h2 className="text-[15px] font-extrabold text-slate-900 border-b border-stone-200 pb-1">
                  {isGu ? 'વિગતવાર થિયરી' : 'Detailed Theory'}
                </h2>
                {chapter.theorySections.map((sec, idx) => (
                  <div key={idx} className="space-y-1">
                    <h3 className="text-[11.5px] font-extrabold text-slate-900">{sec.heading[l]}</h3>
                    <p className="text-[10.6px] leading-[1.6] text-slate-800">{sec.body[l]}</p>
                    {sec.bullets && (
                      <ul className="list-disc pl-5 space-y-1 text-[10.5px] leading-[1.55] text-slate-800">
                        {sec.bullets.map((b, bi) => (
                          <li key={bi}>{b[l]}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ),
        });

        // Sheet 2: IMP Points + Theme-Based Smart Notes + Theory Q&A + MCQs & Answer Key
        result.push({
          key: `${chapter.id}-${l}-2`,
          headerTag,
          metaRight,
          node: (
            <div className="space-y-4">
              <div className="bg-[#EEF7F5] border-l-[4px] border-[#0F766E] rounded-r-md p-3.5 space-y-2">
                <h3 className="text-[12px] font-extrabold text-[#0F5C52]">
                  {isGu ? 'બોર્ડ પરીક્ષા માટે IMP મુદ્દા' : 'Exam-Day IMP Points'}
                </h3>
                <ol className="space-y-1 text-[10.5px] leading-[1.55] text-slate-900">
                  {chapter.impPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-extrabold text-[#0F766E]">{i + 1}.</span>
                      <span>{pt[l]}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {chapter.themeNotes.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-[14px] font-extrabold text-slate-900 border-b border-stone-200 pb-1">
                    {isGu ? 'સ્માર્ટ થીમ-બેઝ્ડ રિવિઝન નોટ્સ' : 'Smart Theme-Based Notes'}
                  </h2>
                  <div className="grid grid-cols-2 gap-2.5">
                    {chapter.themeNotes.map((tn) => (
                      <div key={tn.id} className="rounded-lg border border-stone-200 bg-[#FAF9F6]/70 p-2.5 space-y-1">
                        <div className="text-[8.5px] font-extrabold uppercase tracking-wider text-[#E11D48]">
                          {THEME_LABEL[tn.theme][l]}
                        </div>
                        <div className="text-[10.5px] font-bold text-slate-900">{tn.title[l]}</div>
                        {tn.highlight && (
                          <div className="font-mono text-[10px] font-bold text-[#0F766E] bg-white border border-teal-200/80 rounded px-2 py-0.5 inline-block">
                            {tn.highlight}
                          </div>
                        )}
                        <p className="text-[9.8px] text-slate-700 leading-[1.45]">{tn.body[l]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {chapter.theoryQuestions.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-[14px] font-extrabold text-slate-900 border-b border-stone-200 pb-1">
                    {isGu ? 'બોર્ડ PYQs અને મોડેલ ઉત્તરો' : 'PYQs & Model Answers'}
                  </h2>
                  {chapter.theoryQuestions.map((tq, i) => (
                    <div key={tq.id} className="rounded-lg border border-stone-200 p-3 space-y-1">
                      <div className="flex items-center justify-between text-[9px] font-bold text-[#0F766E]">
                        <span>Q{i + 1} · {tq.marks} {isGu ? 'ગુણ' : 'Marks'}</span>
                        {tq.pyqTag && <span className="text-[#E11D48]">{tq.pyqTag}</span>}
                      </div>
                      <p className="text-[10.5px] font-bold text-slate-900">{tq.question[l]}</p>
                      <p className="text-[10px] text-slate-700 whitespace-pre-line leading-[1.52] pt-0.5 border-t border-stone-100">
                        <strong className="text-slate-900">{isGu ? 'ઉત્તર: ' : 'Ans: '}</strong>
                        {tq.answer[l]}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {chapter.mcqs.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-[14px] font-extrabold text-slate-900 border-b border-stone-200 pb-1">
                    {isGu ? 'પ્રેક્ટિસ MCQs અને જવાબો' : 'Practice MCQs & Answer Key'}
                  </h2>
                  <div className="space-y-2.5">
                    {chapter.mcqs.map((q, qi) => (
                      <div key={q.id} className="space-y-1 border-b border-stone-100 pb-2 last:border-b-0">
                        <p className="text-[10.3px] font-bold text-slate-900">
                          <span className="text-[#0F766E] mr-1">Q{qi + 1}.</span>
                          {q.question[l]}
                        </p>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 pl-3">
                          {q.options.map((opt, oi) => (
                            <div key={oi} className="flex items-center gap-1.5 text-[9.8px] text-slate-800">
                              <span className="w-[15px] h-[15px] rounded-full border border-slate-400 text-[8.5px] font-bold flex items-center justify-center shrink-0">
                                {String.fromCharCode(65 + oi)}
                              </span>
                              <span>{opt[l]}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5 pl-3 pt-0.5 text-[9.5px] text-slate-700">
                          <span className="w-[16px] h-[16px] rounded-full bg-[#16A34A] text-white text-[8.5px] font-extrabold inline-flex items-center justify-center shrink-0">
                            {String.fromCharCode(65 + q.correctIndex)}
                          </span>
                          <span>{q.explanation[l]}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ),
        });
      }
    } else if (paper) {
      const subj = subjectMap.get(paper.subjectId);
      for (const l of langs) {
        const isGu = l === 'gu';
        result.push({
          key: `${paper.id}-${l}-paper`,
          headerTag: `MODEL PAPER · STD ${paper.standard}`,
          metaRight: paper.yearLabel,
          node: (
            <div className="space-y-4">
              <div className="text-center border-b-2 border-slate-900 pb-3 space-y-1">
                <p className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-[#E11D48]">
                  BHARATGYANPATH · GUJARAT BOARD (GSHSEB) BLUEPRINT
                </p>
                <h1 className="text-[19px] font-extrabold text-slate-900">{paper.title[l]}</h1>
                <p className="text-[10.5px] font-semibold text-slate-600">
                  {subj?.name[l]} · {isGu ? `કુલ ગુણ: ${paper.totalMarks}` : `Total Marks: ${paper.totalMarks}`} · {isGu ? `સમય: ${paper.durationMinutes} મિનિટ` : `Time: ${paper.durationMinutes} Mins`}
                </p>
              </div>

              <div className="bg-[#EEF7F5] border-l-[4px] border-[#0F766E] rounded-r-md px-3.5 py-2 text-[10px] font-medium text-slate-800">
                <strong>{isGu ? 'બ્લુપ્રિન્ટ: ' : 'Blueprint: '}</strong>
                {paper.blueprintNote[l]}
              </div>

              {paper.sections.map((sec) => (
                <div key={sec.code} className="space-y-2">
                  <div className="bg-stone-100 border-y border-slate-300 px-3 py-1.5 flex items-baseline justify-between">
                    <h2 className="text-[11.5px] font-extrabold text-slate-900">{sec.title[l]}</h2>
                    <span className="text-[9px] text-slate-600">{sec.instructions[l]}</span>
                  </div>
                  <div className="space-y-2.5 pl-1">
                    {sec.items.map((item) => (
                      <div key={item.number} className="space-y-1 border-b border-stone-100 pb-2 last:border-b-0">
                        <div className="flex items-start justify-between gap-2 text-[10.5px] font-bold text-slate-900">
                          <span>
                            <span className="text-[#0F766E] mr-1">Q{item.number}.</span>
                            {item.question[l]}
                          </span>
                          <span className="text-[9px] font-extrabold text-slate-600 shrink-0">[{item.marks}M]</span>
                        </div>
                        {item.options && (
                          <div className="grid grid-cols-2 gap-1.5 pl-4">
                            {item.options.map((opt, oi) => (
                              <div key={oi} className="flex items-center gap-1.5 text-[9.8px] text-slate-800">
                                <span className="w-[15px] h-[15px] rounded-full border border-slate-400 text-[8.5px] font-bold flex items-center justify-center shrink-0">
                                  {String.fromCharCode(65 + oi)}
                                </span>
                                <span>{opt[l]}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ),
        });

        // Answer Key Sheet
        result.push({
          key: `${paper.id}-${l}-key`,
          headerTag: `ANSWER KEY · STD ${paper.standard}`,
          metaRight: paper.yearLabel,
          node: (
            <div className="space-y-4">
              <div className="border-b border-stone-200 pb-1.5">
                <h2 className="text-[16px] font-extrabold text-slate-900">
                  {isGu ? 'મોડેલ ઉત્તરવહી (Answer Key)' : 'Model Answer Key'}
                </h2>
                <p className="text-[10px] text-slate-500">{paper.title[l]}</p>
              </div>
              <table className="w-full border-collapse text-left text-[10.2px]">
                <thead>
                  <tr className="bg-[#F1F5F9] border-y border-slate-300">
                    <th className="py-2 px-3 w-[10%] text-[9.5px] font-extrabold text-slate-700">Q</th>
                    <th className="py-2 px-3 w-[14%] text-[9.5px] font-extrabold text-slate-700">{isGu ? 'ગુણ' : 'MARKS'}</th>
                    <th className="py-2 px-3 text-[9.5px] font-extrabold text-slate-700">{isGu ? 'મોડેલ ઉત્તર' : 'MODEL ANSWER'}</th>
                  </tr>
                </thead>
                <tbody>
                  {paper.sections.flatMap((s) => s.items).map((item) => (
                    <tr key={item.number} className="border-b border-stone-200 align-top">
                      <td className="py-2.5 px-3 font-extrabold text-slate-900">Q{item.number}</td>
                      <td className="py-2.5 px-3 font-bold text-[#0F766E]">{item.marks}M</td>
                      <td className="py-2.5 px-3 text-slate-800 leading-[1.55]">
                        {typeof item.correctIndex === 'number' && (
                          <span className="w-[18px] h-[18px] rounded-full bg-[#16A34A] text-white text-[9px] font-extrabold inline-flex items-center justify-center mr-1.5">
                            {String.fromCharCode(65 + item.correctIndex)}
                          </span>
                        )}
                        {item.answer?.[l]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        });
      }
    }

    return result;
  }, [isOpen, chapter, paper, edition, subjectMap]);

  if (!isOpen) return null;

  const title = chapter ? chapter.title[uiLang] : paper?.title[uiLang] ?? 'GSHSEB PDF';
  const totalPages = pages.length;

  const sheets = pages.map((p, idx) => (
    <PageFrame
      key={p.key}
      headerTag={p.headerTag}
      metaRight={p.metaRight}
      pageNumber={idx + 1}
      totalPages={totalPages}
    >
      {p.node}
    </PageFrame>
  ));

  const handlePrint = () => {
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

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="no-print fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex flex-col"
      >
        <div className="bg-white border-b border-stone-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0 shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandEmblem size={24} />
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-slate-900 truncate max-w-[260px] sm:max-w-[400px]">
                {title}
              </div>
              <div className="text-[11px] font-medium text-slate-500 tabular-nums">
                {totalPages} {uiLang === 'gu' ? 'A4 પેજ' : 'A4 pages'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex bg-stone-100 rounded-lg p-0.5 text-[11px] font-bold">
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
                    edition === opt.id ? 'bg-white text-[#0F766E] shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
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

        <div className="flex-1 overflow-y-auto bg-slate-200/90 py-6 px-3 sm:px-6 space-y-6">
          <div className="overflow-x-auto flex flex-col items-center gap-6">{sheets}</div>
        </div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(<div className="pdf-print-portal">{sheets}</div>, document.body)}
    </>
  );
}
