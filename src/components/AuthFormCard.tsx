import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { type User } from 'firebase/auth';
import {
  ADMIN_EMAIL,
  refreshCurrentUser,
  resendVerificationEmail,
  sendPasswordReset,
  signInWithEmailPassword,
  signUpWithEmailPassword,
} from '../firebase';
import { Exam, InfoModalType, Language, StudentProfile } from '../types/portal';
import {
  formatFirebaseAuthError,
  isValidEmailFormat,
  validateSignInForm,
  validateSignUpForm,
} from '../utils/authUtils';

export type AuthMode = 'signup' | 'signin';

interface AuthFormCardProps {
  lang: Language;
  exams: Exam[];
  profile: StudentProfile | null;
  firebaseUser: User | null;
  isAdmin?: boolean;
  initialMode?: AuthMode;
  preselectedExamId?: string;
  compact?: boolean;
  showQuickLinksWhenSignedIn?: boolean;
  onModeChange?: (mode: AuthMode) => void;
  onGoogleSignIn: () => Promise<void>;
  onGoogleSignOut: () => Promise<void>;
  onSaveProfile: (profile: StudentProfile | null) => void;
  onOpenAdmin?: () => void;
  onOpenInfo?: (info: InfoModalType) => void;
  onAuthSuccess?: () => void;
  onRefreshUser?: (user: User | null) => void;
  onNavigateFeed?: () => void;
  onNavigateBoard?: () => void;
  onNavigateQuiz?: () => void;
  onSkipAsGuest?: () => void;
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.4H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.5v2.9h3.9c2.3-2.1 3.5-5.1 3.5-8.5z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-2.9c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.4 7.3 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.3 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.5l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.3 2.6 1.3 6.5l4 3.1c.9-2.9 3.6-4.8 6.7-4.8z"
      />
    </svg>
  );
}

export function AuthFormCard({
  lang,
  exams,
  profile,
  firebaseUser,
  isAdmin = false,
  initialMode = 'signup',
  preselectedExamId,
  compact = false,
  showQuickLinksWhenSignedIn = false,
  onModeChange,
  onGoogleSignIn,
  onGoogleSignOut,
  onSaveProfile,
  onOpenAdmin,
  onOpenInfo,
  onAuthSuccess,
  onRefreshUser,
  onNavigateFeed,
  onNavigateBoard,
  onNavigateQuiz,
  onSkipAsGuest,
}: AuthFormCardProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [fullName, setFullName] = useState(profile?.name ?? firebaseUser?.displayName ?? '');
  const [email, setEmail] = useState('');
  const [targetExamId, setTargetExamId] = useState(
    preselectedExamId || profile?.targetExamId || 'GPSC_CLASS_1_2',
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [verifyBusy, setVerifyBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (preselectedExamId) {
      setTargetExamId(preselectedExamId);
    }
  }, [preselectedExamId]);

  useEffect(() => {
    if (profile?.name) setFullName(profile.name);
    if (profile?.targetExamId) setTargetExamId(profile.targetExamId);
  }, [profile?.name, profile?.targetExamId]);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setForgotOpen(false);
    setError('');
    setNotice('');
    onModeChange?.(next);
  };

  const handleGoogleClick = async () => {
    setError('');
    setNotice('');
    setGoogleLoading(true);
    try {
      await onGoogleSignIn();
      onAuthSuccess?.();
    } catch (err) {
      setError(formatFirebaseAuthError(err, lang));
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    const check = validateSignUpForm(
      {
        name: fullName,
        email,
        password,
        confirmPassword,
        acceptedTerms,
      },
      lang,
    );
    if (!check.valid) {
      setError(check.error);
      return;
    }

    setLoading(true);
    try {
      const { user, verificationSent } = await signUpWithEmailPassword(
        fullName,
        email,
        password,
      );
      onSaveProfile({
        name: fullName.trim(),
        targetExamId,
        activePlanId: profile?.activePlanId ?? null,
      });
      onRefreshUser?.(user);
      setPassword('');
      setConfirmPassword('');
      setNotice(
        verificationSent
          ? lang === 'gu'
            ? `ખાતું બની ગયું છે! અમે ${user.email} પર વેરિફિકેશન લિંક મોકલી છે. ઇનબોક્સ/સ્પામ ચેક કરીને લિંક પર ક્લિક કરો.`
            : `Account created! We sent a verification link to ${user.email}. Please check your inbox or spam folder to enable cloud sync.`
          : lang === 'gu'
            ? 'તમારું ખાતું બની ગયું છે અને તમે હવે અભ્યાસ શરૂ કરી શકો છો.'
            : 'Your account is created and ready to use.',
      );
    } catch (err) {
      setError(formatFirebaseAuthError(err, lang));
    } finally {
      setLoading(false);
    }
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    const check = validateSignInForm({ email, password }, lang);
    if (!check.valid) {
      setError(check.error);
      return;
    }

    setLoading(true);
    try {
      const user = await signInWithEmailPassword(email, password);
      onSaveProfile({
        name: user.displayName || profile?.name || email.split('@')[0] || 'Student',
        targetExamId: profile?.targetExamId || targetExamId,
        activePlanId: profile?.activePlanId ?? null,
      });
      onRefreshUser?.(user);
      setPassword('');
      onAuthSuccess?.();
    } catch (err) {
      setError(formatFirebaseAuthError(err, lang));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    const target = resetEmail.trim() || email.trim();
    if (!isValidEmailFormat(target)) {
      setError(
        lang === 'gu'
          ? 'પાસવર્ડ રીસેટ માટે માન્ય ઇમેઇલ દાખલ કરો.'
          : 'Enter a valid email address to reset your password.',
      );
      return;
    }
    setLoading(true);
    try {
      await sendPasswordReset(target);
      setNotice(
        lang === 'gu'
          ? `${target} પર પાસવર્ડ રીસેટ લિંક મોકલવામાં આવી છે.`
          : `A password reset link has been sent to ${target}.`,
      );
      setForgotOpen(false);
    } catch (err) {
      setError(formatFirebaseAuthError(err, lang));
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!firebaseUser) return;
    setError('');
    setNotice('');
    setVerifyBusy(true);
    try {
      await resendVerificationEmail(firebaseUser);
      setNotice(
        lang === 'gu'
          ? `${firebaseUser.email} પર ફરીથી વેરિફિકેશન ઇમેઇલ મોકલવામાં આવ્યો છે.`
          : `Verification email sent again to ${firebaseUser.email}.`,
      );
    } catch (err) {
      setError(formatFirebaseAuthError(err, lang));
    } finally {
      setVerifyBusy(false);
    }
  };

  const handleRefreshVerification = async () => {
    if (!firebaseUser) return;
    setError('');
    setNotice('');
    setVerifyBusy(true);
    try {
      const updated = await refreshCurrentUser(firebaseUser);
      onRefreshUser?.(updated);
      if (updated?.emailVerified) {
        setNotice(
          lang === 'gu'
            ? 'ઇમેઇલ વેરિફાય થઈ ગયો! ક્લાઉડ સિંક હવે સક્રિય છે.'
            : 'Email verified! Cloud sync is now active.',
        );
      } else {
        setNotice(
          lang === 'gu'
            ? 'હજુ વેરિફિકેશન બાકી છે. કૃપા કરીને ઇમેઇલની લિંક ખોલીને ફરી ચેક કરો.'
            : 'Still awaiting verification. Please open the link in your email and check again.',
        );
      }
    } catch (err) {
      setError(formatFirebaseAuthError(err, lang));
    } finally {
      setVerifyBusy(false);
    }
  };

  // Signed-in account panel
  if (firebaseUser) {
    const displayLabel =
      firebaseUser.displayName || profile?.name || firebaseUser.email?.split('@')[0] || 'Student';
    const initial = displayLabel.charAt(0).toUpperCase();
    const isVerified = firebaseUser.emailVerified;

    return (
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#0F766E] text-white font-extrabold text-base flex items-center justify-center shrink-0">
            {initial}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-extrabold text-slate-900 truncate">{displayLabel}</p>
            <p className="text-xs text-slate-600 truncate">{firebaseUser.email}</p>
            <p className="mt-1 text-[11px] font-semibold flex items-center gap-1.5 text-slate-700">
              {isVerified ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>
                    {isAdmin
                      ? lang === 'gu'
                        ? 'વેરિફાઇડ એડમિન એક્સેસ સક્રિય'
                        : 'Verified Admin access active'
                      : lang === 'gu'
                        ? 'ઇમેઇલ વેરિફાઇડ · ક્લાઉડ સિંક ચાલુ'
                        : 'Email verified · Cloud sync active'}
                  </span>
                </>
              ) : (
                <>
                  <MailCheck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="text-amber-800">
                    {lang === 'gu'
                      ? 'ઇમેઇલ વેરિફિકેશન બાકી છે'
                      : 'Email verification pending'}
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        {!isVerified && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-2.5 text-xs text-amber-950">
            <p className="leading-relaxed">
              {lang === 'gu'
                ? 'ક્લાઉડ સિંક અને સ્ટડી પાસ/UTR સબમિશન માટે કૃપા કરીને તમારા ઇમેઇલમાં આવેલી વેરિફિકેશન લિંક પર ક્લિક કરો.'
                : 'Open the verification link sent to your email to unlock cloud sync and study pass UTR verification.'}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={verifyBusy}
                onClick={handleResendVerification}
                className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-[11px] font-bold text-amber-900 hover:bg-amber-100/60 cursor-pointer disabled:opacity-60"
              >
                {lang === 'gu' ? 'ફરી લિંક મોકલો' : 'Resend link'}
              </button>
              <button
                type="button"
                disabled={verifyBusy}
                onClick={handleRefreshVerification}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-[11px] font-bold text-white cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`w-3 h-3 ${verifyBusy ? 'animate-spin' : ''}`} />
                <span>{lang === 'gu' ? 'સ્ટેટસ ચકાસો' : 'Check status'}</span>
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
        {notice && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-900 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <span>{notice}</span>
          </div>
        )}

        {isAdmin && onOpenAdmin && (
          <button
            type="button"
            onClick={onOpenAdmin}
            className="w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>
              {lang === 'gu' ? 'એડમિન મેનેજમેન્ટ પોર્ટલ ખોલો' : 'Open Admin Portal'}
            </span>
          </button>
        )}

        {showQuickLinksWhenSignedIn && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            {onNavigateFeed && (
              <button
                type="button"
                onClick={onNavigateFeed}
                className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition-colors"
              >
                {lang === 'gu' ? 'આજનું કરંટ' : "Today's Digest"}
              </button>
            )}
            {onNavigateBoard && (
              <button
                type="button"
                onClick={onNavigateBoard}
                className="py-2.5 px-3 rounded-xl bg-[#FAF8F4] hover:bg-stone-100 border border-stone-200 text-slate-900 text-xs font-bold cursor-pointer transition-colors"
              >
                {lang === 'gu' ? 'GCERT 6–12' : 'GCERT 6–12'}
              </button>
            )}
            {onNavigateQuiz && (
              <button
                type="button"
                onClick={onNavigateQuiz}
                className="py-2.5 px-3 rounded-xl bg-[#FAF8F4] hover:bg-stone-100 border border-stone-200 text-slate-900 text-xs font-bold cursor-pointer transition-colors"
              >
                {lang === 'gu' ? 'દૈનિક ક્વિઝ' : 'Daily Quiz'}
              </button>
            )}
          </div>
        )}

        <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <UserCheck className="w-3.5 h-3.5 text-teal-700" />
            <span>
              {exams.find((e) => e.id === (profile?.targetExamId || targetExamId))?.shortLabel ||
                'GPSC'}
            </span>
          </span>
          <button
            type="button"
            onClick={async () => {
              await onGoogleSignOut();
              onAuthSuccess?.();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-slate-700 font-bold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{lang === 'gu' ? 'સાઇન આઉટ' : 'Sign out'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={compact ? 'space-y-4' : 'space-y-4'}>
      {/* Tab Switcher: Sign Up FIRST, Sign In SECOND */}
      <div
        role="tablist"
        aria-label={lang === 'gu' ? 'ખાતું અને લોગિન વિકલ્પો' : 'Account authentication options'}
        className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-stone-100 border border-stone-200/80"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'signup'}
          onClick={() => switchMode('signup')}
          className={`py-2 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
            mode === 'signup'
              ? 'bg-white text-[#0F766E] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {lang === 'gu' ? '1. સાઇન અપ (નવું ખાતું)' : '1. Sign Up'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'signin'}
          onClick={() => switchMode('signin')}
          className={`py-2 px-3 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
            mode === 'signin'
              ? 'bg-white text-[#0F766E] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {lang === 'gu' ? '2. સાઇન ઇન (લોગિન)' : '2. Sign In'}
        </button>
      </div>

      {/* Primary Form Header */}
      <div className="space-y-0.5">
        <h3 className="text-base font-extrabold text-slate-900">
          {forgotOpen
            ? lang === 'gu'
              ? 'પાસવર્ડ રીસેટ કરો'
              : 'Reset your password'
            : mode === 'signup'
              ? lang === 'gu'
                ? 'મફત વિદ્યાર્થી ખાતું બનાવો'
                : 'Create your free student account'
              : lang === 'gu'
                ? 'તમારા ખાતામાં લોગિન કરો'
                : 'Sign in to BharatGyanPath'}
        </h3>
        <p className="text-xs text-slate-500">
          {forgotOpen
            ? lang === 'gu'
              ? 'રજિસ્ટર્ડ ઇમેઇલ દાખલ કરો — રીસેટ લિંક તરત મોકલીશું.'
              : 'Enter your registered email to receive a reset link.'
            : mode === 'signup'
              ? lang === 'gu'
                ? 'બુકમાર્ક્સ, ક્વિઝ સ્કોર અને PDF નોટ્સ દરેક ડિવાઇસ પર સિંક રાખો.'
                : 'Sync bookmarks, quiz scores, and study passes across devices.'
              : lang === 'gu'
                ? `વિદ્યાર્થી અને એડમિન (${ADMIN_EMAIL}) બંને માટે લોગિન.`
                : `For students and admin (${ADMIN_EMAIL}) access.`}
        </p>
      </div>

      {/* Error / Notice */}
      {error && (
        <div
          role="alert"
          className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-800 flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-900 flex items-start gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
          <span>{notice}</span>
        </div>
      )}

      {/* SIGN UP FORM (FIRST / DEFAULT) */}
      {mode === 'signup' && !forgotOpen && (
        <form onSubmit={handleSignUpSubmit} className="space-y-3" noValidate>
          <div className="space-y-1">
            <label htmlFor="auth-signup-name" className="block text-xs font-bold text-slate-700">
              {lang === 'gu' ? 'પૂરું નામ' : 'Full Name'}
            </label>
            <input
              id="auth-signup-name"
              type="text"
              autoComplete="name"
              maxLength={80}
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (error) setError('');
              }}
              placeholder={lang === 'gu' ? 'દા.ત. આરવ પટેલ' : 'e.g. Aarav Patel'}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-[#0F766E]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="auth-signup-email" className="block text-xs font-bold text-slate-700">
              {lang === 'gu' ? 'ઇમેઇલ સરનામું' : 'Email Address'}
            </label>
            <input
              id="auth-signup-email"
              type="email"
              autoComplete="email"
              maxLength={160}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-[#0F766E]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="auth-signup-exam" className="block text-xs font-bold text-slate-700">
              {lang === 'gu' ? 'લક્ષ્ય પરીક્ષા' : 'Target Exam'}
            </label>
            <select
              id="auth-signup-exam"
              value={targetExamId}
              onChange={(e) => setTargetExamId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-[#FAF8F4] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-[#0F766E]"
            >
              <option value="NOT_SELECTED">
                {lang === 'gu' ? 'Not Selected / પસંદ નથી' : 'Not Selected'}
              </option>
              {exams.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.shortLabel} — {ex.subtitle[lang]}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label htmlFor="auth-signup-pass" className="block text-xs font-bold text-slate-700">
                {lang === 'gu' ? 'પાસવર્ડ' : 'Password'}
              </label>
              <div className="relative">
                <input
                  id="auth-signup-pass"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={lang === 'gu' ? 'ઓછામાં ઓછા 6 અક્ષર' : 'Min 6 chars'}
                  className="w-full pl-3.5 pr-9 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-[#0F766E]"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="auth-signup-confirm"
                className="block text-xs font-bold text-slate-700"
              >
                {lang === 'gu' ? 'કન્ફર્મ પાસવર્ડ' : 'Confirm Password'}
              </label>
              <div className="relative">
                <input
                  id="auth-signup-confirm"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={lang === 'gu' ? 'ફરીથી લખો' : 'Repeat password'}
                  className="w-full pl-3.5 pr-9 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-[#0F766E]"
                />
                <button
                  type="button"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <label className="flex items-start gap-2 text-[11px] text-slate-600 leading-snug cursor-pointer pt-0.5">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-0.5 rounded border-stone-300 text-[#0F766E] focus:ring-[#0F766E]"
            />
            <span>
              {lang === 'gu' ? (
                <>
                  હું BharatGyanPath ના{' '}
                  {onOpenInfo ? (
                    <button
                      type="button"
                      onClick={() => onOpenInfo('terms')}
                      className="font-bold text-[#0F766E] hover:underline cursor-pointer"
                    >
                      નિયમો
                    </button>
                  ) : (
                    'નિયમો'
                  )}{' '}
                  અને{' '}
                  {onOpenInfo ? (
                    <button
                      type="button"
                      onClick={() => onOpenInfo('privacy')}
                      className="font-bold text-[#0F766E] hover:underline cursor-pointer"
                    >
                      પ્રાઇવસી પોલિસી
                    </button>
                  ) : (
                    'પ્રાઇવસી પોલિસી'
                  )}{' '}
                  સાથે સંમત છું.
                </>
              ) : (
                <>
                  I agree to the{' '}
                  {onOpenInfo ? (
                    <button
                      type="button"
                      onClick={() => onOpenInfo('terms')}
                      className="font-bold text-[#0F766E] hover:underline cursor-pointer"
                    >
                      Terms
                    </button>
                  ) : (
                    'Terms'
                  )}{' '}
                  and{' '}
                  {onOpenInfo ? (
                    <button
                      type="button"
                      onClick={() => onOpenInfo('privacy')}
                      className="font-bold text-[#0F766E] hover:underline cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  ) : (
                    'Privacy Policy'
                  )}
                  .
                </>
              )}
            </span>
          </label>

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] disabled:opacity-60 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>
              {lang === 'gu' ? 'મફત ખાતું બનાવો' : 'Create Free Account'}
            </span>
          </button>
        </form>
      )}

      {/* SIGN IN FORM (SECOND) */}
      {mode === 'signin' && !forgotOpen && (
        <form onSubmit={handleSignInSubmit} className="space-y-3" noValidate>
          <div className="space-y-1">
            <label htmlFor="auth-signin-email" className="block text-xs font-bold text-slate-700">
              {lang === 'gu' ? 'ઇમેઇલ સરનામું' : 'Email Address'}
            </label>
            <input
              id="auth-signin-email"
              type="email"
              autoComplete="email"
              maxLength={160}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-[#0F766E]"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label htmlFor="auth-signin-pass" className="block text-xs font-bold text-slate-700">
                {lang === 'gu' ? 'પાસવર્ડ' : 'Password'}
              </label>
              <button
                type="button"
                onClick={() => {
                  setResetEmail(email);
                  setForgotOpen(true);
                  setError('');
                  setNotice('');
                }}
                className="text-[11px] font-bold text-[#0F766E] hover:underline cursor-pointer"
              >
                {lang === 'gu' ? 'પાસવર્ડ ભૂલી ગયા?' : 'Forgot password?'}
              </button>
            </div>
            <div className="relative">
              <input
                id="auth-signin-pass"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="••••••••"
                className="w-full pl-3.5 pr-9 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-[#0F766E]"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] disabled:opacity-60 text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{lang === 'gu' ? 'સાઇન ઇન કરો' : 'Sign In'}</span>
          </button>
        </form>
      )}

      {/* FORGOT PASSWORD FORM */}
      {forgotOpen && (
        <form onSubmit={handleForgotSubmit} className="space-y-3" noValidate>
          <div className="space-y-1">
            <label htmlFor="auth-reset-email" className="block text-xs font-bold text-slate-700">
              {lang === 'gu' ? 'રજિસ્ટર્ડ ઇમેઇલ' : 'Registered Email'}
            </label>
            <input
              id="auth-reset-email"
              type="email"
              autoComplete="email"
              value={resetEmail}
              onChange={(e) => {
                setResetEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="name@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-[#0F766E]"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] disabled:opacity-60 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{lang === 'gu' ? 'રીસેટ લિંક મોકલો' : 'Send Reset Link'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setForgotOpen(false);
                setError('');
              }}
              className="py-2.5 px-3.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-xs font-bold text-slate-700 cursor-pointer"
            >
              {lang === 'gu' ? 'પાછા જાઓ' : 'Back'}
            </button>
          </div>
        </form>
      )}

      {/* Divider + Google Sign-In */}
      {!forgotOpen && (
        <>
          <div className="flex items-center gap-2.5 text-[11px] text-slate-400 font-medium">
            <span className="flex-1 h-px bg-stone-200" />
            <span>{lang === 'gu' ? 'અથવા' : 'or'}</span>
            <span className="flex-1 h-px bg-stone-200" />
          </div>

          <button
            type="button"
            disabled={googleLoading || loading}
            onClick={handleGoogleClick}
            className="w-full py-2.5 px-4 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 disabled:opacity-60 text-slate-800 text-xs font-extrabold inline-flex items-center justify-center gap-2.5 cursor-pointer transition-colors"
          >
            {googleLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <GoogleIcon />}
            <span>
              {lang === 'gu'
                ? 'Google થી ચાલુ રાખો'
                : 'Continue with Google'}
            </span>
          </button>

          <p className="text-[11px] text-slate-500 text-center">
            {mode === 'signup' ? (
              <>
                {lang === 'gu' ? 'પહેલેથી ખાતું છે? ' : 'Already have an account? '}
                <button
                  type="button"
                  onClick={() => switchMode('signin')}
                  className="font-bold text-[#0F766E] hover:underline cursor-pointer"
                >
                  {lang === 'gu' ? 'સાઇન ઇન કરો' : 'Sign in'}
                </button>
              </>
            ) : (
              <>
                {lang === 'gu' ? 'નવા વિદ્યાર્થી છો? ' : 'New to BharatGyanPath? '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="font-bold text-[#0F766E] hover:underline cursor-pointer"
                >
                  {lang === 'gu' ? 'મફત ખાતું બનાવો' : 'Create free account'}
                </button>
              </>
            )}
          </p>

          {onSkipAsGuest && (
            <button
              type="button"
              onClick={onSkipAsGuest}
              className="w-full pt-1 text-[11px] font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              {lang === 'gu'
                ? 'લોગિન વગર આજનું કરંટ અફેર્સ વાંચો →'
                : "Continue reading today's digest without signing in →"}
            </button>
          )}
        </>
      )}
    </div>
  );
}
