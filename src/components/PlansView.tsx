import { type User } from 'firebase/auth';
import {
  BookOpen,
  Building2,
  Check,
  Clock,
  Copy,
  Crown,
  Info,
  Loader2,
  LogIn,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DEFAULT_MERCHANT_PAYMENT_SETTINGS,
  isAdminEmail,
  loadMerchantPaymentSettings,
  loadMyPaymentOrders,
  submitPaymentOrder,
} from '../firebase';
import {
  Language,
  MerchantPaymentSettings,
  PaymentOrder,
  PlanTier,
} from '../types/portal';

interface PlansViewProps {
  plans: PlanTier[];
  gcertPlans?: PlanTier[];
  lang: Language;
  activePlanId: string | null;
  studentName?: string;
  firebaseUser?: User | null;
  settingsOverride?: MerchantPaymentSettings | null;
  onOpenSignIn?: () => void;
  onOpenAdmin?: () => void;
  onActivatePlan: (planId: string, paymentId?: string) => void;
}

export function PlansView({
  plans,
  gcertPlans = [],
  lang,
  activePlanId,
  studentName,
  firebaseUser,
  settingsOverride,
  onOpenSignIn,
  onOpenAdmin,
}: PlansViewProps) {
  const [section, setSection] = useState<'all' | 'ca' | 'gcert'>('all');
  const [settings, setSettings] = useState<MerchantPaymentSettings>(
    DEFAULT_MERCHANT_PAYMENT_SETTINGS,
  );
  const [checkoutPlan, setCheckoutPlan] = useState<PlanTier | null>(null);
  const [utrRef, setUtrRef] = useState('');
  const [payerNote, setPayerNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<'upi' | 'acct' | 'ifsc' | null>(null);
  const [myOrders, setMyOrders] = useState<PaymentOrder[]>([]);

  const isVerifiedAdmin = Boolean(
    firebaseUser?.emailVerified && isAdminEmail(firebaseUser.email),
  );

  useEffect(() => {
    if (settingsOverride) {
      setSettings(settingsOverride);
      return;
    }
    let active = true;
    loadMerchantPaymentSettings().then((s) => {
      if (active) setSettings(s);
    });
    return () => {
      active = false;
    };
  }, [settingsOverride]);

  useEffect(() => {
    if (!firebaseUser?.emailVerified) {
      setMyOrders([]);
      return;
    }
    let active = true;
    loadMyPaymentOrders(firebaseUser.uid)
      .then((orders) => {
        if (active) setMyOrders(orders);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [firebaseUser?.uid, firebaseUser?.emailVerified]);

  const handleOpenCheckout = (plan: PlanTier) => {
    setErrorMsg(null);
    setNotice(null);
    setUtrRef('');
    setPayerNote('');
    setCopiedKey(null);
    setCheckoutPlan(plan);
  };

  const handleCopy = async (key: 'upi' | 'acct' | 'ifsc', value: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Ignore clipboard restrictions
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmitUtr = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutPlan) return;
    setErrorMsg(null);

    if (!firebaseUser || !firebaseUser.emailVerified) {
      setErrorMsg(
        lang === 'gu'
          ? 'પેમેન્ટ સબમિટ કરવા પહેલા Google થી સાઇન ઇન કરો.'
          : 'Please sign in with Google before submitting your UTR.',
      );
      return;
    }

    const cleaned = utrRef.replace(/[^a-zA-Z0-9]/g, '');
    if (cleaned.length < 8) {
      setErrorMsg(
        lang === 'gu'
          ? 'કૃપા કરીને માન્ય 12-અંકનો UTR / Transaction Reference ID લખો.'
          : 'Please enter a valid 8–22 character UTR / Transaction Reference ID.',
      );
      return;
    }

    setSubmitting(true);
    try {
      await submitPaymentOrder({
        uid: firebaseUser.uid,
        studentName: studentName || firebaseUser.displayName || 'Student',
        studentEmail: firebaseUser.email || '',
        planId: checkoutPlan.id,
        planName: checkoutPlan.name,
        amountInr: checkoutPlan.priceInr,
        utrRef: cleaned,
        note: payerNote,
      });
      const updated = await loadMyPaymentOrders(firebaseUser.uid);
      setMyOrders(updated);
      setNotice(
        lang === 'gu'
          ? `✅ ₹${checkoutPlan.priceInr} (${checkoutPlan.name}) માટે તમારો UTR (${cleaned}) સબમિટ થઈ ગયો છે. એડમિન બેંક વેરિફિકેશન બાદ તમારો પ્લાન તરત સક્રિય થઈ જશે.`
          : `✅ Submitted ₹${checkoutPlan.priceInr} (${checkoutPlan.name}) with UTR ${cleaned}. Your plan activates once verified by admin.`,
      );
      setCheckoutPlan(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to submit payment order.');
    } finally {
      setSubmitting(false);
    }
  };

  const bundlePlan = gcertPlans.find((p) => p.standard === 'all');
  const singleStdPlans = gcertPlans.filter((p) => p.standard !== 'all');

  const renderPlanCard = (plan: PlanTier) => {
    const isCurrent = activePlanId === plan.id;
    return (
      <div
        key={plan.id}
        className={`rounded-2xl p-5 flex flex-col justify-between transition-all ${
          plan.popular
            ? 'bg-white border-2 border-[#0F766E] shadow-md relative'
            : 'bg-white border border-stone-200/90 shadow-2xs'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-2 min-h-[24px]">
            <h3 className="text-base font-extrabold text-slate-900 leading-snug">{plan.name}</h3>
            {plan.popular && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 shrink-0">
                <Crown className="w-3.5 h-3.5 text-amber-500" />
                {lang === 'gu' ? 'બેસ્ટ વેલ્યુ' : 'Best Value'}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-slate-900 tabular-nums">
              ₹{plan.priceInr}
            </span>
            <span className="text-xs font-medium text-slate-500">
              / {plan.durationLabel[lang]}
            </span>
          </div>

          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            <span className="line-through mr-2">₹{plan.originalInr}</span>
            <span className="font-bold text-emerald-700">
              {lang === 'gu' ? `${plan.savePercent}% બચત` : `Save ${plan.savePercent}%`}
            </span>
          </p>

          {plan.compareNote && (
            <p className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200/80 text-[11px] font-bold text-amber-900">
              <Sparkles className="w-3 h-3 text-amber-600 shrink-0" />
              <span>{plan.compareNote[lang]}</span>
            </p>
          )}

          <ul className="mt-4 space-y-2 text-xs text-slate-700">
            {plan.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{feat[lang]}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => handleOpenCheckout(plan)}
          className={`mt-5 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 ${
            isCurrent
              ? 'bg-emerald-600 text-white'
              : plan.popular
                ? 'bg-[#0F766E] hover:bg-[#0D5F59] text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>
            {isCurrent
              ? lang === 'gu'
                ? 'સક્રિય પ્લાન'
                : 'Active Plan'
              : lang === 'gu'
                ? `₹${plan.priceInr} — UPI / બેંકથી લો`
                : `Pay ₹${plan.priceInr} via UPI / Bank`}
          </span>
        </button>
      </div>
    );
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
          {lang === 'gu'
            ? 'BharatGyanPath · MSME (Udyam) નોંધાયેલ'
            : 'BharatGyanPath · MSME (Udyam) Registered'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {lang === 'gu'
            ? 'સૌથી સસ્તા કરંટ અફેર્સ & ધો. 6–12 સ્ટડી પ્લાન્સ'
            : 'Affordable Current Affairs & Std 6–12 Plans'}
        </h1>
        <p className="text-sm text-slate-600">
          {lang === 'gu'
            ? 'કરંટ અફેર્સના પ્લાન બજાર કરતાં ₹50 સસ્તા · ધોરણ 6 થી 12 દરેક ધોરણ ₹100 અને સાતેય ધોરણ એકસાથે માત્ર ₹599.'
            : 'Current Affairs plans ₹50 cheaper than typical market pricing · Std 6–12 just ₹100 per standard or ₹599 for all 7 together.'}
        </p>

        {/* Section Tabs */}
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-stone-100 border border-stone-200 rounded-full p-1 mt-2">
          {(
            [
              { id: 'all', label: lang === 'gu' ? 'બધા પ્લાન્સ' : 'All Plans' },
              { id: 'ca', label: lang === 'gu' ? 'કરંટ અફેર્સ' : 'Current Affairs' },
              { id: 'gcert', label: lang === 'gu' ? 'ધોરણ 6–12 (GCERT)' : 'Std 6–12 (GCERT)' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                section === t.id ? 'bg-white text-[#0F766E] shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
          {isVerifiedAdmin && onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{lang === 'gu' ? 'એડમિન પોર્ટલ' : 'Admin Portal'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Notices */}
      {notice && (
        <div className="max-w-3xl mx-auto rounded-2xl bg-teal-50 border border-teal-200 px-4 py-3 flex items-start gap-2.5 text-xs text-teal-900">
          <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
          <span>{notice}</span>
        </div>
      )}

      {/* How to Pay, Login & Activate Guide (Students) */}
      <section className="max-w-5xl mx-auto rounded-2xl bg-white border border-stone-200/90 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'gu'
                ? 'કેવી રીતે પેમેન્ટ, લોગિન અને પ્લાન એક્ટિવ કરવો?'
                : 'How to Pay, Login & Activate Your Plan'}
            </h2>
            <p className="text-xs text-slate-600">
              {lang === 'gu'
                ? 'માત્ર 3 સરળ સ્ટેપ — કોઈ વધારાનો ગેટવે ચાર્જ નહીં (0% ફી).'
                : '3 simple steps — direct UPI or SBI transfer with 0% gateway fees.'}
            </p>
          </div>
          {!firebaseUser?.emailVerified && onOpenSignIn && (
            <button
              type="button"
              onClick={onOpenSignIn}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? 'વિદ્યાર્થી Google લોગિન' : 'Student Google Login'}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#FAF8F4] border border-stone-200/80 p-3.5 space-y-1">
            <p className="font-extrabold text-[#0F766E]">
              {lang === 'gu' ? '1. UPI અથવા SBI થી પેમેન્ટ' : '1. Pay via UPI or SBI Bank'}
            </p>
            <p className="text-slate-600 leading-relaxed">
              {lang === 'gu'
                ? `પ્લાન પસંદ કરીને ${settings.upiId} પર UPI એપથી અથવા ${settings.bankName} (${settings.accountNumberMasked} / ${settings.ifscCode}) માં રકમ મોકલો.`
                : `Select a plan and pay to ${settings.upiId} via any UPI app or transfer to ${settings.bankName} (${settings.accountNumberMasked} / ${settings.ifscCode}).`}
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF8F4] border border-stone-200/80 p-3.5 space-y-1">
            <p className="font-extrabold text-[#0F766E]">
              {lang === 'gu' ? '2. Google લોગિન & UTR સબમિટ' : '2. Google Sign-In & Submit UTR'}
            </p>
            <p className="text-slate-600 leading-relaxed">
              {lang === 'gu'
                ? 'ઉપરના “સાઇન ઇન” બટનથી Google લોગિન કરો અને પેમેન્ટ રસીદનો 12-અંકનો UTR / Reference નંબર સબમિટ કરો.'
                : 'Sign in with Google using the top Sign In button, then submit the 12-digit UTR / Reference number from your payment receipt.'}
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF8F4] border border-stone-200/80 p-3.5 space-y-1">
            <p className="font-extrabold text-[#0F766E]">
              {lang === 'gu' ? '3. વેરિફિકેશન & પ્લાન સક્રિય' : '3. Verification & Access'}
            </p>
            <p className="text-slate-600 leading-relaxed">
              {lang === 'gu'
                ? 'એડમિન બેંક સ્ટેટમેન્ટમાં UTR ચકાસીને મંજૂર કરશે એટલે તમારું સ્ટેટસ અહીં “મંજૂર (સક્રિય)” થઈ જશે.'
                : 'Once the admin verifies your UTR in the bank statement, your plan unlocks automatically on your account.'}
            </p>
          </div>
        </div>
      </section>

      {/* Current Affairs Plans Section */}
      {(section === 'all' || section === 'ca') && (
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              {lang === 'gu'
                ? 'કરંટ અફેર્સ સ્ટડી પાસ (₹50 સસ્તા)'
                : 'Current Affairs Study Passes (₹50 Cheaper)'}
            </h2>
            <p className="text-xs text-slate-600">
              {lang === 'gu'
                ? 'GPSC, UPSC, GSSSB, GPSSB, પોલીસ, SSC અને રેલવે — દૈનિક દ્વિભાષી અપડેટ્સ, MCQs અને PDF.'
                : 'Daily bilingual updates, multi-type MCQs, 12-month archive & printable PDF notes.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {plans.map(renderPlanCard)}
          </div>
        </section>
      )}

      {/* GCERT Std 6–12 Plans Section */}
      {(section === 'all' || section === 'gcert') && gcertPlans.length > 0 && (
        <section className="space-y-5 pt-2">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 inline-flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#0F766E]" />
              <span>
                {lang === 'gu'
                  ? 'ધોરણ 6 થી 12 (GCERT / GSHSEB) બુક & નોટ્સ પ્લાન્સ'
                  : 'Std 6 to 12 (GCERT / GSHSEB) Book & Notes Plans'}
              </span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {lang === 'gu'
                ? 'દરેક ધોરણ માટે ₹100 · બધા ધોરણ 6 થી 12 એકસાથે માત્ર ₹599 (₹101 ની સીધી બચત!)'
                : '₹100 per individual standard · All 7 standards (Std 6–12) together for just ₹599 (save ₹101)!'}
            </p>
          </div>

          {/* Highlighted Combo Bundle */}
          {bundlePlan && (
            <div className="rounded-2xl bg-gradient-to-br from-[#EFF8F6] via-white to-[#FEF7EB] border-2 border-[#0F766E] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-sm">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
                  <Crown className="w-4 h-4 text-amber-500" />
                  <span>{lang === 'gu' ? 'મેગા કોમ્બો ઓફર · ₹101 બચત' : 'Mega Combo Offer · Save ₹101'}</span>
                </div>
                <h3 className="text-2xl font-extrabold text-[#0D3B35]">{bundlePlan.name}</h3>
                <p className="text-xs sm:text-sm text-slate-700">
                  {lang === 'gu'
                    ? 'ધોરણ 6, 7, 8, 9, 10, 11 અને 12 — સાયન્સ, કોમર્સ અને આર્ટ્સના તમામ વિષયોની અનુક્રમણિકા મુજબની બુક-ટાઇપ નોટ્સ, MCQs, રિવિઝન અને મોડેલ પેપર્સ.'
                    : 'Unlocks Std 6, 7, 8, 9, 10, 11 & 12 across Science, Commerce & Arts — every index chapter with book-style notes, MCQs, revision notes & model papers.'}
                </p>
                <div className="flex flex-wrap gap-3 text-xs font-semibold text-teal-800 pt-1">
                  {bundlePlan.features.map((f, i) => (
                    <span key={i} className="inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      {f[lang]}
                    </span>
                  ))}
                </div>
              </div>
              <div className="shrink-0 text-left md:text-right space-y-2 w-full md:w-auto">
                <div>
                  <span className="text-4xl font-extrabold text-slate-900 tabular-nums">
                    ₹{bundlePlan.priceInr}
                  </span>
                  <span className="text-xs text-slate-500 ml-1.5 line-through">
                    ₹{bundlePlan.originalInr}
                  </span>
                  <p className="text-[11px] font-bold text-emerald-700">
                    {bundlePlan.durationLabel[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenCheckout(bundlePlan)}
                  className="w-full md:w-auto px-6 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-sm font-extrabold shadow-xs cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>
                    {activePlanId === bundlePlan.id
                      ? lang === 'gu'
                        ? 'મહા પાસ સક્રિય'
                        : 'Active Maha Pass'
                      : lang === 'gu'
                        ? '₹599 માં બધા ધોરણ લો'
                        : 'Unlock All 6–12 (₹599)'}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Individual Standard ₹100 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {singleStdPlans.map(renderPlanCard)}
          </div>
        </section>
      )}

      {/* My Submitted Payment Orders */}
      {myOrders.length > 0 && (
        <section className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3">
          <h3 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#0F766E]" />
            <span>{lang === 'gu' ? 'મારા પેમેન્ટ ઓર્ડર સ્ટેટસ' : 'My Payment Orders'}</span>
          </h3>
          <div className="divide-y divide-stone-100 text-xs">
            {myOrders.map((ord) => (
              <div key={ord.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-slate-900">{ord.planName}</span>
                  <span className="text-slate-500 ml-2 tabular-nums">₹{ord.amountInr}</span>
                  <span className="text-slate-400 ml-2 font-mono">UTR: {ord.utrRef}</span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                    ord.status === 'approved'
                      ? 'bg-emerald-50 text-emerald-700'
                      : ord.status === 'rejected'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {ord.status === 'approved'
                    ? lang === 'gu'
                      ? 'મંજૂર (સક્રિય)'
                      : 'Approved (Active)'
                    : ord.status === 'rejected'
                      ? lang === 'gu'
                        ? 'નકારાયું'
                        : 'Rejected'
                      : lang === 'gu'
                        ? 'વેરિફિકેશન બાકી'
                        : 'Pending Verification'}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Trust Footer Note */}
      <div className="flex items-center justify-center gap-2 text-xs text-slate-500 text-center">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          {lang === 'gu'
            ? 'ડાયરેક્ટ UPI ID / SBI બેંક ટ્રાન્સફર — કોઈ વધારાનો ગેટવે ચાર્જ નહીં. UTR ચકાસ્યા બાદ પ્લાન એડમિન દ્વારા મંજૂર કરવામાં આવશે.'
            : 'Direct UPI ID / SBI bank transfer with zero hidden charges. Plans are verified & activated by BharatGyanPath admin after checking your UTR.'}
        </span>
      </div>

      {/* Direct UPI & SBI Bank Payment Modal (NO QR Code, NO Personal Name) */}
      {checkoutPlan && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                  BharatGyanPath · Direct Payment
                </p>
                <h2 className="text-lg font-extrabold text-slate-900">{checkoutPlan.name}</h2>
                <p className="text-sm font-extrabold text-slate-700 tabular-nums">
                  ₹{checkoutPlan.priceInr}{' '}
                  <span className="text-xs font-medium text-slate-500">
                    / {checkoutPlan.durationLabel[lang]}
                  </span>
                </p>
              </div>
              <button
                type="button"
                aria-label="Close payment dialog"
                onClick={() => setCheckoutPlan(null)}
                className="p-1.5 rounded-lg hover:bg-stone-100 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Option 1: Direct UPI ID (Copy & Pay) */}
            <div className="rounded-2xl bg-[#EFF8F6] border border-teal-200 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#0D3B35]">
                <Smartphone className="w-4 h-4 text-[#0F766E]" />
                <span>
                  {lang === 'gu'
                    ? 'વિકલ્પ 1: ડાયરેક્ટ UPI ID થી પેમેન્ટ'
                    : 'Option 1: Pay Directly via UPI ID'}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl bg-white border border-teal-100 px-3 py-2.5">
                <span className="font-mono text-sm font-extrabold text-slate-900 truncate">
                  {settings.upiId}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopy('upi', settings.upiId)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-[11px] font-bold text-slate-800 cursor-pointer shrink-0"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedKey === 'upi' ? (lang === 'gu' ? 'કોપી!' : 'Copied!') : 'Copy'}</span>
                </button>
              </div>
              <p className="text-[11px] text-teal-900/80 leading-relaxed">
                {lang === 'gu'
                  ? `UPI ID કોપી કરી GPay / PhonePe / Paytm / BHIM માં ₹${checkoutPlan.priceInr} પેમેન્ટ કરો.`
                  : `Copy the UPI ID and pay ₹${checkoutPlan.priceInr} using any UPI app.`}
              </p>
            </div>

            {/* Option 2: SBI Bank Details (No Personal Name) */}
            <div className="rounded-2xl bg-stone-50 border border-stone-200 p-4 space-y-2 text-xs text-slate-700">
              <div className="flex items-center gap-2 font-extrabold text-slate-900">
                <Building2 className="w-4 h-4 text-[#0F766E]" />
                <span>
                  {lang === 'gu'
                    ? 'વિકલ્પ 2: SBI બેંક ટ્રાન્સફર (NEFT / IMPS)'
                    : 'Option 2: SBI Bank Transfer (NEFT / IMPS)'}
                </span>
              </div>
              {settings.bankName && (
                <div>
                  <span className="font-bold">{lang === 'gu' ? 'બેંક:' : 'Bank:'}</span>{' '}
                  {settings.bankName}
                </div>
              )}
              {settings.accountNumberMasked && (
                <div className="flex items-center justify-between gap-2">
                  <span>
                    <span className="font-bold">A/C No.:</span>{' '}
                    <span className="font-mono font-bold text-slate-900">
                      {settings.accountNumberMasked}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopy('acct', settings.accountNumberMasked)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-stone-200 hover:bg-stone-100 text-[10px] font-bold text-slate-700 cursor-pointer"
                  >
                    <Copy className="w-2.5 h-2.5" />
                    <span>{copiedKey === 'acct' ? (lang === 'gu' ? 'કોપી!' : 'Copied!') : 'Copy'}</span>
                  </button>
                </div>
              )}
              {settings.ifscCode && (
                <div className="flex items-center justify-between gap-2">
                  <span>
                    <span className="font-bold">IFSC:</span>{' '}
                    <span className="font-mono font-bold text-slate-900">{settings.ifscCode}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopy('ifsc', settings.ifscCode)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-stone-200 hover:bg-stone-100 text-[10px] font-bold text-slate-700 cursor-pointer"
                  >
                    <Copy className="w-2.5 h-2.5" />
                    <span>{copiedKey === 'ifsc' ? (lang === 'gu' ? 'કોપી!' : 'Copied!') : 'Copy'}</span>
                  </button>
                </div>
              )}
            </div>

            {settings.qrNote && (
              <p className="text-[11px] text-slate-600 text-center leading-relaxed">
                {settings.qrNote}
              </p>
            )}

            {!firebaseUser?.emailVerified && (
              <div className="rounded-xl bg-sky-50 border border-sky-200 p-3 flex items-center justify-between gap-2 text-xs text-sky-900">
                <span>
                  {lang === 'gu'
                    ? 'UTR સબમિટ કરવા પહેલા Google થી સાઇન ઇન કરો.'
                    : 'Sign in with Google to submit your UTR.'}
                </span>
                {onOpenSignIn && (
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutPlan(null);
                      onOpenSignIn();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-bold cursor-pointer shrink-0"
                  >
                    {lang === 'gu' ? 'સાઇન ઇન' : 'Sign in'}
                  </button>
                )}
              </div>
            )}

            <form onSubmit={handleSubmitUtr} className="space-y-3 pt-2 border-t border-stone-100">
              <label className="block space-y-1 text-xs">
                <span className="font-bold text-slate-800">
                  {lang === 'gu'
                    ? 'પેમેન્ટ કર્યા પછીનો 12-અંકનો UTR / Reference ID'
                    : '12-Digit UTR / Transaction Reference ID'}
                </span>
                <input
                  type="text"
                  maxLength={22}
                  required
                  value={utrRef}
                  onChange={(e) => setUtrRef(e.target.value)}
                  placeholder="e.g. 435612345678"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-200 font-mono text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-600"
                />
              </label>

              <label className="block space-y-1 text-xs">
                <span className="font-bold text-slate-700">
                  {lang === 'gu' ? 'નોંધ / પેમેન્ટ કરનારનું નામ (વૈકલ્પિક)' : 'Note / Payer Name (Optional)'}
                </span>
                <input
                  type="text"
                  maxLength={240}
                  value={payerNote}
                  onChange={(e) => setPayerNote(e.target.value)}
                  placeholder={lang === 'gu' ? 'દા.ત. GPay પરથી પેમેન્ટ કર્યું' : 'e.g. Paid via GPay'}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-xs text-slate-900"
                />
              </label>

              {errorMsg && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>
                  {lang === 'gu' ? 'વેરિફિકેશન માટે સબમિટ કરો' : 'Submit for Verification'}
                </span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
