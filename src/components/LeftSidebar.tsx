import { CalendarDays, LayoutGrid } from 'lucide-react';
import { Language, Topic } from '../types/portal';
import { DaySummary } from '../utils/portalLogic';
import { TopicIcon } from './TopicIcon';

interface LeftSidebarProps {
  topics: Topic[];
  topicCounts: Record<string, number>;
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string | null) => void;
  days: DaySummary[];
  selectedDay: string | null;
  onSelectDay: (day: string | null) => void;
  selectedMonth: string;
  availableMonths: string[];
  onSelectMonth: (month: string) => void;
  selectedYear: string;
  availableYears: string[];
  onSelectYear: (year: string) => void;
  totalArticlesCount: number;
  lang: Language;
}

const MONTH_NAMES_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatMonthLabel(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTH_NAMES_SHORT[(m || 1) - 1] ?? ym} ${y}`;
}

export function LeftSidebar({
  topics,
  topicCounts,
  selectedTopicId,
  onSelectTopic,
  days,
  selectedDay,
  onSelectDay,
  selectedMonth,
  availableMonths,
  onSelectMonth,
  selectedYear,
  availableYears,
  onSelectYear,
  totalArticlesCount,
  lang,
}: LeftSidebarProps) {
  return (
    <aside className="space-y-4">
      {/* Topics Card */}
      <nav
        aria-label="Topics"
        className="bg-white rounded-2xl border border-stone-200/85 p-3.5 shadow-2xs"
      >
        <h2 className="px-2.5 pb-2 text-[11px] font-bold tracking-wider uppercase text-slate-500">
          {lang === 'gu' ? 'વિષયો (TOPICS)' : 'Topics'}
        </h2>
        <div className="space-y-0.5">
          <button
            type="button"
            aria-pressed={selectedTopicId === null}
            onClick={() => onSelectTopic(null)}
            className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[13px] transition-colors cursor-pointer ${
              selectedTopicId === null
                ? 'bg-teal-50 text-teal-800 font-semibold'
                : 'text-slate-700 hover:bg-[#FAF9F6] font-medium'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <LayoutGrid className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {lang === 'gu' ? 'બધા વિષયો' : 'All topics'}
              </span>
            </span>
            <span className="text-xs tabular-nums text-slate-500 shrink-0">
              {totalArticlesCount}
            </span>
          </button>

          {topics.map((topic) => {
            const count = topicCounts[topic.id] ?? 0;
            const active = selectedTopicId === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectTopic(active ? null : topic.id)}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-[13px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-teal-50 text-teal-800 font-semibold'
                    : 'text-slate-700 hover:bg-[#FAF9F6] font-medium'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    style={{ color: active ? '#0F766E' : topic.accentColor }}
                    className="shrink-0"
                  >
                    <TopicIcon iconKey={topic.iconKey} className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate">{topic.name[lang]}</span>
                </span>
                <span
                  className={`text-xs tabular-nums shrink-0 ${
                    active ? 'text-teal-700' : 'text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Year / Month / Date Filter Card */}
      <nav
        aria-label="Date filters"
        className="bg-white rounded-2xl border border-stone-200/85 p-3.5 shadow-2xs space-y-2.5"
      >
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[11px] font-bold tracking-wider uppercase text-slate-500">
            {lang === 'gu' ? 'તારીખ / મહિનો / વર્ષ' : 'Year / Month / Date'}
          </h2>
          {(selectedYear !== 'all' || selectedMonth !== 'all' || selectedDay !== null) && (
            <button
              type="button"
              onClick={() => {
                onSelectYear('all');
                onSelectMonth('all');
                onSelectDay(null);
              }}
              className="text-[10px] font-bold text-[#0F766E] hover:underline cursor-pointer"
            >
              {lang === 'gu' ? 'રીસેટ' : 'Reset'}
            </button>
          )}
        </div>

        <div className="space-y-1.5 px-1">
          <select
            aria-label="Pick year"
            value={selectedYear}
            onChange={(e) => onSelectYear(e.target.value)}
            className="w-full text-xs font-medium text-slate-700 bg-[#FAF9F6] border border-stone-200 rounded-lg px-2.5 py-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <option value="all">{lang === 'gu' ? 'Not Selected / બધા વર્ષ' : 'Not Selected / All years'}</option>
            {availableYears.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          <select
            aria-label="Pick month"
            value={selectedMonth}
            onChange={(e) => onSelectMonth(e.target.value)}
            className="w-full text-xs font-medium text-slate-700 bg-[#FAF9F6] border border-stone-200 rounded-lg px-2.5 py-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <option value="all">{lang === 'gu' ? 'Not Selected / બધા મહિના' : 'Not Selected / All months'}</option>
            {availableMonths.map((ym) => (
              <option key={ym} value={ym}>
                {formatMonthLabel(ym)}
              </option>
            ))}
          </select>
        </div>

        <div className="px-1">
          <input
            type="date"
            aria-label="Pick exact date"
            value={selectedDay ?? ''}
            onChange={(e) => {
              const val = e.target.value;
              onSelectDay(val ? val : null);
            }}
            className="w-full text-xs font-medium text-slate-700 bg-[#FAF9F6] border border-stone-200 rounded-lg px-2.5 py-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          />
        </div>

        <div className="space-y-1">
          <button
            type="button"
            aria-pressed={selectedDay === null}
            onClick={() => onSelectDay(null)}
            className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[13px] transition-colors cursor-pointer ${
              selectedDay === null
                ? 'bg-teal-50 text-teal-800 font-semibold'
                : 'text-slate-700 hover:bg-[#FAF9F6] font-medium'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5 shrink-0" />
            <span>{lang === 'gu' ? 'બધા દિવસો' : 'All days'}</span>
          </button>

          <div className="space-y-1 max-h-[320px] overflow-y-auto pr-1">
            {days.map((d) => {
              const active = selectedDay === d.date;
              return (
                <button
                  key={d.date}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectDay(active ? null : d.date)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-[13px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-teal-50 text-teal-800 font-semibold'
                      : 'text-slate-700 hover:bg-[#FAF9F6]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-7 text-left text-[11px] font-medium text-slate-400">
                      {d.dayShort}
                    </span>
                    <span className="font-medium tabular-nums">{d.dateLabel}</span>
                  </span>
                  <span
                    className={`text-xs tabular-nums ${
                      active ? 'text-teal-700 font-semibold' : 'text-slate-400'
                    }`}
                  >
                    {d.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </aside>
  );
}
