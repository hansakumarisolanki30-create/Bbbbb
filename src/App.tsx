import { onAuthStateChanged, type User } from 'firebase/auth';
import { ExternalLink, Megaphone, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AdminPortal } from './components/AdminPortal';
import { ArticleDetail } from './components/ArticleDetail';
import { ArticleFeed } from './components/ArticleFeed';
import { BoardHub } from './components/BoardHub';
import { CompetitiveExamsHub } from './components/CompetitiveExamsHub';
import { ContentThumbnailCard } from './components/ContentThumbnailCard';
import { FloatingShareButton } from './components/FloatingShareButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HelpComplaintWidget } from './components/HelpComplaintWidget';
import { LandingPage } from './components/LandingPage';
import { LeftSidebar } from './components/LeftSidebar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { InfoModal, SignInModal } from './components/Modals';
import { NotesCenter } from './components/NotesCenter';
import { NotificationPermissionGate } from './components/NotificationPermissionGate';
import { OfflineIndicator } from './components/PWAInstallBanner';
import { PlansView } from './components/PlansView';
import { QuizCenter } from './components/QuizCenter';
import { RightSidebar } from './components/RightSidebar';
import { SavedView } from './components/SavedView';
import { ARTICLES, EXAMS, GCERT_PLANS, PLANS, TOPICS } from './data/catalog';
import {
  auth,
  ensureUserAccountDoc,
  isAdminEmail,
  loadAnnouncements,
  loadArchivedDailyDigests,
  loadCloudUserState,
  loadCompetitiveNodes,
  loadCustomArticles,
  loadHomePromoAds,
  loadStudioOptions,
  removeCloudBookmark,
  saveCloudAttempt,
  saveCloudBookmark,
  signInWithGooglePopup,
  signOutFirebase,
  syncDailyDigestToCloud,
  updateCloudUserProfile,
} from './firebase';
import {
  AdminAnnouncement,
  Article,
  CompetitiveNode,
  HomePromoAd,
  InfoModalType,
  Language,
  MerchantPaymentSettings,
  QuizAttempt,
  SortMode,
  StudentProfile,
  StudioDropdownOptions,
  ViewRoute,
} from './types/portal';
import { EMPTY_STUDIO_OPTIONS, getAttachmentOpenUrl } from './utils/attachmentUtils';
import {
  canAccessAdminContent,
  filterVisibleTopics,
} from './utils/entitlementUtils';
import {
  computeDaySummaries,
  computeExamCounts,
  computeTopicCounts,
  filterArticles,
} from './utils/portalLogic';
import {
  getNotificationPermission,
  NotificationPermissionState,
  readNotifiedAnnouncementIds,
  readNotifiedDigestDate,
  requestNotificationPermission,
  saveNotifiedAnnouncementIds,
  saveNotifiedDigestDate,
  showMobileNotification,
} from './utils/mobileNotifications';

const STORAGE_KEYS = {
  LANG: 'bgp_lang_v1',
  SAVED: 'bgp_saved_v1',
  ATTEMPTS: 'bgp_attempts_v1',
  PROFILE: 'bgp_profile_v1',
  SEEN_ANN: 'bgp_seen_announcements_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => readStorage(STORAGE_KEYS.LANG, 'gu'));
  const [route, setRoute] = useState<ViewRoute>(() => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname.startsWith('/gcert')) {
        return 'board';
      }
      const params = new URLSearchParams(window.location.search);
      if (params.get('article') || window.location.hash.replace(/^#/, '')) {
        return 'home';
      }
    }
    return 'landing';
  });
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [quizDateSeed, setQuizDateSeed] = useState<string | null>(null);

  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);
  const [selectedStudyModeId, setSelectedStudyModeId] = useState<string>('all');
  const [query, setQuery] = useState<string>('');
  const [sortMode, setSortMode] = useState<SortMode>('latest');

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.SAVED, []),
  );
  const [attempts, setAttempts] = useState<QuizAttempt[]>(() =>
    readStorage(STORAGE_KEYS.ATTEMPTS, []),
  );
  const [profile, setProfile] = useState<StudentProfile | null>(() =>
    readStorage(STORAGE_KEYS.PROFILE, null),
  );

  const [signInOpen, setSignInOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminSettingsOverride, setAdminSettingsOverride] =
    useState<MerchantPaymentSettings | null>(null);
  const [announcements, setAnnouncements] = useState<AdminAnnouncement[]>([]);
  const [seenAnnIds, setSeenAnnIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.SEEN_ANN, []),
  );
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [autoArticles, setAutoArticles] = useState<Article[]>([]);
  const [autoDigestDate, setAutoDigestDate] = useState<string | null>(null);
  const [cloudArchiveArticles, setCloudArchiveArticles] = useState<Article[]>([]);
  const [customArticles, setCustomArticles] = useState<Article[]>([]);
  const [competitiveNodes, setCompetitiveNodes] = useState<CompetitiveNode[]>([]);
  const [homeAds, setHomeAds] = useState<HomePromoAd[]>([]);
  const [studioOptions, setStudioOptions] = useState<StudioDropdownOptions>(EMPTY_STUDIO_OPTIONS);
  const [customContentVersion, setCustomContentVersion] = useState(0);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [notifPermission, setNotifPermission] = useState<NotificationPermissionState>(() =>
    getNotificationPermission(),
  );
  const syncedDatesRef = useRef<Set<string>>(new Set());
  const lastAnnFetchRef = useRef<number>(0);

  const isVerifiedAdmin = Boolean(
    firebaseUser?.emailVerified && isAdminEmail(firebaseUser.email),
  );

  // Subscribe to Firebase Authentication readiness
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Load permanent Firestore daily digest archive + live server daily digest
  useEffect(() => {
    let active = true;

    loadArchivedDailyDigests()
      .then((archived) => {
        if (active && archived.length > 0) {
          setCloudArchiveArticles(archived);
        }
      })
      .catch(() => {
        // Fallback to curated catalog & server digest gracefully
      });

    lastAnnFetchRef.current = Date.now();
    loadAnnouncements(true)
      .then((list) => {
        if (active) setAnnouncements(list);
      })
      .catch(() => {
        // Keep silent if offline
      });

    loadCustomArticles(true)
      .then((records) => {
        if (active) setCustomArticles(records.map((r) => r.article));
      })
      .catch(() => {
        // Keep silent if offline
      });

    loadStudioOptions()
      .then((opts) => {
        if (active) setStudioOptions(opts);
      })
      .catch(() => {
        // Keep default topics if offline
      });

    loadCompetitiveNodes(true)
      .then((nodes) => {
        if (active) setCompetitiveNodes(nodes);
      })
      .catch(() => {
        // Keep local cache if offline
      });

    loadHomePromoAds(true)
      .then((ads) => {
        if (active) setHomeAds(ads);
      })
      .catch(() => {});

    const fetchAutoDigest = () => {
      fetch('/api/digest/auto')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (active && Array.isArray(data?.articles) && data.articles.length > 0) {
            setAutoArticles(data.articles as Article[]);
            if (typeof data.lastGeneratedDate === 'string') {
              setAutoDigestDate(data.lastGeneratedDate);
            }
          }
        })
        .catch(() => {
          // Keep curated catalog if offline or backend unavailable
        });
    };

    fetchAutoDigest();
    const pollTimer = window.setInterval(fetchAutoDigest, 15 * 60 * 1000);

    // Gently re-check admin announcements when user returns to the app (throttled to 5 min to protect Firestore quota)
    const onVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return;
      const now = Date.now();
      if (now - lastAnnFetchRef.current < 5 * 60 * 1000) return;
      lastAnnFetchRef.current = now;
      loadAnnouncements(true)
        .then((list) => {
          if (active) setAnnouncements(list);
        })
        .catch(() => {});
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      active = false;
      window.clearInterval(pollTimer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  // Sync signed-in student profile, bookmarks, and quiz attempts with Firestore
  useEffect(() => {
    if (!authReady || !firebaseUser || !firebaseUser.emailVerified) return;
    let active = true;

    (async () => {
      try {
        const cloudProfile = await ensureUserAccountDoc(
          firebaseUser,
          profile?.targetExamId ?? 'GPSC_CLASS_1_2',
          profile?.activePlanId ?? null,
        );
        const cloudState = await loadCloudUserState(firebaseUser.uid);

        if (!active) return;
        setProfile((prev) => ({
          name: cloudProfile.name,
          targetExamId: cloudProfile.targetExamId,
          activePlanId: cloudProfile.activePlanId ?? prev?.activePlanId ?? null,
        }));

        if (cloudState.savedIds.length > 0) {
          setSavedIds((prev) => Array.from(new Set([...cloudState.savedIds, ...prev])));
        }
        if (cloudState.attempts.length > 0) {
          setAttempts((prev) => {
            const seenIds = new Set(cloudState.attempts.map((a) => a.id));
            return [...cloudState.attempts, ...prev.filter((a) => !seenIds.has(a.id))].slice(0, 20);
          });
        }
      } catch {
        // Keep local state resilient if quota/permission error occurs
      }
    })();

    return () => {
      active = false;
    };
  }, [authReady, firebaseUser?.uid]);

  // If the site admin is signed in, persist newly generated today articles to Firestore archive
  useEffect(() => {
    if (
      !authReady ||
      !firebaseUser ||
      !firebaseUser.emailVerified ||
      !isAdminEmail(firebaseUser.email) ||
      !autoDigestDate ||
      autoArticles.length === 0
    ) {
      return;
    }

    if (syncedDatesRef.current.has(autoDigestDate)) return;
    const todaysBatch = autoArticles.filter((a) => a.date === autoDigestDate);
    if (todaysBatch.length === 0) return;

    syncedDatesRef.current.add(autoDigestDate);
    syncDailyDigestToCloud(firebaseUser.uid, autoDigestDate, todaysBatch).catch(() => {
      syncedDatesRef.current.delete(autoDigestDate);
    });
  }, [authReady, firebaseUser, autoDigestDate, autoArticles]);

  const allArticles = useMemo(() => {
    const merged: Article[] = [];
    const seen = new Set<string>();
    for (const group of [customArticles, autoArticles, cloudArchiveArticles, ARTICLES]) {
      for (const art of group) {
        if (!seen.has(art.id)) {
          seen.add(art.id);
          merged.push(art);
        }
      }
    }
    return merged.sort((a, b) => b.date.localeCompare(a.date));
  }, [customArticles, autoArticles, cloudArchiveArticles]);

  const mergedTopics = useMemo(
    () => filterVisibleTopics(TOPICS, studioOptions),
    [studioOptions],
  );

  const deepLinkAppliedRef = useRef(false);
  useEffect(() => {
    if (deepLinkAppliedRef.current || allArticles.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    const slugFromQuery = params.get('article');
    const slugFromHash = window.location.hash.replace(/^#/, '');
    const targetSlug = slugFromQuery || slugFromHash;
    if (targetSlug) {
      const matched = allArticles.find((a) => a.slug === targetSlug);
      if (matched) {
        deepLinkAppliedRef.current = true;
        setActiveArticle(matched);
        setRoute('article');
      }
    }
  }, [allArticles]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.LANG, JSON.stringify(lang));
      document.documentElement.lang = lang;
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify(attempts));
    } catch {
      // Ignore storage errors
    }
  }, [attempts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.SEEN_ANN, JSON.stringify(seenAnnIds));
    } catch {
      // Ignore storage errors
    }
  }, [seenAnnIds]);

  const visibleAnnouncements = useMemo(
    () =>
      announcements.filter((a) => {
        const tier = a.accessTier ?? 'both';
        return canAccessAdminContent({
          scope: 'ca',
          isAdmin: isVerifiedAdmin,
          isAdminAdded: tier === 'locked' || tier === 'admin',
          accessTier: tier,
          activePlanId: profile?.activePlanId,
        });
      }),
    [announcements, isVerifiedAdmin, profile?.activePlanId],
  );

  const unreadAnnouncements = useMemo(
    () => visibleAnnouncements.filter((a) => !seenAnnIds.includes(a.id)),
    [visibleAnnouncements, seenAnnIds],
  );
  const topBannerAnnouncement = unreadAnnouncements[0] ?? null;

  const markAnnouncementsRead = () => {
    setSeenAnnIds((prev) => Array.from(new Set([...prev, ...visibleAnnouncements.map((a) => a.id)])));
  };

  const dismissBannerAnnouncement = (id: string) => {
    setSeenAnnIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  // Push unseen announcements to the mobile OS notification bar once permission is granted
  useEffect(() => {
    if (notifPermission !== 'granted' || visibleAnnouncements.length === 0) return;
    const alreadyNotified = readNotifiedAnnouncementIds();
    const notifiedSet = new Set(alreadyNotified);
    const fresh = visibleAnnouncements.filter((a) => !notifiedSet.has(a.id));
    if (fresh.length === 0) return;

    const updatedIds = [...alreadyNotified, ...fresh.map((a) => a.id)];
    saveNotifiedAnnouncementIds(updatedIds);

    // Show the newest unseen announcement immediately (avoid buzzing with a flood of old alerts)
    const latest = fresh[0];
    void showMobileNotification({
      title: `BharatGyanPath: ${latest.title}`,
      body: latest.message.slice(0, 140),
      tag: `bgp-ann-${latest.id}`,
      image: latest.thumbnailKind === 'image' ? latest.thumbnailUrl : undefined,
      url: '/',
    });
  }, [notifPermission, visibleAnnouncements]);

  // Push a notification when a new daily current affairs digest date is available
  useEffect(() => {
    if (notifPermission !== 'granted' || !autoDigestDate || autoArticles.length === 0) return;
    const lastDate = readNotifiedDigestDate();
    if (lastDate === autoDigestDate) return;

    saveNotifiedDigestDate(autoDigestDate);
    const lead = autoArticles.find((a) => a.date === autoDigestDate) ?? autoArticles[0];
    const bodyText = lead
      ? lang === 'gu'
        ? lead.title.gu || lead.title.en
        : lead.title.en || lead.title.gu
      : lang === 'gu'
        ? 'આજના તાજા કરંટ અફેર્સ વાંચવા માટે ક્લિક કરો.'
        : "Tap to read today's latest current affairs.";

    void showMobileNotification({
      title:
        lang === 'gu'
          ? `નવું કરંટ અફેર્સ (${autoDigestDate})`
          : `New Current Affairs (${autoDigestDate})`,
      body: bodyText.slice(0, 140),
      tag: `bgp-digest-${autoDigestDate}`,
      url: '/',
    });
  }, [notifPermission, autoDigestDate, autoArticles, lang]);

  const handleTestMobileNotification = async () => {
    let current = notifPermission;
    if (current !== 'granted') {
      current = await requestNotificationPermission();
      setNotifPermission(current);
    }
    if (current === 'granted') {
      const sent = await showMobileNotification({
        title:
          lang === 'gu'
            ? 'BharatGyanPath ટેસ્ટ એલર્ટ'
            : 'BharatGyanPath Test Alert',
        body:
          lang === 'gu'
            ? 'સરસ! તમારા મોબાઈલમાં ઉપરની બાજુ નોટિફિકેશન સફળતાપૂર્વક કામ કરે છે.'
            : 'Great! Mobile top-bar notifications are working properly.',
        tag: `bgp-test-${Date.now()}`,
        url: '/',
      });
      showToast(
        sent
          ? lang === 'gu'
            ? 'નોટિફિકેશન મોબાઈલમાં ઉપર મોકલાયું!'
            : 'Notification sent to your device!'
          : lang === 'gu'
            ? 'બ્રાઉઝરે નોટિફિકેશન રોક્યું છે.'
            : 'Browser blocked the notification.',
      );
    } else {
      showToast(
        lang === 'gu'
          ? 'કૃપા કરીને પહેલા બ્રાઉઝરમાં નોટિફિકેશન Allow કરો.'
          : 'Please allow notifications in your browser first.',
      );
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const monthFilter = selectedMonth === 'all' ? null : selectedMonth;
  const yearFilter = selectedYear === 'all' ? null : selectedYear;

  const filteredArticles = useMemo(() => {
    const base = filterArticles(allArticles, {
      topicId: selectedTopicId,
      day: selectedDay,
      month: monthFilter,
      year: yearFilter,
      examId: selectedExamId,
      query,
      sortMode,
    });
    if (selectedStudyModeId === 'all') return base;
    return base.filter((a) => a.studyModeId === selectedStudyModeId);
  }, [
    allArticles,
    selectedTopicId,
    selectedDay,
    monthFilter,
    yearFilter,
    selectedExamId,
    selectedStudyModeId,
    query,
    sortMode,
  ]);

  const topicCounts = useMemo(
    () => computeTopicCounts(allArticles, selectedDay, selectedExamId),
    [allArticles, selectedDay, selectedExamId],
  );

  const examCounts = useMemo(
    () => computeExamCounts(allArticles, selectedTopicId, selectedDay),
    [allArticles, selectedTopicId, selectedDay],
  );

  const daySummaries = useMemo(
    () => computeDaySummaries(allArticles, monthFilter, yearFilter),
    [allArticles, monthFilter, yearFilter],
  );

  const availableYears = useMemo(() => {
    const years = new Set(allArticles.map((a) => a.date.slice(0, 4)));
    return Array.from(years).sort((a, b) => b.localeCompare(a));
  }, [allArticles]);

  const availableMonths = useMemo(() => {
    const months = new Set(
      allArticles
        .filter((a) => !yearFilter || a.date.startsWith(yearFilter))
        .map((a) => a.date.slice(0, 7)),
    );
    return Array.from(months).sort((a, b) => b.localeCompare(a));
  }, [allArticles, yearFilter]);

  const latestDay = daySummaries[0]?.date ?? '2026-12-18';
  const latestDayArticlesCount = allArticles.filter((a) => a.date === latestDay).length;
  const latestDateLong =
    allArticles.find((a) => a.date === latestDay)?.longDate ?? '18 December 2026';

  const savedArticles = useMemo(
    () => allArticles.filter((a) => savedIds.includes(a.id)),
    [allArticles, savedIds],
  );

  const handleNavigate = (nextRoute: ViewRoute) => {
    setRoute(nextRoute);
    if (nextRoute !== 'article') {
      setActiveArticle(null);
      if (window.location.search.includes('article=')) {
        window.history.replaceState({}, '', window.location.pathname);
      }
    }
    if (nextRoute !== 'board' && window.location.pathname.startsWith('/gcert')) {
      window.history.replaceState({}, '', '/');
    }
    if (nextRoute !== 'quiz') {
      setQuizDateSeed(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticle = (article: Article) => {
    setActiveArticle(article);
    setRoute('article');
    try {
      window.history.replaceState({}, '', `?article=${encodeURIComponent(article.slug)}`);
    } catch {
      // Ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (articleId: string) => {
    const alreadySaved = savedIds.includes(articleId);
    setSavedIds((prev) => {
      const exists = prev.includes(articleId);
      const next = exists ? prev.filter((id) => id !== articleId) : [articleId, ...prev];
      showToast(
        exists
          ? lang === 'gu'
            ? 'સાચવેલ યાદીમાંથી દૂર કર્યું'
            : 'Removed from saved'
          : lang === 'gu'
            ? 'રિવિઝન માટે સાચવ્યું'
            : 'Saved for revision',
      );
      return next;
    });

    if (firebaseUser && firebaseUser.emailVerified) {
      if (alreadySaved) {
        void removeCloudBookmark(firebaseUser.uid, articleId).catch(() => {});
      } else {
        void saveCloudBookmark(firebaseUser.uid, articleId).catch(() => {});
      }
    }
  };

  const handleClearFilters = () => {
    setSelectedTopicId(null);
    setSelectedDay(null);
    setSelectedMonth('all');
    setSelectedYear('all');
    setSelectedExamId(null);
    setSelectedStudyModeId('all');
    setQuery('');
    setSortMode('latest');
  };

  const handleFilterExamFromElsewhere = (examId: string) => {
    setSelectedExamId(examId);
    setRoute('home');
    setActiveArticle(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDailyQuiz = (date?: string) => {
    setQuizDateSeed(date ?? latestDay);
    setRoute('quiz');
    setActiveArticle(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleActivatePlan = (planId: string, paymentId?: string) => {
    const plan = PLANS.find((p) => p.id === planId);
    setProfile((prev) => ({
      name: prev?.name ?? firebaseUser?.displayName ?? 'Student',
      targetExamId: prev?.targetExamId ?? 'GPSC_CLASS_1_2',
      activePlanId: planId,
    }));

    if (firebaseUser && firebaseUser.emailVerified) {
      void updateCloudUserProfile(firebaseUser.uid, {
        activePlanId: planId,
        activePaymentId: paymentId,
      }).catch(() => {});
    }

    showToast(
      paymentId
        ? lang === 'gu'
          ? `${plan?.name ?? ''} પ્લાન સક્રિય થયો! (${paymentId})`
          : `${plan?.name ?? ''} plan activated! (${paymentId})`
        : lang === 'gu'
          ? `${plan?.name ?? ''} પ્લાન સક્રિય થયો!`
          : `${plan?.name ?? ''} plan activated!`,
    );
  };

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    const sameTopic = allArticles.filter(
      (a) => a.id !== activeArticle.id && a.topicId === activeArticle.topicId,
    );
    const others = allArticles.filter(
      (a) => a.id !== activeArticle.id && a.topicId !== activeArticle.topicId,
    );
    return [...sameTopic, ...others].slice(0, 4);
  }, [activeArticle, allArticles]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-slate-900 pb-20 lg:pb-0">
      <Header
        route={route}
        onNavigate={handleNavigate}
        lang={lang}
        onChangeLang={setLang}
        savedCount={savedIds.length}
        profile={profile}
        isAdmin={isVerifiedAdmin}
        announcements={visibleAnnouncements}
        unreadCount={unreadAnnouncements.length}
        onMarkNotificationsRead={markAnnouncementsRead}
        notificationPermission={notifPermission}
        onTestMobileNotification={handleTestMobileNotification}
        onOpenSignIn={() => setSignInOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        studioOptions={studioOptions}
      />

      {topBannerAnnouncement && (
        <div
          role="region"
          aria-label={lang === 'gu' ? 'મહત્વનું નોટિફિકેશન' : 'Important notification'}
          className={`no-print border-b px-4 py-2.5 text-xs ${
            topBannerAnnouncement.kind === 'urgent'
              ? 'bg-rose-50 border-rose-200 text-rose-950'
              : topBannerAnnouncement.kind === 'offer'
                ? 'bg-amber-50 border-amber-200 text-amber-950'
                : 'bg-teal-50 border-teal-200 text-teal-950'
          }`}
        >
          <div className="max-w-[1380px] mx-auto flex items-start sm:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5 min-w-0 flex-1">
              {topBannerAnnouncement.thumbnailUrl ? (
                <ContentThumbnailCard
                  thumbnail={{
                    id: `banner_${topBannerAnnouncement.id}`,
                    kind: topBannerAnnouncement.thumbnailKind || 'image',
                    url: topBannerAnnouncement.thumbnailUrl,
                    title: topBannerAnnouncement.thumbnailLabel || topBannerAnnouncement.title,
                  }}
                  lang={lang}
                  size="xs"
                  clickable
                />
              ) : (
                <Megaphone className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0 text-[#0F766E]" />
              )}
              <div className="min-w-0 space-y-1">
                <p className="leading-snug">
                  <span className="font-extrabold mr-1.5">{topBannerAnnouncement.title}:</span>
                  <span className="font-medium">{topBannerAnnouncement.message}</span>
                </p>
                {topBannerAnnouncement.attachments && topBannerAnnouncement.attachments.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {topBannerAnnouncement.attachments.slice(0, 3).map((att) => (
                      <a
                        key={att.id}
                        href={getAttachmentOpenUrl(att)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/90 hover:bg-white border border-black/10 text-[10px] font-bold text-[#0F766E]"
                      >
                        <ExternalLink className="w-2.5 h-2.5" />
                        <span className="truncate max-w-[140px]">{att.title || att.kind.toUpperCase()}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              aria-label={lang === 'gu' ? 'નોટિફિકેશન બંધ કરો' : 'Dismiss notification'}
              onClick={() => dismissBannerAnnouncement(topBannerAnnouncement.id)}
              className="p-1 rounded-lg hover:bg-black/5 shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {route === 'landing' && (
          <LandingPage
            lang={lang}
            articles={allArticles}
            topics={mergedTopics}
            exams={EXAMS}
            plans={PLANS}
            gcertPlans={GCERT_PLANS}
            profile={profile}
            firebaseUser={firebaseUser}
            isAdmin={isVerifiedAdmin}
            onNavigate={handleNavigate}
            onFilterExam={handleFilterExamFromElsewhere}
            onOpenArticle={handleOpenArticle}
            onOpenDailyQuiz={() => handleOpenDailyQuiz(latestDay)}
            onOpenInfo={setInfoModal}
            onOpenAdmin={() => setAdminOpen(true)}
            onRefreshUser={(u) => setFirebaseUser(u)}
            onGoogleSignIn={async () => {
              const user = await signInWithGooglePopup();
              showToast(
                lang === 'gu'
                  ? `સ્વાગત છે, ${user.displayName || 'વિદ્યાર્થી'}! ક્લાઉડ સિંક ચાલુ છે.`
                  : `Welcome, ${user.displayName || 'Student'}! Cloud sync enabled.`,
              );
            }}
            onGoogleSignOut={async () => {
              await signOutFirebase();
              setProfile(null);
              setAdminOpen(false);
              showToast(lang === 'gu' ? 'તમે સાઇન આઉટ થયા છો.' : 'Signed out successfully.');
            }}
            onSaveProfile={(nextProfile) => {
              setProfile(nextProfile);
              if (nextProfile && firebaseUser && firebaseUser.emailVerified) {
                void updateCloudUserProfile(firebaseUser.uid, {
                  displayName: nextProfile.name,
                  targetExamId: nextProfile.targetExamId,
                }).catch(() => {});
              }
            }}
          />
        )}

        {route === 'home' && (
          <div className="max-w-[1380px] mx-auto px-4 lg:px-6 py-5 grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)_300px] gap-5 items-start">
            <div className="hidden lg:block sticky top-20">
              <LeftSidebar
                topics={mergedTopics}
                topicCounts={topicCounts}
                selectedTopicId={selectedTopicId}
                onSelectTopic={setSelectedTopicId}
                days={daySummaries}
                selectedDay={selectedDay}
                onSelectDay={setSelectedDay}
                selectedMonth={selectedMonth}
                availableMonths={availableMonths}
                onSelectMonth={(m) => {
                  setSelectedMonth(m);
                  setSelectedDay(null);
                }}
                selectedYear={selectedYear}
                availableYears={availableYears}
                onSelectYear={(y) => {
                  setSelectedYear(y);
                  setSelectedMonth('all');
                  setSelectedDay(null);
                }}
                totalArticlesCount={allArticles.length}
                lang={lang}
              />
            </div>

            <ArticleFeed
              articles={filteredArticles}
              topics={mergedTopics}
              exams={EXAMS}
              lang={lang}
              query={query}
              onChangeQuery={setQuery}
              sortMode={sortMode}
              onChangeSortMode={setSortMode}
              selectedTopicId={selectedTopicId}
              selectedDay={selectedDay}
              onSelectDay={(d) => {
                setSelectedDay(d);
                if (d) {
                  setSelectedMonth('all');
                  setSelectedYear('all');
                }
              }}
              selectedMonth={selectedMonth}
              availableMonths={availableMonths}
              onSelectMonth={(m) => {
                setSelectedMonth(m);
                setSelectedDay(null);
              }}
              selectedYear={selectedYear}
              availableYears={availableYears}
              onSelectYear={(y) => {
                setSelectedYear(y);
                setSelectedMonth('all');
                setSelectedDay(null);
              }}
              selectedExamId={selectedExamId}
              onSelectTopic={setSelectedTopicId}
              onClearFilters={handleClearFilters}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              onOpenArticle={handleOpenArticle}
              onOpenAdvertise={() => setInfoModal('advertise')}
              profile={profile}
              plans={PLANS}
              gcertPlans={GCERT_PLANS}
              isSignedIn={Boolean(firebaseUser)}
              isAdmin={isVerifiedAdmin}
              studioOptions={studioOptions}
              selectedStudyModeId={selectedStudyModeId}
              onSelectStudyMode={setSelectedStudyModeId}
              onNavigatePlans={() => handleNavigate('plans')}
              onOpenSignIn={() => setSignInOpen(true)}
              homeAds={homeAds}
            />

            <div className="lg:sticky lg:top-20">
              <RightSidebar
                exams={EXAMS}
                examCounts={examCounts}
                selectedExamId={selectedExamId}
                onSelectExam={setSelectedExamId}
                lang={lang}
                latestDateLong={latestDateLong}
                latestDayArticlesCount={latestDayArticlesCount}
                savedCount={savedIds.length}
                hasActivePlan={Boolean(profile?.activePlanId)}
                onNavigate={handleNavigate}
                onOpenDailyQuiz={() => handleOpenDailyQuiz(latestDay)}
                onOpenAdvertise={() => setInfoModal('advertise')}
              />
            </div>
          </div>
        )}

        {route === 'article' && activeArticle && (
          <ArticleDetail
            article={activeArticle}
            relatedArticles={relatedArticles}
            topics={mergedTopics}
            exams={EXAMS}
            lang={lang}
            isSaved={savedIds.includes(activeArticle.id)}
            onToggleSave={handleToggleSave}
            onBack={() => handleNavigate('home')}
            onOpenArticle={handleOpenArticle}
            onSearchHashtag={(tag) => {
              setQuery(tag);
              handleNavigate('home');
            }}
            onFilterExam={handleFilterExamFromElsewhere}
            onTakeDailyQuiz={(date) => handleOpenDailyQuiz(date)}
            onNavigate={handleNavigate}
            canAccessFull={canAccessAdminContent({
              scope: 'ca',
              isAdminAdded: activeArticle.isAdminAdded,
              accessTier: activeArticle.accessTier,
              activePlanId: profile?.activePlanId,
              isAdmin: isVerifiedAdmin,
            })}
            isSignedIn={Boolean(firebaseUser)}
            onViewPlans={() => handleNavigate('plans')}
            onOpenSignIn={() => setSignInOpen(true)}
          />
        )}

        {route === 'quiz' && (
          <QuizCenter
            articles={allArticles}
            topics={mergedTopics}
            exams={EXAMS}
            lang={lang}
            initialDate={quizDateSeed}
            onSaveAttempt={(att) => {
              setAttempts((prev) => [att, ...prev].slice(0, 20));
              if (firebaseUser && firebaseUser.emailVerified) {
                void saveCloudAttempt(firebaseUser.uid, att).catch(() => {});
              }
            }}
            recentAttempts={attempts}
          />
        )}

        {route === 'board' && (
          <BoardHub
            key={customContentVersion}
            lang={lang}
            activePlanId={profile?.activePlanId ?? null}
            isAdmin={isVerifiedAdmin}
            isSignedIn={Boolean(firebaseUser)}
            studioOptions={studioOptions}
            onNavigatePlans={() => handleNavigate('plans')}
            onOpenSignIn={() => setSignInOpen(true)}
          />
        )}

        {route === 'competitive' && (
          <CompetitiveExamsHub
            lang={lang}
            nodes={competitiveNodes}
            studioOptions={studioOptions}
            activePlanId={profile?.activePlanId ?? null}
            isAdmin={isVerifiedAdmin}
            isSignedIn={Boolean(firebaseUser)}
            onNavigatePlans={() => handleNavigate('plans')}
            onOpenSignIn={() => setSignInOpen(true)}
          />
        )}

        {route === 'notes' && (
          <NotesCenter articles={allArticles} topics={mergedTopics} exams={EXAMS} lang={lang} />
        )}

        {route === 'plans' && (
          <PlansView
            plans={PLANS}
            gcertPlans={GCERT_PLANS}
            lang={lang}
            activePlanId={profile?.activePlanId ?? null}
            studentName={profile?.name}
            firebaseUser={firebaseUser}
            settingsOverride={adminSettingsOverride}
            onOpenSignIn={() => setSignInOpen(true)}
            onOpenAdmin={() => setAdminOpen(true)}
            onActivatePlan={handleActivatePlan}
          />
        )}

        {route === 'saved' && (
          <SavedView
            savedArticles={savedArticles}
            topics={mergedTopics}
            lang={lang}
            attempts={attempts}
            onOpenArticle={handleOpenArticle}
            onRemoveSaved={handleToggleSave}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigate={handleNavigate}
        onFilterExam={handleFilterExamFromElsewhere}
        onOpenInfo={setInfoModal}
      />

      <SignInModal
        isOpen={signInOpen}
        onClose={() => setSignInOpen(false)}
        lang={lang}
        exams={EXAMS}
        profile={profile}
        firebaseUser={firebaseUser}
        isAdmin={isVerifiedAdmin}
        initialMode="signup"
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenInfo={setInfoModal}
        onRefreshUser={(u) => setFirebaseUser(u)}
        onGoogleSignIn={async () => {
          const user = await signInWithGooglePopup();
          showToast(
            lang === 'gu'
              ? `સ્વાગત છે, ${user.displayName || 'વિદ્યાર્થી'}! ક્લાઉડ સિંક ચાલુ છે.`
              : `Welcome, ${user.displayName || 'Student'}! Cloud sync enabled.`,
          );
        }}
        onGoogleSignOut={async () => {
          await signOutFirebase();
          setProfile(null);
          setAdminOpen(false);
          showToast(lang === 'gu' ? 'તમે સાઇન આઉટ થયા છો.' : 'Signed out successfully.');
        }}
        onSaveProfile={(nextProfile) => {
          setProfile(nextProfile);
          if (nextProfile && firebaseUser && firebaseUser.emailVerified) {
            void updateCloudUserProfile(firebaseUser.uid, {
              displayName: nextProfile.name,
              targetExamId: nextProfile.targetExamId,
            }).catch(() => {});
          }
        }}
      />

      <AdminPortal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        lang={lang}
        firebaseUser={firebaseUser}
        onSettingsUpdated={(s) => setAdminSettingsOverride(s)}
        onAnnouncementsUpdated={setAnnouncements}
        onCustomContentUpdated={() => {
          loadCustomArticles(true)
            .then((records) => setCustomArticles(records.map((r) => r.article)))
            .catch(() => {});
          loadStudioOptions()
            .then((opts) => setStudioOptions(opts))
            .catch(() => {});
          loadCompetitiveNodes(true)
            .then((nodes) => setCompetitiveNodes(nodes))
            .catch(() => {});
          loadHomePromoAds(true)
            .then((ads) => setHomeAds(ads))
            .catch(() => {});
          setCustomContentVersion((v) => v + 1);
        }}
        onDigestUpdated={(articles, dateIst) => {
          if (articles.length > 0) setAutoArticles(articles);
          if (dateIst) setAutoDigestDate(dateIst);
        }}
        onOpenBoardCms={() => handleNavigate('board')}
      />

      <InfoModal
        infoType={infoModal}
        lang={lang}
        firebaseUser={firebaseUser}
        onClose={() => setInfoModal(null)}
      />

      <FloatingShareButton lang={lang} />

      <HelpComplaintWidget
        lang={lang}
        firebaseUser={firebaseUser}
        studentName={profile?.name}
        onOpenSignIn={() => setSignInOpen(true)}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-36 lg:bottom-20 right-4 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-lg"
        >
          {toastMsg}
        </div>
      )}

      <OfflineIndicator lang={lang} />

      <NotificationPermissionGate
        lang={lang}
        onPermissionChange={setNotifPermission}
      />

      <MobileBottomNav
        route={route}
        onNavigate={handleNavigate}
        savedCount={savedIds.length}
        lang={lang}
      />
    </div>
  );
}
