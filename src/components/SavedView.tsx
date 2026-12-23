import { ArrowRight, Award, Bookmark, Trash2 } from 'lucide-react';
import { Article, Language, QuizAttempt, Topic, ViewRoute } from '../types/portal';

interface SavedViewProps {
  savedArticles: Article[];
  topics: Topic[];
  lang: Language;
  attempts: QuizAttempt[];
  onOpenArticle: (article: Article) => void;
  onRemoveSaved: (articleId: string) => void;
  onNavigate: (route: ViewRoute) => void;
}

export function SavedView({
  savedArticles,
  topics,
  lang,
  attempts,
  onOpenArticle,
  onRemoveSaved,
  onNavigate,
}: SavedViewProps) {
  const topicMap = new Map(topics.map((t) => [t.id, t]));

  return (
    <div className="max-w-[1140px] mx-auto px-4 lg:px-6 py-6 space-y-6">
      <div className="bg-white rounded-2xl border border-stone-200/85 p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
            {lang === 'gu' ? 'વિદ્યાર્થી ડેશબોર્ડ' : 'Revision Hub'}
          </p>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-0.5">
            {lang === 'gu'
              ? 'રિવિઝન માટે સાચવેલા આર્ટિકલ્સ'
              : 'Saved Articles & Quiz Progress'}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold self-start sm:self-auto cursor-pointer"
        >
          <span>{lang === 'gu' ? 'વધુ આર્ટિકલ્સ જુઓ' : 'Browse articles'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
        <div className="bg-white rounded-2xl border border-stone-200/85 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-teal-700" />
              <span>
                {lang === 'gu' ? 'સાચવેલ પોસ્ટ્સ' : 'Bookmarked Posts'} ({savedArticles.length})
              </span>
            </h2>
          </div>

          {savedArticles.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-700">
                {lang === 'gu'
                  ? 'તમે હજી કોઈ આર્ટિકલ સાચવ્યો નથી.'
                  : 'No articles saved for revision yet.'}
              </p>
              <p className="text-xs text-slate-500">
                {lang === 'gu'
                  ? 'ફીડમાં કોઈ પણ આર્ટિકલ પર “સાચવો” બટન દબાવીને અહીં ઉમેરો.'
                  : 'Click Save on any article card to keep it here for quick revision.'}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {savedArticles.map((art) => (
                <li key={art.id} className="py-3.5 flex items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <span className="font-semibold text-teal-700">
                        {topicMap.get(art.topicId)?.name[lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{art.displayDate}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(art)}
                      className="text-left text-sm sm:text-base font-bold text-slate-900 hover:text-teal-700 cursor-pointer"
                    >
                      {art.title[lang]}
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label={`Remove ${art.title[lang]}`}
                    onClick={() => onRemoveSaved(art.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/85 p-5 shadow-2xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>{lang === 'gu' ? 'ક્વિઝ હિસ્ટ્રી' : 'Quiz History'}</span>
          </h2>
          {attempts.length === 0 ? (
            <div className="space-y-3 py-4">
              <p className="text-xs text-slate-500">
                {lang === 'gu'
                  ? 'ક્વિઝ આપ્યા બાદ તમારો સ્કોર અને ચોકસાઈ અહીં દેખાશે.'
                  : 'Complete a Daily or Custom quiz to see your score history here.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
              >
                {lang === 'gu' ? 'ક્વિઝ આપો' : 'Take a Quiz'}
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {attempts.map((att) => (
                <li key={att.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <div className="font-bold text-slate-800 truncate">{att.title}</div>
                    <div className="text-slate-500 tabular-nums">
                      {att.correct}/{att.total} · {new Date(att.dateIso).toLocaleDateString()}
                    </div>
                  </div>
                  <span className="font-mono font-bold text-emerald-700 tabular-nums shrink-0">
                    {att.accuracy}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
