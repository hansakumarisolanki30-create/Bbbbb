import { CheckCircle2, Send, X } from 'lucide-react';
import React, { useState } from 'react';
import { type User } from 'firebase/auth';
import { submitCloudFeedback } from '../firebase';
import { Exam, InfoModalType, Language, StudentProfile } from '../types/portal';
import { AuthFormCard, AuthMode } from './AuthFormCard';
import { BrandMark } from './BrandLogo';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  exams: Exam[];
  profile: StudentProfile | null;
  firebaseUser: User | null;
  isAdmin?: boolean;
  initialMode?: AuthMode;
  onOpenAdmin?: () => void;
  onOpenInfo?: (info: InfoModalType) => void;
  onGoogleSignIn: () => Promise<void>;
  onGoogleSignOut: () => Promise<void>;
  onSaveProfile: (profile: StudentProfile | null) => void;
  onRefreshUser?: (user: User | null) => void;
}

export function SignInModal({
  isOpen,
  onClose,
  lang,
  exams,
  profile,
  firebaseUser,
  isAdmin = false,
  initialMode = 'signup',
  onOpenAdmin,
  onOpenInfo,
  onGoogleSignIn,
  onGoogleSignOut,
  onSaveProfile,
  onRefreshUser,
}: SignInModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-title"
      className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl space-y-4 my-auto border border-stone-200">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BrandMark size={32} />
            <h2 id="signin-title" className="text-base font-extrabold text-slate-900">
              {firebaseUser
                ? lang === 'gu'
                  ? 'તમારું BharatGyanPath ખાતું'
                  : 'Your BharatGyanPath Account'
                : lang === 'gu'
                  ? 'BharatGyanPath ખાતું'
                  : 'BharatGyanPath Account'}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-stone-100 text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <AuthFormCard
          lang={lang}
          exams={exams}
          profile={profile}
          firebaseUser={firebaseUser}
          isAdmin={isAdmin}
          initialMode={initialMode}
          compact
          onGoogleSignIn={onGoogleSignIn}
          onGoogleSignOut={onGoogleSignOut}
          onSaveProfile={onSaveProfile}
          onOpenAdmin={
            onOpenAdmin
              ? () => {
                  onClose();
                  onOpenAdmin();
                }
              : undefined
          }
          onOpenInfo={
            onOpenInfo
              ? (info) => {
                  onClose();
                  onOpenInfo(info);
                }
              : undefined
          }
          onRefreshUser={onRefreshUser}
          onAuthSuccess={onClose}
        />
      </div>
    </div>
  );
}

interface InfoModalProps {
  infoType: InfoModalType;
  lang: Language;
  firebaseUser: User | null;
  onClose: () => void;
}

export function InfoModal({ infoType, lang, firebaseUser, onClose }: InfoModalProps) {
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  if (!infoType) return null;

  const contentMap: Record<Exclude<InfoModalType, null>, { title: string; body: string[] }> = {
    about: {
      title: lang === 'gu' ? 'BharatGyanPath વિશે' : 'About BharatGyanPath',
      body: [
        lang === 'gu'
          ? 'BharatGyanPath (MSME Udyam નોંધાયેલ) એ ગુજરાત અને ભારતની સ્પર્ધાત્મક પરીક્ષાઓ (GPSC, UPSC, GSSSB, GPSSB, પોલીસ, SSC, રેલવે) અને ધોરણ 6 થી 12 GCERT / GSHSEB બોર્ડના વિદ્યાર્થીઓ માટેનું સ્વતંત્ર ડિજિટલ શૈક્ષણિક પોર્ટલ છે.'
          : 'BharatGyanPath (MSME Udyam registered) is an independent bilingual digital education portal for GPSC, UPSC, GSSSB, GPSSB, Police, SSC, Railway, and GCERT/GSHSEB Std 6–12 students.',
        lang === 'gu'
          ? 'અમારો ઉદ્દેશ્ય સત્તાવાર સરકારી સ્ત્રોતો પરથી સચોટ, પરીક્ષાલક્ષી અને સરળ ભાષામાં દૈનિક કરંટ અફેર્સ, MCQs અને રિવિઝન નોટ્સ પૂરા પાડવાનો છે.'
          : 'Our focus is delivering crisp, exam-relevant daily current affairs, interactive practice MCQs, and print-ready bilingual notes verified from official public sources.',
      ],
    },
    contact: {
      title: lang === 'gu' ? 'સંપર્ક અને પ્રતિસાદ' : 'Contact & Feedback',
      body: [
        lang === 'gu'
          ? 'જો તમને કોઈ આર્ટિકલમાં સુધારો સૂચવવો હોય અથવા અભ્યાસ સામગ્રી અંગે પ્રતિસાદ આપવો હોય, તો નીચે સંદેશ મોકલો.'
          : 'Have a suggestion, topic request, or factual correction for BharatGyanPath? Send us a quick note below.',
      ],
    },
    advertise: {
      title: lang === 'gu' ? 'જાહેરાત અને સ્પોન્સરશિપ પૂછપરછ' : 'Advertising & Sponsorship',
      body: [
        lang === 'gu'
          ? 'તમારા કોચિંગ ક્લાસ, સ્પર્ધાત્મક પરીક્ષાની બુક્સ અથવા ટેસ્ટ સીરીઝની જાહેરાત BharatGyanPath પર મૂકવા માટે નીચે વિગતો મોકલો અથવા bharatgyanpath88@gmail.com પર સંપર્ક કરો.'
          : 'Promote coaching institutes, exam books, or mock test series to thousands of daily Gujarat & UPSC aspirants. Submit your inquiry below or email bharatgyanpath88@gmail.com.',
      ],
    },
    editorial: {
      title: lang === 'gu' ? 'સંપાદકીય અને સ્ત્રોત નીતિ' : 'Editorial & Sources Policy',
      body: [
        lang === 'gu'
          ? 'દરેક સમાચાર PIB, ગુજરાત માહિતી ખાતું, RBI, ISRO, અને સંસદીય અહેવાલો જેવા સત્તાવાર સ્ત્રોતો પરથી ચકાસીને પ્રકાશિત કરવામાં આવે છે.'
          : 'Every digest entry is cross-checked against primary official releases including PIB, Gujarat Information Department, RBI, ISRO, and statutory notifications.',
      ],
    },
    privacy: {
      title: lang === 'gu' ? 'પ્રાઇવસી પોલિસી' : 'Privacy Policy',
      body: [
        'Saved bookmarks, study pass state, and quiz attempts can be kept locally on your device or synced securely to your Google-authenticated BharatGyanPath account in Firebase Firestore.',
      ],
    },
    terms: {
      title: lang === 'gu' ? 'નિયમો અને શરતો' : 'Terms & Conditions',
      body: [
        'Study notes, MCQs, and bilingual summaries published on BharatGyanPath are curated strictly for personal competitive and board examination preparation.',
      ],
    },
    refund: {
      title: lang === 'gu' ? 'સ્ટડી પાસ નીતિ' : 'Study Pass Policy',
      body: [
        'BharatGyanPath study passes unlock PDF notes, GCERT book guides, and practice tools clearly without hidden auto-renewals.',
      ],
    },
    disclaimer: {
      title: lang === 'gu' ? 'સ્વતંત્ર શૈક્ષણિક ડિસ્ક્લેમર' : 'Editorial Independence & Disclaimer',
      body: [
        'BharatGyanPath is an independent educational portal and is not affiliated with UPSC, GPSC, GSSSB, GCERT, GSHSEB, any coaching institute, or any government recruitment board. Always confirm official exam notifications on respective government websites.',
      ],
    },
  };

  const current = contentMap[infoType];

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMsg = feedbackMessage.trim();
    if (!cleanMsg) return;
    setSending(true);
    try {
      if (firebaseUser && firebaseUser.emailVerified) {
        await submitCloudFeedback(
          firebaseUser.uid,
          feedbackName.trim() || firebaseUser.displayName || 'Student',
          cleanMsg,
        );
      }
      setSent(true);
      setFeedbackName('');
      setFeedbackMessage('');
    } finally {
      setSending(false);
    }
  };

  const handleClose = () => {
    setSent(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="info-modal-title" className="text-lg font-extrabold text-slate-900">
            {current.title}
          </h2>
          <button
            type="button"
            aria-label="Close modal"
            onClick={handleClose}
            className="p-1.5 rounded-lg hover:bg-stone-100 text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          {current.body.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {(infoType === 'contact' || infoType === 'advertise') && (
          sent ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {lang === 'gu'
                  ? 'આભાર! તમારો સંદેશ BharatGyanPath ટીમને મોકલવામાં આવ્યો છે.'
                  : 'Thank you! Your message has been recorded for the BharatGyanPath editorial team.'}
              </span>
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="space-y-3 pt-1">
              <input
                type="text"
                maxLength={80}
                value={feedbackName}
                onChange={(e) => setFeedbackName(e.target.value)}
                placeholder={lang === 'gu' ? 'તમારું નામ (વૈકલ્પિક)' : 'Your name (optional)'}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-600"
              />
              <textarea
                rows={3}
                required
                maxLength={1000}
                value={feedbackMessage}
                onChange={(e) => setFeedbackMessage(e.target.value)}
                placeholder={lang === 'gu' ? 'તમારો પ્રતિસાદ અથવા સૂચન લખો...' : 'Write your feedback or suggestion...'}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-600"
              />
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{lang === 'gu' ? 'સંદેશ મોકલો' : 'Send Feedback'}</span>
              </button>
            </form>
          )
        )}

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
          >
            {lang === 'gu' ? 'બંધ કરો' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
