import { AccessTier, BilingualText, ContentAttachment } from './portal';

export type BoardStandard = 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type BoardStream = 'general' | 'science' | 'commerce' | 'arts';

export type BoardTab =
  | 'dashboard'
  | 'chapters'
  | 'syllabus'
  | 'mcqs'
  | 'test'
  | 'pyqs'
  | 'papers'
  | 'themes'
  | 'performance'
  | 'admin';

export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'mixed';

export interface BoardSubject {
  id: string;
  name: BilingualText;
  standards: BoardStandard[];
  stream: BoardStream;
  accentColor: string;
  category?: 'core' | 'language' | 'elective' | 'stream';
  mediumNote?: string;
}

export interface BoardMcq {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
  pyqTag?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface TheoryQuestion {
  id: string;
  marks: 2 | 3 | 4 | 5;
  question: BilingualText;
  answer: BilingualText;
  pyqTag?: string;
}

export interface ThemeNoteCard {
  id: string;
  theme: 'formula' | 'concept' | 'timeline' | 'trap' | 'oneliner';
  title: BilingualText;
  body: BilingualText;
  highlight?: string;
}

export interface BoardChapter {
  id: string;
  slug: string;
  standard: BoardStandard;
  stream: BoardStream;
  subjectId: string;
  chapterNo: number;
  title: BilingualText;
  quickBrief: BilingualText;
  keyConcepts: { term: BilingualText; detail: BilingualText }[];
  theorySections: {
    heading: BilingualText;
    body: BilingualText;
    bullets?: BilingualText[];
  }[];
  impPoints: BilingualText[];
  mcqs: BoardMcq[];
  theoryQuestions: TheoryQuestion[];
  themeNotes: ThemeNoteCard[];
  readMinutes: number;
  isImp: boolean;
  textbookEdition?: string;
  thumbnail?: ContentAttachment;
  attachments?: ContentAttachment[];
  isAllStandards?: boolean;
  isNotSelected?: boolean;
  studyModeId?: string;
  studyModeLabel?: BilingualText;
  accessTier?: AccessTier;
  isAdminAdded?: boolean;
}

export interface PaperQuestionItem {
  number: string;
  marks: number;
  question: BilingualText;
  options?: BilingualText[];
  correctIndex?: number;
  answer?: BilingualText;
  pyqTag?: string;
}

export interface ExamPaperSection {
  code: string;
  title: BilingualText;
  instructions: BilingualText;
  items: PaperQuestionItem[];
}

export interface BoardExamPaper {
  id: string;
  standard: BoardStandard;
  stream: BoardStream;
  subjectId: string;
  title: BilingualText;
  yearLabel: string;
  totalMarks: number;
  durationMinutes: number;
  blueprintNote: BilingualText;
  sections: ExamPaperSection[];
}

export interface GcertTestConfig {
  title: string;
  mode: 'practice' | 'exam';
  marksPerQuestion: number;
  negativeMark: number;
  durationMinutes: number;
  questionCount: number;
  difficulty: DifficultyLevel;
}

export interface GcertChapterStat {
  chapterId: string;
  chapterTitle: string;
  total: number;
  correct: number;
  wrong: number;
  unattempted: number;
  accuracy: number;
}

export interface GcertTestResult {
  id: string;
  title: string;
  mode: 'practice' | 'exam';
  standard: BoardStandard;
  stream: BoardStream;
  subjectId: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  unattempted: number;
  score: number;
  maxScore: number;
  percentage: number;
  timeTakenSec: number;
  chapterBreakdown: GcertChapterStat[];
  completedAt: string;
}

export interface GcertAdminContentItem {
  id: string;
  contentType: 'chapter' | 'mcq' | 'paper';
  standard: BoardStandard;
  stream: BoardStream;
  subjectId: string;
  chapterNo?: number;
  titleGu: string;
  titleEn: string;
  bodyGu: string;
  bodyEn: string;
  optionsGu?: string[];
  optionsEn?: string[];
  correctIndex?: number;
  explanationGu?: string;
  explanationEn?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  marks?: number;
  durationMinutes?: number;
  status: 'draft' | 'published';
  accessTier?: AccessTier;
  publishDate: string;
  textbookEdition?: string;
  imageUrl?: string;
  updatedAt?: string;
}
