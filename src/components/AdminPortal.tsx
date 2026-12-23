import { type User } from 'firebase/auth';
import {
  AlertCircle,
  Bell,
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardList,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Info,
  Loader2,
  Megaphone,
  MessageSquare,
  RefreshCw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  Wallet,
  X,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AdminAttachmentsPanel,
  serializeStudioAttachments,
  type StudioAttachmentItem,
} from './AdminAttachmentsPanel';
import { AdminChatGptAutopilot } from './AdminChatGptAutopilot';
import { AdminCompetitiveManager } from './AdminCompetitiveManager';
import { AdminContentStudio } from './AdminContentStudio';
import { AdminHomeAdsManager } from './AdminHomeAdsManager';
import {
  AdminThumbnailPicker,
  EMPTY_THUMBNAIL_DRAFT,
  serializeThumbnailDraft,
  type StudioThumbnailDraft,
} from './AdminThumbnailPicker';
import { ContentThumbnailCard } from './ContentThumbnailCard';
import {
  ADMIN_EMAIL,
  createAnnouncement,
  DEFAULT_MERCHANT_PAYMENT_SETTINGS,
  deleteAnnouncement,
  isAdminEmail,
  loadAllComplaintsForAdmin,
  loadAllFeedbackForAdmin,
  loadAllPaymentOrdersForAdmin,
  loadAllStudentsForAdmin,
  loadAnnouncements,
  loadMerchantPaymentSettings,
  loadStudioOptions,
  replyToComplaint,
  reviewPaymentOrder,
  saveMerchantPaymentSettings,
  saveStudioOptions,
  toggleAnnouncementActive,
} from '../firebase';
import {
  AccessTier,
  AdminAnnouncement,
  AdminFeedbackRow,
  AdminStudentRow,
  AnnouncementKind,
  Article,
  Language,
  MerchantPaymentSettings,
  PaymentOrder,
  StudentComplaint,
  StudioDropdownOptions,
} from '../types/portal';
import { EMPTY_STUDIO_OPTIONS, getAttachmentOpenUrl } from '../utils/attachmentUtils';
import { ACCESS_TIER_OPTIONS, normalizeAccessTier } from '../utils/entitlementUtils';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  firebaseUser: User | null;
  onSettingsUpdated?: (settings: MerchantPaymentSettings) => void;
  onAnnouncementsUpdated?: (activeAnnouncements: AdminAnnouncement[]) => void;
  onCustomContentUpdated?: () => void;
  onDigestUpdated?: (articles: Article[], dateIst: string) => void;
  onOpenBoardCms?: () => void;
}

type AdminTab = 'orders' | 'autopilot' | 'content' | 'competitive' | 'home_ads' | 'students' | 'complaints' | 'announcements' | 'feedback' | 'payments' | 'guide';

function csvCell(value: unknown): string {
  const s = String(value ?? '').replace(/"/g, '""');
  return `"${s}"`;
}

function downloadCsv(filename: string, headers: string[], rows: unknown[][]) {
  const lines = [headers.map(csvCell).join(','), ...rows.map((r) => r.map(csvCell).join(','))];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function formatDateTime(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function AdminPortal({
  isOpen,
  onClose,
  lang,
  firebaseUser,
  onSettingsUpdated,
  onAnnouncementsUpdated,
  onCustomContentUpdated,
  onDigestUpdated,
  onOpenBoardCms,
}: AdminPortalProps) {
  const [tab, setTab] = useState<AdminTab>('orders');
  const [orders, setOrders] = useState<PaymentOrder[]>([]);
  const [students, setStudents] = useState<AdminStudentRow[]>([]);
  const [complaints, setComplaints] = useState<StudentComplaint[]>([]);
  const [announcements, setAnnouncements] = useState<AdminAnnouncement[]>([]);
  const [feedbacks, setFeedbacks] = useState<AdminFeedbackRow[]>([]);
  const [settingsDraft, setSettingsDraft] = useState<MerchantPaymentSettings>(
    DEFAULT_MERCHANT_PAYMENT_SETTINGS,
  );
  const [loading, setLoading] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [savingComplaintId, setSavingComplaintId] = useState<string | null>(null);
  const [complaintFilter, setComplaintFilter] = useState<'all' | 'open' | 'in_progress' | 'resolved'>('all');
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annKind, setAnnKind] = useState<AnnouncementKind>('update');
  const [annAccessTier, setAnnAccessTier] = useState<AccessTier>('both');
  const [annThumbnail, setAnnThumbnail] = useState<StudioThumbnailDraft>({ ...EMPTY_THUMBNAIL_DRAFT });
  const [annAttachments, setAnnAttachments] = useState<StudioAttachmentItem[]>([]);
  const [publishingAnn, setPublishingAnn] = useState(false);
  const [busyAnnId, setBusyAnnId] = useState<string | null>(null);
  const [orderFilter, setOrderFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [studioOptions, setStudioOptions] = useState<StudioDropdownOptions>(EMPTY_STUDIO_OPTIONS);

  useEffect(() => {
    if (!isOpen) return;
    loadStudioOptions()
      .then(setStudioOptions)
      .catch(() => {});
  }, [isOpen]);

  const isVerifiedAdmin = Boolean(
    firebaseUser?.emailVerified && isAdminEmail(firebaseUser.email),
  );
  const onAnnouncementsUpdatedRef = useRef(onAnnouncementsUpdated);
  onAnnouncementsUpdatedRef.current = onAnnouncementsUpdated;

  const refreshAll = useCallback(async () => {
    if (!isVerifiedAdmin) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const [ordList, stuList, cmpList, annList, fbList, paySettings] = await Promise.all([
        loadAllPaymentOrdersForAdmin(),
        loadAllStudentsForAdmin(),
        loadAllComplaintsForAdmin(),
        loadAnnouncements(false),
        loadAllFeedbackForAdmin(),
        loadMerchantPaymentSettings(),
      ]);
      setOrders(ordList);
      setStudents(stuList);
      setComplaints(cmpList);
      setAnnouncements(annList);
      setFeedbacks(fbList);
      setSettingsDraft(paySettings);
      onAnnouncementsUpdatedRef.current?.(annList.filter((a) => a.active));
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'gu'
            ? 'ડેટા લોડ કરવામાં ભૂલ આવી.'
            : 'Failed to load admin data.',
      );
    } finally {
      setLoading(false);
    }
  }, [isVerifiedAdmin, lang]);

  useEffect(() => {
    if (isOpen && isVerifiedAdmin) {
      void refreshAll();
    }
  }, [isOpen, isVerifiedAdmin, refreshAll]);

  const stats = useMemo(() => {
    const pending = orders.filter((o) => o.status === 'pending').length;
    const approved = orders.filter((o) => o.status === 'approved').length;
    const revenue = orders
      .filter((o) => o.status === 'approved')
      .reduce((sum, o) => sum + (Number(o.amountInr) || 0), 0);
    const paidStudents = students.filter((s) => Boolean(s.activePlanId)).length;
    const freeStudents = Math.max(0, students.length - paidStudents);
    const openComplaints = complaints.filter((c) => c.status !== 'resolved').length;
    const activeAnnouncements = announcements.filter((a) => a.active).length;
    return {
      totalOrders: orders.length,
      pending,
      approved,
      revenue,
      totalStudents: students.length,
      paidStudents,
      freeStudents,
      openComplaints,
      totalComplaints: complaints.length,
      activeAnnouncements,
      feedbackCount: feedbacks.length,
    };
  }, [orders, students, complaints, announcements, feedbacks]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((o) => {
      if (orderFilter !== 'all' && o.status !== orderFilter) return false;
      if (!q) return true;
      return (
        o.studentName.toLowerCase().includes(q) ||
        o.studentEmail.toLowerCase().includes(q) ||
        o.utrRef.toLowerCase().includes(q) ||
        o.planName.toLowerCase().includes(q)
      );
    });
  }, [orders, orderFilter, searchQuery]);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.displayName.toLowerCase().includes(q) ||
        s.targetExamId.toLowerCase().includes(q) ||
        s.activePlanId.toLowerCase().includes(q) ||
        (s.activePaymentId || '').toLowerCase().includes(q),
    );
  }, [students, searchQuery]);

  const filteredComplaints = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return complaints.filter((c) => {
      if (complaintFilter !== 'all' && c.status !== complaintFilter) return false;
      if (!q) return true;
      return (
        c.studentName.toLowerCase().includes(q) ||
        c.studentEmail.toLowerCase().includes(q) ||
        c.message.toLowerCase().includes(q) ||
        c.referenceId.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [complaints, complaintFilter, searchQuery]);

  const handleComplaintUpdate = async (
    complaint: StudentComplaint,
    status: 'open' | 'in_progress' | 'resolved',
  ) => {
    setSavingComplaintId(complaint.id);
    setNotice(null);
    setErrorMsg(null);
    try {
      const replyText =
        replyDrafts[complaint.id] !== undefined
          ? replyDrafts[complaint.id]
          : complaint.adminReply || '';
      await replyToComplaint(complaint.id, status, replyText);
      await refreshAll();
      setNotice(
        lang === 'gu'
          ? `✅ ${complaint.studentName} ની ફરિયાદ અપડેટ થઈ (${status}).`
          : `✅ Updated complaint from ${complaint.studentName} (${status}).`,
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update complaint.');
    } finally {
      setSavingComplaintId(null);
    }
  };

  const handlePublishAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annMessage.trim()) {
      setErrorMsg(
        lang === 'gu'
          ? 'કૃપા કરીને નોટિફિકેશન શીર્ષક અને સંદેશ બંને લખો.'
          : 'Please enter both title and message.',
      );
      return;
    }
    setPublishingAnn(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      await createAnnouncement({
        title: annTitle,
        message: annMessage,
        kind: annKind,
        active: true,
        accessTier: annAccessTier,
        thumbnail: serializeThumbnailDraft(annThumbnail),
        attachments: serializeStudioAttachments(annAttachments),
      });
      setAnnTitle('');
      setAnnMessage('');
      setAnnKind('update');
      setAnnAccessTier('both');
      setAnnThumbnail({ ...EMPTY_THUMBNAIL_DRAFT });
      setAnnAttachments([]);
      await refreshAll();
      setNotice(
        lang === 'gu'
          ? '✅ નોટિફિકેશન તરત જ બધા વિદ્યાર્થીઓ માટે લાઇવ થઈ ગયું છે!'
          : '✅ Notification published live for all students!',
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not publish notification.');
    } finally {
      setPublishingAnn(false);
    }
  };

  const handleToggleAnnouncement = async (item: AdminAnnouncement) => {
    setBusyAnnId(item.id);
    setErrorMsg(null);
    try {
      await toggleAnnouncementActive(item.id, !item.active);
      await refreshAll();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update notification.');
    } finally {
      setBusyAnnId(null);
    }
  };

  const handleDeleteAnnouncement = async (id: string) => {
    setBusyAnnId(id);
    setErrorMsg(null);
    try {
      await deleteAnnouncement(id);
      await refreshAll();
      setNotice(lang === 'gu' ? 'નોટિફિકેશન દૂર કરવામાં આવ્યું.' : 'Notification deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not delete notification.');
    } finally {
      setBusyAnnId(null);
    }
  };

  const handleReview = async (order: PaymentOrder, decision: 'approved' | 'rejected') => {
    setReviewingId(order.id);
    setNotice(null);
    setErrorMsg(null);
    try {
      await reviewPaymentOrder(
        order,
        decision,
        decision === 'approved' ? 'Verified in SBI account' : 'UTR not matched in bank statement',
      );
      await refreshAll();
      setNotice(
        decision === 'approved'
          ? lang === 'gu'
            ? `✅ ${order.studentName} નો ${order.planName} પ્લાન મંજૂર અને સક્રિય થઈ ગયો!`
            : `✅ Approved & unlocked ${order.planName} for ${order.studentName}.`
          : lang === 'gu'
            ? `❌ ${order.studentName} નો ઓર્ડર નકારવામાં આવ્યો.`
            : `❌ Rejected order from ${order.studentName}.`,
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Order review failed.');
    } finally {
      setReviewingId(null);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const normalized: MerchantPaymentSettings = {
        ...settingsDraft,
        accountHolderName: 'BharatGyanPath',
        ifscCode: settingsDraft.ifscCode.trim().toUpperCase(),
      };
      await saveMerchantPaymentSettings(normalized);
      setSettingsDraft(normalized);
      onSettingsUpdated?.(normalized);
      setNotice(
        lang === 'gu'
          ? '✅ UPI ID અને SBI બેંક વિગતો સુરક્ષિત રીતે સેવ થઈ ગઈ છે.'
          : '✅ Direct UPI & SBI bank details saved successfully.',
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not save payment settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="BharatGyanPath Admin Portal"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
    >
      <div className="bg-[#FAF8F4] rounded-2xl border border-stone-200 max-w-6xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Top Bar */}
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#0F766E] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-extrabold truncate">
                {lang === 'gu'
                  ? 'BharatGyanPath — એડમિન મેનેજમેન્ટ પોર્ટલ'
                  : 'BharatGyanPath — Admin Management Portal'}
              </h2>
              <p className="text-[11px] text-slate-300 truncate">
                {isVerifiedAdmin
                  ? `${firebaseUser?.email} · Live Cloud Database`
                  : lang === 'gu'
                    ? `સુરક્ષિત એક્સેસ — ફક્ત ${ADMIN_EMAIL} માટે`
                    : `Restricted to ${ADMIN_EMAIL}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isVerifiedAdmin && (
              <button
                type="button"
                disabled={loading}
                onClick={() => void refreshAll()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">{lang === 'gu' ? 'રીફ્રેશ' : 'Refresh'}</span>
              </button>
            )}
            <button
              type="button"
              aria-label="Close admin portal"
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/15 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {!isVerifiedAdmin ? (
          <div className="p-8 text-center space-y-3 bg-white">
            <ShieldCheck className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="text-lg font-extrabold text-slate-900">
              {lang === 'gu' ? 'એડમિન લોગિન જરૂરી છે' : 'Admin Sign-In Required'}
            </h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              {lang === 'gu'
                ? `ઓર્ડર, પેમેન્ટ વેરિફિકેશન અને વિદ્યાર્થી ડેટા ફક્ત ${ADMIN_EMAIL} થી Google સાઇન ઇન કરવાથી જ ખુલશે.`
                : `Orders, UTR verification, and student records are strictly restricted to ${ADMIN_EMAIL}.`}
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            {/* Live KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3">
              <div className="bg-white rounded-xl border border-stone-200 p-3.5">
                <p className="text-[11px] font-bold text-slate-500">
                  {lang === 'gu' ? 'કુલ ઓર્ડર' : 'Total Orders'}
                </p>
                <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
                  {stats.totalOrders}
                  <span className="text-[11px] font-semibold text-emerald-700 ml-1.5">
                    ({stats.approved} {lang === 'gu' ? 'મંજૂર' : 'ok'})
                  </span>
                </p>
              </div>
              <div className="bg-amber-50 rounded-xl border border-amber-200 p-3.5">
                <p className="text-[11px] font-bold text-amber-800">
                  {lang === 'gu' ? 'વેરિફિકેશન બાકી' : 'Pending Orders'}
                </p>
                <p className="text-2xl font-extrabold text-amber-900 tabular-nums mt-1">
                  {stats.pending}
                </p>
              </div>
              <div className="bg-teal-50 rounded-xl border border-teal-200 p-3.5">
                <p className="text-[11px] font-bold text-teal-800">
                  {lang === 'gu' ? 'મંજૂર આવક' : 'Verified Revenue'}
                </p>
                <p className="text-2xl font-extrabold text-[#0F766E] tabular-nums mt-1">
                  ₹{stats.revenue}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-stone-200 p-3.5">
                <p className="text-[11px] font-bold text-slate-500">
                  {lang === 'gu' ? 'કુલ વિદ્યાર્થીઓ' : 'Total Students'}
                </p>
                <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
                  {stats.totalStudents}
                  <span className="text-[11px] font-semibold text-emerald-700 ml-1.5">
                    {stats.paidStudents} paid · {stats.freeStudents} free
                  </span>
                </p>
              </div>
              <div className="bg-rose-50/70 rounded-xl border border-rose-200 p-3.5">
                <p className="text-[11px] font-bold text-rose-800">
                  {lang === 'gu' ? 'બાકી ફરિયાદો' : 'Open Complaints'}
                </p>
                <p className="text-2xl font-extrabold text-rose-900 tabular-nums mt-1">
                  {stats.openComplaints}
                  <span className="text-[11px] font-semibold text-rose-700 ml-1.5">
                    / {stats.totalComplaints}
                  </span>
                </p>
              </div>
              <div className="bg-sky-50/70 rounded-xl border border-sky-200 p-3.5">
                <p className="text-[11px] font-bold text-sky-800">
                  {lang === 'gu' ? 'સક્રિય નોટિફિકેશન' : 'Live Alerts'}
                </p>
                <p className="text-2xl font-extrabold text-sky-900 tabular-nums mt-1">
                  {stats.activeAnnouncements}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-stone-200 p-3.5">
                <p className="text-[11px] font-bold text-slate-500">
                  {lang === 'gu' ? 'વિદ્યાર્થી પ્રતિસાદ' : 'Feedback'}
                </p>
                <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
                  {stats.feedbackCount}
                </p>
              </div>
              <div className="bg-emerald-50/80 rounded-xl border border-emerald-200 p-3.5 flex flex-col justify-between">
                <p className="text-[11px] font-bold text-emerald-800">
                  {lang === 'gu' ? 'ઝડપી નોટિફિકેશન' : 'Quick Broadcast'}
                </p>
                <button
                  type="button"
                  onClick={() => setTab('announcements')}
                  className="mt-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-[11px] font-bold cursor-pointer"
                >
                  <Megaphone className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'મેસેજ મોકલો' : 'Send Alert'}</span>
                </button>
              </div>
            </div>

            {/* Section Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex flex-wrap items-center gap-1 bg-white border border-stone-200 rounded-xl p-1">
                {(
                  [
                    {
                      id: 'orders',
                      label: lang === 'gu' ? `ઓર્ડર (${stats.pending} બાકી)` : `Orders (${stats.pending})`,
                      icon: ClipboardList,
                    },
                    {
                      id: 'autopilot',
                      label: lang === 'gu' ? 'ChatGPT ઓટો' : 'ChatGPT Auto',
                      icon: Bot,
                    },
                    {
                      id: 'content',
                      label: lang === 'gu' ? 'કન્ટેન્ટ ઉમેરો' : 'Add Content',
                      icon: Sparkles,
                    },
                    {
                      id: 'competitive',
                      label: lang === 'gu' ? 'ફોલ્ડર્સ / Exams' : 'Folders / Exams',
                      icon: FolderKanban,
                    },
                    {
                      id: 'home_ads',
                      label: lang === 'gu' ? 'હોમ જાહેરાત' : 'Home Ads',
                      icon: Megaphone,
                    },
                    {
                      id: 'students',
                      label: lang === 'gu' ? `વિદ્યાર્થી (${stats.totalStudents})` : `Students (${stats.totalStudents})`,
                      icon: Users,
                    },
                    {
                      id: 'complaints',
                      label: lang === 'gu' ? `ફરિયાદ બોક્સ (${stats.openComplaints})` : `Complaints (${stats.openComplaints})`,
                      icon: AlertCircle,
                    },
                    {
                      id: 'announcements',
                      label: lang === 'gu' ? `નોટિફિકેશન (${stats.activeAnnouncements})` : `Alerts (${stats.activeAnnouncements})`,
                      icon: Bell,
                    },
                    {
                      id: 'feedback',
                      label: lang === 'gu' ? `પ્રતિસાદ (${stats.feedbackCount})` : `Feedback (${stats.feedbackCount})`,
                      icon: MessageSquare,
                    },
                    {
                      id: 'payments',
                      label: lang === 'gu' ? 'UPI / SBI' : 'UPI & Bank',
                      icon: Wallet,
                    },
                    {
                      id: 'guide',
                      label: lang === 'gu' ? 'ગાઇડ' : 'Guide',
                      icon: Info,
                    },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTab(item.id);
                        setNotice(null);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#0F766E] text-white shadow-2xs'
                          : 'text-slate-600 hover:bg-stone-100'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {onOpenBoardCms && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBoardCms();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-stone-200 hover:bg-stone-50 text-xs font-bold text-slate-800 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span>{lang === 'gu' ? 'GCERT CMS ખોલો' : 'Open GCERT CMS'}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </button>
              )}
            </div>

            {notice && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-emerald-900">
                {notice}
              </div>
            )}
            {errorMsg && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs font-semibold text-rose-800">
                {errorMsg}
              </div>
            )}

            {/* TAB 1: ORDERS */}
            {tab === 'orders' && (
              <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['all', 'pending', 'approved', 'rejected'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setOrderFilter(st)}
                        className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                          orderFilter === st
                            ? 'bg-slate-900 text-white'
                            : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                        }`}
                      >
                        {st === 'all'
                          ? lang === 'gu'
                            ? 'બધા'
                            : 'All'
                          : st === 'pending'
                            ? lang === 'gu'
                              ? 'બાકી'
                              : 'Pending'
                            : st === 'approved'
                              ? lang === 'gu'
                                ? 'મંજૂર'
                                : 'Approved'
                              : lang === 'gu'
                                ? 'નકારાયેલ'
                                : 'Rejected'}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={lang === 'gu' ? 'નામ / ઇમેઇલ / UTR...' : 'Name / Email / UTR...'}
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-stone-200 text-xs w-48"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={orders.length === 0}
                      onClick={() =>
                        downloadCsv(
                          'bharatgyanpath-orders.csv',
                          ['Date', 'Student', 'Email', 'Plan', 'Amount INR', 'UTR', 'Status', 'Note'],
                          orders.map((o) => [
                            o.createdAt || '',
                            o.studentName,
                            o.studentEmail,
                            o.planName,
                            o.amountInr,
                            o.utrRef,
                            o.status,
                            o.note,
                          ]),
                        )
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-bold text-slate-800 cursor-pointer disabled:opacity-40"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>CSV</span>
                    </button>
                  </div>
                </div>

                {loading ? (
                  <div className="py-10 flex items-center justify-center gap-2 text-xs text-slate-500">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{lang === 'gu' ? 'ઓર્ડર લોડ થઈ રહ્યા છે...' : 'Loading orders...'}</span>
                  </div>
                ) : filteredOrders.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500">
                    {lang === 'gu'
                      ? 'હાલ કોઈ પેમેન્ટ ઓર્ડર મળ્યા નથી. વિદ્યાર્થીઓ UPI/SBI થી પેમેન્ટ કરી UTR સબમિટ કરશે એટલે અહીં દેખાશે.'
                      : 'No payment orders found yet.'}
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-stone-200 text-slate-500">
                          <th className="py-2 pr-3">{lang === 'gu' ? 'તારીખ' : 'Date'}</th>
                          <th className="py-2 pr-3">{lang === 'gu' ? 'વિદ્યાર્થી' : 'Student'}</th>
                          <th className="py-2 pr-3">{lang === 'gu' ? 'પ્લાન' : 'Plan'}</th>
                          <th className="py-2 pr-3">{lang === 'gu' ? 'રકમ' : 'Amount'}</th>
                          <th className="py-2 pr-3">UTR / Ref</th>
                          <th className="py-2 pr-3">{lang === 'gu' ? 'સ્થિતિ' : 'Status'}</th>
                          <th className="py-2">{lang === 'gu' ? 'એક્શન' : 'Action'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {filteredOrders.map((ord) => (
                          <tr key={ord.id} className="align-top">
                            <td className="py-2.5 pr-3 text-[11px] text-slate-500 whitespace-nowrap">
                              {formatDateTime(ord.createdAt)}
                            </td>
                            <td className="py-2.5 pr-3">
                              <div className="font-bold text-slate-900">{ord.studentName}</div>
                              <div className="text-[11px] text-slate-500">{ord.studentEmail}</div>
                              {ord.note && (
                                <div className="text-[11px] text-teal-800 mt-0.5">{ord.note}</div>
                              )}
                            </td>
                            <td className="py-2.5 pr-3 font-semibold">{ord.planName}</td>
                            <td className="py-2.5 pr-3 font-bold tabular-nums">₹{ord.amountInr}</td>
                            <td className="py-2.5 pr-3 font-mono font-bold text-[#0F766E]">
                              {ord.utrRef}
                            </td>
                            <td className="py-2.5 pr-3">
                              <span
                                className={`px-2 py-0.5 rounded font-bold text-[10px] uppercase ${
                                  ord.status === 'approved'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : ord.status === 'rejected'
                                      ? 'bg-rose-100 text-rose-800'
                                      : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {ord.status}
                              </span>
                            </td>
                            <td className="py-2.5 whitespace-nowrap">
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={reviewingId === ord.id}
                                  onClick={() => void handleReview(ord, 'approved')}
                                  className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer inline-flex items-center gap-1 disabled:opacity-50"
                                >
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>Approve</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={reviewingId === ord.id}
                                  onClick={() => void handleReview(ord, 'rejected')}
                                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer inline-flex items-center gap-1 disabled:opacity-50"
                                >
                                  <XCircle className="w-3 h-3" />
                                  <span>Reject</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB 1A: CHATGPT AUTOPILOT */}
            {tab === 'autopilot' && firebaseUser && (
              <AdminChatGptAutopilot
                lang={lang}
                adminUid={firebaseUser.uid}
                onDigestUpdated={onDigestUpdated}
                onAnnouncementCreated={refreshAll}
              />
            )}

            {/* TAB 1B: CONTENT STUDIO (MASTER PROMPT / CHATGPT / GEMINI) */}
            {tab === 'content' && (
              <AdminContentStudio
                lang={lang}
                onContentPublished={() => {
                  loadStudioOptions().then(setStudioOptions).catch(() => {});
                  onCustomContentUpdated?.();
                }}
              />
            )}

            {/* TAB 1C: COMPETITIVE EXAMS NESTED FOLDERS */}
            {tab === 'competitive' && (
              <AdminCompetitiveManager
                lang={lang}
                studioOptions={studioOptions}
                onSaveOptions={async (next) => {
                  const saved = await saveStudioOptions(next);
                  setStudioOptions(saved);
                  onCustomContentUpdated?.();
                }}
                onNodesUpdated={onCustomContentUpdated}
              />
            )}

            {/* HOME PROMO ADS MANAGER */}
            {tab === 'home_ads' && (
              <AdminHomeAdsManager
                lang={lang}
                onAdsUpdated={onCustomContentUpdated}
              />
            )}

            {/* TAB 2: STUDENTS */}
            {tab === 'students' && (
              <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {lang === 'gu'
                        ? 'રજિસ્ટર્ડ વિદ્યાર્થી ડેટા (Google Login)'
                        : 'Registered Students (Google Login)'}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {lang === 'gu'
                        ? 'જે વિદ્યાર્થીઓએ Google થી સાઇન ઇન કર્યું છે તેમની વિગત, પરીક્ષા અને સક્રિય પ્લાન.'
                        : 'Students who signed in via Google, their target exam, and active plan.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={lang === 'gu' ? 'નામ / પ્લાન શોધો...' : 'Search student...'}
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-stone-200 text-xs w-44"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={students.length === 0}
                      onClick={() =>
                        downloadCsv(
                          'bharatgyanpath-students.csv',
                          ['UID', 'Name', 'Target Exam', 'Active Plan', 'UTR Ref', 'Updated'],
                          students.map((s) => [
                            s.uid,
                            s.displayName,
                            s.targetExamId,
                            s.activePlanId || 'free',
                            s.activePaymentId || '',
                            s.updatedAt || '',
                          ]),
                        )
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-bold text-slate-800 cursor-pointer disabled:opacity-40"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>CSV</span>
                    </button>
                  </div>
                </div>

                {filteredStudents.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500">
                    {lang === 'gu' ? 'હજી કોઈ રજિસ્ટર્ડ વિદ્યાર્થી નથી.' : 'No registered students yet.'}
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-stone-200 text-slate-500">
                          <th className="py-2 pr-3">{lang === 'gu' ? 'નામ' : 'Student Name'}</th>
                          <th className="py-2 pr-3">{lang === 'gu' ? 'લક્ષ્ય પરીક્ષા' : 'Target Exam'}</th>
                          <th className="py-2 pr-3">{lang === 'gu' ? 'સક્રિય પ્લાન' : 'Active Plan'}</th>
                          <th className="py-2 pr-3">UTR Ref</th>
                          <th className="py-2">{lang === 'gu' ? 'અપડેટ તારીખ' : 'Last Active'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {filteredStudents.map((s) => (
                          <tr key={s.uid}>
                            <td className="py-2.5 pr-3">
                              <div className="font-bold text-slate-900">{s.displayName}</div>
                              <div className="text-[10px] font-mono text-slate-400">
                                {s.uid.slice(0, 12)}…
                              </div>
                            </td>
                            <td className="py-2.5 pr-3 text-slate-700">{s.targetExamId}</td>
                            <td className="py-2.5 pr-3">
                              <span
                                className={`px-2 py-0.5 rounded font-bold text-[10px] uppercase ${
                                  s.activePlanId
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-stone-100 text-slate-600'
                                }`}
                              >
                                {s.activePlanId || 'free'}
                              </span>
                            </td>
                            <td className="py-2.5 pr-3 font-mono text-[11px] text-[#0F766E]">
                              {s.activePaymentId || '—'}
                            </td>
                            <td className="py-2.5 text-[11px] text-slate-500">
                              {formatDateTime(s.updatedAt || s.createdAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2B: COMPLAINT BOX */}
            {tab === 'complaints' && (
              <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(['all', 'open', 'in_progress', 'resolved'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setComplaintFilter(st)}
                        className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                          complaintFilter === st
                            ? 'bg-slate-900 text-white'
                            : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                        }`}
                      >
                        {st === 'all'
                          ? lang === 'gu'
                            ? 'બધી'
                            : 'All'
                          : st === 'open'
                            ? lang === 'gu'
                              ? 'નવી (Open)'
                              : 'Open'
                            : st === 'in_progress'
                              ? lang === 'gu'
                                ? 'પ્રક્રિયામાં'
                                : 'In Progress'
                              : lang === 'gu'
                                ? 'ઉકેલાઈ'
                                : 'Resolved'}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={lang === 'gu' ? 'નામ / UTR / સમસ્યા...' : 'Search complaints...'}
                        className="pl-8 pr-3 py-1.5 rounded-lg border border-stone-200 text-xs w-48"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={complaints.length === 0}
                      onClick={() =>
                        downloadCsv(
                          'bharatgyanpath-complaints.csv',
                          ['Date', 'Student', 'Email', 'Category', 'Ref/UTR', 'Message', 'Status', 'Admin Reply'],
                          complaints.map((c) => [
                            c.createdAt || '',
                            c.studentName,
                            c.studentEmail,
                            c.category,
                            c.referenceId,
                            c.message,
                            c.status,
                            c.adminReply || '',
                          ]),
                        )
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-bold text-slate-800 cursor-pointer disabled:opacity-40"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>CSV</span>
                    </button>
                  </div>
                </div>

                {filteredComplaints.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500">
                    {lang === 'gu'
                      ? 'હાલ કોઈ ફરિયાદ મળી નથી. વિદ્યાર્થીઓ મદદ/ફરિયાદ બોક્સમાંથી સંદેશ મોકલશે એટલે અહીં દેખાશે.'
                      : 'No complaints found right now.'}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {filteredComplaints.map((c) => {
                      const draftVal =
                        replyDrafts[c.id] !== undefined ? replyDrafts[c.id] : c.adminReply || '';
                      return (
                        <div
                          key={c.id}
                          className="rounded-xl border border-stone-200 bg-[#FAF8F4] p-3.5 space-y-2.5 text-xs"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-extrabold text-slate-900">{c.studentName}</span>
                                <span className="text-[11px] text-slate-500">{c.studentEmail}</span>
                                <span className="px-2 py-0.5 rounded bg-stone-200 text-slate-800 text-[10px] font-bold uppercase">
                                  {c.category}
                                </span>
                                {c.referenceId && (
                                  <span className="px-2 py-0.5 rounded bg-teal-100 text-[#0F766E] font-mono text-[10px] font-bold">
                                    Ref: {c.referenceId}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-400 mt-0.5">
                                {formatDateTime(c.createdAt)}
                              </p>
                            </div>
                            <span
                              className={`px-2 py-0.5 rounded font-bold text-[10px] uppercase ${
                                c.status === 'resolved'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : c.status === 'in_progress'
                                    ? 'bg-sky-100 text-sky-800'
                                    : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {c.status.replace('_', ' ')}
                            </span>
                          </div>

                          <p className="text-slate-800 leading-relaxed bg-white rounded-lg border border-stone-200/80 p-2.5">
                            {c.message}
                          </p>

                          <div className="space-y-2">
                            <textarea
                              rows={2}
                              maxLength={600}
                              value={draftVal}
                              onChange={(e) =>
                                setReplyDrafts((prev) => ({ ...prev, [c.id]: e.target.value }))
                              }
                              placeholder={
                                lang === 'gu'
                                  ? 'વિદ્યાર્થી માટે જવાબ લખો... (તેમને ફરિયાદ બોક્સમાં તરત દેખાશે)'
                                  : 'Write a reply to the student (visible in their Complaint Box)...'
                              }
                              className="w-full px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs resize-none"
                            />
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                disabled={savingComplaintId === c.id}
                                onClick={() => void handleComplaintUpdate(c, 'in_progress')}
                                className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold cursor-pointer disabled:opacity-50"
                              >
                                {lang === 'gu' ? 'પ્રક્રિયામાં + જવાબ' : 'In Progress + Save'}
                              </button>
                              <button
                                type="button"
                                disabled={savingComplaintId === c.id}
                                onClick={() => void handleComplaintUpdate(c, 'resolved')}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer inline-flex items-center gap-1 disabled:opacity-50"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>{lang === 'gu' ? 'ઉકેલાઈ ગઈ + જવાબ' : 'Mark Resolved + Save'}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2C: LIVE NOTIFICATIONS / BROADCAST MESSAGES */}
            {tab === 'announcements' && (
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-4">
                <form
                  onSubmit={handlePublishAnnouncement}
                  className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-3 text-xs h-fit"
                >
                  <div className="flex items-center gap-2 border-b border-stone-100 pb-2.5">
                    <Megaphone className="w-4 h-4 text-[#0F766E]" />
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        {lang === 'gu'
                          ? 'બધા વિદ્યાર્થીઓને લાઇવ નોટિફિકેશન મોકલો'
                          : 'Broadcast Live Notification'}
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        {lang === 'gu'
                          ? 'જે વિદ્યાર્થી વેબસાઈટ ખોલશે તેને તરત ઉપર બેનર અને બેલ આઇકનમાં આ મેસેજ દેખાશે!'
                          : 'Every student opening the site immediately sees this banner & bell alert.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label className="block space-y-1">
                      <span className="font-bold text-slate-700">
                        {lang === 'gu' ? 'પ્રકાર (Badge)' : 'Alert Type'}
                      </span>
                      <select
                        value={annKind}
                        onChange={(e) => setAnnKind(e.target.value as AnnouncementKind)}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-[#FAF8F4]"
                      >
                        <option value="update">{lang === 'gu' ? 'અપડેટ (Update)' : 'Update'}</option>
                        <option value="info">{lang === 'gu' ? 'માહિતી (Info)' : 'Info'}</option>
                        <option value="offer">{lang === 'gu' ? 'ઓફર (Offer)' : 'Offer'}</option>
                        <option value="urgent">{lang === 'gu' ? 'જરૂરી (Urgent)' : 'Urgent'}</option>
                      </select>
                    </label>

                    <label className="block space-y-1">
                      <span className="font-bold text-slate-700">
                        {lang === 'gu' ? 'કોને બતાવવું? (Access)' : 'Visibility'}
                      </span>
                      <select
                        aria-label="Notification visibility"
                        value={annAccessTier}
                        onChange={(e) => setAnnAccessTier(normalizeAccessTier(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-[#FAF8F4] font-bold"
                      >
                        {ACCESS_TIER_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {lang === 'gu' ? opt.labelGu : opt.labelEn}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block space-y-1">
                    <span className="font-bold text-slate-700">
                      {lang === 'gu' ? 'શીર્ષક (Title)' : 'Title'}
                    </span>
                    <input
                      type="text"
                      maxLength={100}
                      value={annTitle}
                      onChange={(e) => setAnnTitle(e.target.value)}
                      placeholder={
                        lang === 'gu'
                          ? 'ઉદા. આજે નવા ડિસેમ્બર કરંટ અફેર્સ અપડેટ!'
                          : 'e.g. New December Current Affairs Live!'
                      }
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-[#FAF8F4]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-bold text-slate-700">
                      {lang === 'gu' ? 'સંદેશ (Message)' : 'Message'}
                    </span>
                    <textarea
                      rows={4}
                      maxLength={500}
                      value={annMessage}
                      onChange={(e) => setAnnMessage(e.target.value)}
                      placeholder={
                        lang === 'gu'
                          ? 'વિદ્યાર્થીઓને જે મેસેજ આપવો હોય તે લખો...'
                          : 'Write the announcement students should see...'
                      }
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-[#FAF8F4] resize-none"
                    />
                  </label>

                  <AdminThumbnailPicker
                    lang={lang}
                    value={annThumbnail}
                    onChange={setAnnThumbnail}
                    customAttachmentTypes={studioOptions.customAttachmentTypes}
                    attachments={annAttachments}
                    headingGu="નોટિફિકેશન થમ્બનેલ (કોઈ પણ ઇમેજ / PDF / PPT / અન્ય — વૈકલ્પિક)"
                    headingEn="Notification Thumbnail (Any Image / PDF / PPT / Other — Optional)"
                  />

                  <AdminAttachmentsPanel
                    lang={lang}
                    items={annAttachments}
                    onChange={setAnnAttachments}
                    customAttachmentTypes={studioOptions.customAttachmentTypes}
                  />

                  <button
                    type="submit"
                    disabled={publishingAnn}
                    className="w-full py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {publishingAnn ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {lang === 'gu' ? 'તરત જ મોકલો (Publish Live)' : 'Publish Live Notification'}
                    </span>
                  </button>
                </form>

                <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-3 text-xs">
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {lang === 'gu'
                      ? `મોકલેલ નોટિફિકેશન (${announcements.length})`
                      : `Sent Notifications (${announcements.length})`}
                  </h3>
                  {announcements.length === 0 ? (
                    <p className="py-8 text-center text-slate-500">
                      {lang === 'gu'
                        ? 'હજી સુધી કોઈ નોટિફિકેશન મોકલ્યું નથી.'
                        : 'No announcements sent yet.'}
                    </p>
                  ) : (
                    <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                      {announcements.map((item) => (
                        <div
                          key={item.id}
                          className={`rounded-xl border p-3 space-y-1.5 ${
                            item.active
                              ? 'border-teal-200 bg-teal-50/40'
                              : 'border-stone-200 bg-stone-50 opacity-75'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-extrabold text-slate-900 truncate">
                                  {item.title}
                                </span>
                                <span className="px-1.5 py-0.5 rounded bg-white border border-stone-200 text-[9px] font-bold uppercase">
                                  {item.kind}
                                </span>
                                <span className="px-1.5 py-0.5 rounded bg-teal-50 border border-teal-200 text-[#0F766E] text-[9px] font-bold">
                                  {(() => {
                                    const tier = item.accessTier ?? 'both';
                                    const opt = ACCESS_TIER_OPTIONS.find((o) => o.value === tier);
                                    return opt ? (lang === 'gu' ? opt.labelGu : opt.labelEn) : tier;
                                  })()}
                                </span>
                              </div>
                              <p className="text-[10px] text-slate-400">
                                {formatDateTime(item.createdAt)} ·{' '}
                                {item.active ? (lang === 'gu' ? 'લાઇવ' : 'Live') : lang === 'gu' ? 'છુપાવેલ' : 'Hidden'}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                disabled={busyAnnId === item.id}
                                aria-label={item.active ? 'Hide notification' : 'Show notification'}
                                onClick={() => void handleToggleAnnouncement(item)}
                                className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-slate-700 cursor-pointer"
                              >
                                {item.active ? (
                                  <EyeOff className="w-3.5 h-3.5" />
                                ) : (
                                  <Eye className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                disabled={busyAnnId === item.id}
                                aria-label="Delete notification"
                                onClick={() => void handleDeleteAnnouncement(item.id)}
                                className="p-1.5 rounded-lg bg-white border border-rose-200 hover:bg-rose-50 text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            {item.thumbnailUrl && (
                              <ContentThumbnailCard
                                thumbnail={{
                                  id: `ann_t_${item.id}`,
                                  kind: item.thumbnailKind || 'image',
                                  url: item.thumbnailUrl,
                                  title: item.thumbnailLabel || item.title,
                                }}
                                lang={lang}
                                size="sm"
                                clickable
                              />
                            )}
                            <p className="text-slate-700 leading-relaxed whitespace-pre-line flex-1 min-w-0">
                              {item.message}
                            </p>
                          </div>
                          {item.attachments && item.attachments.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {item.attachments.map((att) => (
                                <a
                                  key={att.id}
                                  href={getAttachmentOpenUrl(att)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-teal-200 text-[#0F766E] text-[10px] font-bold hover:bg-teal-50"
                                >
                                  <ExternalLink className="w-2.5 h-2.5" />
                                  <span className="truncate max-w-[160px]">
                                    {att.title || att.kind.toUpperCase()}
                                  </span>
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: FEEDBACK */}
            {tab === 'feedback' && (
              <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {lang === 'gu' ? 'વિદ્યાર્થી પ્રતિસાદ / સંદેશા' : 'Student Feedback Messages'}
                </h3>
                {feedbacks.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500">
                    {lang === 'gu' ? 'હજી કોઈ પ્રતિસાદ સંદેશ નથી.' : 'No feedback messages yet.'}
                  </p>
                ) : (
                  <div className="divide-y divide-stone-100 text-xs">
                    {feedbacks.map((fb) => (
                      <div key={fb.id} className="py-3 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-900">{fb.senderName}</span>
                          <span className="text-[11px] text-slate-400">
                            {formatDateTime(fb.createdAt)}
                          </span>
                        </div>
                        <p className="text-slate-700 leading-relaxed">{fb.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: PAYMENT SETTINGS (NO QR, NO PERSONAL NAME) */}
            {tab === 'payments' && (
              <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4">
                <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                  <Settings className="w-4 h-4 text-[#0F766E]" />
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {lang === 'gu'
                        ? 'ડાયરેક્ટ UPI & SBI બેંક સેટિંગ્સ (QR વગર)'
                        : 'Direct UPI & SBI Bank Settings (No QR)'}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {lang === 'gu'
                        ? 'વિદ્યાર્થીઓને ફક્ત UPI ID, બેંક નામ, એકાઉન્ટ નંબર અને IFSC દેખાશે — QR કોડ કે વ્યક્તિગત નામ નહીં.'
                        : 'Students see only your UPI ID, bank name, account number, and IFSC — no QR image and no personal holder name.'}
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={handleSaveSettings}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs"
                >
                  <label className="space-y-1">
                    <span className="font-bold text-slate-700">UPI ID</span>
                    <input
                      type="text"
                      maxLength={100}
                      value={settingsDraft.upiId}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, upiId: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-bold text-slate-700">Bank Name</span>
                    <input
                      type="text"
                      maxLength={100}
                      value={settingsDraft.bankName}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, bankName: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-stone-200"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-bold text-slate-700">Account Number</span>
                    <input
                      type="text"
                      maxLength={40}
                      value={settingsDraft.accountNumberMasked}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, accountNumberMasked: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 font-mono"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-bold text-slate-700">IFSC Code (11 characters)</span>
                    <input
                      type="text"
                      maxLength={20}
                      value={settingsDraft.ifscCode}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, ifscCode: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 font-mono uppercase"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-bold text-slate-700">WhatsApp Support (Optional)</span>
                    <input
                      type="text"
                      maxLength={24}
                      value={settingsDraft.whatsappSupport}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, whatsappSupport: e.target.value })
                      }
                      placeholder="Optional"
                      className="w-full px-3 py-2 rounded-xl border border-stone-200"
                    />
                  </label>
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-bold text-slate-700">Student Payment Instruction</span>
                    <input
                      type="text"
                      maxLength={240}
                      value={settingsDraft.qrNote}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, qrNote: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200"
                    />
                  </label>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={savingSettings}
                      className="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white font-bold cursor-pointer inline-flex items-center gap-2 disabled:opacity-60"
                    >
                      {savingSettings && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>{lang === 'gu' ? 'વિગતો સેવ કરો' : 'Save Payment Settings'}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB 5: ADMIN & WEBSITE MANAGEMENT GUIDE */}
            {tab === 'guide' && (
              <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4 text-xs text-slate-700 leading-relaxed">
                <h3 className="text-base font-extrabold text-slate-900">
                  {lang === 'gu'
                    ? 'BharatGyanPath કેવી રીતે મેનેજ કરવું? (સંપૂર્ણ ગાઇડ)'
                    : 'How to Manage BharatGyanPath'}
                </h3>
                <ol className="space-y-3 list-decimal list-inside">
                  <li>
                    <span className="font-bold text-slate-900">એડમિન લોગિન:</span> ઉપર જમણી બાજુ{' '}
                    <span className="font-bold">સાઇન ઇન</span> પર ક્લિક કરીને{' '}
                    <span className="font-mono font-bold text-[#0F766E]">{ADMIN_EMAIL}</span> વડે
                    Google લોગિન કરો. લોગિન થતાં જ ઉપરના હેડરમાં{' '}
                    <span className="font-bold">એડમિન</span> બટન દેખાશે.
                  </li>
                  <li>
                    <span className="font-bold text-slate-900">પેમેન્ટ વેરિફિકેશન:</span> વિદ્યાર્થી
                    UPI (`7573058063@upi`) અથવા SBI એકાઉન્ટ (`34611943086` / `SBIN0013450`) પર
                    રકમ મોકલીને 12-અંકનો UTR નંબર સબમિટ કરશે. તમારા SBI YONO / સ્ટેટમેન્ટમાં UTR
                    ચકાસીને <span className="font-bold text-emerald-700">Approve</span> દબાવશો
                    એટલે તે વિદ્યાર્થીનો પ્લાન તરત અનલૉક થઈ જશે!
                  </li>
                  <li>
                    <span className="font-bold text-slate-900">વિદ્યાર્થી ડેટા & CSV:</span>{' '}
                    <span className="font-bold">ઓર્ડર</span> અને{' '}
                    <span className="font-bold">વિદ્યાર્થી</span> ટેબમાંથી તમે કુલ ઓર્ડર, આવક,
                    સક્રિય પ્લાન અને Excel માટે CSV ડાઉનલોડ કરી શકો છો.
                  </li>
                  <li>
                    <span className="font-bold text-slate-900">ફરિયાદ બોક્સ & જવાબ:</span> વિદ્યાર્થી
                    વેબસાઈટના <span className="font-bold">મદદ / ફરિયાદ</span> બટનથી ફરિયાદ મોકલે છે.
                    તમે <span className="font-bold">ફરિયાદ બોક્સ</span> ટેબમાંથી તેનો જવાબ લખીને{' '}
                    <span className="font-bold text-emerald-700">Resolved</span> કરી શકો છો.
                  </li>
                  <li>
                    <span className="font-bold text-slate-900">લાઇવ નોટિફિકેશન:</span>{' '}
                    <span className="font-bold">નોટિફિકેશન</span> ટેબમાં મેસેજ પબ્લિશ કરતાં જ
                    વેબસાઈટ ખોલનાર દરેક વિદ્યાર્થીને ઉપર બેનર અને બેલ આઇકનમાં તે મેસેજ તરત દેખાશે!
                  </li>
                  <li>
                    <span className="font-bold text-slate-900">GCERT & કન્ટેન્ટ CMS:</span> ધોરણ 6–12
                    ના નવા પ્રકરણો, MCQs અને નોટ્સ ઉમેરવા ઉપરના{' '}
                    <span className="font-bold">GCERT CMS ખોલો</span> બટનનો ઉપયોગ કરો.
                  </li>
                </ol>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
