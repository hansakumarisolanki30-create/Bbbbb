import {
  ArrowLeft,
  BarChart3,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Flame,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  Lock,
  Printer,
  RotateCcw,
  Search,
  Settings,
  Sparkles,
  Target,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ALL_EXTRA_SUBJECT_CHAPTERS } from '../data/gcertAllSubjectsChapters';
import { buildCompleteBookChapters } from '../data/gcertBookContentGenerator';
import { BOARD_SUBJECTS, STD_6_TO_10_CHAPTERS } from '../data/gshsebCatalog';
import { EXTRA_BOARD_CHAPTERS } from '../data/gshsebExtra';
import { BOARD_EXAM_PAPERS, STD_11_12_CHAPTERS } from '../data/gshsebSenior';
import { COMPLETE_SYLLABUS_ROADMAP } from '../data/gshsebSyllabusAll';
import { ADMIN_EMAIL, auth, isAdminEmail, loadCustomGcertChapters } from '../firebase';
import {
  BoardChapter,
  BoardExamPaper,
  BoardMcq,
  BoardStandard,
  BoardStream,
  BoardTab,
  GcertAdminContentItem,
  GcertTestResult,
} from '../types/gshseb';
import { Language, StudioDropdownOptions } from '../types/portal';
import {
  canAccessAdminContent,
  filterVisibleSubjects,
  getActiveStudyModes,
  resolveStudyModeLabel,
} from '../utils/entitlementUtils';
import { buildGcertPath, parseGcertPath } from '../utils/gcertEngine';
import { BoardPdfModal } from './BoardPdfModal';
import { ContentThumbnailCard } from './ContentThumbnailCard';
import { GcertAdminPanel } from './GcertAdminPanel';
import { GcertChapterView } from './GcertChapterView';
import { GcertTestEngine } from './GcertTestEngine';

const BASE_HANDCRAFTED_CHAPTERS: BoardChapter[] = [
  ...STD_6_TO_10_CHAPTERS,
  ...STD_11_12_CHAPTERS,
  ...EXTRA_BOARD_CHAPTERS,
  ...ALL_EXTRA_SUBJECT_CHAPTERS,
];
const ALL_CHAPTERS: BoardChapter[] = buildCompleteBookChapters(BASE_HANDCRAFTED_CHAPTERS);
const STANDARDS: BoardStandard[] = [6, 7, 8, 9, 10, 11, 12];
const PERF_STORAGE_KEY = 'bgp_board_perf_v1';
const GCERT_USER_STATE_KEY = 'bgp_gcert_state_v1';
const GCERT_CMS_KEY = 'bgp_gcert_cms_v1';

interface GcertUserState {
  completedChapterIds: string[];
  bookmarkedChapterIds: string[];
  revisionHistory: { chapterId: string; title: string; visitedAt: string }[];
  testResults: GcertTestResult[];
}

const EMPTY_GCERT_STATE: GcertUserState = {
  completedChapterIds: [],
  bookmarkedChapterIds: [],
  revisionHistory: [],
  testResults: [],
};

function loadGcertUserState(): GcertUserState {
  try {
    const raw = localStorage.getItem(GCERT_USER_STATE_KEY);
    if (!raw) return EMPTY_GCERT_STATE;
    const p = JSON.parse(raw) as Partial<GcertUserState>;
    return {
      completedChapterIds: Array.isArray(p.completedChapterIds) ? p.completedChapterIds : [],
      bookmarkedChapterIds: Array.isArray(p.bookmarkedChapterIds) ? p.bookmarkedChapterIds : [],
      revisionHistory: Array.isArray(p.revisionHistory) ? p.revisionHistory : [],
      testResults: Array.isArray(p.testResults) ? p.testResults : [],
    };
  } catch {
    return EMPTY_GCERT_STATE;
  }
}

function loadLocalCms(): GcertAdminContentItem[] {
  try {
    const raw = localStorage.getItem(GCERT_CMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GcertAdminContentItem[]) : [];
  } catch {
    return [];
  }
}

interface AttemptRecord {
  selectedIndex: number;
  correct: boolean;
  subjectId: string;
  standard: BoardStandard;
  stream: BoardStream;
  chapterId: string;
  timestamp: number;
}

interface BoardPerfState {
  attempts: Record<string, AttemptRecord>;
  currentStreak: number;
  bestStreak: number;
  totalAnswered: number;
  totalCorrect: number;
}

const EMPTY_PERF: BoardPerfState = {
  attempts: {},
  currentStreak: 0,
  bestStreak: 0,
  totalAnswered: 0,
  totalCorrect: 0,
};

function loadBoardPerf(): BoardPerfState {
  try {
    const raw = localStorage.getItem(PERF_STORAGE_KEY);
    if (!raw) return EMPTY_PERF;
    const parsed = JSON.parse(raw) as Partial<BoardPerfState>;
    return {
      attempts: parsed.attempts && typeof parsed.attempts === 'object' ? parsed.attempts : {},
      currentStreak: typeof parsed.currentStreak === 'number' ? parsed.currentStreak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      totalAnswered: typeof parsed.totalAnswered === 'number' ? parsed.totalAnswered : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
    };
  } catch {
    return EMPTY_PERF;
  }
}

interface IndexedMcq extends BoardMcq {
  chapterId: string;
  chapterTitle: { gu: string; en: string };
  subjectId: string;
  standard: BoardStandard;
  stream: BoardStream;
}

const THEME_STYLES = {
  formula: { bg: 'bg-teal-50/80/70', border: 'border-teal-200', tag: 'text-teal-800', gu: 'સૂત્ર બેંક', en: 'Formula' },
  concept: { bg: 'bg-emerald-50/70', border: 'border-emerald-200', tag: 'text-emerald-700', gu: 'ખ્યાલ નકશો', en: 'Concept' },
  timeline: { bg: 'bg-amber-50/70', border: 'border-amber-200', tag: 'text-amber-700', gu: 'ટાઇમલાઇન', en: 'Timeline' },
  trap: { bg: 'bg-rose-50/70', border: 'border-rose-200', tag: 'text-rose-700', gu: 'બોર્ડ ટ્રેપ', en: 'Board Trap' },
  oneliner: { bg: 'bg-teal-50/70', border: 'border-teal-200', tag: 'text-teal-700', gu: 'વન-લાઇનર', en: 'One-Liner' },
};

interface BoardHubProps {
  lang: Language;
  activePlanId?: string | null;
  isAdmin?: boolean;
  isSignedIn?: boolean;
  studioOptions?: StudioDropdownOptions;
  onNavigatePlans?: () => void;
  onOpenSignIn?: () => void;
}

export function BoardHub({
  lang,
  activePlanId = null,
  isAdmin = false,
  isSignedIn = false,
  studioOptions,
  onNavigatePlans,
  onOpenSignIn,
}: BoardHubProps) {
  const [standard, setStandard] = useState<BoardStandard>(() => {
    const parsed = typeof window !== 'undefined' ? parseGcertPath(window.location.pathname) : { isGcert: false };
    return parsed.standard ?? 10;
  });
  const [stream, setStream] = useState<BoardStream>(() => {
    const parsed = typeof window !== 'undefined' ? parseGcertPath(window.location.pathname) : { isGcert: false };
    return parsed.stream && parsed.stream !== 'general' ? parsed.stream : 'science';
  });
  const [subjectId, setSubjectId] = useState<string>(() => {
    const parsed = typeof window !== 'undefined' ? parseGcertPath(window.location.pathname) : { isGcert: false };
    return parsed.subjectId ?? 'all';
  });
  const [tab, setTab] = useState<BoardTab>('chapters');
  const [query, setQuery] = useState('');

  const [activeChapter, setActiveChapter] = useState<BoardChapter | null>(null);
  const [activePaper, setActivePaper] = useState<BoardExamPaper | null>(null);
  const [pdfChapter, setPdfChapter] = useState<BoardChapter | null>(null);
  const [pdfPaper, setPdfPaper] = useState<BoardExamPaper | null>(null);

  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [revealedAns, setRevealedAns] = useState<Record<string, boolean>>({});
  const [onlyWeakMcqs, setOnlyWeakMcqs] = useState(false);
  const [perfScope, setPerfScope] = useState<'current' | 'all'>('all');
  const [confirmResetPerf, setConfirmResetPerf] = useState(false);
  const [studyModeFilter, setStudyModeFilter] = useState<string>('all');
  const [perf, setPerf] = useState<BoardPerfState>(() => loadBoardPerf());
  const [gcertState, setGcertState] = useState<GcertUserState>(() => loadGcertUserState());
  const [cmsItems, setCmsItems] = useState<GcertAdminContentItem[]>(() => loadLocalCms());
  const [customChapters, setCustomChapters] = useState<BoardChapter[]>([]);

  useEffect(() => {
    let active = true;
    loadCustomGcertChapters(true)
      .then((records) => {
        if (active) setCustomChapters(records.map((r) => r.chapter));
      })
      .catch(() => {
        // Keep bundled catalog if offline
      });
    return () => {
      active = false;
    };
  }, []);

  const mergedChapters = useMemo<BoardChapter[]>(() => {
    if (customChapters.length === 0) return ALL_CHAPTERS;
    const overrideMap = new Map<string, BoardChapter>();
    for (const ch of customChapters) {
      overrideMap.set(`${ch.standard}|${ch.stream}|${ch.subjectId}|${ch.chapterNo}`, ch);
    }
    const usedKeys = new Set<string>();
    const combined = ALL_CHAPTERS.map((ch) => {
      const key = `${ch.standard}|${ch.stream}|${ch.subjectId}|${ch.chapterNo}`;
      const override = overrideMap.get(key);
      if (override) {
        usedKeys.add(key);
        return override;
      }
      return ch;
    });
    for (const [key, ch] of overrideMap.entries()) {
      if (!usedKeys.has(key)) combined.push(ch);
    }
    return combined;
  }, [customChapters]);

  const currentUser = auth.currentUser;
  const isVerifiedAdmin = Boolean(currentUser?.emailVerified && isAdminEmail(currentUser.email));

  useEffect(() => {
    try {
      localStorage.setItem(PERF_STORAGE_KEY, JSON.stringify(perf));
    } catch {
      // Ignore storage quota/privacy errors
    }
  }, [perf]);

  useEffect(() => {
    try {
      localStorage.setItem(GCERT_USER_STATE_KEY, JSON.stringify(gcertState));
    } catch {
      // Ignore storage quota/privacy errors
    }
  }, [gcertState]);

  useEffect(() => {
    try {
      localStorage.setItem(GCERT_CMS_KEY, JSON.stringify(cmsItems));
    } catch {
      // Ignore storage quota/privacy errors
    }
  }, [cmsItems]);

  // Dynamic SEO title & clean URL sync
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const effStream: BoardStream = standard === 11 || standard === 12 ? stream : 'general';
    const nextPath = buildGcertPath(standard, effStream, subjectId !== 'all' ? subjectId : undefined, activeChapter?.slug);
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
    const stdTitle = `Std ${standard}${effStream !== 'general' ? ` ${effStream.toUpperCase()}` : ''}`;
    document.title = activeChapter
      ? `${activeChapter.title[lang]} — ${stdTitle} | BharatGyanPath GCERT`
      : `GCERT ${stdTitle} Study Material, MCQs & Model Papers | BharatGyanPath`;
  }, [standard, stream, subjectId, activeChapter, lang]);

  const openChapter = (ch: BoardChapter) => {
    setActiveChapter(ch);
    setGcertState((prev) => ({
      ...prev,
      revisionHistory: [
        { chapterId: ch.id, title: ch.title[lang], visitedAt: new Date().toISOString() },
        ...prev.revisionHistory.filter((r) => r.chapterId !== ch.id),
      ].slice(0, 15),
    }));
  };

  const toggleCompleteChapter = (chapterId: string) => {
    setGcertState((prev) => ({
      ...prev,
      completedChapterIds: prev.completedChapterIds.includes(chapterId)
        ? prev.completedChapterIds.filter((id) => id !== chapterId)
        : [...prev.completedChapterIds, chapterId],
    }));
  };

  const toggleBookmarkChapter = (chapterId: string) => {
    setGcertState((prev) => ({
      ...prev,
      bookmarkedChapterIds: prev.bookmarkedChapterIds.includes(chapterId)
        ? prev.bookmarkedChapterIds.filter((id) => id !== chapterId)
        : [...prev.bookmarkedChapterIds, chapterId],
    }));
  };

  const handleSaveTestResult = (res: GcertTestResult) => {
    setGcertState((prev) => ({
      ...prev,
      testResults: [res, ...prev.testResults].slice(0, 25),
    }));
  };

  const handleSaveCmsItem = (item: GcertAdminContentItem) => {
    setCmsItems((prev) => {
      const exists = prev.some((x) => x.id === item.id);
      return exists ? prev.map((x) => (x.id === item.id ? item : x)) : [item, ...prev];
    });
  };

  const handleDeleteCmsItem = (id: string) => {
    setCmsItems((prev) => prev.filter((x) => x.id !== id));
  };

  const handleBulkCmsImport = (items: GcertAdminContentItem[]) => {
    setCmsItems((prev) => [...items, ...prev]);
  };

  const isSenior = standard === 11 || standard === 12;
  const effectiveStream: BoardStream = isSenior ? stream : 'general';

  const subjectMap = useMemo(() => new Map(BOARD_SUBJECTS.map((s) => [s.id, s])), []);

  const globalMcqs = useMemo<IndexedMcq[]>(
    () =>
      mergedChapters.flatMap((ch) =>
        ch.mcqs.map((q) => ({
          ...q,
          chapterId: ch.id,
          chapterTitle: ch.title,
          subjectId: ch.subjectId,
          standard: ch.standard,
          stream: ch.stream,
        })),
      ),
    [mergedChapters],
  );

  const globalMcqMap = useMemo(
    () => new Map(globalMcqs.map((q) => [q.id, q])),
    [globalMcqs],
  );

  const chapterByKey = useMemo(() => {
    const map = new Map<string, BoardChapter>();
    for (const ch of mergedChapters) {
      map.set(`${ch.standard}|${ch.stream}|${ch.subjectId}|${ch.chapterNo}`, ch);
    }
    return map;
  }, [mergedChapters]);

  const visibleAllSubjects = useMemo(
    () => (studioOptions ? filterVisibleSubjects(BOARD_SUBJECTS, studioOptions) : BOARD_SUBJECTS),
    [studioOptions],
  );

  const studyModes = useMemo(
    () => (studioOptions ? getActiveStudyModes(studioOptions) : []),
    [studioOptions],
  );

  const availableSubjects = useMemo(
    () =>
      visibleAllSubjects.filter(
        (s) => s.standards.includes(standard) && s.stream === effectiveStream,
      ),
    [visibleAllSubjects, standard, effectiveStream],
  );

  const chaptersForSelection = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mergedChapters.filter((ch) => {
      if (ch.standard !== standard || ch.stream !== effectiveStream) return false;
      if (subjectId !== 'all' && ch.subjectId !== subjectId) return false;
      if (studyModeFilter !== 'all' && ch.studyModeId !== studyModeFilter) return false;
      if (!q) return true;
      return (
        ch.title.gu.toLowerCase().includes(q) ||
        ch.title.en.toLowerCase().includes(q) ||
        ch.quickBrief.gu.toLowerCase().includes(q) ||
        ch.quickBrief.en.toLowerCase().includes(q)
      );
    });
  }, [mergedChapters, standard, effectiveStream, subjectId, studyModeFilter, query]);

  const syllabusForSelection = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = COMPLETE_SYLLABUS_ROADMAP.filter((entry) => {
      if (entry.standard !== standard || entry.stream !== effectiveStream) return false;
      if (subjectId !== 'all' && entry.subjectId !== subjectId) return false;
      return true;
    });
    if (!q) return base;
    return base
      .map((entry) => ({
        ...entry,
        chapters: entry.chapters.filter(
          (c) => c.gu.toLowerCase().includes(q) || c.en.toLowerCase().includes(q),
        ),
      }))
      .filter((entry) => entry.chapters.length > 0);
  }, [standard, effectiveStream, subjectId, query]);

  const papersForSelection = useMemo(() => {
    const exact = BOARD_EXAM_PAPERS.filter(
      (p) => p.standard === standard && p.stream === effectiveStream,
    );
    return exact.length > 0 ? exact : BOARD_EXAM_PAPERS;
  }, [standard, effectiveStream]);

  const allMcqs = useMemo(
    () =>
      chaptersForSelection.flatMap((ch) =>
        ch.mcqs.map((q) => ({
          ...q,
          chapterId: ch.id,
          chapterTitle: ch.title[lang],
          subjectId: ch.subjectId,
          standard: ch.standard,
          stream: ch.stream,
        })),
      ),
    [chaptersForSelection, lang],
  );

  const visibleMcqs = useMemo(() => {
    if (!onlyWeakMcqs) return allMcqs;
    return allMcqs.filter((q) => {
      const rec = perf.attempts[q.id];
      return rec && !rec.correct;
    });
  }, [allMcqs, onlyWeakMcqs, perf.attempts]);

  const allTheoryQs = useMemo(
    () =>
      chaptersForSelection.flatMap((ch) =>
        ch.theoryQuestions.map((tq) => ({
          ...tq,
          chapterTitle: ch.title[lang],
          subjectId: ch.subjectId,
        })),
      ),
    [chaptersForSelection, lang],
  );

  const allThemeNotes = useMemo(
    () =>
      chaptersForSelection.flatMap((ch) =>
        ch.themeNotes.map((tn) => ({
          ...tn,
          chapterTitle: ch.title[lang],
          subjectId: ch.subjectId,
        })),
      ),
    [chaptersForSelection, lang],
  );

  const attemptedCount = allMcqs.filter((q) => typeof mcqAnswers[q.id] === 'number').length;
  const correctCount = allMcqs.filter((q) => mcqAnswers[q.id] === q.correctIndex).length;
  const wrongSessionCount = attemptedCount - correctCount;
  const sessionAccuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
  const weakInSelectionCount = allMcqs.filter((q) => {
    const rec = perf.attempts[q.id];
    return rec && !rec.correct;
  }).length;

  const perfSummary = useMemo(() => {
    const entries = Object.entries(perf.attempts).filter(([, rec]) => {
      if (perfScope === 'current') {
        return rec.standard === standard && rec.stream === effectiveStream;
      }
      return true;
    });
    const uniqueAttempted = entries.length;
    const uniqueCorrect = entries.filter(([, rec]) => rec.correct).length;
    const uniqueWrong = uniqueAttempted - uniqueCorrect;
    const accuracy = uniqueAttempted > 0 ? Math.round((uniqueCorrect / uniqueAttempted) * 100) : 0;

    const bySubject = new Map<string, { subjectId: string; attempted: number; correct: number }>();
    for (const [, rec] of entries) {
      const cur = bySubject.get(rec.subjectId) ?? {
        subjectId: rec.subjectId,
        attempted: 0,
        correct: 0,
      };
      cur.attempted += 1;
      if (rec.correct) cur.correct += 1;
      bySubject.set(rec.subjectId, cur);
    }
    const subjectStats = Array.from(bySubject.values())
      .map((row) => ({
        ...row,
        accuracy: row.attempted > 0 ? Math.round((row.correct / row.attempted) * 100) : 0,
      }))
      .sort((a, b) => a.accuracy - b.accuracy);

    const weakQuestions = entries
      .filter(([, rec]) => !rec.correct)
      .map(([qid]) => globalMcqMap.get(qid))
      .filter((q): q is IndexedMcq => Boolean(q));

    return {
      uniqueAttempted,
      uniqueCorrect,
      uniqueWrong,
      accuracy,
      subjectStats,
      weakQuestions,
    };
  }, [perf.attempts, perfScope, standard, effectiveStream, globalMcqMap]);

  const recordMcqAttempt = (
    q: { id: string; correctIndex: number; subjectId: string; standard: BoardStandard; stream: BoardStream; chapterId: string },
    optionIndex: number,
  ) => {
    const isCorrect = optionIndex === q.correctIndex;
    setMcqAnswers((prev) => ({ ...prev, [q.id]: optionIndex }));
    setPerf((prev) => {
      const nextStreak = isCorrect ? prev.currentStreak + 1 : 0;
      return {
        attempts: {
          ...prev.attempts,
          [q.id]: {
            selectedIndex: optionIndex,
            correct: isCorrect,
            subjectId: q.subjectId,
            standard: q.standard,
            stream: q.stream,
            chapterId: q.chapterId,
            timestamp: Date.now(),
          },
        },
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        totalAnswered: prev.totalAnswered + 1,
        totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
      };
    });
  };

  const handleResetPerf = () => {
    setPerf(EMPTY_PERF);
    setMcqAnswers({});
    setOnlyWeakMcqs(false);
    setConfirmResetPerf(false);
  };

  const handleSelectStandard = (nextStd: BoardStandard) => {
    setStandard(nextStd);
    setSubjectId('all');
    setActiveChapter(null);
    setActivePaper(null);
    setMcqAnswers({});
    setOnlyWeakMcqs(false);
  };

  const handleSelectStream = (nextStream: BoardStream) => {
    setStream(nextStream);
    setSubjectId('all');
    setActiveChapter(null);
    setActivePaper(null);
    setMcqAnswers({});
    setOnlyWeakMcqs(false);
  };

  // ===================== 9-TAB CHAPTER DETAIL VIEW (BOOK MODE) =====================
  if (activeChapter) {
    const subj = subjectMap.get(activeChapter.subjectId);
    const sameSubjectChapters = mergedChapters.filter(
      (c) =>
        c.standard === activeChapter.standard &&
        c.stream === activeChapter.stream &&
        c.subjectId === activeChapter.subjectId,
    ).sort((a, b) => a.chapterNo - b.chapterNo);
    const currIdx = sameSubjectChapters.findIndex((c) => c.id === activeChapter.id);
    const prevChapter = currIdx > 0 ? sameSubjectChapters[currIdx - 1] : null;
    const nextChapter =
      currIdx >= 0 && currIdx < sameSubjectChapters.length - 1
        ? sameSubjectChapters[currIdx + 1]
        : null;

    return (
      <>
        {/* Digital Book Navigation Strip */}
        <div className="max-w-[1040px] mx-auto px-4 lg:px-6 pt-5">
          <div className="rounded-2xl bg-white border border-stone-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs shadow-2xs">
            <div className="flex items-center gap-2 min-w-0">
              <BookOpen className="w-4 h-4 text-[#0F766E] shrink-0" />
              <span className="font-extrabold text-slate-900 shrink-0">
                {lang === 'gu' ? 'બુક મોડ:' : 'Book Mode:'}
              </span>
              <select
                aria-label="Jump to chapter in this book"
                value={activeChapter.id}
                onChange={(e) => {
                  const chosen = sameSubjectChapters.find((c) => c.id === e.target.value);
                  if (chosen) openChapter(chosen);
                }}
                className="max-w-[220px] sm:max-w-[320px] truncate px-2.5 py-1.5 rounded-lg border border-stone-200 bg-[#FAF8F4] font-semibold text-slate-800"
              >
                {sameSubjectChapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    Ch. {c.chapterNo}: {c.title[lang]}
                  </option>
                ))}
              </select>
              <span className="text-[11px] font-bold text-slate-400 tabular-nums shrink-0">
                ({currIdx + 1}/{sameSubjectChapters.length})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!prevChapter}
                onClick={() => prevChapter && openChapter(prevChapter)}
                className="px-3 py-1.5 rounded-lg border border-stone-200 font-bold text-slate-700 hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
              >
                ← {lang === 'gu' ? 'પાછલું' : 'Prev'}
              </button>
              <button
                type="button"
                disabled={!nextChapter}
                onClick={() => nextChapter && openChapter(nextChapter)}
                className="px-3 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white font-bold disabled:opacity-40 cursor-pointer"
              >
                {lang === 'gu' ? 'આગલું' : 'Next'} →
              </button>
            </div>
          </div>
        </div>

        <GcertChapterView
          chapter={activeChapter}
          subject={subj}
          lang={lang}
          isCompleted={gcertState.completedChapterIds.includes(activeChapter.id)}
          isBookmarked={gcertState.bookmarkedChapterIds.includes(activeChapter.id)}
          mcqAnswers={mcqAnswers}
          onBack={() => setActiveChapter(null)}
          onOpenPdf={() => setPdfChapter(activeChapter)}
          onToggleComplete={toggleCompleteChapter}
          onToggleBookmark={toggleBookmarkChapter}
          onRecordMcq={recordMcqAttempt}
          canAccessFull={canAccessAdminContent({
            scope: 'gcert',
            standard: activeChapter.standard,
            isAdminAdded: activeChapter.isAdminAdded,
            accessTier: activeChapter.accessTier,
            activePlanId,
            isAdmin,
          })}
          isSignedIn={isSignedIn}
          onViewPlans={onNavigatePlans}
          onOpenSignIn={onOpenSignIn}
        />
        <BoardPdfModal
          isOpen={Boolean(pdfChapter)}
          onClose={() => setPdfChapter(null)}
          chapter={pdfChapter}
          subjects={BOARD_SUBJECTS}
          uiLang={lang}
        />
      </>
    );
  }

  // ===================== EXAM PAPER VIEWER =====================
  if (activePaper) {
    return (
      <div className="max-w-[1040px] mx-auto px-4 lg:px-6 py-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActivePaper(null)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'gu' ? 'મોડેલ પેપર યાદી પર પાછા જાઓ' : 'Back to Model Papers'}</span>
          </button>

          <button
            type="button"
            onClick={() => setPdfPaper(activePaper)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{lang === 'gu' ? 'પેપર PDF ડાઉનલોડ' : 'Download Paper PDF'}</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200/85 p-5 sm:p-8 shadow-2xs space-y-6">
          <div className="border-b-2 border-slate-900 pb-4 space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#E11D48]">
              {activePaper.yearLabel} · {activePaper.totalMarks}{' '}
              {lang === 'gu' ? 'ગુણ' : 'Marks'} · {activePaper.durationMinutes}{' '}
              {lang === 'gu' ? 'મિનિટ' : 'Mins'}
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {activePaper.title[lang]}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">{activePaper.blueprintNote[lang]}</p>
          </div>

          {activePaper.sections.map((sec) => (
            <section key={sec.code} className="space-y-3">
              <div className="bg-stone-100 border border-stone-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold text-slate-900">{sec.title[lang]}</h2>
                <span className="text-xs text-slate-600">{sec.instructions[lang]}</span>
              </div>

              <div className="space-y-3">
                {sec.items.map((item) => {
                  const keyId = `${activePaper.id}-${item.number}`;
                  const open = Boolean(revealedAns[keyId]);
                  return (
                    <div key={item.number} className="rounded-xl border border-stone-200 p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-bold text-slate-900">
                          <span className="text-[#0F766E] mr-1.5">Q{item.number}.</span>
                          {item.question[lang]}
                        </p>
                        <span className="px-2 py-0.5 rounded bg-teal-50/80 text-[#0F766E] text-[11px] font-extrabold shrink-0">
                          {item.marks}M
                        </span>
                      </div>

                      {item.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {item.options.map((opt, oi) => (
                            <div key={oi} className="flex items-center gap-2 text-xs sm:text-sm text-slate-800 px-3 py-1.5 rounded-lg bg-[#FAF9F6] border border-stone-200">
                              <span className="w-5 h-5 rounded-full bg-white border border-slate-300 text-[11px] font-bold flex items-center justify-center shrink-0">
                                {String.fromCharCode(65 + oi)}
                              </span>
                              <span>{opt[lang]}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {item.answer && (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedAns((prev) => ({ ...prev, [keyId]: !prev[keyId] }))
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                        >
                          {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>
                            {open
                              ? lang === 'gu'
                                ? 'જવાબ છુપાવો'
                                : 'Hide Answer'
                              : lang === 'gu'
                                ? 'મોડેલ ઉત્તર જુઓ'
                                : 'Show Model Answer'}
                          </span>
                        </button>
                      )}

                      {open && item.answer && (
                        <div className="rounded-lg bg-emerald-50/75 border border-emerald-200 p-3 text-xs sm:text-sm text-slate-900">
                          {typeof item.correctIndex === 'number' && (
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#16A34A] text-white text-[10px] font-extrabold mr-1.5">
                              {String.fromCharCode(65 + item.correctIndex)}
                            </span>
                          )}
                          {item.answer[lang]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <BoardPdfModal
          isOpen={Boolean(pdfPaper)}
          onClose={() => setPdfPaper(null)}
          paper={pdfPaper}
          subjects={BOARD_SUBJECTS}
          uiLang={lang}
        />
      </div>
    );
  }

  // ===================== MAIN BOARD HUB =====================
  return (
    <div className="max-w-[1380px] mx-auto px-4 lg:px-6 py-5 space-y-5">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-stone-200/85 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
              <GraduationCap className="w-4 h-4" />
              <span>
                {lang === 'gu'
                  ? 'ગુજરાત બોર્ડ · GSHSEB / GCERT (100% મફત)'
                  : 'Gujarat Board · GSHSEB / GCERT (100% Free)'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-[26px] font-extrabold text-slate-900 leading-snug">
              {lang === 'gu'
                ? 'ધોરણ 6 થી 12 — થિયરી, MCQs, PYQs અને મોડેલ પેપર'
                : 'Std 6 to 12 — Theory, MCQs, PYQs & Model Papers'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === 'gu'
                ? 'GCERT અને GSEB અભ્યાસક્રમ મુજબ ધો. 6–10 અને ધો. 11–12 (Science, Commerce & Arts) ની સંપૂર્ણ નોટ્સ, થીમ-બેઝ્ડ રિવિઝન અને પ્રિન્ટ-રેડી A4 PDF.'
                : 'Complete syllabus-aligned notes, interactive MCQs, PYQ model answers, blueprint exam papers, and smart theme notes for Std 6–10 and 11–12 Science, Commerce & Arts.'}
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'gu' ? 'પ્રકરણ કે વિષય શોધો...' : 'Search chapter or topic...'}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#FAF9F6] border border-stone-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400"
            />
          </div>
        </div>

        {/* Standard Selector Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100">
          {STANDARDS.map((std) => {
            const active = standard === std;
            return (
              <button
                key={std}
                type="button"
                onClick={() => handleSelectStandard(std)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F766E] border-[#0F766E] text-white shadow-xs'
                    : 'bg-[#FAF9F6] border-stone-200 text-slate-700 hover:bg-stone-100'
                }`}
              >
                {lang === 'gu'
                  ? std === 10
                    ? 'ધો. 10 (SSC)'
                    : std === 12
                      ? 'ધો. 12 (HSC)'
                      : `ધો. ${std}`
                  : std === 10
                    ? 'Std 10 (SSC)'
                    : std === 12
                      ? 'Std 12 (HSC)'
                      : `Std ${std}`}
              </button>
            );
          })}
        </div>

        {/* Stream Selector for Std 11 & 12 */}
        {isSenior && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
              {lang === 'gu' ? 'પ્રવાહ:' : 'Stream:'}
            </span>
            {(
              [
                { id: 'science', label: lang === 'gu' ? 'Science (વિજ્ઞાન)' : 'Science' },
                { id: 'commerce', label: lang === 'gu' ? 'Commerce (વાણિજ્ય)' : 'Commerce' },
                { id: 'arts', label: lang === 'gu' ? 'Arts (વિનયન)' : 'Arts' },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => handleSelectStream(st.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  stream === st.id
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-stone-200 text-slate-700 hover:bg-[#FAF9F6]'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content Mode Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Study material type"
          className="flex flex-wrap items-center gap-1.5 bg-white border border-stone-200 rounded-xl p-1 shadow-2xs"
        >
          {(
            [
              { id: 'dashboard', icon: LayoutDashboard, label: lang === 'gu' ? 'ડેશબોર્ડ' : 'Dashboard' },
              { id: 'chapters', icon: BookOpen, label: lang === 'gu' ? 'પ્રકરણ' : 'Chapters' },
              { id: 'syllabus', icon: ListChecks, label: lang === 'gu' ? 'સિલેબસ' : 'Syllabus' },
              { id: 'mcqs', icon: ClipboardCheck, label: `MCQs (${allMcqs.length})` },
              { id: 'test', icon: Clock, label: lang === 'gu' ? 'ટેસ્ટ એન્જિન' : 'Mock Test' },
              { id: 'pyqs', icon: HelpCircle, label: `PYQs (${allTheoryQs.length})` },
              { id: 'papers', icon: FileSpreadsheet, label: lang === 'gu' ? 'મોડેલ પેપર' : 'Papers' },
              { id: 'themes', icon: Lightbulb, label: lang === 'gu' ? 'થીમ નોટ્સ' : 'Themes' },
              { id: 'performance', icon: BarChart3, label: lang === 'gu' ? 'પ્રદર્શન' : 'Progress' },
              { id: 'admin', icon: Settings, label: lang === 'gu' ? 'CMS' : 'Admin CMS' },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F766E] text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-[#FAF9F6] hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Subject Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubjectId('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              subjectId === 'all'
                ? 'bg-teal-50 border-teal-200 text-teal-700'
                : 'bg-white border-stone-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'gu' ? 'બધા વિષયો' : 'All Subjects'}
          </button>
          {availableSubjects.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSubjectId(s.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                subjectId === s.id
                  ? 'bg-teal-50 border-teal-200 text-teal-700'
                  : 'bg-white border-stone-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {s.name[lang]}
            </button>
          ))}
          {studyModes.length > 0 && (
            <select
              aria-label={lang === 'gu' ? 'સ્ટડી / રિવિઝન મોડ' : 'Study / Revision Mode'}
              value={studyModeFilter}
              onChange={(e) => setStudyModeFilter(e.target.value)}
              className="ml-auto px-3 py-1.5 rounded-lg text-xs font-bold border border-amber-200 bg-amber-50/70 text-amber-900 cursor-pointer"
            >
              <option value="all">
                {lang === 'gu' ? 'Not Selected / બધા મોડ' : 'Not Selected / All Modes'}
              </option>
              {studyModes.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name[lang]}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* TAB 0: Student Dashboard */}
      {tab === 'dashboard' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-1">
              <div className="text-[11px] font-bold text-slate-500">{lang === 'gu' ? 'પસંદ કરેલ ધોરણ' : 'Selected Std'}</div>
              <div className="text-xl font-extrabold text-[#0F766E]">
                {lang === 'gu' ? `ધો. ${standard}` : `Std ${standard}`}{isSenior ? ` (${stream.toUpperCase()})` : ''}
              </div>
              <div className="text-[11px] text-slate-500">{availableSubjects.length} {lang === 'gu' ? 'વિષયો' : 'Subjects'}</div>
            </div>
            <div className="bg-white rounded-2xl border border-emerald-200 p-4 space-y-1">
              <div className="text-[11px] font-bold text-emerald-700">{lang === 'gu' ? 'પૂર્ણ પ્રકરણો' : 'Completed Chapters'}</div>
              <div className="text-2xl font-extrabold text-emerald-700 tabular-nums">
                {chaptersForSelection.filter((c) => gcertState.completedChapterIds.includes(c.id)).length} / {chaptersForSelection.length}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-teal-200 p-4 space-y-1">
              <div className="text-[11px] font-bold text-[#0F766E]">{lang === 'gu' ? 'બુકમાર્ક્સ' : 'Bookmarks'}</div>
              <div className="text-2xl font-extrabold text-[#0F766E] tabular-nums">{gcertState.bookmarkedChapterIds.length}</div>
            </div>
            <div className="bg-white rounded-2xl border border-amber-200 p-4 space-y-1">
              <div className="text-[11px] font-bold text-amber-700">{lang === 'gu' ? 'આપેલા મોક ટેસ્ટ' : 'Tests Taken'}</div>
              <div className="text-2xl font-extrabold text-amber-700 tabular-nums">{gcertState.testResults.length}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-1.5">
                <Bookmark className="w-4 h-4 text-[#0F766E]" />
                <span>{lang === 'gu' ? 'બુકમાર્ક કરેલા પ્રકરણો' : 'Bookmarked Chapters'}</span>
              </h3>
              {gcertState.bookmarkedChapterIds.length === 0 ? (
                <p className="text-xs text-slate-500">
                  {lang === 'gu' ? 'કોઈ પણ પ્રકરણ ખોલીને “બુકમાર્ક” કરો.' : 'Open any chapter and click Bookmark to pin it here.'}
                </p>
              ) : (
                <div className="space-y-2">
                  {gcertState.bookmarkedChapterIds.map((bid) => {
                    const ch = mergedChapters.find((c) => c.id === bid);
                    if (!ch) return null;
                    return (
                      <button
                        key={bid}
                        type="button"
                        onClick={() => openChapter(ch)}
                        className="w-full text-left px-3 py-2 rounded-xl border border-stone-200 bg-[#FAF8F4] hover:bg-teal-50 text-xs font-bold text-slate-800 cursor-pointer"
                      >
                        Std {ch.standard} · {ch.title[lang]}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0F766E]" />
                <span>{lang === 'gu' ? 'તાજેતરના ટેસ્ટ પરિણામો & રિવિઝન' : 'Recent Test Results & Revision History'}</span>
              </h3>
              {gcertState.testResults.length === 0 && gcertState.revisionHistory.length === 0 ? (
                <p className="text-xs text-slate-500">
                  {lang === 'gu' ? 'અહીં તમારા મોક ટેસ્ટ અને તાજેતરમાં વાંચેલા પ્રકરણોની યાદી દેખાશે.' : 'Your completed mock tests and recently revised chapters will appear here.'}
                </p>
              ) : (
                <div className="space-y-2 text-xs">
                  {gcertState.testResults.slice(0, 4).map((tr) => (
                    <div key={tr.id} className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-50/70 border border-emerald-200">
                      <span className="font-bold text-slate-800 truncate">{tr.title}</span>
                      <span className="font-extrabold text-emerald-700 tabular-nums shrink-0">{tr.percentage}% ({tr.score}/{tr.maxScore})</span>
                    </div>
                  ))}
                  {gcertState.revisionHistory.slice(0, 4).map((rh) => (
                    <div key={rh.chapterId} className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FAF8F4] border border-stone-200">
                      <span className="font-semibold text-slate-700 truncate">{rh.title}</span>
                      <span className="text-[11px] text-slate-400 shrink-0">{rh.visitedAt.slice(0, 10)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: Chapters & Theory */}
      {tab === 'chapters' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {chaptersForSelection.map((ch) => {
            const subj = subjectMap.get(ch.subjectId);
            const done = gcertState.completedChapterIds.includes(ch.id);
            const saved = gcertState.bookmarkedChapterIds.includes(ch.id);
            return (
              <div
                key={ch.id}
                className="bg-white rounded-2xl border border-stone-200/85 p-5 shadow-2xs flex flex-col justify-between gap-4 hover:border-teal-200 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="text-[#0F766E]">
                      {subj?.name[lang]} · Ch. {ch.chapterNo}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {!canAccessAdminContent({
                        scope: 'gcert',
                        standard: ch.standard,
                        isAdminAdded: ch.isAdminAdded,
                        accessTier: ch.accessTier,
                        activePlanId,
                        isAdmin,
                      }) && (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-extrabold">
                          <Lock className="w-2.5 h-2.5" />
                          <span>{lang === 'gu' ? 'લૉક' : 'Locked'}</span>
                        </span>
                      )}
                      {ch.studyModeId && (
                        <span className="px-2 py-0.5 rounded bg-teal-50 border border-teal-200 text-[#0F766E] text-[10px] font-bold">
                          {(studioOptions
                            ? resolveStudyModeLabel(ch.studyModeId, studioOptions, ch.studyModeLabel)?.[lang]
                            : undefined) ?? ch.studyModeLabel?.[lang]}
                        </span>
                      )}
                      {done && (
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-extrabold">
                          DONE
                        </span>
                      )}
                      {saved && <Bookmark className="w-3.5 h-3.5 text-[#0F766E] fill-[#0F766E]" />}
                      {ch.isImp && (
                        <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 text-[10px] font-extrabold">
                          IMP
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <h2 className="text-base font-extrabold text-slate-900 leading-snug">
                        {ch.title[lang]}
                      </h2>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {ch.quickBrief[lang]}
                      </p>
                    </div>
                    {ch.thumbnail && (
                      <ContentThumbnailCard thumbnail={ch.thumbnail} lang={lang} size="sm" />
                    )}
                  </div>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {ch.mcqs.length} MCQs · {ch.theoryQuestions.length} PYQs · {ch.themeNotes.length}{' '}
                    {lang === 'gu' ? 'થીમ કાર્ડ' : 'Theme Cards'}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => openChapter(ch)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{lang === 'gu' ? '9-ટેબ વાંચો' : 'Open 9-Tab Chapter'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPdfChapter(ch)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
            );
          })}

          {chaptersForSelection.length === 0 && (
            <div className="md:col-span-2 lg:col-span-3 bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-2">
              <p className="text-sm font-bold text-slate-900">
                {lang === 'gu'
                  ? 'આ ફિલ્ટર માટે હજી વધુ પ્રકરણો ઉમેરાઈ રહ્યા છે'
                  : 'More chapters for this filter are being added'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubjectId('all');
                  setQuery('');
                }}
                className="text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
              >
                {lang === 'gu' ? 'બધા વિષયો બતાવો' : 'Show all subjects'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 1B: Full Detailed Syllabus Roadmap */}
      {tab === 'syllabus' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-stone-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h2 className="text-base font-extrabold text-slate-900">
                {lang === 'gu'
                  ? `ધોરણ ${standard}${isSenior ? ` (${stream.toUpperCase()})` : ''} — વિગતવાર GCERT / GSHSEB અભ્યાસક્રમ`
                  : `Std ${standard}${isSenior ? ` (${stream.toUpperCase()})` : ''} — Detailed GCERT / GSHSEB Syllabus`}
              </h2>
              <p className="text-xs text-slate-600">
                {lang === 'gu'
                  ? 'અનુક્રમણિકાના દરેક પ્રકરણ માટે બુક-ટાઇપ નોટ્સ, MCQs, સ્વાધ્યાય Q&A અને રિવિઝન હવે અહીંથી સીધું ખુલશે.'
                  : 'Every single chapter in the textbook index now opens directly into a 9-tab Book-Style Study Guide with MCQs, Q&A & revision.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTab('mcqs')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? 'MCQs પ્રેક્ટિસ શરૂ કરો' : 'Start MCQ Practice'}</span>
            </button>
          </div>

          {syllabusForSelection.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {syllabusForSelection.map((entry) => {
                const subj = subjectMap.get(entry.subjectId);
                const impCount = entry.chapters.filter((c) => c.imp).length;
                return (
                  <div
                    key={`${entry.standard}-${entry.stream}-${entry.subjectId}`}
                    className="bg-white rounded-2xl border border-stone-200/85 p-5 shadow-2xs space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-stone-100 pb-3">
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900">
                          {subj?.name[lang] ?? entry.subjectId}
                        </h3>
                        <p className="text-xs text-slate-500 font-medium">
                          {entry.weightageNote[lang]}
                        </p>
                      </div>
                      <span className="text-[11px] font-bold text-[#0F766E] bg-teal-50/80 px-2.5 py-1 rounded-lg tabular-nums">
                        {entry.chapters.length} {lang === 'gu' ? 'પ્રકરણ' : 'Ch'} · {impCount} IMP
                      </span>
                    </div>

                    <ul className="divide-y divide-slate-100">
                      {entry.chapters.map((chItem) => {
                        const interactive = chapterByKey.get(
                          `${entry.standard}|${entry.stream}|${entry.subjectId}|${chItem.no}`,
                        );
                        return (
                          <li
                            key={chItem.no}
                            className="py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm"
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span className="w-6 h-6 rounded-lg bg-stone-100 text-slate-700 text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                                {chItem.no}
                              </span>
                              <div className="min-w-0">
                                <span className="font-semibold text-slate-800 block leading-snug">
                                  {chItem[lang]}
                                </span>
                                {chItem.imp && (
                                  <span className="text-[10px] font-extrabold text-rose-700">
                                    BOARD IMP
                                  </span>
                                )}
                              </div>
                            </div>

                            {interactive ? (
                              <button
                                type="button"
                                onClick={() => openChapter(interactive)}
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-bold shrink-0 cursor-pointer"
                              >
                                {lang === 'gu' ? 'બુક નોટ્સ & MCQs' : 'Notes & MCQs'}
                              </button>
                            ) : (
                              <span className="text-[11px] font-semibold text-slate-400 shrink-0">
                                {lang === 'gu' ? 'સિલેબસ' : 'Listed'}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-slate-900">
                {lang === 'gu'
                  ? `ધોરણ ${standard} માટે વિગતવાર સિલેબસ રોડમેપ ઉમેરાઈ રહ્યો છે — હાલમાં ધોરણ 6–10 અને ધોરણ 12 નો સંપૂર્ણ રોડમેપ ઉપલબ્ધ છે.`
                  : `Full unit roadmap for Std ${standard} is being expanded — complete roadmaps for Std 6–10 and Std 12 are ready.`}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setTab('chapters')}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
                >
                  {lang === 'gu' ? `ધો. ${standard} પ્રકરણો જુઓ` : `Open Std ${standard} Chapters`}
                </button>
                {standard === 11 && (
                  <button
                    type="button"
                    onClick={() => handleSelectStandard(12)}
                    className="px-3.5 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
                  >
                    {lang === 'gu' ? 'ધોરણ 12 બોર્ડ સિલેબસ જુઓ' : 'View Std 12 Board Syllabus'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Interactive MCQs with Live Performance Strip */}
      {tab === 'mcqs' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-stone-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-bold tabular-nums">
              <span className="text-slate-900">
                {lang === 'gu' ? 'સ્કોર:' : 'Score:'}{' '}
                <span className="text-emerald-700">{correctCount}</span> / {allMcqs.length}
              </span>
              <span className="text-slate-600">
                {lang === 'gu' ? 'પ્રયાસ:' : 'Attempted:'}{' '}
                <span className="text-slate-900">{attemptedCount}</span>
              </span>
              <span className="text-rose-700">
                {lang === 'gu' ? 'ખોટા:' : 'Wrong:'} {wrongSessionCount}
              </span>
              <span className="text-[#0F766E]">
                {lang === 'gu' ? 'ચોકસાઈ:' : 'Accuracy:'} {sessionAccuracy}%
              </span>
              <span className="inline-flex items-center gap-1 text-amber-700">
                <Flame className="w-3.5 h-3.5" />
                {lang === 'gu' ? `સ્ટ્રીક: ${perf.currentStreak}` : `Streak: ${perf.currentStreak}`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {weakInSelectionCount > 0 && (
                <button
                  type="button"
                  onClick={() => setOnlyWeakMcqs((v) => !v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    onlyWeakMcqs
                      ? 'bg-rose-600 border-rose-600 text-white'
                      : 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
                  }`}
                >
                  {lang === 'gu'
                    ? `નબળા પ્રશ્નો (${weakInSelectionCount})`
                    : `Weak Only (${weakInSelectionCount})`}
                </button>
              )}
              <button
                type="button"
                onClick={() => setTab('performance')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>{lang === 'gu' ? 'લાઇવ રિપોર્ટ' : 'Live Report'}</span>
              </button>
              {attemptedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setMcqAnswers({})}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'રીસેટ' : 'Reset'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {visibleMcqs.map((q, idx) => {
              const sel = mcqAnswers[q.id];
              const answered = typeof sel === 'number';
              const ok = sel === q.correctIndex;
              return (
                <div key={q.id} className="bg-white rounded-2xl border border-stone-200/85 p-5 space-y-3 shadow-2xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[#0F766E] truncate max-w-[70%]">{q.chapterTitle}</span>
                    {q.pyqTag && (
                      <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold text-[10px]">
                        {q.pyqTag}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-slate-900 leading-snug">
                    <span className="text-[#0F766E] mr-1.5">Q{idx + 1}.</span>
                    {q.question[lang]}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => {
                      let cls = 'bg-[#FAF9F6] border-stone-200 hover:bg-stone-100 text-slate-800';
                      if (answered) {
                        if (oi === q.correctIndex) cls = 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold';
                        else if (oi === sel) cls = 'bg-rose-50 border-rose-300 text-rose-900';
                        else cls = 'bg-white border-stone-200 text-slate-500';
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          onClick={() => recordMcqAttempt(q, oi)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-left text-xs cursor-pointer transition-colors ${cls}`}
                        >
                          <span className="w-5 h-5 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[11px] font-bold shrink-0">
                            {String.fromCharCode(65 + oi)}
                          </span>
                          <span>{opt[lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className={`rounded-lg p-2.5 text-xs flex items-start gap-2 ${ok ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                      {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
                      <span>{q.explanation[lang]}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {visibleMcqs.length === 0 && (
            <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-2">
              <p className="text-sm font-bold text-slate-900">
                {onlyWeakMcqs
                  ? lang === 'gu'
                    ? 'શાબાશ! આ વિભાગમાં કોઈ નબળો પ્રશ્ન બાકી નથી.'
                    : 'Great job! No weak questions remain in this filter.'
                  : lang === 'gu'
                    ? 'આ ફિલ્ટર માટે કોઈ MCQ મળ્યા નથી.'
                    : 'No MCQs found for this filter.'}
              </p>
              {onlyWeakMcqs && (
                <button
                  type="button"
                  onClick={() => setOnlyWeakMcqs(false)}
                  className="text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                >
                  {lang === 'gu' ? 'બધા MCQs બતાવો' : 'Show all MCQs'}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2B: Full MCQ Test Engine */}
      {tab === 'test' && (
        <GcertTestEngine
          lang={lang}
          standard={standard}
          stream={effectiveStream}
          subjectId={subjectId}
          subjectName={
            subjectId === 'all'
              ? lang === 'gu'
                ? 'બધા વિષયો'
                : 'All Subjects'
              : (subjectMap.get(subjectId)?.name[lang] ?? subjectId)
          }
          questionPool={allMcqs}
          onSaveResult={handleSaveTestResult}
        />
      )}

      {/* TAB 3: PYQs & Theory Q&A */}
      {tab === 'pyqs' && (
        <div className="space-y-3">
          {allTheoryQs.map((tq, idx) => {
            const open = Boolean(revealedAns[tq.id]);
            return (
              <div key={tq.id} className="bg-white rounded-2xl border border-stone-200/85 p-5 shadow-2xs space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#0F766E]">
                    Q{idx + 1} · {tq.chapterTitle} · {tq.marks} {lang === 'gu' ? 'ગુણ' : 'Marks'}
                  </span>
                  {tq.pyqTag && (
                    <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 text-[10px] font-bold">
                      {tq.pyqTag}
                    </span>
                  )}
                </div>
                <p className="text-sm sm:text-base font-bold text-slate-900">{tq.question[lang]}</p>
                <button
                  type="button"
                  onClick={() => setRevealedAns((prev) => ({ ...prev, [tq.id]: !prev[tq.id] }))}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                >
                  {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>
                    {open
                      ? lang === 'gu'
                        ? 'ઉત્તર છુપાવો'
                        : 'Hide Answer'
                      : lang === 'gu'
                        ? 'મોડેલ ઉત્તર જુઓ'
                        : 'Show Model Answer'}
                  </span>
                </button>
                {open && (
                  <div className="rounded-xl bg-emerald-50/75 border border-emerald-200 p-4 text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                    {tq.answer[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: Model Exam Papers */}
      {tab === 'papers' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-[#EEF7F5] border border-teal-200 px-4 py-2.5 text-xs font-bold text-[#0D3B35]">
            {lang === 'gu'
              ? 'નોંધ: નીચેના તમામ પ્રશ્નપત્રો સત્તાવાર બોર્ડ બ્લુપ્રિન્ટ પર આધારિત “BharatGyanPath Model Papers” છે.'
              : 'Note: All generated question papers below are labeled as BharatGyanPath Model Papers based on official blueprint patterns.'}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {papersForSelection.map((paper) => (
              <div
                key={paper.id}
                className="bg-white rounded-2xl border border-stone-200/85 p-5 shadow-2xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-[#E11D48]">BharatGyanPath Model · {paper.yearLabel}</span>
                    <span className="text-slate-600 tabular-nums">
                      {paper.totalMarks}M · {paper.durationMinutes}m
                    </span>
                  </div>
                  <h2 className="text-base font-extrabold text-slate-900">{paper.title[lang]}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{paper.blueprintNote[lang]}</p>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setActivePaper(paper)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'પેપર ખોલો' : 'Open Paper'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPdfPaper(paper)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>
              </div>
            </div>
          ))}
          </div>
        </div>
      )}

      {/* TAB 5: Smart Theme-Based Notes */}
      {tab === 'themes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allThemeNotes.map((tn) => {
            const st = THEME_STYLES[tn.theme];
            return (
              <div key={tn.id} className={`rounded-2xl border ${st.border} ${st.bg} p-5 space-y-2 shadow-2xs`}>
                <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider">
                  <span className={st.tag}>{st[lang]}</span>
                  <span className="text-slate-500 normal-case font-semibold truncate max-w-[160px]">
                    {tn.chapterTitle}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900">{tn.title[lang]}</h3>
                {tn.highlight && (
                  <div className="font-mono text-xs font-bold text-[#0F766E] bg-white border border-teal-200/80 rounded-lg px-3 py-1.5 inline-block">
                    {tn.highlight}
                  </div>
                )}
                <p className="text-sm text-slate-700 leading-relaxed">{tn.body[lang]}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 6: Live Student Performance Dashboard */}
      {tab === 'performance' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h2 className="text-lg font-extrabold text-slate-900 inline-flex items-center gap-2">
                <Target className="w-5 h-5 text-[#0F766E]" />
                <span>
                  {lang === 'gu'
                    ? 'વિદ્યાર્થી લાઇવ પ્રદર્શન રિપોર્ટ (Live Performance)'
                    : 'Student Live Performance Dashboard'}
                </span>
              </h2>
              <p className="text-xs text-slate-600">
                {lang === 'gu'
                  ? 'તમારો દરેક MCQ પ્રયાસ આપમેળે આ ડિવાઇસ પર સેવ થાય છે અને તરત જ અપડેટ થાય છે.'
                  : 'Every MCQ attempt is saved locally on this device and updates your accuracy live.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl border border-stone-200 p-1 bg-[#FAF9F6]">
                <button
                  type="button"
                  onClick={() => setPerfScope('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    perfScope === 'all' ? 'bg-white text-[#0F766E] shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  {lang === 'gu' ? 'બધા ધોરણ (6–12)' : 'All Std (6–12)'}
                </button>
                <button
                  type="button"
                  onClick={() => setPerfScope('current')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    perfScope === 'current' ? 'bg-white text-[#0F766E] shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  {lang === 'gu' ? `ફક્ત ધો. ${standard}` : `Std ${standard} Only`}
                </button>
              </div>

              {perf.totalAnswered > 0 && !confirmResetPerf && (
                <button
                  type="button"
                  onClick={() => setConfirmResetPerf(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'પ્રગતિ રીસેટ' : 'Reset Progress'}</span>
                </button>
              )}

              {confirmResetPerf && (
                <div className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-200 rounded-xl px-2.5 py-1.5">
                  <span className="text-[11px] font-bold text-rose-800">
                    {lang === 'gu' ? 'ખાતરી?' : 'Clear all?'}
                  </span>
                  <button
                    type="button"
                    onClick={handleResetPerf}
                    className="px-2 py-1 rounded-md bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                  >
                    {lang === 'gu' ? 'હા' : 'Yes'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetPerf(false)}
                    className="px-2 py-1 rounded-md bg-white border border-stone-200 text-slate-700 text-[11px] font-bold cursor-pointer"
                  >
                    {lang === 'gu' ? 'ના' : 'No'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-1">
              <div className="text-[11px] font-bold text-slate-500">
                {lang === 'gu' ? 'કુલ પ્રયાસ' : 'Attempted'}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
                {perfSummary.uniqueAttempted}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-emerald-200 p-4 space-y-1">
              <div className="text-[11px] font-bold text-emerald-700">
                {lang === 'gu' ? 'સાચા જવાબ' : 'Correct'}
              </div>
              <div className="text-2xl font-extrabold text-emerald-700 tabular-nums">
                {perfSummary.uniqueCorrect}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-rose-200 p-4 space-y-1">
              <div className="text-[11px] font-bold text-rose-700">
                {lang === 'gu' ? 'ખોટા જવાબ' : 'Wrong'}
              </div>
              <div className="text-2xl font-extrabold text-rose-700 tabular-nums">
                {perfSummary.uniqueWrong}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-teal-200 p-4 space-y-1">
              <div className="text-[11px] font-bold text-[#0F766E]">
                {lang === 'gu' ? 'ચોકસાઈ (Accuracy)' : 'Accuracy'}
              </div>
              <div className="text-2xl font-extrabold text-[#0F766E] tabular-nums">
                {perfSummary.accuracy}%
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-amber-200 p-4 space-y-1 col-span-2 sm:col-span-1">
              <div className="text-[11px] font-bold text-amber-700 inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" />
                <span>{lang === 'gu' ? 'સ્ટ્રીક / બેસ્ટ' : 'Streak / Best'}</span>
              </div>
              <div className="text-2xl font-extrabold text-amber-700 tabular-nums">
                {perf.currentStreak} / {perf.bestStreak}
              </div>
            </div>
          </div>

          {perfSummary.uniqueAttempted === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center space-y-3">
              <p className="text-sm font-bold text-slate-900">
                {lang === 'gu'
                  ? 'હજી સુધી કોઈ MCQ ઉકેલ્યો નથી. પ્રેક્ટિસ શરૂ કરો અને અહીં લાઇવ પરિણામ જુઓ!'
                  : 'No MCQ attempts recorded yet. Answer questions to track your live progress here.'}
              </p>
              <button
                type="button"
                onClick={() => setTab('mcqs')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>{lang === 'gu' ? 'MCQs પ્રેક્ટિસ શરૂ કરો' : 'Start Practicing MCQs'}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Subject-wise Breakdown */}
              <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">
                  {lang === 'gu' ? 'વિષય મુજબ ચોકસાઈ' : 'Subject-wise Accuracy'}
                </h3>
                <div className="space-y-3.5">
                  {perfSummary.subjectStats.map((row) => {
                    const subj = subjectMap.get(row.subjectId);
                    const barColor =
                      row.accuracy >= 75
                        ? 'bg-emerald-500'
                        : row.accuracy >= 50
                          ? 'bg-amber-500'
                          : 'bg-rose-500';
                    return (
                      <div key={row.subjectId} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-bold">
                          <span className="text-slate-800">
                            {subj?.name[lang] ?? row.subjectId}
                          </span>
                          <span className="text-slate-600 tabular-nums">
                            {row.correct}/{row.attempted} · {row.accuracy}%
                          </span>
                        </div>
                        <div className="h-2.5 rounded-full bg-stone-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                            style={{ width: `${row.accuracy}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Weak Questions Review */}
              <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-extrabold text-slate-900">
                    {lang === 'gu'
                      ? `પુનરાવર્તન માટે નબળા પ્રશ્નો (${perfSummary.weakQuestions.length})`
                      : `Weak Questions to Retry (${perfSummary.weakQuestions.length})`}
                  </h3>
                </div>

                {perfSummary.weakQuestions.length === 0 ? (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-bold text-emerald-800">
                    {lang === 'gu'
                      ? 'ઉત્તમ! તમારા તમામ પ્રયાસ કરેલા પ્રશ્નો હાલમાં સાચા છે.'
                      : 'Excellent! All attempted questions are currently mastered.'}
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
                    {perfSummary.weakQuestions.map((wq) => (
                      <div
                        key={wq.id}
                        className="rounded-xl border border-rose-200 bg-rose-50/40 p-3.5 space-y-2.5"
                      >
                        <div className="text-[11px] font-bold text-rose-700">
                          {lang === 'gu' ? `ધો. ${wq.standard}` : `Std ${wq.standard}`} ·{' '}
                          {subjectMap.get(wq.subjectId)?.name[lang] ?? wq.subjectId}
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900">
                          {wq.question[lang]}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {wq.options.map((opt, oi) => (
                            <button
                              key={oi}
                              type="button"
                              onClick={() => recordMcqAttempt(wq, oi)}
                              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white hover:bg-emerald-50 border border-stone-200 hover:border-emerald-300 text-left text-xs text-slate-800 cursor-pointer transition-colors"
                            >
                              <span className="w-4 h-4 rounded-full bg-stone-100 text-[10px] font-bold flex items-center justify-center shrink-0">
                                {String.fromCharCode(65 + oi)}
                              </span>
                              <span>{opt[lang]}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 7: Admin CMS */}
      {tab === 'admin' && (
        <GcertAdminPanel
          lang={lang}
          isAdmin={isVerifiedAdmin}
          adminEmail={ADMIN_EMAIL}
          items={cmsItems}
          onSaveItem={handleSaveCmsItem}
          onDeleteItem={handleDeleteCmsItem}
          onBulkImport={handleBulkCmsImport}
        />
      )}

      {/* Magazine-Grade A4 PDF Modals */}
      <BoardPdfModal
        isOpen={Boolean(pdfChapter || pdfPaper)}
        onClose={() => {
          setPdfChapter(null);
          setPdfPaper(null);
        }}
        chapter={pdfChapter}
        paper={pdfPaper}
        subjects={BOARD_SUBJECTS}
        uiLang={lang}
      />
    </div>
  );
}
