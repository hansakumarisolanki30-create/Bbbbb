import { type User } from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Headphones,
  Loader2,
  LogIn,
  MessageSquareText,
  RefreshCw,
  Send,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getAutoHelpReply, HELP_QUICK_CHIPS } from '../data/helpAutoReplies';
import { loadMyComplaints, submitStudentComplaint } from '../firebase';
import { ComplaintCategory, Language, StudentComplaint } from '../types/portal';

interface HelpComplaintWidgetProps {
  lang: Language;
  firebaseUser: User | null;
  studentName?: string;
  onOpenSignIn: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  suggestComplaint?: boolean;
}

type WidgetTab = 'chat' | 'complaint';

const CATEGORY_OPTIONS: { id: ComplaintCategory; gu: string; en: string }[] = [
  { id: 'payment', gu: 'પેમેન્ટ / UPI / SBI સમસ્યા', en: 'Payment / UPI / SBI Issue' },
  { id: 'activation', gu: 'પ્લાન ચાલુ નથી થયો (UTR)', en: 'Plan Not Activated (UTR)' },
  { id: 'login', gu: 'Google લોગિન સમસ્યા', en: 'Google Login Issue' },
  { id: 'gcert', gu: 'GCERT (ધોરણ 6–12) નોટ્સ', en: 'GCERT (Std 6–12) Notes' },
  { id: 'current_affairs', gu: 'કરંટ અફેર્સ / ક્વિઝ', en: 'Current Affairs / Quiz' },
  { id: 'other', gu: 'અન્ય ફરિયાદ / સૂચન', en: 'Other Issue / Suggestion' },
];

function formatShortDate(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
}

export function HelpComplaintWidget({
  lang,
  firebaseUser,
  studentName,
  onOpenSignIn,
}: HelpComplaintWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<WidgetTab>('chat');

  // Auto-Mode Help Chat state
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'bot',
      text:
        lang === 'gu'
          ? 'નમસ્તે! BharatGyanPath ઓટો મદદમાં આપનું સ્વાગત છે. પેમેન્ટ, લોગિન, પ્લાન, GCERT ધોરણ 6–12 કે ક્વિઝ વિશે પૂછો — તરત જવાબ મળશે!'
          : 'Welcome to BharatGyanPath Auto Help! Ask about payments, login, plans, GCERT Std 6–12, or quizzes for an instant answer.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Complaint Box state
  const [category, setCategory] = useState<ComplaintCategory>('payment');
  const [referenceId, setReferenceId] = useState('');
  const [complaintMsg, setComplaintMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [myComplaints, setMyComplaints] = useState<StudentComplaint[]>([]);
  const [loadingList, setLoadingList] = useState(false);

  const isVerifiedUser = Boolean(firebaseUser?.emailVerified);

  // Keep welcome message localized if user switches language before chatting
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [
          {
            id: 'welcome',
            sender: 'bot',
            text:
              lang === 'gu'
                ? 'નમસ્તે! BharatGyanPath ઓટો મદદમાં આપનું સ્વાગત છે. પેમેન્ટ, લોગિન, પ્લાન, GCERT ધોરણ 6–12 કે ક્વિઝ વિશે પૂછો — તરત જવાબ મળશે!'
                : 'Welcome to BharatGyanPath Auto Help! Ask about payments, login, plans, GCERT Std 6–12, or quizzes for an instant answer.',
          },
        ];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    if (isOpen && tab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, tab]);

  const fetchMyComplaints = useCallback(async () => {
    if (!firebaseUser?.uid || !firebaseUser.emailVerified) {
      setMyComplaints([]);
      return;
    }
    setLoadingList(true);
    try {
      const list = await loadMyComplaints(firebaseUser.uid);
      setMyComplaints(list);
    } catch {
      // Keep UI calm if temporarily unavailable
    } finally {
      setLoadingList(false);
    }
  }, [firebaseUser?.uid, firebaseUser?.emailVerified]);

  useEffect(() => {
    if (isOpen && tab === 'complaint' && isVerifiedUser) {
      void fetchMyComplaints();
    }
  }, [isOpen, tab, isVerifiedUser, fetchMyComplaints]);

  const sendAutoQuestion = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;
    const reply = getAutoHelpReply(trimmed, lang);
    setMessages((prev) => [
      ...prev,
      { id: `u_${Date.now()}`, sender: 'user', text: trimmed },
      {
        id: `b_${Date.now() + 1}`,
        sender: 'bot',
        text: reply.text,
        suggestComplaint: reply.suggestComplaint,
      },
    ]);
    setChatInput('');
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendAutoQuestion(chatInput);
  };

  const handleComplaintSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser || !firebaseUser.emailVerified) {
      onOpenSignIn();
      return;
    }
    const clean = complaintMsg.trim();
    if (!clean) {
      setSubmitError(
        lang === 'gu' ? 'કૃપા કરીને તમારી ફરિયાદ / સમસ્યા લખો.' : 'Please describe your complaint or issue.',
      );
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    setSubmitNotice(null);
    try {
      await submitStudentComplaint({
        uid: firebaseUser.uid,
        studentName: studentName || firebaseUser.displayName || 'Student',
        studentEmail: firebaseUser.email || 'student@bharatgyanpath.in',
        category,
        referenceId,
        message: clean,
      });
      setComplaintMsg('');
      setReferenceId('');
      setSubmitNotice(
        lang === 'gu'
          ? '✅ તમારી ફરિયાદ સફળતાપૂર્વક એડમિનને મોકલી દેવામાં આવી છે! જવાબ નીચે દેખાશે.'
          : '✅ Your complaint has been sent to the admin! Track replies below.',
      );
      await fetchMyComplaints();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : lang === 'gu'
            ? 'ફરિયાદ મોકલવામાં ભૂલ આવી. ફરી પ્રયાસ કરો.'
            : 'Could not submit complaint. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const getCategoryLabel = (id: ComplaintCategory) => {
    const found = CATEGORY_OPTIONS.find((c) => c.id === id);
    return found ? found[lang] : id;
  };

  return (
    <div className="no-print fixed bottom-20 lg:bottom-5 right-4 z-40 flex flex-col items-end">
      {/* Open Drawer / Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={lang === 'gu' ? 'મદદ અને ફરિયાદ બોક્સ' : 'Help Chat & Complaint Box'}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[375px] h-[500px] max-h-[72vh] bg-[#FAF8F4] rounded-2xl border border-stone-200 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#0F766E] text-white px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Headphones className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold leading-tight truncate">
                  {lang === 'gu' ? 'મદદ અને ફરિયાદ ડેસ્ક' : 'Help & Complaint Desk'}
                </h3>
                <p className="text-[11px] text-teal-100 truncate">
                  {lang === 'gu' ? 'ઓટો જવાબ + સીધી એડમિન ફરિયાદ' : 'Instant Auto-Help + Direct Admin Box'}
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label={lang === 'gu' ? 'બંધ કરો' : 'Close help desk'}
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 p-1.5 bg-white border-b border-stone-200">
            <button
              type="button"
              onClick={() => setTab('chat')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                tab === 'chat'
                  ? 'bg-[#0F766E] text-white'
                  : 'text-slate-600 hover:bg-stone-100'
              }`}
            >
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? 'ઓટો મદદ' : 'Auto Help'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('complaint')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                tab === 'complaint'
                  ? 'bg-[#F59E0B] text-slate-950'
                  : 'text-slate-600 hover:bg-stone-100'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? 'ફરિયાદ બોક્સ' : 'Complaint Box'}</span>
            </button>
          </div>

          {/* TAB 1: AUTO-MODE HELP CHAT */}
          {tab === 'chat' && (
            <>
              <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                        m.sender === 'user'
                          ? 'bg-slate-900 text-white rounded-br-sm'
                          : 'bg-white border border-stone-200 text-slate-800 rounded-bl-sm shadow-2xs'
                      }`}
                    >
                      {m.text}
                    </div>
                    {m.suggestComplaint && (
                      <button
                        type="button"
                        onClick={() => setTab('complaint')}
                        className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-[11px] font-bold cursor-pointer"
                      >
                        <AlertCircle className="w-3 h-3" />
                        <span>
                          {lang === 'gu' ? 'ફરિયાદ બોક્સ ખોલો' : 'Open Complaint Box'}
                        </span>
                      </button>
                    )}
                  </div>
                ))}

                {/* Quick Question Chips */}
                <div className="pt-1 flex flex-wrap gap-1.5">
                  {HELP_QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => sendAutoQuestion(chip.query[lang])}
                      className="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-200/80 text-[#0F766E] text-[11px] font-semibold cursor-pointer transition-colors"
                    >
                      {chip.label[lang]}
                    </button>
                  ))}
                </div>
                <div ref={chatEndRef} />
              </div>

              <form
                onSubmit={handleChatSubmit}
                className="p-2.5 bg-white border-t border-stone-200 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={
                    lang === 'gu'
                      ? 'તમારો પ્રશ્ન લખો... (UPI, લોગિન, GCERT)'
                      : 'Ask a question... (UPI, login, GCERT)'
                  }
                  className="flex-1 px-3 py-2 rounded-xl border border-stone-200 bg-[#FAF8F4] text-xs focus:outline-none focus:ring-2 focus:ring-teal-600/30"
                />
                <button
                  type="submit"
                  aria-label={lang === 'gu' ? 'મોકલો' : 'Send question'}
                  className="w-9 h-9 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          )}

          {/* TAB 2: COMPLAINT BOX */}
          {tab === 'complaint' && (
            <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
              {!isVerifiedUser ? (
                <div className="bg-white rounded-2xl border border-stone-200 p-4 text-center space-y-3">
                  <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
                  <h4 className="text-sm font-extrabold text-slate-900">
                    {lang === 'gu' ? 'ફરિયાદ નોંધાવવા સાઇન ઇન કરો' : 'Sign in to submit a complaint'}
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {lang === 'gu'
                      ? 'Google થી સાઇન ઇન કર્યા પછી તમે સીધી એડમિનને ફરિયાદ મોકલી શકશો અને અહીં જ એડમિનનો જવાબ જોઈ શકશો.'
                      : 'Sign in with Google so the admin can reply directly to your complaint and you can track its status here.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenSignIn();
                    }}
                    className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>{lang === 'gu' ? 'Google થી સાઇન ઇન કરો' : 'Continue with Google'}</span>
                  </button>
                </div>
              ) : (
                <>
                  <form
                    onSubmit={handleComplaintSubmit}
                    className="bg-white rounded-2xl border border-stone-200 p-3.5 space-y-2.5 text-xs"
                  >
                    <label className="block space-y-1">
                      <span className="font-bold text-slate-700">
                        {lang === 'gu' ? 'સમસ્યાનો પ્રકાર' : 'Issue Category'}
                      </span>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as ComplaintCategory)}
                        className="w-full px-2.5 py-2 rounded-xl border border-stone-200 bg-[#FAF8F4] text-xs"
                      >
                        {CATEGORY_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt[lang]}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block space-y-1">
                      <span className="font-bold text-slate-700">
                        {lang === 'gu'
                          ? 'UTR / Ref નંબર (મરજિયાત)'
                          : 'UTR / Ref ID (Optional)'}
                      </span>
                      <input
                        type="text"
                        maxLength={60}
                        value={referenceId}
                        onChange={(e) => setReferenceId(e.target.value)}
                        placeholder={lang === 'gu' ? 'ઉદા. 435123456789' : 'e.g. 435123456789'}
                        className="w-full px-2.5 py-2 rounded-xl border border-stone-200 bg-[#FAF8F4] text-xs font-mono"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="font-bold text-slate-700">
                        {lang === 'gu' ? 'તમારી ફરિયાદ / વિગત' : 'Describe your issue'}
                      </span>
                      <textarea
                        rows={3}
                        maxLength={1000}
                        value={complaintMsg}
                        onChange={(e) => setComplaintMsg(e.target.value)}
                        placeholder={
                          lang === 'gu'
                            ? 'તમને કઈ સમસ્યા આવી રહી છે તે વિગતવાર લખો...'
                            : 'Explain the issue you are facing...'
                        }
                        className="w-full px-2.5 py-2 rounded-xl border border-stone-200 bg-[#FAF8F4] text-xs resize-none"
                      />
                    </label>

                    {submitNotice && (
                      <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-2 text-[11px] font-semibold text-emerald-800">
                        {submitNotice}
                      </div>
                    )}
                    {submitError && (
                      <div className="rounded-lg bg-rose-50 border border-rose-200 px-2.5 py-2 text-[11px] font-semibold text-rose-800">
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      {submitting ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Send className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {lang === 'gu' ? 'એડમિનને ફરિયાદ મોકલો' : 'Submit to Admin'}
                      </span>
                    </button>
                  </form>

                  {/* Track Student's Own Complaints */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[11px] font-extrabold text-slate-600 uppercase tracking-wide">
                        {lang === 'gu' ? 'મારી ફરિયાદો' : 'My Complaints'} ({myComplaints.length})
                      </h4>
                      <button
                        type="button"
                        onClick={() => void fetchMyComplaints()}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F766E] cursor-pointer"
                      >
                        <RefreshCw className={`w-3 h-3 ${loadingList ? 'animate-spin' : ''}`} />
                        <span>{lang === 'gu' ? 'રીફ્રેશ' : 'Refresh'}</span>
                      </button>
                    </div>

                    {loadingList && myComplaints.length === 0 ? (
                      <div className="py-4 text-center text-[11px] text-slate-500">
                        {lang === 'gu' ? 'લોડ થઈ રહ્યું છે...' : 'Loading...'}
                      </div>
                    ) : myComplaints.length === 0 ? (
                      <p className="text-[11px] text-slate-500 bg-white rounded-xl border border-stone-200 p-3 text-center">
                        {lang === 'gu'
                          ? 'હજી સુધી કોઈ ફરિયાદ નોંધાવી નથી.'
                          : 'No complaints submitted yet.'}
                      </p>
                    ) : (
                      myComplaints.map((c) => (
                        <div
                          key={c.id}
                          className="bg-white rounded-xl border border-stone-200 p-3 space-y-1.5 text-[11px]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-900 truncate">
                              {getCategoryLabel(c.category)}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-bold text-[10px] uppercase shrink-0 ${
                                c.status === 'resolved'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : c.status === 'in_progress'
                                    ? 'bg-sky-100 text-sky-800'
                                    : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {c.status === 'resolved' ? (
                                <CheckCircle2 className="w-2.5 h-2.5" />
                              ) : (
                                <Clock className="w-2.5 h-2.5" />
                              )}
                              <span>{c.status.replace('_', ' ')}</span>
                            </span>
                          </div>
                          {c.referenceId && (
                            <p className="font-mono text-[10px] text-[#0F766E]">
                              Ref: {c.referenceId}
                            </p>
                          )}
                          <p className="text-slate-700 leading-relaxed">{c.message}</p>
                          {c.adminReply && (
                            <div className="rounded-lg bg-teal-50 border border-teal-200 p-2 text-teal-950">
                              <span className="font-extrabold">
                                {lang === 'gu' ? 'એડમિનનો જવાબ: ' : 'Admin Reply: '}
                              </span>
                              {c.adminReply}
                            </div>
                          )}
                          <p className="text-[10px] text-slate-400">
                            {formatShortDate(c.createdAt)}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label={lang === 'gu' ? 'મદદ અને ફરિયાદ ખોલો' : 'Open help and complaint desk'}
        className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold shadow-lg border border-teal-600/40 transition-transform hover:scale-[1.03] cursor-pointer"
      >
        {isOpen ? (
          <X className="w-4 h-4" />
        ) : (
          <Headphones className="w-4 h-4 text-amber-300" />
        )}
        <span>{lang === 'gu' ? 'મદદ / ફરિયાદ' : 'Help / Complaint'}</span>
      </button>
    </div>
  );
}
