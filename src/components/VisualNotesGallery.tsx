import {
  AlertTriangle,
  Calendar,
  Eye,
  Printer,
  Sparkles,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { VISUAL_NOTE_POSTERS } from '../data/visualNotesData';
import { ExamScope, Language, Topic, VisualNotePoster } from '../types/portal';

interface VisualNotesGalleryProps {
  topics: Topic[];
  lang: Language;
  compact?: boolean;
}

export function VisualNotesGallery({
  topics,
  lang,
  compact = false,
}: VisualNotesGalleryProps) {
  const [scope, setScope] = useState<'all' | ExamScope>('all');
  const [topicId, setTopicId] = useState<string>('all');
  const [activePoster, setActivePoster] = useState<VisualNotePoster | null>(null);

  const topicMap = useMemo(() => new Map(topics.map((t) => [t.id, t])), [topics]);

  const filtered = useMemo(() => {
    return VISUAL_NOTE_POSTERS.filter((p) => {
      if (scope !== 'all' && p.examScope !== scope && p.examScope !== 'both') return false;
      if (topicId !== 'all' && p.topicId !== topicId) return false;
      return true;
    });
  }, [scope, topicId]);

  return (
    <div className="space-y-4">
      {!compact && (
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', gu: 'બધા વિષયો', en: 'All Topics' },
                { id: 'gujarat', gu: 'ગુજરાત વિશેષ', en: 'Gujarat' },
                { id: 'schemes', gu: 'યોજનાઓ', en: 'Schemes' },
                { id: 'polity', gu: 'બંધારણ', en: 'Polity' },
                { id: 'economy', gu: 'અર્થતંત્ર', en: 'Economy' },
                { id: 'indices', gu: 'સૂચકાંકો', en: 'Indices' },
                { id: 'science', gu: 'વિજ્ઞાન/ISRO', en: 'Science' },
                { id: 'defence', gu: 'સંરક્ષણ', en: 'Defence' },
                { id: 'environment', gu: 'પર્યાવરણ', en: 'Environment' },
                { id: 'awards', gu: 'પુરસ્કાર/રમત', en: 'Awards/Sports' },
                { id: 'days', gu: 'દિન વિશેષ', en: 'IMP Days' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTopicId(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  topicId === item.id
                    ? 'bg-[#0F766E] border-[#0F766E] text-white'
                    : 'bg-white border-stone-200 text-slate-700 hover:bg-[#FAF9F6]'
                }`}
              >
                {item[lang]}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-xl bg-stone-100 p-1">
            {(
              [
                { id: 'all', gu: 'બધી પરીક્ષા', en: 'All Exams' },
                { id: 'central', gu: 'Central', en: 'Central' },
                { id: 'gujarat', gu: 'Gujarat', en: 'Gujarat' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setScope(s.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  scope === s.id
                    ? 'bg-white text-teal-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s[lang]}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="no-print grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((poster) => {
          const topic = topicMap.get(poster.topicId);
          return (
            <div
              key={poster.id}
              className="bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-2xs flex flex-col justify-between hover:border-teal-200 transition-colors"
            >
              <div>
                <div className="relative aspect-[16/9] bg-stone-100 overflow-hidden">
                  <img
                    src={poster.imageSrc}
                    alt={poster.title[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-white/95 text-[#0F766E] text-[10px] font-extrabold uppercase tracking-wide">
                      {topic?.name[lang] ?? poster.topicId}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-900/80 text-white text-[10px] font-bold">
                      {poster.monthSpan}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <h3 className="text-sm font-extrabold leading-snug line-clamp-2 drop-shadow-sm">
                      {poster.title[lang]}
                    </h3>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {poster.subtitle[lang]}
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {poster.keyStats.slice(0, 4).map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg bg-[#FAF9F6] border border-stone-100 px-2.5 py-2"
                      >
                        <div className="text-sm font-extrabold text-[#0F766E] tabular-nums leading-tight">
                          {st.value}
                        </div>
                        <div className="text-[10px] font-medium text-slate-600 line-clamp-1 mt-0.5">
                          {st.label[lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 pt-1 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActivePoster(poster)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'ઈમેજ નોટ્સ જુઓ' : 'Open Visual Sheet'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Visual Note Poster Reader Modal */}
      {activePoster && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-xs"
          onClick={() => setActivePoster(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-[820px] w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Banner Image */}
            <div className="relative aspect-[16/9] max-h-[300px] w-full overflow-hidden bg-slate-900">
              <img
                src={activePoster.imageSrc}
                alt={activePoster.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />

              <div className="no-print absolute top-3 right-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 hover:bg-white text-slate-900 text-xs font-bold cursor-pointer shadow-sm"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'પ્રિન્ટ / PDF' : 'Print / PDF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActivePoster(null)}
                  aria-label="Close"
                  className="w-8 h-8 rounded-lg bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute bottom-4 left-5 right-5 text-white space-y-1.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>BharatGyanPath Visual Note · {activePoster.monthSpan}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                  {activePoster.title[lang]}
                </h2>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activePoster.examTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-white/20 text-white text-[10px] font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {activePoster.subtitle[lang]}
              </p>

              {/* Key Numbers Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activePoster.keyStats.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#EEF7F5] border border-teal-200 p-3 text-center"
                  >
                    <div className="text-lg font-extrabold text-[#0F766E] tabular-nums">
                      {st.value}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-700 mt-0.5 leading-snug">
                      {st.label[lang]}
                    </div>
                  </div>
                ))}
              </div>

              {/* Structured Fact Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activePoster.factBlocks.map((fb, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6]/70 p-4 space-y-1.5"
                  >
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {fb.heading[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {fb.body[lang]}
                    </p>
                  </div>
                ))}
              </div>

              {/* Optional Timeline */}
              {activePoster.timeline && activePoster.timeline.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#0F766E]" />
                    <span>{lang === 'gu' ? '2026 ટાઇમલાઇન' : '2026 Timeline'}</span>
                  </h3>
                  <ol className="space-y-2 border-l-2 border-teal-200 pl-4 ml-2">
                    {activePoster.timeline.map((t, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-slate-800">
                        <span className="font-extrabold text-[#0F766E] mr-2 tabular-nums">
                          {t.date}:
                        </span>
                        <span>{t.text[lang]}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Exam Trap Callout */}
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-semibold text-amber-950 leading-relaxed">
                  {activePoster.examTrap[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
