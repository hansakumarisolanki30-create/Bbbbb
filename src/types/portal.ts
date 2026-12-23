export type Language = 'gu' | 'en';

export type SortMode = 'for_you' | 'latest' | 'imp';

export type ViewRoute =
  | 'landing'
  | 'home'
  | 'board'
  | 'competitive'
  | 'rank'
  | 'article'
  | 'quiz'
  | 'notes'
  | 'plans'
  | 'saved';

export type AccessTier = 'admin' | 'both' | 'free' | 'locked';

export interface BilingualText {
  gu: string;
  en: string;
}

export interface Topic {
  id: string;
  name: BilingualText;
  iconKey: string;
  accentColor: string;
}

export interface Exam {
  id: string;
  shortLabel: string;
  fullLabel: BilingualText;
  subtitle: BilingualText;
}

export interface KeyFact {
  term: BilingualText;
  definition: BilingualText;
}

export interface StorySection {
  heading: BilingualText;
  paragraphs?: BilingualText[];
  bullets?: BilingualText[];
}

export type McqType = 'factual' | 'statement' | 'assertion' | 'matching' | 'negative';

export type ExamScope = 'both' | 'central' | 'gujarat';

export interface MCQ {
  id: string;
  articleId: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
  type?: McqType;
  topicId?: string;
  month?: string; // YYYY-MM
  examTag?: string;
  examScope?: ExamScope;
}

export interface VisualNotePoster {
  id: string;
  topicId: string;
  imageSrc: string;
  monthSpan: string;
  examScope: ExamScope;
  title: BilingualText;
  subtitle: BilingualText;
  keyStats: { value: string; label: BilingualText }[];
  factBlocks: { heading: BilingualText; body: BilingualText }[];
  timeline?: { date: string; text: BilingualText }[];
  examTrap: BilingualText;
  examTags: string[];
}

export interface ArticleVisualTheme {
  badgeText: BilingualText;
  highlightValue: string;
  subCaption: BilingualText;
  gradientFrom: string;
  gradientTo: string;
}

export type AttachmentKind = 'image' | 'pdf' | 'ppt' | 'other' | 'not_selected';

export interface ContentAttachment {
  id: string;
  kind: AttachmentKind;
  url: string;
  title: string;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  customTypeLabel?: string;
}

export interface CustomDropdownOption {
  id: string;
  name: BilingualText;
  category: 'topic' | 'subject' | 'attachment_type' | 'study_mode' | 'main_folder';
  accentColor?: string;
}

export interface StudioDropdownOptions {
  customTopics: CustomDropdownOption[];
  customSubjects: CustomDropdownOption[];
  customAttachmentTypes: CustomDropdownOption[];
  customStudyModes: CustomDropdownOption[];
  customMainFolders?: CustomDropdownOption[];
  deletedTopicIds?: string[];
  deletedSubjectIds?: string[];
  deletedStudyModeIds?: string[];
  deletedMainFolderIds?: string[];
}

export interface CompetitiveNode {
  id: string;
  parentId: string | null;
  kind: 'folder' | 'item';
  title: BilingualText;
  summary: BilingualText;
  body: BilingualText;
  studyModeId: string;
  studyModeLabel?: BilingualText;
  accessTier: AccessTier;
  attachments: ContentAttachment[];
  thumbnail?: ContentAttachment;
  mcqs: MCQ[];
  sortOrder: number;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Article {
  id: string;
  slug: string;
  date: string; // YYYY-MM-DD
  displayDate: string; // e.g. 18 Dec 2026
  longDate: string; // e.g. 18 December 2026
  topicId: string;
  examIds: string[];
  isImp: boolean;
  forYouRank: number;
  readMinutes: number;
  scope: 'national' | 'state' | 'international';
  sourceNote: BilingualText;
  title: BilingualText;
  inShort: BilingualText;
  keyFacts: KeyFact[];
  story: StorySection[];
  examPoints: BilingualText[];
  mcqs: MCQ[];
  hashtags: string[];
  imageUrl?: string;
  thumbnail?: ContentAttachment;
  attachments?: ContentAttachment[];
  contentCategory?: 'ca' | 'material' | 'not_selected';
  topicLabelOverride?: BilingualText;
  studyModeId?: string;
  studyModeLabel?: BilingualText;
  accessTier?: AccessTier;
  isAdminAdded?: boolean;
  visualTheme: ArticleVisualTheme;
}

export interface PlanTier {
  id: string;
  name: string;
  durationLabel: BilingualText;
  priceInr: number;
  originalInr: number;
  savePercent: number;
  popular?: boolean;
  category?: 'current_affairs' | 'gcert';
  standard?: number | 'all';
  compareNote?: BilingualText;
  features: BilingualText[];
}

export interface MerchantPaymentSettings {
  upiId: string;
  accountHolderName: string;
  bankName: string;
  accountNumberMasked: string;
  ifscCode: string;
  qrNote: string;
  whatsappSupport: string;
}

export interface PaymentOrder {
  id: string;
  uid: string;
  studentName: string;
  studentEmail: string;
  planId: string;
  planName: string;
  amountInr: number;
  utrRef: string;
  note: string;
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminStudentRow {
  uid: string;
  displayName: string;
  targetExamId: string;
  activePlanId: string;
  activePaymentId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminFeedbackRow {
  id: string;
  uid: string;
  senderName: string;
  message: string;
  createdAt?: string;
}

export type AnnouncementKind = 'info' | 'update' | 'offer' | 'urgent';

export interface AdminAnnouncement {
  id: string;
  title: string;
  message: string;
  kind: AnnouncementKind;
  active: boolean;
  accessTier?: AccessTier;
  thumbnailUrl?: string;
  thumbnailKind?: AttachmentKind;
  thumbnailLabel?: string;
  attachments?: ContentAttachment[];
  createdAt?: string;
}

export type ComplaintCategory =
  | 'payment'
  | 'activation'
  | 'login'
  | 'gcert'
  | 'current_affairs'
  | 'other';

export interface StudentComplaint {
  id: string;
  uid: string;
  studentName: string;
  studentEmail: string;
  category: ComplaintCategory;
  referenceId: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved';
  adminReply?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface QuizAttempt {
  id: string;
  title: string;
  dateIso: string;
  total: number;
  correct: number;
  accuracy: number;
  mode: 'daily' | 'custom';
}

export interface StudentProfile {
  name: string;
  targetExamId: string;
  activePlanId: string | null;
}

export interface CustomArticleRecord {
  id: string;
  titleGu: string;
  titleEn: string;
  date: string;
  topicId: string;
  published: boolean;
  article: Article;
  createdAt?: string;
  updatedAt?: string;
}

export interface CustomGcertRecord {
  id: string;
  standard: 6 | 7 | 8 | 9 | 10 | 11 | 12;
  stream: 'general' | 'science' | 'commerce' | 'arts';
  subjectId: string;
  chapterNo: number;
  titleGu: string;
  titleEn: string;
  published: boolean;
  chapter: import('./gshseb').BoardChapter;
  createdAt?: string;
  updatedAt?: string;
}

export type InfoModalType =
  | 'about'
  | 'contact'
  | 'advertise'
  | 'editorial'
  | 'privacy'
  | 'terms'
  | 'refund'
  | 'disclaimer'
  | null;

export interface HomePromoAd {
  id: string;
  titleGu: string;
  titleEn: string;
  bodyGu: string;
  bodyEn: string;
  imageUrl: string;
  linkUrl: string;
  ctaLabelGu: string;
  ctaLabelEn: string;
  badgeText: string;
  targetExamId: string;
  sortOrder: number;
  active: boolean;
  accessTier?: AccessTier;
  createdAt?: string;
  updatedAt?: string;
}

export type CbrtCategory = 'UR' | 'EWS' | 'SEBC' | 'SC' | 'ST';
export type CbrtGender = 'M' | 'F';
export type CbrtHorizontalCategory = 'NONE' | 'EX_SERVICEMAN' | 'PH' | 'WIDOW';

export interface CbrtExamShift {
  id: string;
  label: string;
}

export interface CbrtExamConfig {
  id: string;
  nameGu: string;
  nameEn: string;
  boardName: string;
  examDate: string;
  totalQuestions: number;
  marksPerCorrect: number;
  negativePerWrong: number;
  syllabusGu: string;
  syllabusEn: string;
  shifts: CbrtExamShift[];
  promoTitle?: string;
  promoUrl?: string;
  promoBadge?: string;
  expectedCutoffs?: Partial<Record<CbrtCategory, number>>;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CbrtSectionInput {
  name: string;
  correct: number;
  wrong: number;
  unattempted: number;
}

export interface CbrtSectionResult extends CbrtSectionInput {
  total: number;
  marks: number;
}

export interface CbrtScoreResult {
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  unattempted: number;
  positiveMarks: number;
  negativeDeducted: number;
  rawScore: number;
  maxMarks: number;
  accuracyPct: number;
  attemptPct: number;
  sections: CbrtSectionResult[];
}

export interface CbrtShiftStat {
  count: number;
  sum: number;
  sumSq: number;
  min: number;
  max: number;
}

export interface CbrtGroupStat {
  count: number;
  sum: number;
  buckets: Record<string, number>;
}

export interface CbrtExamStats {
  examId: string;
  totalCount: number;
  sumRaw: number;
  sumSqRaw: number;
  maxRaw: number;
  minRaw: number;
  buckets: Record<string, number>;
  categoryStats: Record<string, CbrtGroupStat>;
  genderCategoryStats: Record<string, CbrtGroupStat>;
  shiftStats: Record<string, CbrtShiftStat>;
  updatedAt?: string;
}

export interface CbrtSubmission {
  id: string;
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
  createdAt?: string;
  updatedAt?: string;
}

export interface CbrtRankPrediction {
  overallRank: number;
  totalCandidates: number;
  categoryRank: number;
  categoryTotal: number;
  genderCategoryRank: number;
  genderCategoryTotal: number;
  percentile: number;
  normalizedScore: number;
  shiftAdjustment: number;
  isNormalizedMultiShift: boolean;
  estimatedCutoff: number;
  cutoffGap: number;
  status: 'safe' | 'borderline' | 'improve';
  categoryCutoffs: Record<CbrtCategory, number>;
}
