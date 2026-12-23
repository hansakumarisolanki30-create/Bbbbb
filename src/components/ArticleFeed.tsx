import {
  Bookmark,
  Calendar,
  Check,
  Clock,
  Crown,
  ExternalLink,
  Flame,
  Lock,
  Search,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { Fragment, useEffect, useRef, useState } from 'react';
import {
  Article,
  Exam,
  HomePromoAd,
  Language,
  PlanTier,
  SortMode,
  StudentProfile,
  StudioDropdownOptions,
  Topic,
} from '../types/portal';
import { normalizeAttachmentUrl } from '../utils/attachmentUtils';
import {
  canAccessAdminContent,
  getActiveStudyModes,
  getPlanEntitlementSummary,
  resolveStudyModeLabel,
} from '../utils/entitlementUtils';
import { buildArticleShareText } from '../utils/shareUtils';
import { AdBanner } from './AdBanner';
import { ArticleThumbnail } from './ArticleThumbnail';

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatMonthOpt(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTH_SHORT[(m || 1) - 1] ?? ym} ${y}`;
}

interface ArticleFeedProps {
  articles: Article[];
  topics: Topic[];
  exams: Exam[];
  lang: Language;
  query: string;
  onChangeQuery: (q: string) => void;
  sortMode: SortMode;
  onChangeSortMode: (mode: SortMode) => void;
  selectedTopicId: string | null;
  selectedDay: string | null;
  onSelectDay: (day: string | null) => void;
  selectedMonth: string;
  availableMonths: string[];
  onSelectMonth: (month: string) => void;
  selectedYear: string;
  availableYears: string[];
  onSelectYear: (year: string) => void;
  selectedExamId: string | null;
  onSelectTopic: (id: string | null) => void;
  onClearFilters: () => void;
  savedIds: string[];
  onToggleSave: (articleId: string) => void;
  onOpenArticle: (article: Article) => void;
  onOpenAdvertise: () => void;
  profile?: StudentProfile | null;
  plans?: PlanTier[];
  gcertPlans?: PlanTier[];
  isSignedIn?: boolean;
  isAdmin?: boolean;
  studioOptions?: StudioDropdownOptions;
  selectedStudyModeId?: string;
  onSelectStudyMode?: (id: string) => void;
  onNavigatePlans?: () => void;
  onOpenSignIn?: () => void;
  homeAds?: HomePromoAd[];
}

export function ArticleFeed({
  articles,
  topics,
  exams,
  lang,
  query,
  onChangeQuery,
  sortMode,
  onChangeSortMode,
  selectedTopicId,
  selectedDay,
  onSelectDay,
  selectedMonth,
  availableMonths,
  onSelectMonth,
  selectedYear,
  availableYears,
  onSelectYear,
  selectedExamId,
  onSelectTopic,
  onClearFilters,
  savedIds,
  onToggleSave,
  onOpenArticle,
  onOpenAdvertise,
  profile = null,
  plans = [],
  gcertPlans = [],
  isSignedIn = false,
  isAdmin = false,
  studioOptions,
  selectedStudyModeId = 'all',
  onSelectStudyMode,
  onNavigatePlans,
  onOpenSignIn,
  homeAds = [],
}: ArticleFeedProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [visibleCount, setVisibleCount] = useState(8);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setVisibleCount(8);
  }, [query, sortMode, selectedTopicId, selectedDay, selectedMonth, selectedYear, selectedExamId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const topicMap = new Map(topics.map((t) => [t.id, t]));
  const examMap = new Map(exams.map((e) => [e.id, e]));
  const studyModes = studioOptions ? getActiveStudyModes(studioOptions) : [];
  const planSummary = getPlanEntitlementSummary(profile?.activePlanId, plans, gcertPlans, lang);
  const activePlanObj =
    plans.find((p) => p.id === profile?.activePlanId) ??
    gcertPlans.find((p) => p.id === profile?.activePlanId) ??
    null;

  const hasActiveFilter = Boolean(
    selectedTopicId ||
      selectedDay ||
      selectedMonth !== 'all' ||
      selectedYear !== 'all' ||
      selectedExamId ||
      selectedStudyModeId !== 'all' ||
      query.trim(),
  );
  const displayed = articles.slice(0, visibleCount);
  const remaining = Math.max(0, articles.length - displayed.length);

  const handleShare = async (article: Article) => {
    const { url, text } = buildArticleShareText(article, lang);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: article.title[lang],
          text,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard copy if native share cancelled/unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
    setCopiedId(article.id);
    window.setTimeout(() => setCopiedId((prev) => (prev === article.id ? null : prev)), 1800);
  };

  return (
    <section aria-label="Current affairs articles" className="min-w-0 space-y-4">
      <h1 className="sr-only">
        {lang === 'gu' ? 'આજનું કરંટ અફેર્સ' : "Today's current affairs"}
      </h1>

      {/* Logged-in Student Active Plan / Demo Access Banner */}
      <div
        className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isAdmin || planSummary.hasPaidPlan
            ? 'bg-emerald-50/75 border-emerald-200 text-emerald-950'
            : 'bg-gradient-to-r from-[#FFF9EB] via-white to-[#F0FAF8] border-amber-200/90 text-slate-900'
        }`}
      >
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isAdmin || planSummary.hasPaidPlan
                ? 'bg-emerald-600 text-white'
                : 'bg-amber-100 text-amber-700 border border-amber-200'
            }`}
          >
            {isAdmin ? (
              <ShieldCheck className="w-4 h-4" />
            ) : planSummary.hasPaidPlan ? (
              <Crown className="w-4 h-4" />
            ) : (
              <Lock className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs font-extrabold">
              {isAdmin
                ? lang === 'gu'
                  ? 'એડમિન એક્સેસ સક્રિય — બધું કન્ટેન્ટ અનલૉક છે'
                  : 'Admin Access Active — All Content Unlocked'
                : planSummary.hasPaidPlan
                  ? lang === 'gu'
                    ? `સક્રિય પ્લાન: ${activePlanObj?.name ?? planSummary.planName} · પ્રીમિયમ કન્ટેન્ટ ખુલ્લું છે`
                    : `Active Plan: ${activePlanObj?.name ?? planSummary.planName} · Premium Unlocked`
                  : isSignedIn
                    ? lang === 'gu'
                      ? `નમસ્તે ${profile?.name ?? ''}! હાલ તમે ડેમો મોડમાં છો`
                      : `Welcome ${profile?.name ?? ''}! Currently viewing Demo Mode`
                    : lang === 'gu'
                      ? 'ડેમો પ્રિવ્યૂ — એડમિન ઉમેરેલું ખાસ કન્ટેન્ટ પ્લાન પછી અનલૉક થાય'
                      : 'Demo Preview — Premium Admin Content Unlocks With a Plan'}
            </p>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {isAdmin || planSummary.hasPaidPlan
                ? lang === 'gu'
                  ? 'તમે કરંટ અફેર્સ, નોટ્સ, PDF/PPT, MCQ અને સ્પર્ધાત્મક પરીક્ષા ફોલ્ડર્સ સંપૂર્ણ જોઈ શકો છો.'
                  : 'You have full access to unlocked notes, PDFs/PPTs, MCQs, and exam folders.'
                : lang === 'gu'
                  ? 'વેબસાઇટમાં શું છે તે ડેમો તરીકે જોઈ શકો છો. એડમિન દ્વારા ઉમેરાયેલા પ્રીમિયમ લેખ, નોટ્સ, PDF/PPT અને સ્પર્ધાત્મક પરીક્ષાના ફોલ્ડર પ્લાન ખરીદ્યા પછી જ ખુલશે.'
                  : 'Explore the portal in demo mode. Admin-added premium articles, notes, attachments, and competitive exam folders unlock after activating a Study Pass.'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {!isSignedIn && onOpenSignIn && (
            <button
              type="button"
              onClick={onOpenSignIn}
              className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:bg-stone-50 text-xs font-bold text-slate-800 cursor-pointer whitespace-nowrap"
            >
              {lang === 'gu' ? 'સાઇન ઇન' : 'Sign In'}
            </button>
          )}
          {onNavigatePlans && (
            <button
              type="button"
              onClick={onNavigatePlans}
              className="px-3.5 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
            >
              {planSummary.hasPaidPlan || isAdmin
                ? lang === 'gu'
                  ? 'મારો પ્લાન જુઓ'
                  : 'View My Plan'
                : lang === 'gu'
                  ? 'પ્લાન & વિગતો'
                  : 'View Plans'}
            </button>
          )}
        </div>
      </div>

      {/* Search + Sort Bar */}
      <div className="bg-white rounded-2xl border border-stone-200/85 p-3.5 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="search"
              aria-label="Search current affairs"
              value={query}
              onChange={(e) => onChangeQuery(e.target.value)}
              placeholder={
                lang === 'gu'
                  ? 'યોજનાઓ, વ્યક્તિઓ, સ્થળો શોધો...'
                  : 'Search schemes, people, places...'
              }
              className="w-full pl-10 pr-4 sm:pr-12 py-2.5 bg-[#FAF9F6] border border-stone-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-600"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onChangeQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="hidden sm:inline-flex items-center justify-center w-5 h-5 text-[11px] font-mono text-slate-400 bg-white border border-stone-200 rounded-md absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              >
                /
              </kbd>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <p className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
              <strong className="text-slate-900 font-bold">{articles.length}</strong>{' '}
              {lang === 'gu' ? 'આર્ટિકલ્સ' : 'articles'}
            </p>

            <div
              role="radiogroup"
              aria-label="Sort"
              className="inline-flex items-center bg-stone-100 rounded-xl p-1 gap-0.5"
            >
              <button
                type="button"
                role="radio"
                aria-checked={sortMode === 'for_you'}
                onClick={() => onChangeSortMode('for_you')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sortMode === 'for_you'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Sparkles className="w-3 h-3 text-teal-600" />
                <span>{lang === 'gu' ? 'ખાસ' : 'For you'}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={sortMode === 'latest'}
                onClick={() => onChangeSortMode('latest')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sortMode === 'latest'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Flame className="w-3 h-3 text-amber-600" />
                <span>{lang === 'gu' ? 'તાજેતરનું' : 'Latest'}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={sortMode === 'imp'}
                onClick={() => onChangeSortMode('imp')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sortMode === 'imp'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Star className="w-3 h-3 text-amber-500" />
                <span>IMP</span>
              </button>
            </div>
          </div>
        </div>

        {/* Top Inline Date / Month / Year Quick Filter Strip */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wide shrink-0">
            <Calendar className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{lang === 'gu' ? 'તારીખ / મહિનો / વર્ષ:' : 'Date / Month / Year:'}</span>
          </span>

          <input
            type="date"
            aria-label={lang === 'gu' ? 'ચોક્કસ તારીખ પસંદ કરો' : 'Filter by exact date'}
            value={selectedDay ?? ''}
            onChange={(e) => {
              const val = e.target.value;
              onSelectDay(val ? val : null);
            }}
            className="text-xs font-semibold text-slate-800 bg-[#FAF9F6] border border-stone-200 rounded-lg px-2.5 py-1.5 cursor-pointer focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-600"
          />

          <select
            aria-label={lang === 'gu' ? 'મહિનો પસંદ કરો' : 'Filter by month'}
            value={selectedMonth}
            onChange={(e) => onSelectMonth(e.target.value)}
            className="text-xs font-semibold text-slate-800 bg-[#FAF9F6] border border-stone-200 rounded-lg px-2.5 py-1.5 cursor-pointer focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-600"
          >
            <option value="all">{lang === 'gu' ? 'Not Selected / બધા મહિના' : 'Not Selected / All Months'}</option>
            {availableMonths.map((ym) => (
              <option key={ym} value={ym}>
                {formatMonthOpt(ym)}
              </option>
            ))}
          </select>

          <select
            aria-label={lang === 'gu' ? 'વર્ષ પસંદ કરો' : 'Filter by year'}
            value={selectedYear}
            onChange={(e) => onSelectYear(e.target.value)}
            className="text-xs font-semibold text-slate-800 bg-[#FAF9F6] border border-stone-200 rounded-lg px-2.5 py-1.5 cursor-pointer focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-600"
          >
            <option value="all">{lang === 'gu' ? 'Not Selected / બધા વર્ષ' : 'Not Selected / All Years'}</option>
            {availableYears.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          {onSelectStudyMode && studyModes.length > 0 && (
            <select
              aria-label={lang === 'gu' ? 'સ્ટડી / રિવિઝન મોડ' : 'Study / Revision Mode'}
              value={selectedStudyModeId}
              onChange={(e) => onSelectStudyMode(e.target.value)}
              className="text-xs font-bold text-[#0F766E] bg-teal-50/70 border border-teal-200 rounded-lg px-2.5 py-1.5 cursor-pointer focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/25"
            >
              <option value="all">
                {lang === 'gu' ? 'Not Selected / બધા મોડ' : 'Not Selected / All Modes'}
              </option>
              {studyModes.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name[lang]}
                </option>
              ))}
            </select>
          )}

          {(selectedDay || selectedMonth !== 'all' || selectedYear !== 'all') && (
            <button
              type="button"
              onClick={() => {
                onSelectDay(null);
                onSelectMonth('all');
                onSelectYear('all');
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
            >
              <X className="w-3 h-3" />
              <span>{lang === 'gu' ? 'તારીખ રીસેટ' : 'Reset Date'}</span>
            </button>
          )}
        </div>

        {/* Mobile Quick Topic Select */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-1 thin-scroll">
          <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <button
            type="button"
            onClick={() => onSelectTopic(null)}
            className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              selectedTopicId === null
                ? 'bg-teal-700 text-white'
                : 'bg-stone-100 text-slate-700'
            }`}
          >
            {lang === 'gu' ? 'બધા' : 'All'}
          </button>
          {topics.slice(0, 10).map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() =>
                onSelectTopic(selectedTopicId === topic.id ? null : topic.id)
              }
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                selectedTopicId === topic.id
                  ? 'bg-teal-700 text-white'
                  : 'bg-stone-100 text-slate-700'
              }`}
            >
              {topic.name[lang]}
            </button>
          ))}
        </div>

        {/* Active Filter Summary Bar */}
        {hasActiveFilter && (
          <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-slate-500">
                {lang === 'gu' ? 'સક્રિય ફિલ્ટર:' : 'Active:'}
              </span>
              {selectedTopicId && (
                <span className="font-semibold text-teal-700">
                  {topicMap.get(selectedTopicId)?.name[lang]}
                </span>
              )}
              {selectedDay && (
                <>
                  {selectedTopicId && <span aria-hidden="true">·</span>}
                  <span className="font-mono font-semibold text-teal-700">{selectedDay}</span>
                </>
              )}
              {!selectedDay && selectedMonth !== 'all' && (
                <>
                  {selectedTopicId && <span aria-hidden="true">·</span>}
                  <span className="font-semibold text-teal-700">{formatMonthOpt(selectedMonth)}</span>
                </>
              )}
              {!selectedDay && selectedMonth === 'all' && selectedYear !== 'all' && (
                <>
                  {selectedTopicId && <span aria-hidden="true">·</span>}
                  <span className="font-semibold text-teal-700">{selectedYear}</span>
                </>
              )}
              {selectedExamId && (
                <>
                  {(selectedTopicId || selectedDay) && <span aria-hidden="true">·</span>}
                  <span className="font-semibold text-slate-800">
                    {examMap.get(selectedExamId)?.shortLabel}
                  </span>
                </>
              )}
              {query.trim() && (
                <>
                  {(selectedTopicId || selectedDay || selectedExamId) && (
                    <span aria-hidden="true">·</span>
                  )}
                  <span className="text-slate-700">“{query.trim()}”</span>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={onClearFilters}
              className="text-teal-700 font-semibold hover:underline cursor-pointer"
            >
              {lang === 'gu' ? 'બધા ફિલ્ટર હટાવો' : 'Clear filters'}
            </button>
          </div>
        )}
      </div>

      {/* Admin-Managed Home Promo / Ad Cards (Separate from Plans) */}
      {homeAds.length > 0 && (
        <div className="grid grid-cols-1 gap-3">
          {homeAds
            .filter((ad) => {
              if (!ad.active) return false;
              if (ad.targetExamId !== 'ALL' && selectedExamId && ad.targetExamId !== selectedExamId) return false;
              const tier = ad.accessTier ?? 'both';
              return canAccessAdminContent({
                scope: 'ca',
                isAdmin,
                isAdminAdded: tier === 'locked' || tier === 'admin',
                accessTier: tier,
                activePlanId: profile?.activePlanId,
              });
            })
            .slice(0, 3)
            .map((ad) => {
              const safeImg = ad.imageUrl ? normalizeAttachmentUrl(ad.imageUrl) : '';
              const safeLink = ad.linkUrl ? normalizeAttachmentUrl(ad.linkUrl) : '';
              return (
                <div
                  key={ad.id}
                  className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50/90 via-white to-teal-50/70 p-4 flex flex-col sm:flex-row sm:items-center gap-4 shadow-2xs"
                >
                  {safeImg && (
                    <img
                      src={safeImg}
                      alt={lang === 'gu' ? ad.titleGu : ad.titleEn}
                      className="w-full sm:w-28 h-28 sm:h-20 rounded-xl object-cover border border-stone-200 shrink-0 bg-white"
                    />
                  )}
                  <div className="flex-1 min-w-0 space-y-1">
                    {ad.badgeText && (
                      <span className="inline-block px-2 py-0.5 rounded bg-amber-600 text-white text-[10px] font-extrabold uppercase tracking-wide">
                        {ad.badgeText}
                      </span>
                    )}
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {lang === 'gu' ? ad.titleGu : ad.titleEn}
                    </h3>
                    {(ad.bodyGu || ad.bodyEn) && (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {lang === 'gu' ? ad.bodyGu || ad.bodyEn : ad.bodyEn || ad.bodyGu}
                      </p>
                    )}
                  </div>
                  {safeLink && (
                    <a
                      href={safeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shrink-0 self-start sm:self-center"
                    >
                      <span>{lang === 'gu' ? ad.ctaLabelGu || 'વધુ જુઓ' : ad.ctaLabelEn || 'Open Now'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              );
            })}
        </div>
      )}

      {/* Article Cards */}
      {displayed.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200/85 p-10 text-center space-y-3">
          <p className="text-base font-bold text-slate-900">
            {lang === 'gu'
              ? 'પસંદ કરેલ ફિલ્ટર મુજબ કોઈ આર્ટિકલ મળ્યો નથી'
              : 'No articles match the selected filters'}
          </p>
          <p className="text-sm text-slate-500">
            {lang === 'gu'
              ? 'અન્ય વિષય, તારીખ અથવા કીવર્ડ વડે ફરી પ્રયાસ કરો.'
              : 'Try clearing a topic, exam, or search term to see all published digests.'}
          </p>
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-2 inline-flex items-center px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold hover:bg-teal-800 transition-colors cursor-pointer"
          >
            {lang === 'gu' ? 'બધા આર્ટિકલ્સ જુઓ' : 'Show all articles'}
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {displayed.map((article, idx) => {
            const topic = topicMap.get(article.topicId);
            const isSaved = savedIds.includes(article.id);
            const isCopied = copiedId === article.id;
            const visibleExams = article.examIds.slice(0, 2);
            const extraExamsCount = Math.max(0, article.examIds.length - 2);

            return (
              <Fragment key={article.id}>
                <article className="bg-white rounded-2xl border border-stone-200/85 p-4 sm:p-5 shadow-2xs hover:border-slate-300 transition-colors">
                {/* Clean unboxed metadata header */}
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      style={{ color: topic?.accentColor ?? '#0F766E' }}
                      className="font-semibold truncate"
                    >
                      {topic?.name[lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.date} className="tabular-nums whitespace-nowrap">
                      {article.displayDate}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Clock className="w-3 h-3" />
                      {article.readMinutes}m
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {article.studyModeId && (
                      <span className="px-2 py-0.5 rounded bg-teal-50 border border-teal-200 text-[#0F766E] text-[10px] font-bold">
                        {(studioOptions
                          ? resolveStudyModeLabel(article.studyModeId, studioOptions, article.studyModeLabel)?.[lang]
                          : undefined) ?? article.studyModeLabel?.[lang]}
                      </span>
                    )}
                    {!canAccessAdminContent({
                      scope: 'ca',
                      isAdminAdded: article.isAdminAdded,
                      accessTier: article.accessTier,
                      activePlanId: profile?.activePlanId,
                      isAdmin,
                    }) && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold">
                        <Lock className="w-2.5 h-2.5" />
                        <span>{lang === 'gu' ? 'લૉક' : 'Locked'}</span>
                      </span>
                    )}
                    {article.isImp && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 shrink-0">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        <span>IMP</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Headline + Summary + Thumbnail */}
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1 space-y-2">
                    <h2 className="text-[17px] sm:text-[18px] font-bold text-slate-900 leading-snug">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        className="text-left hover:text-teal-700 transition-colors cursor-pointer"
                      >
                        {article.title[lang]}
                      </button>
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {article.inShort[lang]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    aria-label={`Read ${article.title[lang]}`}
                    className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-xl"
                  >
                    <ArticleThumbnail article={article} lang={lang} variant="card" />
                  </button>
                </div>

                {/* Bottom Action & Metadata Bar */}
                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500 min-w-0 overflow-hidden">
                    <span className="font-bold text-teal-700 tabular-nums whitespace-nowrap">
                      {article.mcqs.length} MCQ
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate font-medium text-slate-600">
                      {visibleExams
                        .map((id) => examMap.get(id)?.shortLabel ?? id)
                        .join(' · ')}
                      {extraExamsCount > 0 ? ` · +${extraExamsCount}` : ''}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleShare(article)}
                      aria-label={`Share ${article.title[lang]}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-stone-100 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">
                            {lang === 'gu' ? 'કોપી થયું' : 'Copied'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">
                            {lang === 'gu' ? 'શેર' : 'Share'}
                          </span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSave(article.id)}
                      aria-label={
                        isSaved
                          ? `Remove ${article.title[lang]} from saved`
                          : `Save ${article.title[lang]} for revision`
                      }
                      aria-pressed={isSaved}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-teal-50 text-teal-700'
                          : 'text-slate-600 hover:bg-stone-100 hover:text-slate-900'
                      }`}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${isSaved ? 'fill-teal-700 text-teal-700' : ''}`}
                      />
                      <span className="hidden sm:inline">
                        {isSaved
                          ? lang === 'gu'
                            ? 'સાચવેલ'
                            : 'Saved'
                          : lang === 'gu'
                            ? 'સાચવો'
                            : 'Save'}
                      </span>
                    </button>
                  </div>
                </div>
                </article>
                {idx === 2 && (
                  <AdBanner
                    variant="feed"
                    lang={lang}
                    onAdvertiseClick={onOpenAdvertise}
                  />
                )}
              </Fragment>
            );
          })}
        </div>
      )}

      {remaining > 0 && (
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + 6)}
            className="px-6 py-2.5 rounded-xl bg-white border border-stone-200 hover:border-slate-300 text-sm font-semibold text-slate-800 shadow-2xs transition-colors cursor-pointer"
          >
            {lang === 'gu'
              ? `વધુ આર્ટિકલ્સ લોડ કરો (${remaining} બાકી)`
              : `Load more articles (${remaining} more)`}
          </button>
        </div>
      )}
    </section>
  );
}
