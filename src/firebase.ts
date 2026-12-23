import { initializeApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import {
  AccessTier,
  AdminAnnouncement,
  AdminFeedbackRow,
  AdminStudentRow,
  AnnouncementKind,
  Article,
  AttachmentKind,
  CbrtCategory,
  CbrtExamConfig,
  CbrtExamStats,
  CbrtGender,
  CbrtHorizontalCategory,
  CbrtSubmission,
  CompetitiveNode,
  ComplaintCategory,
  ContentAttachment,
  CustomArticleRecord,
  CustomGcertRecord,
  HomePromoAd,
  MerchantPaymentSettings,
  PaymentOrder,
  QuizAttempt,
  StudentComplaint,
  StudentProfile,
  StudioDropdownOptions,
} from './types/portal';
import {
  applySubmissionToStats,
  createEmptyExamStats,
  DEFAULT_CBRT_EXAMS,
  sanitizeCbrtExamConfig,
  sanitizeCbrtExamStats,
  sanitizeHomePromoAd,
} from './utils/rankEngine';
import type { BoardChapter, BoardStandard, BoardStream } from './types/gshseb';
import {
  EMPTY_STUDIO_OPTIONS,
  normalizeAttachmentUrl,
  normalizeSubjectIdForStorage,
  normalizeTopicIdForStorage,
  parseAnnouncementAttachments,
  sanitizeStudioOptions,
  sanitizeThumbnail,
  serializeAnnouncementAttachments,
} from './utils/attachmentUtils';
import { normalizeAccessTier } from './utils/entitlementUtils';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export const ADMIN_EMAIL = 'bharatgyanpath88@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined') {
  void testConnection();
}

export function isAdminEmail(email?: string | null): boolean {
  return Boolean(email && email.toLowerCase() === ADMIN_EMAIL);
}

const VALID_PLAN_IDS = new Set([
  '',
  'starter',
  'smart',
  'premium',
  'ultimate',
  'gcert_std_6',
  'gcert_std_7',
  'gcert_std_8',
  'gcert_std_9',
  'gcert_std_10',
  'gcert_std_11',
  'gcert_std_12',
  'gcert_all_6_12',
]);

function sanitizeDocId(id: string): string {
  const cleaned = id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  return cleaned || `id_${Date.now()}`;
}

export async function signInWithGooglePopup(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signUpWithEmailPassword(
  fullName: string,
  email: string,
  password: string,
): Promise<{ user: User; verificationSent: boolean }> {
  const cleanEmail = email.trim().toLowerCase();
  const cleanName = fullName.trim().slice(0, 80);
  const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  if (cleanName) {
    try {
      await updateProfile(credential.user, { displayName: cleanName });
    } catch {
      // Non-fatal if displayName update fails
    }
  }
  let verificationSent = false;
  try {
    await sendEmailVerification(credential.user);
    verificationSent = true;
  } catch {
    verificationSent = false;
  }
  return { user: credential.user, verificationSent };
}

export async function signInWithEmailPassword(email: string, password: string): Promise<User> {
  const cleanEmail = email.trim().toLowerCase();
  const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
  return credential.user;
}

export async function sendPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email.trim().toLowerCase());
}

export async function resendVerificationEmail(user: User): Promise<void> {
  await sendEmailVerification(user);
}

export async function refreshCurrentUser(user: User): Promise<User | null> {
  await user.reload();
  return auth.currentUser;
}

export async function signOutFirebase(): Promise<void> {
  await signOut(auth);
}

export async function ensureUserAccountDoc(
  user: User,
  fallbackExamId = 'GPSC_CLASS_1_2',
  fallbackPlanId: string | null = null,
): Promise<StudentProfile> {
  const userPath = `users/${user.uid}`;
  const privatePath = `users/${user.uid}/private/info`;
  const userRef = doc(db, 'users', user.uid);
  const safeName = (user.displayName || user.email?.split('@')[0] || 'Student').trim().slice(0, 80);
  const safeExam = /^[A-Z0-9_]{2,40}$/.test(fallbackExamId) ? fallbackExamId : 'GPSC_CLASS_1_2';
  const safePlan = fallbackPlanId && VALID_PLAN_IDS.has(fallbackPlanId) ? fallbackPlanId : '';

  let existingSnap;
  try {
    existingSnap = await getDoc(userRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, userPath);
  }

  if (existingSnap.exists()) {
    const data = existingSnap.data();
    return {
      name: typeof data.displayName === 'string' && data.displayName ? data.displayName : safeName,
      targetExamId:
        typeof data.targetExamId === 'string' && data.targetExamId ? data.targetExamId : safeExam,
      activePlanId:
        typeof data.activePlanId === 'string' && data.activePlanId ? data.activePlanId : null,
    };
  }

  try {
    await setDoc(userRef, {
      uid: user.uid,
      displayName: safeName,
      targetExamId: safeExam,
      activePlanId: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, userPath);
  }

  if (user.email) {
    try {
      await setDoc(doc(db, 'users', user.uid, 'private', 'info'), {
        uid: user.uid,
        email: user.email.slice(0, 160),
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, privatePath);
    }
  }

  return {
    name: safeName,
    targetExamId: safeExam,
    activePlanId: safePlan || null,
  };
}

export async function updateCloudUserProfile(
  uid: string,
  updates: {
    displayName?: string;
    targetExamId?: string;
    activePlanId?: string | null;
    activePaymentId?: string;
  },
): Promise<void> {
  const userPath = `users/${uid}`;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (typeof updates.displayName === 'string') {
    const trimmed = updates.displayName.trim().slice(0, 80);
    if (trimmed) payload.displayName = trimmed;
  }
  if (typeof updates.targetExamId === 'string' && /^[A-Z0-9_]{2,40}$/.test(updates.targetExamId)) {
    payload.targetExamId = updates.targetExamId;
  }
  if (updates.activePlanId !== undefined) {
    const normalized = updates.activePlanId ?? '';
    if (VALID_PLAN_IDS.has(normalized)) {
      payload.activePlanId = normalized;
    }
  }
  if (typeof updates.activePaymentId === 'string' && updates.activePaymentId.trim()) {
    payload.activePaymentId = updates.activePaymentId.trim().slice(0, 100);
  }

  try {
    await updateDoc(doc(db, 'users', uid), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, userPath);
  }
}

export async function loadCloudUserState(uid: string): Promise<{
  savedIds: string[];
  attempts: QuizAttempt[];
}> {
  const bookmarksPath = `users/${uid}/bookmarks`;
  const attemptsPath = `users/${uid}/attempts`;

  let savedIds: string[] = [];
  let attempts: QuizAttempt[] = [];

  try {
    const bQuery = query(collection(db, 'users', uid, 'bookmarks'), where('uid', '==', uid), limit(100));
    const bSnap = await getDocs(bQuery);
    savedIds = bSnap.docs
      .map((d) => String(d.data()?.articleId || d.id))
      .filter((id) => id.length > 0);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, bookmarksPath);
  }

  try {
    const aQuery = query(collection(db, 'users', uid, 'attempts'), where('uid', '==', uid), limit(20));
    const aSnap = await getDocs(aQuery);
    attempts = aSnap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || 'Quiz'),
          dateIso: String(data.dateIso || new Date().toISOString()),
          total: Number(data.total || 1),
          correct: Number(data.correct || 0),
          accuracy: Number(data.accuracy || 0),
          mode: data.mode === 'custom' ? 'custom' : 'daily',
        } as QuizAttempt;
      })
      .sort((a, b) => b.dateIso.localeCompare(a.dateIso));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, attemptsPath);
  }

  return { savedIds, attempts };
}

export async function saveCloudBookmark(uid: string, articleId: string): Promise<void> {
  const safeId = sanitizeDocId(articleId);
  const path = `users/${uid}/bookmarks/${safeId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'bookmarks', safeId), {
      uid,
      articleId: safeId,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function removeCloudBookmark(uid: string, articleId: string): Promise<void> {
  const safeId = sanitizeDocId(articleId);
  const path = `users/${uid}/bookmarks/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'bookmarks', safeId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function saveCloudAttempt(uid: string, attempt: QuizAttempt): Promise<void> {
  const safeId = sanitizeDocId(attempt.id);
  const path = `users/${uid}/attempts/${safeId}`;
  const safeTotal = Math.max(1, Math.min(200, Math.round(attempt.total)));
  const safeCorrect = Math.max(0, Math.min(safeTotal, Math.round(attempt.correct)));
  const safeAccuracy = Math.max(0, Math.min(100, Math.round(attempt.accuracy)));

  try {
    await setDoc(doc(db, 'users', uid, 'attempts', safeId), {
      uid,
      title: (attempt.title || 'Practice Quiz').slice(0, 140),
      dateIso: (attempt.dateIso || new Date().toISOString()).slice(0, 40),
      total: safeTotal,
      correct: safeCorrect,
      accuracy: safeAccuracy,
      mode: attempt.mode === 'custom' ? 'custom' : 'daily',
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function loadArchivedDailyDigests(): Promise<Article[]> {
  const path = 'daily_digests';
  try {
    const q = query(collection(db, path), limit(14));
    const snap = await getDocs(q);
    const docs = snap.docs
      .map((d) => d.data())
      .sort((a, b) => String(b.digestDate || '').localeCompare(String(a.digestDate || '')));
    const collected: Article[] = [];
    for (const d of docs) {
      if (Array.isArray(d.articles)) {
        for (const art of d.articles) {
          if (art && typeof art.id === 'string' && art.title?.gu && art.title?.en) {
            collected.push(art as Article);
          }
        }
      }
    }
    return collected;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function syncDailyDigestToCloud(
  uid: string,
  digestDate: string,
  articles: Article[],
): Promise<void> {
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(digestDate) || articles.length === 0) {
    return;
  }
  const path = `daily_digests/${digestDate}`;
  const docRef = doc(db, 'daily_digests', digestDate);
  const boundedArticles = articles.slice(0, 5);

  let existingSnap;
  try {
    existingSnap = await getDoc(docRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }

  if (existingSnap.exists()) {
    try {
      await updateDoc(docRef, {
        authorUid: uid,
        articles: boundedArticles,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  } else {
    try {
      await setDoc(docRef, {
        digestDate,
        authorUid: uid,
        articles: boundedArticles,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  }
}

export async function submitCloudFeedback(
  uid: string,
  senderName: string,
  message: string,
): Promise<void> {
  const docId = sanitizeDocId(`fb_${Date.now()}_${uid.slice(0, 8)}`);
  const path = `feedback/${docId}`;
  const cleanName = (senderName.trim() || 'Student').slice(0, 80);
  const cleanMsg = message.trim().slice(0, 1000);
  if (!cleanMsg) return;

  try {
    await setDoc(doc(db, 'feedback', docId), {
      uid,
      senderName: cleanName,
      message: cleanMsg,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export const DEFAULT_MERCHANT_PAYMENT_SETTINGS: MerchantPaymentSettings = {
  upiId: '7573058063@upi',
  accountHolderName: 'BharatGyanPath',
  bankName: 'State Bank of India (SBI)',
  accountNumberMasked: '34611943086',
  ifscCode: 'SBIN0013450',
  qrNote:
    'ઉપર આપેલ UPI ID અથવા SBI બેંક ખાતામાં પેમેન્ટ કરીને Google થી સાઇન ઇન કરો અને 12-અંકનો UTR / Reference નંબર સબમિટ કરો.',
  whatsappSupport: '',
};

export const EMPTY_PAYMENT_SETTINGS: MerchantPaymentSettings = DEFAULT_MERCHANT_PAYMENT_SETTINGS;

export async function loadMerchantPaymentSettings(): Promise<MerchantPaymentSettings> {
  try {
    const snap = await getDoc(doc(db, 'app_settings', 'payment'));
    if (!snap.exists()) return DEFAULT_MERCHANT_PAYMENT_SETTINGS;
    const d = snap.data();
    const remoteUpi = String(d.upiId || '').trim().slice(0, 100);
    if (!remoteUpi) return DEFAULT_MERCHANT_PAYMENT_SETTINGS;
    return {
      upiId: remoteUpi,
      accountHolderName: String(d.accountHolderName || 'BharatGyanPath').slice(0, 100),
      bankName: String(d.bankName || '').slice(0, 100),
      accountNumberMasked: String(d.accountNumberMasked || '').slice(0, 40),
      ifscCode: String(d.ifscCode || '').slice(0, 20),
      qrNote: String(d.qrNote || DEFAULT_MERCHANT_PAYMENT_SETTINGS.qrNote).slice(0, 240),
      whatsappSupport: String(d.whatsappSupport || '').slice(0, 24),
    };
  } catch {
    return DEFAULT_MERCHANT_PAYMENT_SETTINGS;
  }
}

export async function saveMerchantPaymentSettings(
  settings: MerchantPaymentSettings,
): Promise<void> {
  const path = 'app_settings/payment';
  try {
    await setDoc(doc(db, 'app_settings', 'payment'), {
      upiId: settings.upiId.trim().slice(0, 100),
      accountHolderName: (settings.accountHolderName.trim() || 'BharatGyanPath').slice(0, 100),
      bankName: settings.bankName.trim().slice(0, 100),
      accountNumberMasked: settings.accountNumberMasked.trim().slice(0, 40),
      ifscCode: settings.ifscCode.trim().toUpperCase().slice(0, 20),
      qrNote: settings.qrNote.trim().slice(0, 240),
      whatsappSupport: settings.whatsappSupport.trim().slice(0, 24),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

const STUDIO_OPTIONS_CACHE_KEY = 'bgp_studio_options_v1';

export async function loadStudioOptions(): Promise<StudioDropdownOptions> {
  try {
    const snap = await getDoc(doc(db, 'app_settings', 'studio_options'));
    if (snap.exists() && typeof snap.data()?.optionsJson === 'string') {
      const parsed = JSON.parse(snap.data().optionsJson) as unknown;
      const sanitized = sanitizeStudioOptions(parsed);
      try {
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(STUDIO_OPTIONS_CACHE_KEY, JSON.stringify(sanitized));
        }
      } catch {
        // Ignore storage errors
      }
      return sanitized;
    }
  } catch {
    // Fall back to local cache gracefully
  }
  try {
    if (typeof window !== 'undefined') {
      const cached = window.localStorage.getItem(STUDIO_OPTIONS_CACHE_KEY);
      if (cached) return sanitizeStudioOptions(JSON.parse(cached));
    }
  } catch {
    // Ignore storage errors
  }
  return EMPTY_STUDIO_OPTIONS;
}

export async function saveStudioOptions(
  options: StudioDropdownOptions,
): Promise<StudioDropdownOptions> {
  const sanitized = sanitizeStudioOptions(options);
  const optionsJson = JSON.stringify(sanitized);
  if (optionsJson.length > 15000) {
    throw new Error('કસ્ટમ ઓપ્શન લિસ્ટ ખૂબ મોટું છે (15,000 અક્ષરની મર્યાદા).');
  }
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STUDIO_OPTIONS_CACHE_KEY, optionsJson);
    }
  } catch {
    // Ignore storage errors
  }
  const path = 'app_settings/studio_options';
  try {
    await setDoc(doc(db, 'app_settings', 'studio_options'), {
      optionsJson,
      updatedAt: serverTimestamp(),
    });
    return sanitized;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function submitPaymentOrder(input: {
  uid: string;
  studentName: string;
  studentEmail: string;
  planId: string;
  planName: string;
  amountInr: number;
  utrRef: string;
  note: string;
}): Promise<string> {
  const cleanUtr = input.utrRef.replace(/[^a-zA-Z0-9]/g, '').slice(0, 22);
  if (cleanUtr.length < 8) {
    throw new Error('Please enter a valid 8–22 character UTR / Transaction Reference ID.');
  }
  if (!VALID_PLAN_IDS.has(input.planId) || !input.planId) {
    throw new Error('Invalid plan selected.');
  }
  const safeAmount = Math.max(49, Math.min(599, Math.round(input.amountInr)));
  const orderId = sanitizeDocId(`pay_${Date.now()}_${input.uid.slice(0, 6)}`);
  const path = `payment_orders/${orderId}`;
  try {
    await setDoc(doc(db, 'payment_orders', orderId), {
      uid: input.uid,
      studentName: (input.studentName.trim() || 'Student').slice(0, 80),
      studentEmail: (input.studentEmail.trim() || 'student@bharatgyanpath.in').slice(0, 160),
      planId: input.planId,
      planName: input.planName.trim().slice(0, 80),
      amountInr: safeAmount,
      utrRef: cleanUtr,
      note: input.note.trim().slice(0, 240),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return orderId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

function mapOrderDoc(id: string, d: Record<string, unknown>): PaymentOrder {
  return {
    id,
    uid: String(d.uid || ''),
    studentName: String(d.studentName || ''),
    studentEmail: String(d.studentEmail || ''),
    planId: String(d.planId || ''),
    planName: String(d.planName || ''),
    amountInr: Number(d.amountInr || 0),
    utrRef: String(d.utrRef || ''),
    note: String(d.note || ''),
    status: d.status === 'approved' ? 'approved' : d.status === 'rejected' ? 'rejected' : 'pending',
    adminNote: typeof d.adminNote === 'string' ? d.adminNote : undefined,
    createdAt:
      d.createdAt && typeof (d.createdAt as { toDate?: () => Date }).toDate === 'function'
        ? (d.createdAt as { toDate: () => Date }).toDate().toISOString()
        : undefined,
  };
}

export async function loadMyPaymentOrders(uid: string): Promise<PaymentOrder[]> {
  const path = 'payment_orders';
  try {
    const q = query(collection(db, path), where('uid', '==', uid), limit(20));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapOrderDoc(d.id, d.data()))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function loadAllPaymentOrdersForAdmin(): Promise<PaymentOrder[]> {
  const path = 'payment_orders';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapOrderDoc(d.id, d.data()))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function reviewPaymentOrder(
  order: PaymentOrder,
  decision: 'approved' | 'rejected',
  adminNote: string,
): Promise<void> {
  const orderPath = `payment_orders/${order.id}`;
  try {
    await updateDoc(doc(db, 'payment_orders', order.id), {
      status: decision,
      adminNote: adminNote.trim().slice(0, 240),
      updatedAt: serverTimestamp(),
    });
    if (decision === 'approved') {
      await updateDoc(doc(db, 'users', order.uid), {
        activePlanId: order.planId,
        activePaymentId: order.utrRef,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, orderPath);
  }
}

function toIsoMaybe(value: unknown): string | undefined {
  if (value && typeof (value as { toDate?: () => Date }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

export async function loadAllStudentsForAdmin(): Promise<AdminStudentRow[]> {
  const path = 'users';
  try {
    const q = query(collection(db, path), limit(150));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          uid: String(data.uid || d.id),
          displayName: String(data.displayName || 'Student'),
          targetExamId: String(data.targetExamId || 'GPSC_CLASS_1_2'),
          activePlanId: String(data.activePlanId || ''),
          activePaymentId: typeof data.activePaymentId === 'string' ? data.activePaymentId : undefined,
          createdAt: toIsoMaybe(data.createdAt),
          updatedAt: toIsoMaybe(data.updatedAt),
        } as AdminStudentRow;
      })
      .sort((a, b) => (b.updatedAt || b.createdAt || '').localeCompare(a.updatedAt || a.createdAt || ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function loadAllFeedbackForAdmin(): Promise<AdminFeedbackRow[]> {
  const path = 'feedback';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          uid: String(data.uid || ''),
          senderName: String(data.senderName || 'Student'),
          message: String(data.message || ''),
          createdAt: toIsoMaybe(data.createdAt),
        } as AdminFeedbackRow;
      })
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

const VALID_ANNOUNCEMENT_KINDS = new Set<AnnouncementKind>(['info', 'update', 'offer', 'urgent']);
const VALID_COMPLAINT_CATEGORIES = new Set<ComplaintCategory>([
  'payment',
  'activation',
  'login',
  'gcert',
  'current_affairs',
  'other',
]);

const VALID_THUMB_KINDS = new Set<AttachmentKind>(['image', 'pdf', 'ppt', 'other', 'not_selected']);

function mapAnnouncementDoc(id: string, d: Record<string, unknown>): AdminAnnouncement {
  const rawKind = String(d.kind || 'info') as AnnouncementKind;
  const rawThumbUrl = typeof d.thumbnailUrl === 'string' ? normalizeAttachmentUrl(d.thumbnailUrl) : '';
  const rawThumbKind = typeof d.thumbnailKind === 'string' ? (d.thumbnailKind as AttachmentKind) : undefined;
  const safeThumbKind = rawThumbKind && VALID_THUMB_KINDS.has(rawThumbKind) ? rawThumbKind : undefined;
  const attachments = parseAnnouncementAttachments(d.attachmentsJson);
  return {
    id,
    title: String(d.title || ''),
    message: String(d.message || ''),
    kind: VALID_ANNOUNCEMENT_KINDS.has(rawKind) ? rawKind : 'info',
    active: Boolean(d.active),
    ...(rawThumbUrl ? { thumbnailUrl: rawThumbUrl } : {}),
    ...(safeThumbKind ? { thumbnailKind: safeThumbKind } : {}),
    ...(typeof d.thumbnailLabel === 'string' && d.thumbnailLabel.trim()
      ? { thumbnailLabel: d.thumbnailLabel.trim().slice(0, 100) }
      : {}),
    ...(d.accessTier === 'admin' || d.accessTier === 'both' || d.accessTier === 'free' || d.accessTier === 'locked'
      ? { accessTier: d.accessTier }
      : { accessTier: 'both' as const }),
    ...(attachments.length > 0 ? { attachments } : {}),
    createdAt: toIsoMaybe(d.createdAt),
  };
}

export async function loadAnnouncements(activeOnly = false): Promise<AdminAnnouncement[]> {
  const path = 'announcements';
  try {
    const q = activeOnly
      ? query(collection(db, path), where('active', '==', true), limit(20))
      : query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapAnnouncementDoc(d.id, d.data()))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function createAnnouncement(input: {
  title: string;
  message: string;
  kind: AnnouncementKind;
  active?: boolean;
  accessTier?: AccessTier;
  thumbnail?: ContentAttachment;
  attachments?: ContentAttachment[];
}): Promise<string> {
  const cleanTitle = input.title.trim().slice(0, 100);
  const cleanMsg = input.message.trim().slice(0, 500);
  if (!cleanTitle || !cleanMsg) {
    throw new Error('Title and message are required.');
  }
  const safeKind: AnnouncementKind = VALID_ANNOUNCEMENT_KINDS.has(input.kind) ? input.kind : 'info';
  const docId = sanitizeDocId(`ann_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `announcements/${docId}`;
  const cleanThumb = sanitizeThumbnail(input.thumbnail);
  const attachmentsJson = input.attachments ? serializeAnnouncementAttachments(input.attachments) : '';
  const payload: Record<string, unknown> = {
    title: cleanTitle,
    message: cleanMsg,
    kind: safeKind,
    active: input.active ?? true,
    accessTier: input.accessTier ? normalizeAccessTier(input.accessTier) : 'both',
    createdAt: serverTimestamp(),
  };
  if (cleanThumb) {
    payload.thumbnailUrl = cleanThumb.url.slice(0, 1000);
    payload.thumbnailKind = cleanThumb.kind;
    if (cleanThumb.title) {
      payload.thumbnailLabel = cleanThumb.title.slice(0, 100);
    }
  }
  if (attachmentsJson) {
    payload.attachmentsJson = attachmentsJson;
  }
  try {
    await setDoc(doc(db, 'announcements', docId), payload);
    return docId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function toggleAnnouncementActive(id: string, active: boolean): Promise<void> {
  const path = `announcements/${id}`;
  try {
    await updateDoc(doc(db, 'announcements', id), { active });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteAnnouncement(id: string): Promise<void> {
  const path = `announcements/${id}`;
  try {
    await deleteDoc(doc(db, 'announcements', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

function mapComplaintDoc(id: string, d: Record<string, unknown>): StudentComplaint {
  const rawCategory = String(d.category || 'other') as ComplaintCategory;
  const rawStatus = String(d.status || 'open');
  return {
    id,
    uid: String(d.uid || ''),
    studentName: String(d.studentName || 'Student'),
    studentEmail: String(d.studentEmail || ''),
    category: VALID_COMPLAINT_CATEGORIES.has(rawCategory) ? rawCategory : 'other',
    referenceId: String(d.referenceId || ''),
    message: String(d.message || ''),
    status: rawStatus === 'resolved' ? 'resolved' : rawStatus === 'in_progress' ? 'in_progress' : 'open',
    adminReply: typeof d.adminReply === 'string' && d.adminReply ? d.adminReply : undefined,
    createdAt: toIsoMaybe(d.createdAt),
    updatedAt: toIsoMaybe(d.updatedAt),
  };
}

export async function submitStudentComplaint(input: {
  uid: string;
  studentName: string;
  studentEmail: string;
  category: ComplaintCategory;
  referenceId?: string;
  message: string;
}): Promise<string> {
  const cleanMsg = input.message.trim().slice(0, 1000);
  if (!cleanMsg) {
    throw new Error('Please describe your issue or complaint.');
  }
  const safeCategory: ComplaintCategory = VALID_COMPLAINT_CATEGORIES.has(input.category)
    ? input.category
    : 'other';
  const docId = sanitizeDocId(`cmp_${Date.now()}_${input.uid.slice(0, 6)}`);
  const path = `complaints/${docId}`;
  try {
    await setDoc(doc(db, 'complaints', docId), {
      uid: input.uid,
      studentName: (input.studentName.trim() || 'Student').slice(0, 80),
      studentEmail: (input.studentEmail.trim() || 'student@bharatgyanpath.in').slice(0, 160),
      category: safeCategory,
      referenceId: (input.referenceId || '').trim().slice(0, 60),
      message: cleanMsg,
      status: 'open',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function loadMyComplaints(uid: string): Promise<StudentComplaint[]> {
  const path = 'complaints';
  try {
    const q = query(collection(db, path), where('uid', '==', uid), limit(30));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapComplaintDoc(d.id, d.data()))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function loadAllComplaintsForAdmin(): Promise<StudentComplaint[]> {
  const path = 'complaints';
  try {
    const q = query(collection(db, path), limit(150));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapComplaintDoc(d.id, d.data()))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function replyToComplaint(
  id: string,
  status: 'open' | 'in_progress' | 'resolved',
  adminReply: string,
): Promise<void> {
  const path = `complaints/${id}`;
  try {
    await updateDoc(doc(db, 'complaints', id), {
      status,
      adminReply: adminReply.trim().slice(0, 600),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function loadCustomArticles(publishedOnly = false): Promise<CustomArticleRecord[]> {
  const path = 'custom_articles';
  try {
    const q = publishedOnly
      ? query(collection(db, path), where('published', '==', true), limit(120))
      : query(collection(db, path), limit(120));
    const snap = await getDocs(q);
    const items: CustomArticleRecord[] = [];
    for (const d of snap.docs) {
      const data = d.data();
      if (typeof data.payloadJson !== 'string') continue;
      try {
        const parsed = JSON.parse(data.payloadJson) as Article;
        if (!parsed || typeof parsed.title?.gu !== 'string') continue;
        items.push({
          id: d.id,
          titleGu: String(data.titleGu || parsed.title.gu),
          titleEn: String(data.titleEn || parsed.title.en || parsed.title.gu),
          date: String(data.date || parsed.date),
          topicId: String(data.topicId || parsed.topicId || 'national'),
          published: Boolean(data.published),
          article: {
            ...parsed,
            id: d.id,
            isAdminAdded: true,
            accessTier: normalizeAccessTier(parsed.accessTier),
          },
          createdAt: toIsoMaybe(data.createdAt),
          updatedAt: toIsoMaybe(data.updatedAt),
        });
      } catch {
        // Skip malformed payloads gracefully
      }
    }
    return items.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.updatedAt || '').localeCompare(a.updatedAt || ''));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveCustomArticle(
  article: Article,
  published = true,
  existingId?: string,
): Promise<string> {
  const docId = sanitizeDocId(existingId || article.id || `ca_${Date.now()}`);
  const path = `custom_articles/${docId}`;
  const cleanDate = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(article.date)
    ? article.date
    : new Date().toISOString().slice(0, 10);
  const cleanTopic = normalizeTopicIdForStorage(article.topicId);
  const normalized: Article = { ...article, id: docId, date: cleanDate, topicId: cleanTopic };
  const payloadJson = JSON.stringify(normalized);
  if (payloadJson.length > 30000) {
    throw new Error('આર્ટિકલ ડેટા ખૂબ મોટો છે (30,000 અક્ષરની મર્યાદા). કૃપા કરીને લખાણ થોડું ટૂંકું કરો.');
  }
  const titleGu = (normalized.title.gu || normalized.title.en || 'Current Affairs').trim().slice(0, 200);
  const titleEn = (normalized.title.en || normalized.title.gu || 'Current Affairs').trim().slice(0, 200);

  const docRef = doc(db, 'custom_articles', docId);
  let exists = false;
  try {
    const snap = await getDoc(docRef);
    exists = snap.exists();
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(docRef, {
        titleGu,
        titleEn,
        date: cleanDate,
        topicId: cleanTopic,
        published,
        payloadJson,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        titleGu,
        titleEn,
        date: cleanDate,
        topicId: cleanTopic,
        published,
        payloadJson,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (err) {
    handleFirestoreError(err, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteCustomArticle(id: string): Promise<void> {
  const path = `custom_articles/${id}`;
  try {
    await deleteDoc(doc(db, 'custom_articles', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

const VALID_STREAMS = new Set<BoardStream>(['general', 'science', 'commerce', 'arts']);

export async function loadCustomGcertChapters(publishedOnly = false): Promise<CustomGcertRecord[]> {
  const path = 'custom_gcert_chapters';
  try {
    const q = publishedOnly
      ? query(collection(db, path), where('published', '==', true), limit(150))
      : query(collection(db, path), limit(150));
    const snap = await getDocs(q);
    const items: CustomGcertRecord[] = [];
    for (const d of snap.docs) {
      const data = d.data();
      if (typeof data.payloadJson !== 'string') continue;
      try {
        const parsed = JSON.parse(data.payloadJson) as BoardChapter;
        if (!parsed || typeof parsed.title?.gu !== 'string') continue;
        const stdNum = Math.max(6, Math.min(12, Math.round(Number(data.standard || parsed.standard || 10)))) as BoardStandard;
        const rawStream = String(data.stream || parsed.stream || 'general') as BoardStream;
        const safeStream: BoardStream = stdNum <= 10 ? 'general' : VALID_STREAMS.has(rawStream) ? rawStream : 'science';
        const chNo = Math.max(1, Math.min(99, Math.round(Number(data.chapterNo || parsed.chapterNo || 1))));
        const subjId = String(data.subjectId || parsed.subjectId || 'science');
        items.push({
          id: d.id,
          standard: stdNum,
          stream: safeStream,
          subjectId: subjId,
          chapterNo: chNo,
          titleGu: String(data.titleGu || parsed.title.gu),
          titleEn: String(data.titleEn || parsed.title.en || parsed.title.gu),
          published: Boolean(data.published),
          chapter: {
            ...parsed,
            id: d.id,
            standard: stdNum,
            stream: safeStream,
            subjectId: subjId,
            chapterNo: chNo,
            isAdminAdded: true,
            accessTier: normalizeAccessTier(parsed.accessTier),
          },
          createdAt: toIsoMaybe(data.createdAt),
          updatedAt: toIsoMaybe(data.updatedAt),
        });
      } catch {
        // Skip malformed payloads
      }
    }
    return items.sort(
      (a, b) => a.standard - b.standard || a.subjectId.localeCompare(b.subjectId) || a.chapterNo - b.chapterNo,
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveCustomGcertChapter(
  chapter: BoardChapter,
  published = true,
  existingId?: string,
): Promise<string> {
  const stdNum = Math.max(6, Math.min(12, Math.round(chapter.standard))) as BoardStandard;
  const safeStream: BoardStream =
    stdNum <= 10 ? 'general' : VALID_STREAMS.has(chapter.stream) ? chapter.stream : 'science';
  const safeSubj = normalizeSubjectIdForStorage(chapter.subjectId);
  const chNo = Math.max(1, Math.min(99, Math.round(chapter.chapterNo || 1)));
  const docId = sanitizeDocId(existingId || chapter.id || `gc_std${stdNum}_${safeSubj}_ch${chNo}_${Date.now().toString(36)}`);
  const path = `custom_gcert_chapters/${docId}`;
  const normalized: BoardChapter = {
    ...chapter,
    id: docId,
    standard: stdNum,
    stream: safeStream,
    subjectId: safeSubj,
    chapterNo: chNo,
  };
  const payloadJson = JSON.stringify(normalized);
  if (payloadJson.length > 50000) {
    throw new Error('પ્રકરણ ડેટા ખૂબ મોટો છે (50,000 અક્ષરની મર્યાદા). કૃપા કરીને લખાણ થોડું ટૂંકું કરો.');
  }
  const titleGu = (normalized.title.gu || normalized.title.en || `Chapter ${chNo}`).trim().slice(0, 200);
  const titleEn = (normalized.title.en || normalized.title.gu || `Chapter ${chNo}`).trim().slice(0, 200);

  const docRef = doc(db, 'custom_gcert_chapters', docId);
  let exists = false;
  try {
    const snap = await getDoc(docRef);
    exists = snap.exists();
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(docRef, {
        standard: stdNum,
        stream: safeStream,
        subjectId: safeSubj,
        chapterNo: chNo,
        titleGu,
        titleEn,
        published,
        payloadJson,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        standard: stdNum,
        stream: safeStream,
        subjectId: safeSubj,
        chapterNo: chNo,
        titleGu,
        titleEn,
        published,
        payloadJson,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (err) {
    handleFirestoreError(err, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteCustomGcertChapter(id: string): Promise<void> {
  const path = `custom_gcert_chapters/${id}`;
  try {
    await deleteDoc(doc(db, 'custom_gcert_chapters', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

const COMP_NODES_CACHE_KEY = 'bgp_competitive_nodes_v1';

function readCachedCompetitiveNodes(): CompetitiveNode[] {
  try {
    const raw = window.localStorage.getItem(COMP_NODES_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CompetitiveNode[]) : [];
  } catch {
    return [];
  }
}

function writeCachedCompetitiveNodes(nodes: CompetitiveNode[]): void {
  try {
    window.localStorage.setItem(COMP_NODES_CACHE_KEY, JSON.stringify(nodes));
  } catch {
    // Ignore storage errors
  }
}

export async function loadCompetitiveNodes(publishedOnly = false): Promise<CompetitiveNode[]> {
  const path = 'competitive_nodes';
  try {
    const q = publishedOnly
      ? query(collection(db, path), where('published', '==', true), limit(300))
      : query(collection(db, path), limit(300));
    const snap = await getDocs(q);
    const items: CompetitiveNode[] = [];
    for (const d of snap.docs) {
      const data = d.data();
      if (typeof data.payloadJson !== 'string') continue;
      try {
        const parsed = JSON.parse(data.payloadJson) as Partial<CompetitiveNode>;
        const parentIdRaw = typeof data.parentId === 'string' ? data.parentId : '';
        const parentId = parentIdRaw && parentIdRaw !== 'root' ? parentIdRaw : null;
        const kind = data.kind === 'folder' ? 'folder' : 'item';
        const titleGu = String(data.titleGu || parsed.title?.gu || parsed.title?.en || 'Untitled');
        const titleEn = String(data.titleEn || parsed.title?.en || parsed.title?.gu || titleGu);
        items.push({
          id: d.id,
          parentId,
          kind,
          title: { gu: titleGu, en: titleEn },
          summary: {
            gu: String(parsed.summary?.gu || ''),
            en: String(parsed.summary?.en || parsed.summary?.gu || ''),
          },
          body: {
            gu: String(parsed.body?.gu || ''),
            en: String(parsed.body?.en || parsed.body?.gu || ''),
          },
          studyModeId: String(parsed.studyModeId || 'not_selected'),
          studyModeLabel: parsed.studyModeLabel,
          accessTier: normalizeAccessTier(parsed.accessTier),
          attachments: Array.isArray(parsed.attachments) ? parsed.attachments : [],
          thumbnail: sanitizeThumbnail(parsed.thumbnail),
          mcqs: Array.isArray(parsed.mcqs) ? parsed.mcqs : [],
          sortOrder: Number.isFinite(Number(data.sortOrder)) ? Math.max(0, Math.round(Number(data.sortOrder))) : 0,
          published: Boolean(data.published),
          createdAt: toIsoMaybe(data.createdAt),
          updatedAt: toIsoMaybe(data.updatedAt),
        });
      } catch {
        // Skip malformed node payload
      }
    }
    const sorted = items.sort(
      (a, b) =>
        (a.kind === b.kind ? 0 : a.kind === 'folder' ? -1 : 1) ||
        a.sortOrder - b.sortOrder ||
        a.title.en.localeCompare(b.title.en),
    );
    writeCachedCompetitiveNodes(sorted);
    return sorted;
  } catch {
    return readCachedCompetitiveNodes();
  }
}

export async function saveCompetitiveNode(
  node: Omit<CompetitiveNode, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const docId = sanitizeDocId(
    existingId || `cmp_${node.kind === 'folder' ? 'dir' : 'itm'}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
  );
  const path = `competitive_nodes/${docId}`;
  const parentIdStr = node.parentId ? sanitizeDocId(node.parentId) : 'root';
  const titleGu = (node.title.gu || node.title.en || 'Untitled').trim().slice(0, 200);
  const titleEn = (node.title.en || node.title.gu || titleGu).trim().slice(0, 200);
  const sortOrder = Math.max(0, Math.min(10000, Math.round(node.sortOrder || 0)));
  const cleanPayload: CompetitiveNode = {
    ...node,
    id: docId,
    parentId: parentIdStr === 'root' ? null : parentIdStr,
    title: { gu: titleGu, en: titleEn },
    sortOrder,
  };
  const payloadJson = JSON.stringify(cleanPayload);
  if (payloadJson.length > 60000) {
    throw new Error('ડેટા ખૂબ મોટો છે (60,000 અક્ષરની મર્યાદા). કૃપા કરીને લખાણ થોડું ટૂંકું કરો.');
  }

  const docRef = doc(db, 'competitive_nodes', docId);
  let exists = false;
  try {
    const snap = await getDoc(docRef);
    exists = snap.exists();
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(docRef, {
        parentId: parentIdStr,
        kind: node.kind,
        titleGu,
        titleEn,
        published: Boolean(node.published),
        sortOrder,
        payloadJson,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        parentId: parentIdStr,
        kind: node.kind,
        titleGu,
        titleEn,
        published: Boolean(node.published),
        sortOrder,
        payloadJson,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (err) {
    handleFirestoreError(err, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteCompetitiveNode(id: string): Promise<void> {
  const path = `competitive_nodes/${id}`;
  try {
    await deleteDoc(doc(db, 'competitive_nodes', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// =========================================================================
// HOME PROMO / AD CARDS (Separate from paid Study Plans)
// =========================================================================

const HOME_ADS_CACHE_KEY = 'bgp_home_ads_v1';

function readCachedHomeAds(): HomePromoAd[] {
  try {
    const raw = window.localStorage.getItem(HOME_ADS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as HomePromoAd[]) : [];
  } catch {
    return [];
  }
}

function writeCachedHomeAds(ads: HomePromoAd[]): void {
  try {
    window.localStorage.setItem(HOME_ADS_CACHE_KEY, JSON.stringify(ads));
  } catch {
    // Ignore storage errors
  }
}

export async function loadHomePromoAds(activeOnly = false): Promise<HomePromoAd[]> {
  const path = 'home_ads';
  try {
    const q = activeOnly
      ? query(collection(db, path), where('active', '==', true), limit(40))
      : query(collection(db, path), limit(60));
    const snap = await getDocs(q);
    const items = snap.docs
      .map((d) => sanitizeHomePromoAd(d.id, d.data()))
      .sort((a, b) => a.sortOrder - b.sortOrder || (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    if (activeOnly) writeCachedHomeAds(items);
    return items;
  } catch {
    return activeOnly ? readCachedHomeAds().filter((a) => a.active) : readCachedHomeAds();
  }
}

export async function saveHomePromoAd(
  input: Omit<HomePromoAd, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const docId = sanitizeDocId(existingId || `ad_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `home_ads/${docId}`;
  const docRef = doc(db, 'home_ads', docId);
  const clean = {
    titleGu: (input.titleGu || input.titleEn || 'Promo').trim().slice(0, 140),
    titleEn: (input.titleEn || input.titleGu || 'Promo').trim().slice(0, 140),
    bodyGu: (input.bodyGu || '').trim().slice(0, 600),
    bodyEn: (input.bodyEn || '').trim().slice(0, 600),
    imageUrl: (input.imageUrl || '').trim().slice(0, 800),
    linkUrl: (input.linkUrl || '').trim().slice(0, 800),
    ctaLabelGu: (input.ctaLabelGu || 'વધુ જુઓ').trim().slice(0, 50),
    ctaLabelEn: (input.ctaLabelEn || 'Open Now').trim().slice(0, 50),
    badgeText: (input.badgeText || '').trim().slice(0, 32),
    targetExamId: (input.targetExamId || 'ALL').trim().slice(0, 40),
    sortOrder: Math.max(0, Math.min(999, Math.round(Number(input.sortOrder) || 0))),
    active: Boolean(input.active),
    accessTier: input.accessTier ? normalizeAccessTier(input.accessTier) : 'both',
  };

  let exists = false;
  try {
    const snap = await getDoc(docRef);
    exists = snap.exists();
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(docRef, {
        ...clean,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        ...clean,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (err) {
    handleFirestoreError(err, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteHomePromoAd(id: string): Promise<void> {
  const path = `home_ads/${id}`;
  try {
    await deleteDoc(doc(db, 'home_ads', id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// =========================================================================
// BHARATGYANRANK — CBRT EXAMS, COMPACT 25K+ STATS & PRIVATE SUBMISSIONS
// =========================================================================

const RANK_EXAMS_CACHE_KEY = 'bgp_rank_exams_v1';

function readCachedRankExams(): CbrtExamConfig[] {
  try {
    const raw = window.localStorage.getItem(RANK_EXAMS_CACHE_KEY);
    if (!raw) return DEFAULT_CBRT_EXAMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? (parsed as CbrtExamConfig[]) : DEFAULT_CBRT_EXAMS;
  } catch {
    return DEFAULT_CBRT_EXAMS;
  }
}

function writeCachedRankExams(exams: CbrtExamConfig[]): void {
  try {
    window.localStorage.setItem(RANK_EXAMS_CACHE_KEY, JSON.stringify(exams));
  } catch {
    // Ignore
  }
}

export async function loadCbrtExams(activeOnly = false): Promise<CbrtExamConfig[]> {
  const path = 'rank_exams';
  try {
    const q = activeOnly
      ? query(collection(db, path), where('active', '==', true), limit(50))
      : query(collection(db, path), limit(80));
    const snap = await getDocs(q);
    if (snap.empty) {
      return activeOnly ? DEFAULT_CBRT_EXAMS.filter((e) => e.active) : DEFAULT_CBRT_EXAMS;
    }
    const items = snap.docs
      .map((d) => sanitizeCbrtExamConfig(d.id, d.data()))
      .sort((a, b) => (b.examDate || '').localeCompare(a.examDate || ''));
    if (activeOnly) writeCachedRankExams(items);
    return items;
  } catch {
    const cached = readCachedRankExams();
    return activeOnly ? cached.filter((e) => e.active) : cached;
  }
}

export async function saveCbrtExam(exam: CbrtExamConfig): Promise<string> {
  const docId = sanitizeDocId(exam.id || `exam_${Date.now().toString(36)}`);
  const path = `rank_exams/${docId}`;
  const normalized: CbrtExamConfig = {
    ...exam,
    id: docId,
    nameGu: (exam.nameGu || exam.nameEn || 'CBRT Exam').trim().slice(0, 140),
    nameEn: (exam.nameEn || exam.nameGu || 'CBRT Exam').trim().slice(0, 140),
  };
  const payloadJson = JSON.stringify(normalized);
  if (payloadJson.length > 20000) {
    throw new Error('પરીક્ષાનો ડેટા ખૂબ મોટો છે.');
  }

  const docRef = doc(db, 'rank_exams', docId);
  let exists = false;
  try {
    const snap = await getDoc(docRef);
    exists = snap.exists();
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }

  try {
    if (exists) {
      await updateDoc(docRef, {
        nameGu: normalized.nameGu,
        nameEn: normalized.nameEn,
        active: Boolean(normalized.active),
        payloadJson,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        nameGu: normalized.nameGu,
        nameEn: normalized.nameEn,
        active: Boolean(normalized.active),
        payloadJson,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return docId;
  } catch (err) {
    handleFirestoreError(err, exists ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteCbrtExam(examId: string): Promise<void> {
  const path = `rank_exams/${examId}`;
  try {
    await deleteDoc(doc(db, 'rank_exams', examId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

/**
 * Loads the compact histogram aggregate doc for an exam in 1 SINGLE Firestore read
 * even when 25,000+ students have submitted scores.
 */
export async function loadCbrtExamStats(examId: string): Promise<CbrtExamStats> {
  const safeId = sanitizeDocId(examId);
  try {
    const snap = await getDoc(doc(db, 'rank_exam_stats', safeId));
    if (!snap.exists()) return createEmptyExamStats(safeId);
    return sanitizeCbrtExamStats(safeId, snap.data());
  } catch {
    return createEmptyExamStats(safeId);
  }
}

export async function submitCbrtRankEntry(input: {
  examId: string;
  uid: string;
  studentName: string;
  rollMasked: string;
  category: CbrtCategory;
  gender: CbrtGender;
  horizontalCategory: CbrtHorizontalCategory;
  shiftId: string;
  responseUrl: string;
  correct: number;
  wrong: number;
  unattempted: number;
  positiveMarks: number;
  negativeDeducted: number;
  rawScore: number;
  normalizedScore: number;
}): Promise<{ submissionId: string; stats: CbrtExamStats }> {
  const safeExamId = sanitizeDocId(input.examId);
  const safeUid = sanitizeDocId(input.uid);
  const submissionId = sanitizeDocId(`rs_${safeExamId}_${safeUid}`).slice(0, 128);
  const subRef = doc(db, 'rank_submissions', submissionId);
  const statsRef = doc(db, 'rank_exam_stats', safeExamId);

  try {
    const resultStats = await runTransaction(db, async (tx) => {
      const [subSnap, statsSnap] = await Promise.all([tx.get(subRef), tx.get(statsRef)]);
      const prevData = subSnap.exists() ? (subSnap.data() as Record<string, unknown>) : null;
      const curStats = statsSnap.exists()
        ? sanitizeCbrtExamStats(safeExamId, statsSnap.data())
        : createEmptyExamStats(safeExamId);

      const prevEntry = prevData
        ? {
            rawScore: Number(prevData.rawScore) || 0,
            category: (String(prevData.category || 'UR') as CbrtCategory),
            gender: (String(prevData.gender || 'M') as CbrtGender),
            shiftId: String(prevData.shiftId || 'shift_1'),
          }
        : null;

      const nextStats = applySubmissionToStats(curStats, prevEntry, {
        rawScore: input.rawScore,
        category: input.category,
        gender: input.gender,
        shiftId: input.shiftId || 'shift_1',
      });

      const subPayload = {
        examId: safeExamId,
        uid: safeUid,
        studentName: (input.studentName || 'Student').trim().slice(0, 80),
        rollMasked: (input.rollMasked || '****').trim().slice(0, 20),
        category: input.category,
        gender: input.gender,
        horizontalCategory: input.horizontalCategory,
        shiftId: (input.shiftId || 'shift_1').trim().slice(0, 32),
        responseUrl: (input.responseUrl || '').trim().slice(0, 1000),
        correct: Math.max(0, Math.min(400, Math.round(input.correct))),
        wrong: Math.max(0, Math.min(400, Math.round(input.wrong))),
        unattempted: Math.max(0, Math.min(400, Math.round(input.unattempted))),
        positiveMarks: Math.max(0, Math.min(4000, Number(input.positiveMarks) || 0)),
        negativeDeducted: Math.max(0, Math.min(2000, Number(input.negativeDeducted) || 0)),
        rawScore: Math.max(-2000, Math.min(4000, Number(input.rawScore) || 0)),
        normalizedScore: Math.max(-2000, Math.min(4000, Number(input.normalizedScore) || 0)),
        updatedAt: serverTimestamp(),
      };

      if (subSnap.exists()) {
        tx.update(subRef, subPayload);
      } else {
        tx.set(subRef, {
          ...subPayload,
          createdAt: serverTimestamp(),
        });
      }

      tx.set(statsRef, {
        examId: safeExamId,
        totalCount: nextStats.totalCount,
        payloadJson: JSON.stringify(nextStats),
        updatedAt: serverTimestamp(),
      });

      return nextStats;
    });

    return { submissionId, stats: resultStats };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `rank_submissions/${submissionId}`);
  }
}

export async function loadMyRankSubmissions(uid: string): Promise<CbrtSubmission[]> {
  const path = 'rank_submissions';
  try {
    const q = query(collection(db, path), where('uid', '==', uid), limit(30));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          examId: String(data.examId || ''),
          uid: String(data.uid || ''),
          studentName: String(data.studentName || 'Student'),
          rollMasked: String(data.rollMasked || '****'),
          category: String(data.category || 'UR') as CbrtCategory,
          gender: String(data.gender || 'M') as CbrtGender,
          horizontalCategory: String(data.horizontalCategory || 'NONE') as CbrtHorizontalCategory,
          shiftId: String(data.shiftId || 'shift_1'),
          responseUrl: String(data.responseUrl || ''),
          correct: Number(data.correct) || 0,
          wrong: Number(data.wrong) || 0,
          unattempted: Number(data.unattempted) || 0,
          positiveMarks: Number(data.positiveMarks) || 0,
          negativeDeducted: Number(data.negativeDeducted) || 0,
          rawScore: Number(data.rawScore) || 0,
          normalizedScore: Number(data.normalizedScore) || 0,
          createdAt: toIsoMaybe(data.createdAt),
          updatedAt: toIsoMaybe(data.updatedAt),
        };
      })
      .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
  } catch {
    return [];
  }
}

/**
 * Admin-only bounded read (max 500 recent rows per fetch) so admin portal stays fast
 * even when an exam crosses 25,000+ total submissions.
 */
export async function loadRankSubmissionsForAdmin(examId: string, maxRows = 500): Promise<CbrtSubmission[]> {
  const path = 'rank_submissions';
  try {
    const q = query(
      collection(db, path),
      where('examId', '==', sanitizeDocId(examId)),
      limit(Math.max(10, Math.min(1000, maxRows))),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          examId: String(data.examId || ''),
          uid: String(data.uid || ''),
          studentName: String(data.studentName || 'Student'),
          rollMasked: String(data.rollMasked || '****'),
          category: String(data.category || 'UR') as CbrtCategory,
          gender: String(data.gender || 'M') as CbrtGender,
          horizontalCategory: String(data.horizontalCategory || 'NONE') as CbrtHorizontalCategory,
          shiftId: String(data.shiftId || 'shift_1'),
          responseUrl: String(data.responseUrl || ''),
          correct: Number(data.correct) || 0,
          wrong: Number(data.wrong) || 0,
          unattempted: Number(data.unattempted) || 0,
          positiveMarks: Number(data.positiveMarks) || 0,
          negativeDeducted: Number(data.negativeDeducted) || 0,
          rawScore: Number(data.rawScore) || 0,
          normalizedScore: Number(data.normalizedScore) || 0,
          createdAt: toIsoMaybe(data.createdAt),
          updatedAt: toIsoMaybe(data.updatedAt),
        };
      })
      .sort((a, b) => b.rawScore - a.rawScore);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function resetCbrtExamStats(examId: string): Promise<void> {
  const safeId = sanitizeDocId(examId);
  const empty = createEmptyExamStats(safeId);
  try {
    await setDoc(doc(db, 'rank_exam_stats', safeId), {
      examId: safeId,
      totalCount: 0,
      payloadJson: JSON.stringify(empty),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rank_exam_stats/${safeId}`);
  }
}


