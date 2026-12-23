import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  ClipboardCheck,
  FileText,
  Globe,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { type User } from 'firebase/auth';
import landingGcertImg from '../assets/images/landing_gcert_books_1798017807584.jpg';
import landingHeroImg from '../assets/images/landing_study_editorial_1798017809301.jpg';
import { BOARD_SUBJECTS } from '../data/gshsebCatalog';
import {
  Article,
  Exam,
  InfoModalType,
  Language,
  PlanTier,
  StudentProfile,
  Topic,
  ViewRoute,
} from '../types/portal';
import { AuthFormCard, AuthMode } from './AuthFormCard';
import { BrandMark } from './BrandLogo';
import { ContentThumbnailCard } from './ContentThumbnailCard';

interface LandingPageProps {
  lang: Language;
  articles: Article[];
  topics: Topic[];
  exams: Exam[];
  plans: PlanTier[];
  gcertPlans: PlanTier[];
  profile: StudentProfile | null;
  firebaseUser: User | null;
  isAdmin?: boolean;
  onNavigate: (route: ViewRoute) => void;
  onFilterExam: (examId: string) => void;
  onOpenArticle: (article: Article) => void;
  onOpenDailyQuiz: () => void;
  onOpenInfo: (info: InfoModalType) => void;
  onOpenAdmin?: () => void;
  onGoogleSignIn: () => Promise<void>;
  onGoogleSignOut: () => Promise<void>;
  onSaveProfile: (profile: StudentProfile | null) => void;
  onRefreshUser?: (user: User | null) => void;
}

const FEATURED_EXAM_IDS = [
  'GPSC_CLASS_1_2',
  'UPSC_CSE',
  'GSSSB_CCE',
  'GPRB_POLICE',
];

export function LandingPage({
  lang,
  articles,
  topics,
  exams,
  plans,
  gcertPlans,
  profile,
  firebaseUser,
  isAdmin = false,
  onNavigate,
  onFilterExam,
  onOpenArticle,
  onOpenDailyQuiz,
  onOpenInfo,
  onOpenAdmin,
  onGoogleSignIn,
  onGoogleSignOut,
  onSaveProfile,
  onRefreshUser,
}: LandingPageProps) {
  const [selectedHeroExam, setSelectedHeroExam] = useState<string>(
    profile?.targetExamId || 'GPSC_CLASS_1_2',
  );
  const [authMode, setAuthMode] = useState<AuthMode>('signup');
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const featuredExams = useMemo(
    () =>
      FEATURED_EXAM_IDS.map((id) => exams.find((e) => e.id === id)).filter(
        (e): e is Exam => Boolean(e),
      ),
    [exams],
  );

  const latestArticles = useMemo(() => articles.slice(0, 3), [articles]);
  const topicMap = useMemo(() => new Map(topics.map((t) => [t.id, t])), [topics]);
  const highlightedPlans = useMemo(() => {
    const caPick = plans.slice(0, 2);
    const gcertPick = gcertPlans.find((p) => p.standard === 'all') || gcertPlans[gcertPlans.length - 1];
    return gcertPick ? [...caPick, gcertPick] : caPick;
  }, [plans, gcertPlans]);

  const faqs = useMemo(
    () => [
      {
        q:
          lang === 'gu'
            ? 'શું BharatGyanPath પર મફત અભ્યાસ સામગ્રી મળે છે?'
            : 'What study resources are free on BharatGyanPath?',
        a:
          lang === 'gu'
            ? 'હા. દૈનિક ગુજરાતી અને અંગ્રેજી કરંટ અફેર્સ ડાયજેસ્ટ, દૈનિક અને કસ્ટમ MCQ ક્વિઝ, મહત્વના ટેકઅવેઝ અને સાચવેલા બુકમાર્ક્સ સંપૂર્ણપણે મફત છે. પ્રિન્ટ-રેડી PDF બંડલ્સ અને GCERT સંપૂર્ણ સ્ટડી પાસ વૈકલ્પિક છે.'
            : 'Yes. The daily bilingual current affairs digest, daily and custom MCQ quizzes, exam takeaways, and saved revision bookmarks are free. Print-ready PDF bundles and full GCERT Std 6–12 study passes are optional upgrades.',
      },
      {
        q:
          lang === 'gu'
            ? 'સાઇન અપ અને સાઇન ઇન માટે કયા વિકલ્પો છે?'
            : 'How can I sign up or sign in to my account?',
        a:
          lang === 'gu'
            ? 'તમે ઇમેઇલ અને પાસવર્ડથી નવું વિદ્યાર્થી ખાતું બનાવી શકો છો અથવા સીધું "Google થી ચાલુ રાખો" બટનથી એક ક્લિકમાં લોગિન કરી શકો છો. ઇમેઇલથી ખાતું બનાવ્યા પછી વેરિફિકેશન લિંક પર ક્લિક કરવાથી ક્લાઉડ સિંક ચાલુ થઈ જાય છે.'
            : 'You can create a student account using your email and password or sign in with one tap using Google. Email sign-ups receive a verification link to enable cross-device cloud sync and study pass tracking.',
      },
      {
        q:
          lang === 'gu'
            ? 'શું દરેક સમાચાર ગુજરાતી અને English બંને ભાષામાં ઉપલબ્ધ છે?'
            : 'Is content available in both Gujarati and English?',
        a:
          lang === 'gu'
            ? 'હા. ઉપરના બારમાંથી એક ક્લિકમાં "ગુજ" અથવા "EN" પસંદ કરીને આખું પોર્ટલ, આર્ટિકલ્સ, ક્વિઝ અને નોટ્સ તરત બદલી શકાય છે.'
            : 'Yes. Switch between "ગુજ" and "EN" anytime from the top navigation bar to read articles, MCQs, explanations, and notes in your preferred language.',
      },
      {
        q:
          lang === 'gu'
            ? 'ધોરણ 6 થી 12 (GCERT / GSHSEB) માં શું આવરી લેવામાં આવ્યું છે?'
            : 'What is included in GCERT / GSHSEB Std 6–12?',
        a:
          lang === 'gu'
            ? 'ધોરણ 6–10 ના મુખ્ય વિષયો તથા ધોરણ 11–12 સાયન્સ, કોમર્સ અને આર્ટ્સના વિષયો, પ્રકરણવાર નોટ્સ, PDF/PPT જોડાણો અને અભ્યાસ પ્રશ્નો એક જ જગ્યાએ મળે છે.'
            : 'Std 6–10 core and language subjects plus Std 11–12 Science, Commerce, and Arts streams — organized cleanly by standard, subject, chapter notes, attachments, and exam practice.',
      },
      {
        q:
          lang === 'gu'
            ? 'સ્ટડી પાસ પેમેન્ટ અને UTR વેરિફિકેશન કેવી રીતે કામ કરે છે?'
            : 'How does study pass activation and UTR verification work?',
        a:
          lang === 'gu'
            ? 'પ્લાન્સ વિભાગમાં જઈને યોગ્ય સ્ટડી પાસ પસંદ કરો, પેમેન્ટ પૂર્ણ કરી 12-અંકનો UTR રેફરન્સ સબમિટ કરો. કોઈ છુપાયેલા ઓટો-રિન્યુઅલ ચાર્જ નથી; એડમિન ચકાસણી બાદ પાસ તમારા ખાતામાં સક્રિય થાય છે.'
            : 'Choose a study pass from the Plans page, complete payment, and submit your 12-digit UTR reference number. There are no hidden auto-renewals — passes activate after verification.',
      },
      {
        q:
          lang === 'gu'
            ? 'શું આ પોર્ટલ મોબાઇલમાં એપની જેમ ઇન્સ્ટોલ કરી શકાય?'
            : 'Can I install BharatGyanPath on my phone like an app?',
        a:
          lang === 'gu'
            ? 'હા. BharatGyanPath PWA સપોર્ટ કરે છે. Android અથવા iOS બ્રાઉઝરમાં "Install App" / "Add to Home Screen" પસંદ કરીને સીધું એપની જેમ વાપરી શકો છો.'
            : 'Yes. BharatGyanPath works as an installable web app (PWA). Tap Install App or Add to Home Screen on your phone browser for quick daily access.',
      },
    ],
    [lang],
  );

  const scrollToAuth = (targetMode: AuthMode) => {
    setAuthMode(targetMode);
    const el = document.getElementById('landing-auth-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="bg-[#FAF8F4] text-slate-900">
      {/* 1. HERO SPLIT: Proposition Left + Sign Up First / Sign In Second Right */}
      <section className="max-w-[1380px] mx-auto px-4 lg:px-6 pt-6 pb-10 lg:pt-8 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,460px)] gap-7 lg:gap-10 items-stretch">
          {/* Left Column: Brand Value Proposition + Target Exam Switcher + Editorial Photo */}
          <div className="flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-wide text-slate-600">
                <span>
                  {lang === 'gu' ? 'MSME Udyam નોંધાયેલ પોર્ટલ' : 'MSME Udyam Registered'}
                </span>
                <span aria-hidden="true" className="mx-2 text-stone-400">
                  ·
                </span>
                <span>
                  {lang === 'gu' ? 'ગુજરાતી અને English દ્વિભાષી' : 'Bilingual Gujarati & English'}
                </span>
                <span aria-hidden="true" className="mx-2 text-stone-400">
                  ·
                </span>
                <span className="text-[#0F766E]">
                  {lang === 'gu' ? 'સત્તાવાર સ્ત્રોત આધારિત' : 'Official-Source Verified'}
                </span>
              </p>

              <h1
                className="font-extrabold tracking-tight text-slate-950 leading-[1.12]"
                style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3.15rem)' }}
              >
                {lang === 'gu' ? (
                  <>
                    દૈનિક કરંટ અફેર્સ, <span className="text-[#0F766E]">GCERT ધો. 6–12</span> અને પરીક્ષાલક્ષી ક્વિઝ એક જ સ્થળે
                  </>
                ) : (
                  <>
                    Daily Current Affairs, <span className="text-[#0F766E]">GCERT Std 6–12</span> &amp; Exam MCQs Built for Focus
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {lang === 'gu'
                  ? 'GPSC, UPSC, GSSSB, GPSSB, પોલીસ, SSC અને રેલવેના વિદ્યાર્થીઓ માટે PIB, ગુજરાત માહિતી ખાતું અને RBI જેવા સત્તાવાર સ્ત્રોતોમાંથી તૈયાર કરેલી સ્પષ્ટ નોટ્સ, PDFs અને પ્રેક્ટિસ ટેસ્ટ.'
                  : 'Clear bilingual study notes, print-ready PDFs, and exam-pattern MCQs sourced from PIB, Gujarat Information Department, RBI, and ISRO — paired with structured Gujarat Board Std 6–12 textbooks.'}
              </p>

              {/* Target Exam Quick-Switcher */}
              <div className="space-y-2.5 pt-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  {lang === 'gu' ? 'તમારી પરીક્ષા પસંદ કરો' : 'Select your target track'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {featuredExams.map((ex) => {
                    const active = selectedHeroExam === ex.id;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => setSelectedHeroExam(ex.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0F766E] border-[#0F766E] text-white'
                            : 'bg-white border-stone-200 text-slate-700 hover:border-teal-600/50 hover:text-slate-950'
                        }`}
                      >
                        {ex.shortLabel}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => onNavigate('board')}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold border bg-amber-50/90 border-amber-200 text-amber-950 hover:bg-amber-100/80 transition-colors cursor-pointer"
                  >
                    {lang === 'gu' ? 'GCERT ધો. 6–12' : 'GCERT Std 6–12'}
                  </button>
                </div>
              </div>

              {/* Single-Line Outcome CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onFilterExam(selectedHeroExam)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {lang === 'gu' ? 'આજનું કરંટ અફેર્સ વાંચો' : "Read Today's Digest"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenDailyQuiz}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-slate-900 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ClipboardCheck className="w-4 h-4 text-[#0F766E]" />
                  <span>{lang === 'gu' ? 'મફત દૈનિક ક્વિઝ આપો' : 'Take Free Daily Quiz'}</span>
                </button>
                {!firebaseUser && (
                  <button
                    type="button"
                    onClick={() => scrollToAuth('signup')}
                    className="lg:hidden inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{lang === 'gu' ? 'સાઇન અપ / સાઇન ઇન' : 'Sign Up / Sign In'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Editorial Study Desk Image */}
            <figure className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
              <img
                src={landingHeroImg}
                alt={
                  lang === 'gu'
                    ? 'સ્પર્ધાત્મક પરીક્ષાની તૈયારી માટેનું અભ્યાસ ડેસ્ક અને ડિજિટલ નોટ્સ'
                    : 'Indian competitive exam study desk with textbooks, handwritten notebook, and digital notes tablet'
                }
                className="w-full h-52 sm:h-60 lg:h-[256px] object-cover object-center block"
              />
              <figcaption className="px-4 py-2.5 border-t border-stone-100 bg-white text-xs text-slate-600 font-medium">
                {lang === 'gu'
                  ? 'મોબાઇલ અને ડેસ્કટોપ બંને પર શાંત વાંચન અને પ્રિન્ટ-રેડી A4 નોટ્સ.'
                  : 'Calm reading layout across phone and desktop with print-ready A4 revision sheets.'}
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Embedded Auth Card (SIGN UP FIRST, SIGN IN SECOND) */}
          <div
            id="landing-auth-card"
            className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-5 sm:p-6 flex flex-col justify-between gap-5"
          >
            <AuthFormCard
              lang={lang}
              exams={exams}
              profile={profile}
              firebaseUser={firebaseUser}
              isAdmin={isAdmin}
              initialMode={authMode}
              preselectedExamId={selectedHeroExam}
              showQuickLinksWhenSignedIn
              onModeChange={setAuthMode}
              onGoogleSignIn={onGoogleSignIn}
              onGoogleSignOut={onGoogleSignOut}
              onSaveProfile={onSaveProfile}
              onOpenAdmin={onOpenAdmin}
              onOpenInfo={onOpenInfo}
              onRefreshUser={onRefreshUser}
              onNavigateFeed={() => onNavigate('home')}
              onNavigateBoard={() => onNavigate('board')}
              onNavigateQuiz={onOpenDailyQuiz}
              onSkipAsGuest={() => onNavigate('home')}
            />
            <div className="pt-3.5 border-t border-stone-100 flex items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                {lang === 'gu' ? 'સુરક્ષિત Firebase લોગિન' : 'Secure Firebase Auth'}
              </span>
              <span aria-hidden="true" className="text-stone-300">
                ·
              </span>
              <span className="truncate font-medium">
                {lang === 'gu' ? 'કોઈ સ્પામ નહીં' : 'No spam · Free to start'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. LARGE BHARATGYANRANK — LIVE CBRT MARKS & RANK CALCULATOR SPOTLIGHT */}
      <section className="max-w-[1380px] mx-auto px-4 lg:px-6 pb-8">
        <button
          type="button"
          onClick={() => onNavigate('rank')}
          className="group w-full text-left rounded-3xl bg-gradient-to-br from-[#0F766E] via-[#0D5F59] to-slate-900 text-white p-6 sm:p-8 lg:p-9 shadow-xl border border-teal-400/20 hover:border-amber-300/60 transition-all cursor-pointer relative overflow-hidden"
        >
          <div className="absolute -right-12 -top-12 w-60 h-60 rounded-full bg-amber-300/10 blur-3xl pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'નવું લાઇવ ટૂલ' : 'LIVE TOOL'}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-teal-100 border border-white/15">
                  <Lock className="w-3 h-3" />
                  <span>{lang === 'gu' ? '100% સુરક્ષિત & ખાનગી ડેટા' : '100% Private & Safe'}</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-teal-100 border border-white/15">
                  25,000+ {lang === 'gu' ? 'વિદ્યાર્થીઓ માટે સક્ષમ' : 'Student Scale'}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                {lang === 'gu'
                  ? 'BharatGyanRank — લાઇવ CBRT માર્ક્સ, કેટેગરી રેંક & મેરિટ કેલ્ક્યુલેટર'
                  : 'BharatGyanRank — Live CBRT Marks, Category Rank & Merit Calculator'}
              </h2>

              <p className="text-xs sm:text-sm lg:text-base text-teal-50/90 leading-relaxed max-w-2xl">
                {lang === 'gu'
                  ? 'GSSSB CCE, GPSSB તલાટી-ક્લાર્ક અને GPSC CBRT આન્સર કી લિંક પેસ્ટ કરો — સાચા/ખોટા જવાબ, નેગેટિવ માર્ક્સ, કેટેગરી & મહિલા-પુરુષ રેંક, શિફ્ટ નોર્મલાઇઝેશન અને અંદાજિત કટ-ઓફ તરત જુઓ.'
                  : 'Paste your GSSSB, GPSSB, or GPSC CBRT response sheet link to instantly see correct/wrong breakdown, negative marks deducted, category & gender rank, shift normalization, and cut-off estimate.'}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-bold text-teal-100">
                <span className="inline-flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-amber-300" />
                  {lang === 'gu' ? 'લાઇવ રેંક પ્રેડિક્શન' : 'Live Rank Prediction'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-amber-300" />
                  {lang === 'gu' ? 'CBRT માર્ક્સ નોર્મલાઇઝેશન' : 'Shift Normalization'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                  {lang === 'gu' ? 'UR / EWS / SEBC / SC / ST · Male / Female' : 'Category & Gender Rank'}
                </span>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
              <span className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-amber-400 group-hover:bg-amber-300 text-slate-950 text-base sm:text-lg font-extrabold shadow-lg transition-colors whitespace-nowrap">
                <span>
                  {lang === 'gu' ? 'CBRT રેંક & માર્ક્સ તપાસો' : 'Check CBRT Marks & Rank'}
                </span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="text-[11px] font-semibold text-teal-100/80">
                {lang === 'gu'
                  ? 'બિલકુલ મફત · તરત પરિણામ · PDF સ્કોરકાર્ડ'
                  : 'Free to use · Instant result · Printable scorecard'}
              </span>
            </div>
          </div>
        </button>
      </section>

      {/* 2. REAL QUANTITATIVE CATALOG STRIP */}
      <section
        aria-label={lang === 'gu' ? 'પોર્ટલની વિગતો' : 'Portal catalog overview'}
        className="border-y border-stone-200/90 bg-white"
      >
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
              {articles.length}+
            </p>
            <p className="text-xs font-semibold text-slate-600">
              {lang === 'gu' ? 'પ્રકાશિત કરંટ અફેર્સ આર્ટિકલ્સ' : 'Published Current Affairs Articles'}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
              {BOARD_SUBJECTS.length}
            </p>
            <p className="text-xs font-semibold text-slate-600">
              {lang === 'gu' ? 'GCERT / GSHSEB વિષયો (ધો. 6–12)' : 'GCERT / GSHSEB Subjects (Std 6–12)'}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
              {exams.length}
            </p>
            <p className="text-xs font-semibold text-slate-600">
              {lang === 'gu' ? 'લક્ષ્ય સ્પર્ધાત્મક પરીક્ષાઓ' : 'Target Exam Tracks Covered'}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums">
              2
            </p>
            <p className="text-xs font-semibold text-slate-600">
              {lang === 'gu' ? 'ભાષાઓ (ગુજરાતી + English)' : 'Languages (Gujarati + English)'}
            </p>
          </div>
        </div>
      </section>

      {/* 3. FREE RESOURCES & LATEST DIGEST PREVIEW */}
      <section className="max-w-[1380px] mx-auto px-4 lg:px-6 py-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              {lang === 'gu' ? 'આજની મફત અભ્યાસ સામગ્રી' : 'Free Daily Resources'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              {lang === 'gu' ? 'તાજા કરંટ અફેર્સ અને ઝડપી સાધનો' : 'Latest Digest & Quick Tools'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F766E] hover:text-[#0D5F59] cursor-pointer self-start sm:self-auto"
          >
            <span>{lang === 'gu' ? 'બધા આર્ટિકલ્સ જુઓ' : 'View all articles'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Real Latest Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {latestArticles.map((art) => {
            const topic = topicMap.get(art.topicId);
            return (
              <button
                key={art.id}
                type="button"
                onClick={() => onOpenArticle(art)}
                className="group text-left bg-white rounded-2xl border border-stone-200 hover:border-teal-600/60 p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer"
              >
                <div className="space-y-2.5">
                  <p className="text-[11px] font-semibold text-slate-500">
                    <span className="text-[#0F766E] font-bold">
                      {art.topicLabelOverride?.[lang] || topic?.name[lang] || 'Current Affairs'}
                    </span>
                    <span aria-hidden="true" className="mx-1.5 text-stone-300">
                      ·
                    </span>
                    <span className="tabular-nums">{art.displayDate}</span>
                    <span aria-hidden="true" className="mx-1.5 text-stone-300">
                      ·
                    </span>
                    <span>
                      {art.readMinutes} {lang === 'gu' ? 'મિનિટ' : 'min'}
                    </span>
                  </p>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <h3 className="text-base font-extrabold text-slate-900 leading-snug group-hover:text-[#0F766E] transition-colors line-clamp-2">
                        {art.title[lang]}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {art.inShort[lang]}
                      </p>
                    </div>
                    {art.thumbnail && (
                      <ContentThumbnailCard thumbnail={art.thumbnail} lang={lang} size="sm" />
                    )}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                  <span>{lang === 'gu' ? 'પૂરો આર્ટિકલ વાંચો' : 'Read full analysis'}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Direct Resource Launch Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <button
            type="button"
            onClick={onOpenDailyQuiz}
            className="text-left bg-white hover:bg-stone-50 rounded-xl border border-stone-200 px-5 py-4 flex items-center gap-3.5 cursor-pointer transition-colors"
          >
            <ClipboardCheck className="w-5 h-5 text-[#0F766E] shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-slate-900">
                {lang === 'gu' ? 'દૈનિક & કસ્ટમ MCQ ક્વિઝ' : 'Daily & Custom MCQ Quiz'}
              </p>
              <p className="text-xs text-slate-500">
                {lang === 'gu'
                  ? '5 પ્રશ્ન પ્રકારો, ત્વરિત સમજૂતી અને સ્કોર ઇતિહાસ'
                  : '5 question formats, explanations & score history'}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('board')}
            className="text-left bg-white hover:bg-stone-50 rounded-xl border border-stone-200 px-5 py-4 flex items-center gap-3.5 cursor-pointer transition-colors"
          >
            <GraduationCap className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-slate-900">
                {lang === 'gu' ? 'GCERT ધો. 6–12 બુક હબ' : 'GCERT Std 6–12 Book Hub'}
              </p>
              <p className="text-xs text-slate-500">
                {lang === 'gu'
                  ? 'સાયન્સ, કોમર્સ, આર્ટ્સ અને ધો. 6–10 પ્રકરણવાર નોટ્સ'
                  : 'Science, Commerce, Arts & Std 6–10 chapter notes'}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="text-left bg-white hover:bg-stone-50 rounded-xl border border-stone-200 px-5 py-4 flex items-center gap-3.5 cursor-pointer transition-colors"
          >
            <FileText className="w-5 h-5 text-slate-700 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-slate-900">
                {lang === 'gu' ? 'પ્રિન્ટ-રેડી PDF નોટ્સ' : 'Print-Ready PDF Notes'}
              </p>
              <p className="text-xs text-slate-500">
                {lang === 'gu'
                  ? 'મહિનાવાર અને વિષયવાર A4 રિવિઝન શીટ્સ'
                  : 'Monthly & topic-wise A4 revision print sheets'}
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* 4. PLATFORM ECOSYSTEM — ASYMMETRIC BENTO */}
      <section className="border-t border-stone-200/90 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6 py-12 space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              {lang === 'gu' ? 'કેમ BharatGyanPath?' : 'How BharatGyanPath Helps'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              {lang === 'gu'
                ? 'વ્યવસ્થિત તૈયારી માટેનું સંપૂર્ણ શૈક્ષણિક પ્લેટફોર્મ'
                : 'Built for Structured Competitive & Board Preparation'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Wide Marquee Capability with GCERT Flat-lay Image */}
            <div className="lg:col-span-2 bg-[#FAF8F4] rounded-2xl border border-stone-200 overflow-hidden grid grid-cols-1 md:grid-cols-2">
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <span className="text-xs font-extrabold text-[#0F766E] tabular-nums">01</span>
                  <h3 className="text-xl font-extrabold text-slate-950 leading-snug">
                    {lang === 'gu'
                      ? 'GCERT ધો. 6–12 અને કરંટ અફેર્સ એકસાથે'
                      : 'GCERT Std 6–12 Foundations Alongside Current Affairs'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === 'gu'
                      ? 'GPSC અને GSSSB જેવી પરીક્ષાઓનો મજબૂત પાયો ધોરણ 6–12 ની પાઠ્યપુસ્તકોમાંથી બને છે. અહીં પ્રકરણવાર નોટ્સ, PDF/PPT જોડાણો અને રોજનું કરંટ અફેર્સ એક જ એકાઉન્ટમાં મળે છે.'
                      : 'Strong GPSC and GSSSB preparation starts with Std 6–12 textbooks. Access chapter-wise notes, PDF/PPT attachments, and daily current affairs inside one unified portal.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('board')}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F766E] hover:underline cursor-pointer self-start"
                >
                  <span>{lang === 'gu' ? 'GCERT બુક હબ ખોલો' : 'Open GCERT Book Hub'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="h-56 md:h-auto">
                <img
                  src={landingGcertImg}
                  alt={
                    lang === 'gu'
                      ? 'GCERT અને શાળાના પાઠ્યપુસ્તકો તથા અભ્યાસ સાધનો'
                      : 'Neatly arranged academic textbooks with highlighters and bookmark'
                  }
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>

            {/* Capability 02 */}
            <div className="bg-[#FAF8F4] rounded-2xl border border-stone-200 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <span className="text-xs font-extrabold text-[#0F766E] tabular-nums">02</span>
                <div className="flex items-center gap-2 text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-[#0F766E]" />
                  <h3 className="text-base font-extrabold">
                    {lang === 'gu' ? 'સત્તાવાર સ્ત્રોત ચકાસણી' : 'Verified Primary Sources'}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang === 'gu'
                    ? 'દરેક અપડેટ PIB, ગુજરાત માહિતી ખાતું, RBI, ISRO અને સરકારી જાહેરનામાઓ પરથી ચકાસીને જ પ્રકાશિત કરવામાં આવે છે.'
                    : 'Every brief is cross-checked against PIB, Gujarat Information Department, RBI, ISRO, and statutory releases before publication.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenInfo('editorial')}
                className="text-xs font-bold text-[#0F766E] hover:underline cursor-pointer self-start"
              >
                {lang === 'gu' ? 'સ્ત્રોત નીતિ વાંચો →' : 'Read editorial policy →'}
              </button>
            </div>

            {/* Capability 03 */}
            <div className="bg-[#FAF8F4] rounded-2xl border border-stone-200 p-6 space-y-2.5">
              <span className="text-xs font-extrabold text-[#0F766E] tabular-nums">03</span>
              <div className="flex items-center gap-2 text-slate-900">
                <Globe className="w-4 h-4 text-[#0F766E]" />
                <h3 className="text-base font-extrabold">
                  {lang === 'gu' ? 'ગુજરાતી + English સ્વિચ' : 'Instant Bilingual Reading'}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lang === 'gu'
                  ? 'એક ક્લિકથી આખું પોર્ટલ ગુજરાતી અથવા અંગ્રેજી માધ્યમમાં વાંચો — તાંત્રિક શબ્દોની સમજણ સાથે.'
                  : 'Toggle between Gujarati and English with one tap across every digest article, quiz question, and revision sheet.'}
              </p>
            </div>

            {/* Capability 04 */}
            <div className="bg-[#FAF8F4] rounded-2xl border border-stone-200 p-6 space-y-2.5">
              <span className="text-xs font-extrabold text-[#0F766E] tabular-nums">04</span>
              <div className="flex items-center gap-2 text-slate-900">
                <BookOpen className="w-4 h-4 text-[#0F766E]" />
                <h3 className="text-base font-extrabold">
                  {lang === 'gu' ? '5 પ્રકારની MCQ પ્રેક્ટિસ' : 'Exam-Pattern MCQ Engine'}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lang === 'gu'
                  ? 'તથ્યાત્મક, વિધાન-આધારિત, કારણ-વિધાન, જોડકાં અને નકારાત્મક પ્રકારના પ્રશ્નો વિગતવાર સમજૂતી સાથે.'
                  : 'Factual, statement-based, assertion-reason, matching, and negative-framed questions with explanations.'}
              </p>
            </div>

            {/* Capability 05 */}
            <div className="bg-[#FAF8F4] rounded-2xl border border-stone-200 p-6 space-y-2.5">
              <span className="text-xs font-extrabold text-[#0F766E] tabular-nums">05</span>
              <div className="flex items-center gap-2 text-slate-900">
                <Smartphone className="w-4 h-4 text-[#0F766E]" />
                <h3 className="text-base font-extrabold">
                  {lang === 'gu' ? 'ક્લાઉડ સિંક & મોબાઇલ PWA' : 'Cloud Sync & Installable App'}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lang === 'gu'
                  ? 'તમારા બુકમાર્ક્સ, ક્વિઝ પ્રયાસો અને સ્ટડી પાસ ફોન અને કમ્પ્યુટર બંને પર સુરક્ષિત સિંક થાય છે.'
                  : 'Your saved articles, quiz history, and study pass stay synced between phone and desktop.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STUDY PASSES & PRICING PREVIEW */}
      <section className="max-w-[1380px] mx-auto px-4 lg:px-6 py-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              {lang === 'gu' ? 'પારદર્શક સ્ટડી પાસ' : 'Transparent Study Passes'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              {lang === 'gu'
                ? 'જરૂર મુજબ પ્લાન પસંદ કરો — કોઈ છુપા ચાર્જ નહીં'
                : 'Simple Pricing Without Auto-Renewal Traps'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('plans')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F766E] hover:text-[#0D5F59] cursor-pointer self-start sm:self-auto"
          >
            <span>{lang === 'gu' ? 'બધા પ્લાન્સ સરખાવો' : 'Compare all passes'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {highlightedPlans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-6 flex flex-col justify-between gap-5 border ${
                plan.popular || plan.standard === 'all'
                  ? 'bg-white border-[#0F766E] shadow-sm'
                  : 'bg-white border-stone-200'
              }`}
            >
              <div className="space-y-3">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#0F766E]">
                    {plan.durationLabel[lang]}
                  </p>
                  <h3 className="text-lg font-extrabold text-slate-950">{plan.name}</h3>
                </div>
                <div className="flex items-baseline gap-2.5 tabular-nums">
                  <span className="text-3xl font-extrabold text-slate-950">
                    ₹{plan.priceInr}
                  </span>
                  {plan.originalInr > plan.priceInr && (
                    <span className="text-sm text-slate-400 line-through">
                      ₹{plan.originalInr}
                    </span>
                  )}
                  {plan.savePercent > 0 && (
                    <span className="text-xs font-bold text-emerald-700">
                      {lang === 'gu' ? `${plan.savePercent}% બચત` : `Save ${plan.savePercent}%`}
                    </span>
                  )}
                </div>
                <ul className="space-y-2 pt-1">
                  {plan.features.slice(0, 4).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 leading-snug">
                      <Check className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                      <span>{feat[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('plans')}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                  plan.popular || plan.standard === 'all'
                    ? 'bg-[#0F766E] hover:bg-[#0D5F59] text-white'
                    : 'bg-stone-100 hover:bg-stone-200 text-slate-900'
                }`}
              >
                {lang === 'gu' ? 'પ્લાન વિગતો જુઓ' : 'View Plan Details'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. ABOUT BHARATGYANPATH & EDITORIAL DETAILS */}
      <section className="border-t border-stone-200/90 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <BrandMark size={32} />
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {lang === 'gu' ? 'BharatGyanPath વિશે' : 'About BharatGyanPath'}
              </p>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
              {lang === 'gu'
                ? 'ગુજરાતના વિદ્યાર્થીઓ માટેનું સ્વતંત્ર અને વિશ્વસનીય અભ્યાસ પોર્ટલ'
                : 'An Independent Bilingual Education Portal for Serious Aspirants'}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {lang === 'gu'
                ? 'BharatGyanPath (MSME Udyam નોંધાયેલ શૈક્ષણિક વ્યવસાય) એ GPSC, UPSC, GSSSB, GPSSB, પોલીસ, SSC, રેલવે અને ધોરણ 6–12 બોર્ડના વિદ્યાર્થીઓને રોજિંદા કરંટ અફેર્સ, વિષયવાર નોટ્સ અને પ્રેક્ટિસ ટેસ્ટ એક જ વ્યવસ્થિત પ્લેટફોર્મ પર પહોંચાડવા માટે બનાવવામાં આવ્યું છે.'
                : 'BharatGyanPath (MSME Udyam registered education business) publishes structured daily current affairs, GCERT Std 6–12 study guides, and exam-oriented practice quizzes without distracting clutter.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenInfo('about')}
                className="px-4 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs font-bold text-slate-800 cursor-pointer"
              >
                {lang === 'gu' ? 'અમારા વિશે વધુ' : 'More about us'}
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('contact')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{lang === 'gu' ? 'સંપર્ક અને પ્રતિસાદ' : 'Contact & Feedback'}</span>
              </button>
            </div>
          </div>

          <div className="bg-[#FAF8F4] rounded-2xl border border-stone-200 p-6 space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900">
              {lang === 'gu' ? 'સત્તાવાર વિગતો અને સંપર્ક' : 'Portal Details & Verification'}
            </h3>
            <dl className="divide-y divide-stone-200/80 text-xs">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-slate-500 font-medium">
                  {lang === 'gu' ? 'પોર્ટલ નામ' : 'Portal'}
                </dt>
                <dd className="font-bold text-slate-900">BharatGyanPath</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-slate-500 font-medium">
                  {lang === 'gu' ? 'વેબસાઇટ' : 'Website'}
                </dt>
                <dd className="font-bold text-slate-900 break-all text-right">
                  bharatgyanpathclasses.com
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-slate-500 font-medium">
                  {lang === 'gu' ? 'સત્તાવાર ઇમેઇલ' : 'Support Email'}
                </dt>
                <dd className="font-bold text-[#0F766E] break-all text-right">
                  <a href="mailto:bharatgyanpath88@gmail.com" className="hover:underline">
                    bharatgyanpath88@gmail.com
                  </a>
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-slate-500 font-medium">
                  {lang === 'gu' ? 'નોંધણી' : 'Registration'}
                </dt>
                <dd className="font-bold text-slate-900 text-right">
                  {lang === 'gu' ? 'MSME (Udyam) નોંધાયેલ' : 'MSME (Udyam) Registered'}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-slate-500 font-medium">
                  {lang === 'gu' ? 'મુખ્ય સ્ત્રોતો' : 'Primary Sources'}
                </dt>
                <dd className="font-bold text-slate-900 text-right">
                  PIB · Gujarat Info · RBI · ISRO
                </dd>
              </div>
            </dl>
            <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
              {lang === 'gu'
                ? 'નોંધ: BharatGyanPath એક સ્વતંત્ર શૈક્ષણિક પોર્ટલ છે અને તે UPSC, GPSC, GSSSB, GCERT કે કોઈ સરકારી બોર્ડ સાથે જોડાયેલું નથી.'
                : 'Disclaimer: BharatGyanPath is an independent educational portal and is not affiliated with UPSC, GPSC, GSSSB, GCERT, or any government recruitment board.'}
            </p>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE FAQ ACCORDION */}
      <section className="max-w-[920px] mx-auto px-4 lg:px-6 py-12 space-y-6">
        <div className="text-center space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
            {lang === 'gu' ? 'વારંવાર પૂછાતા પ્રશ્નો' : 'Frequently Asked Questions'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
            {lang === 'gu' ? 'મહત્વની માહિતી' : 'Common Questions Answered'}
          </h2>
        </div>

        <div className="divide-y divide-stone-200 bg-white rounded-2xl border border-stone-200 overflow-hidden">
          {faqs.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-stone-50/70 transition-colors cursor-pointer"
                >
                  <span className="text-sm font-bold text-slate-900 leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0F766E]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. CLOSING CONVERSION BAND */}
      <section className="max-w-[1380px] mx-auto px-4 lg:px-6 pb-8">
        <div className="rounded-3xl bg-[#0F2F2E] text-white px-6 py-10 sm:px-10 sm:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {lang === 'gu'
                ? 'આજથી જ તમારી વ્યવસ્થિત તૈયારી શરૂ કરો'
                : 'Start Your Structured Preparation Today'}
            </h2>
            <p className="text-sm text-teal-100/90 leading-relaxed">
              {lang === 'gu'
                ? 'મફત ખાતું બનાવો, રોજના કરંટ અફેર્સ અને ક્વિઝ બુકમાર્ક કરો, અને GCERT ધો. 6–12 સાથે મજબૂત પાયો બનાવો.'
                : 'Create a free student account to save daily digests, track quiz accuracy, and study across devices.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {!firebaseUser && (
              <button
                type="button"
                onClick={() => scrollToAuth('signup')}
                className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold cursor-pointer transition-colors whitespace-nowrap"
              >
                {lang === 'gu' ? 'મફત સાઇન અપ કરો' : 'Create Free Account'}
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-bold cursor-pointer transition-colors whitespace-nowrap"
            >
              {lang === 'gu' ? 'આજનું કરંટ વાંચો' : "Browse Today's Digest"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
