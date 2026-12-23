import {
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Crown,
  FileText,
  Search,
  Send,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { FREE_LAUNCH_MODE } from '../config/monetization';
import { Exam, Language, ViewRoute } from '../types/portal';
import {
  buildPortalInviteText,
  buildTelegramHref,
  buildWhatsAppHref,
} from '../utils/shareUtils';
import { AdBanner } from './AdBanner';
import { BrandMark } from './BrandLogo';
import { PWAInstallButton } from './PWAInstallBanner';

interface RightSidebarProps {
  exams: Exam[];
  examCounts: Record<string, number>;
  selectedExamId: string | null;
  onSelectExam: (examId: string | null) => void;
  lang: Language;
  latestDateLong: string;
  latestDayArticlesCount: number;
  savedCount: number;
  hasActivePlan: boolean;
  onNavigate: (route: ViewRoute) => void;
  onOpenDailyQuiz: () => void;
  onOpenAdvertise: () => void;
}

export function RightSidebar({
  exams,
  examCounts,
  selectedExamId,
  onSelectExam,
  lang,
  latestDateLong,
  latestDayArticlesCount,
  savedCount,
  hasActivePlan,
  onNavigate,
  onOpenDailyQuiz,
  onOpenAdvertise,
}: RightSidebarProps) {
  const [examSearch, setExamSearch] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);

  const invite = buildPortalInviteText(lang);
  const whatsappUrl = buildWhatsAppHref(invite.text, invite.url);
  const telegramUrl = buildTelegramHref(invite.text, invite.url);

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(`${invite.text}\n${invite.url}`);
    } catch {
      // Ignore if clipboard blocked
    }
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 1800);
  };

  const visibleExams = exams.filter((ex) => {
    const q = examSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      ex.shortLabel.toLowerCase().includes(q) ||
      ex.fullLabel.gu.toLowerCase().includes(q) ||
      ex.fullLabel.en.toLowerCase().includes(q)
    );
  });

  const unlocked = FREE_LAUNCH_MODE || hasActivePlan;

  return (
    <aside className="space-y-4">
      {/* Today's Edition & Quiz Light Hero Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#EFF8F6] via-[#F8FCF9] to-[#FEF7EB] border border-[#C8DFD9] text-stone-900 p-5 shadow-2xs">
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#F59E0B] via-[#0F766E] to-[#2DD4BF]"
        />
        <BrandMark
          size={92}
          variant="monochrome"
          className="pointer-events-none select-none absolute -right-4 -bottom-4 text-[#0F766E] opacity-[0.06]"
        />
        <div className="relative z-10">
          <div className="text-[11px] font-bold tracking-wider uppercase text-[#B45309]">
            {lang === 'gu' ? 'આજની આવૃત્તિ · 100% મફત' : "Today's Edition · 100% Free"}
          </div>
          <h2 className="mt-1.5 text-lg font-extrabold leading-snug text-[#0D3B35]">
            {lang === 'gu'
              ? 'આજના સમાચાર અને પ્રેક્ટિસ ક્વિઝ'
              : "Today's Digest & Practice Quiz"}
          </h2>
          <p className="mt-1 text-xs text-stone-600 font-medium tabular-nums">
            {latestDateLong} · {latestDayArticlesCount}{' '}
            {lang === 'gu' ? 'આર્ટિકલ્સ' : 'articles'}
          </p>
          <button
            type="button"
            onClick={onOpenDailyQuiz}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold shadow-xs transition-colors cursor-pointer"
          >
            <span>
              {lang === 'gu'
                ? 'આજની ક્વિઝ શરૂ કરો'
                : "Start Today's Quiz"}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Study Suite Card */}
      <div className="bg-white rounded-2xl border border-stone-200/85 p-4 shadow-2xs">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-500" />
            <h2 className="text-sm font-bold text-slate-900">
              {unlocked
                ? lang === 'gu'
                  ? '100% મફત સ્ટડી ટૂલ્સ સક્રિય'
                  : '100% Free Study Suite Active'
                : lang === 'gu'
                  ? 'ભારતજ્ઞાનપથ સ્ટડી ટૂલ્સ'
                  : 'BharatGyanPath Study Suite'}
            </h2>
          </div>
          {unlocked && (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          )}
        </div>

        <ul className="space-y-1.5 text-[13px]">
          <li>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-[#FAF9F6] text-slate-700 font-medium transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <ClipboardCheck className="w-4 h-4 text-teal-600" />
                <span>
                  {lang === 'gu' ? 'પ્રેક્ટિસ MCQs અને ક્વિઝ' : 'Practice MCQs & Quiz'}
                </span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-[#FAF9F6] text-slate-700 font-medium transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-sky-600" />
                <span>{lang === 'gu' ? 'પોસ્ટ વાઈઝ સ્ટડી નોટ્સ' : 'Article Study Notes'}</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-[#FAF9F6] text-slate-700 font-medium transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>{lang === 'gu' ? 'દૈનિક PDF ડાયજેસ્ટ' : 'Daily PDF Compendium'}</span>
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </li>
        </ul>

        <div className="mt-3 space-y-2">
          <button
            type="button"
            onClick={() => onNavigate('plans')}
            className="w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            {FREE_LAUNCH_MODE
              ? lang === 'gu'
                ? 'ફ્રી સ્ટડી પાસ (₹0) મેળવો'
                : 'Claim Free Study Pass (₹0)'
              : lang === 'gu'
                ? 'સ્ટડી પાસ જુઓ'
                : 'View Study Passes'}
          </button>
          <PWAInstallButton lang={lang} compact />
        </div>
      </div>

      {/* Viral WhatsApp / Telegram Share Card */}
      <div className="bg-white rounded-2xl border border-stone-200/85 p-4 shadow-2xs space-y-2.5">
        <div className="flex items-center gap-2">
          <Share2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <h2 className="text-xs font-bold text-slate-900">
            {lang === 'gu'
              ? 'મિત્રો અને ગ્રુપમાં શેર કરો'
              : 'Share With Study Groups'}
          </h2>
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed">
          {lang === 'gu'
            ? 'GPSC, CCE અને પોલીસ તૈયારી કરતા મિત્રોને 100% મફત એપની લિંક મોકલો.'
            : 'Help fellow GPSC, CCE & Police aspirants get daily free notes & quizzes.'}
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors"
          >
            <span>WhatsApp</span>
          </a>
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold transition-colors"
          >
            <Send className="w-3 h-3 shrink-0" />
            <span>Telegram</span>
          </a>
          <button
            type="button"
            onClick={() => void handleCopyInvite()}
            className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-xl border border-stone-200 hover:bg-[#FAF9F6] text-slate-700 text-[11px] font-bold transition-colors cursor-pointer"
          >
            {linkCopied ? (
              <>
                <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                <span>{lang === 'gu' ? 'કોપી' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 shrink-0" />
                <span>{lang === 'gu' ? 'લિંક' : 'Copy'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sidebar Advertising / Sponsor Unit */}
      <AdBanner variant="sidebar" lang={lang} onAdvertiseClick={onOpenAdvertise} />

      {/* Filter by Exam Card */}
      <div className="bg-white rounded-2xl border border-stone-200/85 p-4 shadow-2xs">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <h2 className="text-[11px] font-bold tracking-wider uppercase text-slate-500">
            {lang === 'gu' ? 'પરીક્ષા મુજબ ફિલ્ટર' : 'Filter by exam'}
          </h2>
          {selectedExamId && (
            <button
              type="button"
              onClick={() => onSelectExam(null)}
              className="text-[11px] font-semibold text-teal-700 hover:underline cursor-pointer"
            >
              {lang === 'gu' ? 'રીસેટ' : 'Reset'}
            </button>
          )}
        </div>

        <div className="relative mb-3">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            aria-label="Search exams"
            value={examSearch}
            onChange={(e) => setExamSearch(e.target.value)}
            placeholder={lang === 'gu' ? 'પરીક્ષા શોધો...' : 'Search exams'}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FAF9F6] border border-stone-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
          />
        </div>

        <ul className="max-h-[320px] overflow-y-auto thin-scroll space-y-1 pr-1">
          {visibleExams.map((ex) => {
            const active = selectedExamId === ex.id;
            const count = examCounts[ex.id] ?? 0;
            return (
              <li key={ex.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectExam(active ? null : ex.id)}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-teal-50 text-teal-900'
                      : 'hover:bg-[#FAF9F6] text-slate-800'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">
                      {ex.shortLabel}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {ex.subtitle[lang]}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs tabular-nums text-slate-500">
                      {count}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                        active
                          ? 'border-teal-700 bg-teal-700'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
          {visibleExams.length === 0 && (
            <li className="py-4 text-center text-xs text-slate-400">
              {lang === 'gu' ? 'કોઈ પરીક્ષા મળી નથી' : 'No matching exam'}
            </li>
          )}
        </ul>
      </div>

      {/* Saved Articles Quick Card */}
      <button
        type="button"
        onClick={() => onNavigate('saved')}
        className="w-full text-left bg-white rounded-2xl border border-stone-200/85 p-4 shadow-2xs hover:border-slate-300 transition-colors cursor-pointer flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <Bookmark className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 truncate">
              {lang === 'gu' ? 'રિવિઝન માટે સાચવેલા આર્ટિકલ્સ' : 'Saved articles for revision'}
            </div>
            <div className="text-[11px] text-slate-500 tabular-nums">
              {savedCount} {lang === 'gu' ? 'સાચવેલ' : 'saved'}
            </div>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
      </button>

      {/* Official Sources Note */}
      <div className="px-2 flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <p>
          {lang === 'gu'
            ? 'તમામ તથ્યો માત્ર સત્તાવાર સરકારી સ્ત્રોતોમાંથી લેવામાં આવે છે અને પ્રકાશન પહેલાં બે વાર ચકાસવામાં આવે છે.'
            : 'Facts come only from official government sources and are verified twice before publishing.'}
        </p>
      </div>
    </aside>
  );
}
