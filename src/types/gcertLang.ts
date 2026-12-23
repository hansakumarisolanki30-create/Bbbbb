import { BoardStandard } from './gshseb';
import { BilingualText } from './portal';

export type LangSubject = 'gujarati' | 'english';

export type LangCourseTab =
  | 'index'
  | 'chapters'
  | 'grammar'
  | 'writing'
  | 'papers'
  | 'revision';

export type PaperPatternCode = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';

export interface SyllabusChapterEntry {
  chapterNo: number;
  title: string;
  titleEn?: string;
  kind: 'prose' | 'poetry' | 'supplementary' | 'drama' | 'picture' | 'grammar' | 'reading';
  authorOrPoet: string;
  term?: 'Sem 1' | 'Sem 2' | 'Annual';
  sourceNote?: string;
  fullNotesId?: string; // links to detailed 22-section chapter when authored
}

export interface StandardSyllabusPlan {
  standard: BoardStandard;
  phase: number;
  phaseStatus: 'complete' | 'index_ready';
  academicNote: BilingualText;
  gujaratiTextbook: {
    name: string;
    edition: string;
    mediumNote: string;
    chapters: SyllabusChapterEntry[];
    grammarTopics: string[];
    writingTopics: string[];
  };
  englishTextbook: {
    name: string;
    edition: string;
    mediumNote: string;
    chapters: SyllabusChapterEntry[];
    grammarTopics: string[];
    writingTopics: string[];
  };
}

export interface LangMcqItem {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
  difficulty: 'basic' | 'intermediate' | 'advanced';
}

export interface TrueFalseItem {
  statement: BilingualText;
  isTrue: boolean;
  explanation: BilingualText;
}

export interface FillBlankItem {
  sentence: BilingualText;
  answer: string;
  hint?: BilingualText;
}

export interface MatchPairItem {
  left: string;
  right: string;
}

export interface GrammarTopicLesson {
  id: string;
  subject: LangSubject;
  orderNo: number;
  title: BilingualText;
  standards: BoardStandard[];
  level: 'basic' | 'intermediate' | 'advanced';
  ruleSummary: BilingualText;
  explanation: BilingualText;
  examples: { example: string; meaning: string }[];
  table?: { headers: string[]; rows: string[][] };
  memoryTrick: BilingualText;
  commonMistake: BilingualText;
  practice: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface WritingFormatGuide {
  id: string;
  subject: LangSubject;
  title: BilingualText;
  standards: BoardStandard[];
  marksRange: string;
  purpose: BilingualText;
  structureSteps: BilingualText[];
  sampleTemplate: string;
  scoringTips: BilingualText[];
}

export interface DetailedLangChapter {
  id: string;
  standard: BoardStandard;
  subject: LangSubject;
  chapterNo: number;
  kind: 'prose' | 'poetry';
  textbookEdition: string;
  sourceLabel: string;
  // 22-section structure
  chapterName: BilingualText; // 1
  authorIntro: BilingualText;
  learningObjectives: BilingualText[]; // 2
  introduction: BilingualText; // 3
  detailedExplanation: BilingualText; // 4
  paragraphWise: { label: BilingualText; text: BilingualText; takeaway: BilingualText }[]; // 5
  importantDefinitions: { term: string; definition: BilingualText }[]; // 6
  importantFacts: BilingualText[]; // 7
  vocabulary: { word: string; meaning: string; synonym?: string; antonym?: string }[]; // 8
  importantPoints: BilingualText[]; // 9
  textbookQA: { q: BilingualText; a: BilingualText }[]; // 10
  shortAnswers: { q: BilingualText; a: BilingualText }[]; // 11
  longAnswers: { q: BilingualText; a: BilingualText }[]; // 12
  mcqs: LangMcqItem[]; // 13 (25+ for Phase 1 chapters)
  trueFalse: TrueFalseItem[]; // 14
  fillBlanks: FillBlankItem[]; // 15
  matchFollowing: MatchPairItem[]; // 16
  comprehension: {
    passage: BilingualText;
    questions: { q: BilingualText; a: BilingualText }[];
  }; // 17
  examOrientedQs: { q: BilingualText; hint: BilingualText }[]; // 18
  pyqStatus: BilingualText; // 19 (honesty note; never fabricated)
  fastRevisionNotes: BilingualText[]; // 20
  practiceTestNote: BilingualText; // 21 (interactive quiz powered by mcqs)
  supplementaryNote?: BilingualText; // distinguishes textbook facts vs extra exam notes
}

export interface LangModelPaper {
  id: string;
  patternCode: PaperPatternCode;
  patternLabel: BilingualText;
  subject: LangSubject;
  standard: BoardStandard;
  title: BilingualText;
  syllabusCoverage: BilingualText;
  totalMarks: number;
  durationMinutes: number;
  instructions: BilingualText[];
  disclaimer: BilingualText;
  sections: {
    heading: BilingualText;
    marks: number;
    questions: {
      number: string;
      marks: number;
      prompt: BilingualText;
      options?: string[];
      answerKey: string;
      solution: BilingualText;
    }[];
  }[];
}
