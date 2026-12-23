import {
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Loader2,
  Newspaper,
  Pencil,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TOPICS } from '../data/catalog';
import { BOARD_SUBJECTS } from '../data/gshsebCatalog';
import {
  deleteCustomArticle,
  deleteCustomGcertChapter,
  loadCustomArticles,
  loadCustomGcertChapters,
  loadStudioOptions,
  saveCustomArticle,
  saveCustomGcertChapter,
  saveStudioOptions,
} from '../firebase';
import type { BoardChapter, BoardStandard, BoardStream } from '../types/gshseb';
import type {
  AccessTier,
  Article,
  CustomArticleRecord,
  CustomGcertRecord,
  Language,
  StudioDropdownOptions,
} from '../types/portal';
import {
  looksLikeRawPrompt,
  parsePastedCurrentAffairs,
  parsePastedGcertChapter,
  sanitizeCustomArticle,
  sanitizeCustomGcertChapter,
} from '../utils/adminContentParser';
import {
  parseSafeHttpJsonResponse,
  redactSensitiveText,
  validateAiContentPayload,
} from '../utils/aiResponseParsers';
import {
  ALL_OPTION_ID,
  EMPTY_STUDIO_OPTIONS,
  NOT_SELECTED_OPTION_ID,
  normalizeSubjectIdForStorage,
  normalizeTopicIdForStorage,
} from '../utils/attachmentUtils';
import {
  ACCESS_TIER_OPTIONS,
  filterVisibleSubjects,
  filterVisibleTopics,
  getActiveStudyModes,
  normalizeAccessTier,
  resolveStudyModeLabel,
} from '../utils/entitlementUtils';
import {
  AdminAttachmentsPanel,
  hydrateStudioAttachments,
  serializeStudioAttachments,
  type StudioAttachmentItem,
} from './AdminAttachmentsPanel';
import { AdminCustomOptionsBar } from './AdminCustomOptionsBar';
import {
  AdminThumbnailPicker,
  EMPTY_THUMBNAIL_DRAFT,
  hydrateThumbnailDraft,
  serializeThumbnailDraft,
  type StudioThumbnailDraft,
} from './AdminThumbnailPicker';
import { ContentThumbnailCard } from './ContentThumbnailCard';

interface AdminContentStudioProps {
  lang: Language;
  onContentPublished?: () => void;
}

function getTodayIso(): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(new Date());
}

export function AdminContentStudio({ lang, onContentPublished }: AdminContentStudioProps) {
  const [contentType, setContentType] = useState<'ca' | 'gcert' | 'material' | 'not_selected'>('ca');

  // Admin-managed future custom dropdown options (synced to Firestore)
  const [studioOptions, setStudioOptions] = useState<StudioDropdownOptions>(EMPTY_STUDIO_OPTIONS);

  // Current Affairs / Material dropdown state (All is first option; blank = Not Selected)
  const [caDate, setCaDate] = useState<string>(() => getTodayIso());
  const [caTopicId, setCaTopicId] = useState<string>(ALL_OPTION_ID);
  const [caIsImp, setCaIsImp] = useState<boolean>(true);

  // Standalone Material / Direct Post fields (for Image / PDF / PPT / Other posts)
  const [materialTitleGu, setMaterialTitleGu] = useState('');
  const [materialTitleEn, setMaterialTitleEn] = useState('');
  const [materialSummaryGu, setMaterialSummaryGu] = useState('');
  const [materialSummaryEn, setMaterialSummaryEn] = useState('');

  // GCERT dropdown state ('all' first, 'not_selected' second, or specific standard/stream/subject)
  const [gcStdSelection, setGcStdSelection] = useState<string>(ALL_OPTION_ID);
  const [gcStreamSelection, setGcStreamSelection] = useState<string>(ALL_OPTION_ID);
  const [gcSubjectId, setGcSubjectId] = useState<string>(ALL_OPTION_ID);
  const [gcChapterNo, setGcChapterNo] = useState<number>(1);

  // Study / Revision Mode & Access Lock (admin-added defaults to locked)
  const [selectedStudyModeId, setSelectedStudyModeId] = useState<string>(NOT_SELECTED_OPTION_ID);
  const [accessTier, setAccessTier] = useState<AccessTier>('locked');

  // Optional Thumbnail (Image any format, PDF, PPT, Other) & Multiple optional attachments
  const [thumbnailDraft, setThumbnailDraft] = useState<StudioThumbnailDraft>({
    ...EMPTY_THUMBNAIL_DRAFT,
  });
  const [attachments, setAttachments] = useState<StudioAttachmentItem[]>([]);

  const [promptText, setPromptText] = useState('');
  const [aiProvider, setAiProvider] = useState<'openai' | 'gemini'>('openai');
  const [generatingMode, setGeneratingMode] = useState<'local' | 'generate' | 'structure' | null>(null);
  const [publishing, setPublishing] = useState(false);

  // Draft previews
  const [caDraft, setCaDraft] = useState<Article | null>(null);
  const [gcDraft, setGcDraft] = useState<BoardChapter | null>(null);
  const [editingDocId, setEditingDocId] = useState<string | null>(null);

  // Published custom lists
  const [savedArticles, setSavedArticles] = useState<CustomArticleRecord[]>([]);
  const [savedChapters, setSavedChapters] = useState<CustomGcertRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listFilter, setListFilter] = useState<'all' | 'ca' | 'gcert'>('all');
  const [listQuery, setListQuery] = useState('');
  const [busyDeleteId, setBusyDeleteId] = useState<string | null>(null);

  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const onPublishedRef = useRef(onContentPublished);
  onPublishedRef.current = onContentPublished;

  const isGcAllStd = gcStdSelection === ALL_OPTION_ID;
  const isGcNotSelectedStd = gcStdSelection === NOT_SELECTED_OPTION_ID || gcStdSelection === '';
  const gcStd: BoardStandard =
    isGcAllStd || isGcNotSelectedStd
      ? 10
      : (Math.max(6, Math.min(12, Number(gcStdSelection) || 10)) as BoardStandard);

  const effectiveStream: BoardStream =
    gcStreamSelection === 'science' || gcStreamSelection === 'commerce' || gcStreamSelection === 'arts'
      ? gcStd === 11 || gcStd === 12 || isGcAllStd
        ? gcStreamSelection
        : 'general'
      : 'general';

  const mergedTopics = useMemo(
    () => filterVisibleTopics(TOPICS, studioOptions),
    [studioOptions],
  );

  const studyModes = useMemo(
    () => getActiveStudyModes(studioOptions),
    [studioOptions],
  );

  const visibleSubjects = useMemo(
    () => filterVisibleSubjects(BOARD_SUBJECTS, studioOptions),
    [studioOptions],
  );

  const availableSubjects = useMemo(() => {
    if (isGcAllStd || isGcNotSelectedStd) return visibleSubjects;
    return visibleSubjects.filter(
      (s) => s.standards.includes(gcStd) && s.stream === effectiveStream,
    );
  }, [gcStd, effectiveStream, isGcAllStd, isGcNotSelectedStd, visibleSubjects]);

  // Keep subject valid while preserving 'all' and 'not_selected' and custom subjects
  useEffect(() => {
    if (
      gcSubjectId === ALL_OPTION_ID ||
      gcSubjectId === NOT_SELECTED_OPTION_ID ||
      studioOptions.customSubjects.some((s) => s.id === gcSubjectId)
    ) {
      return;
    }
    if (!availableSubjects.some((s) => s.id === gcSubjectId)) {
      setGcSubjectId(ALL_OPTION_ID);
    }
  }, [availableSubjects, gcSubjectId, studioOptions.customSubjects]);

  const effectiveAiContentType: 'ca' | 'gcert' = contentType === 'gcert' ? 'gcert' : 'ca';
  const effectivePublishDate = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(caDate) ? caDate : getTodayIso();

  const handleSaveStudioOptions = useCallback(async (next: StudioDropdownOptions) => {
    const saved = await saveStudioOptions(next);
    setStudioOptions(saved);
    onPublishedRef.current?.();
  }, []);

  const loadLibrary = useCallback(async () => {
    setLoadingList(true);
    try {
      const [arts, chs, opts] = await Promise.all([
        loadCustomArticles(false),
        loadCustomGcertChapters(false),
        loadStudioOptions(),
      ]);
      setSavedArticles(arts);
      setSavedChapters(chs);
      setStudioOptions(opts);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not load published custom content.',
      );
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    void loadLibrary();
  }, [loadLibrary]);

  const handleCopyReadyPrompt = async () => {
    const template =
      effectiveAiContentType === 'ca'
        ? `Return ONLY valid JSON (no extra commentary) for a BharatGyanPath bilingual Current Affairs article dated ${effectivePublishDate} under topic "${normalizeTopicIdForStorage(caTopicId)}" for GPSC/GSSSB/UPSC exams:\n{\n  "date": "${effectivePublishDate}",\n  "topicId": "${normalizeTopicIdForStorage(caTopicId)}",\n  "scope": "${caTopicId === 'gujarat' ? 'state' : caTopicId === 'international' ? 'international' : 'national'}",\n  "isImp": ${caIsImp},\n  "title": { "gu": "ગુજરાતી શીર્ષક", "en": "English Title" },\n  "inShort": { "gu": "2-3 લીટીનો સાર", "en": "2-3 line summary" },\n  "sourceNote": { "gu": "PIB / સત્તાવાર સ્ત્રોત", "en": "Official source" },\n  "keyFacts": [{ "term": { "gu": "મુખ્ય મુદ્દો", "en": "Key Term" }, "definition": { "gu": "વિગત", "en": "Detail" } }],\n  "story": [{ "heading": { "gu": "વિગતવાર સમજૂતી", "en": "Detailed Analysis" }, "paragraphs": [{ "gu": "ફકરો", "en": "Paragraph" }], "bullets": [{ "gu": "મુદ્દો", "en": "Bullet" }] }],\n  "examPoints": [{ "gu": "પરીક્ષા માટે ખાસ મુદ્દો", "en": "Exam point" }],\n  "mcqs": [{ "question": { "gu": "પ્રશ્ન?", "en": "Question?" }, "options": [{ "gu": "A", "en": "A" }, { "gu": "B", "en": "B" }, { "gu": "C", "en": "C" }, { "gu": "D", "en": "D" }], "correctIndex": 0, "explanation": { "gu": "સમજૂતી", "en": "Explanation" } }]\n}\n\nTopic to write about: <અહીં તમારો વિષય લખો>`
        : `Return ONLY valid JSON (no extra commentary) for a BharatGyanPath GCERT Standard ${gcStd} (${effectiveStream}) Subject "${normalizeSubjectIdForStorage(gcSubjectId)}" Chapter ${gcChapterNo}:\n{\n  "standard": ${gcStd},\n  "stream": "${effectiveStream}",\n  "subjectId": "${normalizeSubjectIdForStorage(gcSubjectId)}",\n  "chapterNo": ${gcChapterNo},\n  "title": { "gu": "પ્રકરણનું નામ", "en": "Chapter Title" },\n  "quickBrief": { "gu": "ટૂંકો સાર", "en": "Quick summary" },\n  "keyConcepts": [{ "term": { "gu": "સંકલ્પના", "en": "Concept" }, "detail": { "gu": "સમજૂતી", "en": "Explanation" } }],\n  "theorySections": [{ "heading": { "gu": "વિભાગ શીર્ષક", "en": "Section Heading" }, "body": { "gu": "નોટ્સ", "en": "Notes" }, "bullets": [{ "gu": "મુદ્દો", "en": "Bullet" }] }],\n  "impPoints": [{ "gu": "IMP મુદ્દો", "en": "IMP point" }],\n  "mcqs": [{ "question": { "gu": "પ્રશ્ન?", "en": "Question?" }, "options": [{ "gu": "A", "en": "A" }, { "gu": "B", "en": "B" }, { "gu": "C", "en": "C" }, { "gu": "D", "en": "D" }], "correctIndex": 0, "explanation": { "gu": "સમજૂતી", "en": "Explanation" }, "difficulty": "medium" }],\n  "theoryQuestions": [{ "marks": 2, "question": { "gu": "ટૂંકો પ્રશ્ન?", "en": "Short Q?" }, "answer": { "gu": "જવાબ", "en": "Answer" } }],\n  "themeNotes": [{ "theme": "oneliner", "title": { "gu": "ઝડપી રિવિઝન", "en": "Quick Revision" }, "body": { "gu": "એક લાઇનના મુદ્દા", "en": "One-liners" } }]\n}\n\nChapter name / notes to write about: <અહીં પ્રકરણનું નામ લખો>`;
    try {
      await navigator.clipboard.writeText(template);
      setCopiedPrompt(true);
      setErrorMsg(null);
      setNotice(
        lang === 'gu'
          ? '✅ રેડી JSON ટેમ્પ્લેટ કોપી થઈ ગયો! તેમાં વિગતો ભરી અહીં પેસ્ટ કરીને "ઝડપી લોકલ પાર્સ (તુરંત)" દબાવો.'
          : '✅ Ready JSON template copied! Paste filled JSON back here and click "Instant Local Parse".',
      );
      window.setTimeout(() => setCopiedPrompt(false), 2600);
    } catch {
      setPromptText(template);
      setNotice(
        lang === 'gu'
          ? 'બોક્સમાં રેડી JSON ટેમ્પ્લેટ મુકાઈ ગયો છે — અહીં વિગતો ભરીને પાર્સ કરો.'
          : 'Ready JSON template inserted into the box — fill in details and parse locally.',
      );
    }
  };

  const runLocalParse = () => {
    setGeneratingMode('local');
    setNotice(null);
    setErrorMsg(null);
    try {
      if (looksLikeRawPrompt(promptText)) {
        throw new Error(
          lang === 'gu'
            ? 'તમે હજી ખાલી પ્રોમ્પ્ટ (સૂચના) પેસ્ટ કરી છે, તૈયાર કન્ટેન્ટ નહીં! તૈયાર JSON અથવા નોટ્સ પેસ્ટ કરીને "ઝડપી લોકલ પાર્સ (તુરંત)" દબાવો.'
            : 'That looks like a raw prompt/instruction, not finished content. Paste completed JSON or formatted notes here.',
        );
      }
      const serializedAtts = serializeStudioAttachments(attachments);
      const serializedThumb = serializeThumbnailDraft(thumbnailDraft);
      if (effectiveAiContentType === 'ca') {
        const draft = parsePastedCurrentAffairs(promptText, {
          date: effectivePublishDate,
          topicId: normalizeTopicIdForStorage(caTopicId),
          isImp: caIsImp,
        });
        setCaDraft({
          ...draft,
          ...(serializedThumb ? { thumbnail: serializedThumb } : {}),
          ...(serializedAtts.length > 0 ? { attachments: serializedAtts } : {}),
        });
        setGcDraft(null);
      } else {
        const draft = parsePastedGcertChapter(promptText, {
          standard: gcStd,
          stream: effectiveStream,
          subjectId: normalizeSubjectIdForStorage(gcSubjectId),
          chapterNo: gcChapterNo,
        });
        setGcDraft({
          ...draft,
          ...(serializedThumb ? { thumbnail: serializedThumb } : {}),
          ...(serializedAtts.length > 0 ? { attachments: serializedAtts } : {}),
          isAllStandards: isGcAllStd,
          isNotSelected: isGcNotSelectedStd,
        });
        setCaDraft(null);
      }
      setNotice(
        lang === 'gu'
          ? '✅ પેસ્ટ કરેલું લખાણ તરત જ ગોઠવાઈ ગયું છે! નીચે ફેરફાર કરીને પબ્લિશ કરો.'
          : '✅ Parsed locally! Review/edit below and publish.',
      );
    } catch (err) {
      setErrorMsg(redactSensitiveText(err instanceof Error ? err.message : 'Could not parse text.'));
    } finally {
      setGeneratingMode(null);
    }
  };

  const runAiGenerate = async (mode: 'generate' | 'structure') => {
    const cleanPrompt = promptText.trim();
    if (cleanPrompt.length < 5) {
      setErrorMsg(
        lang === 'gu'
          ? 'કૃપા કરીને ઓછામાં ઓછા 5 અક્ષરોનો વિષય અથવા પ્રોમ્પ્ટ લખો.'
          : 'Please enter a topic or prompt (at least 5 characters).',
      );
      return;
    }
    setGeneratingMode(mode);
    setNotice(null);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/admin/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: aiProvider,
          contentType: effectiveAiContentType,
          mode,
          prompt: cleanPrompt,
          useSearch: aiProvider === 'gemini' && mode === 'generate',
          context: {
            date: effectivePublishDate,
            topicId: normalizeTopicIdForStorage(caTopicId),
            standard: gcStd,
            stream: effectiveStream,
            subjectId: normalizeSubjectIdForStorage(gcSubjectId),
            chapterNo: gcChapterNo,
          },
        }),
      });
      const raw = await res.text();
      const parsed = parseSafeHttpJsonResponse<{
        data?: Record<string, unknown>;
        modelUsed?: string;
        provider?: string;
        error?: string;
      }>(raw, res.status, res.headers.get('content-type') || '');

      if (!parsed.ok || !parsed.data?.data) {
        throw new Error(parsed.error || 'AI generation failed. Check OPENAI_API_KEY in Secrets.');
      }

      const aiData = parsed.data.data;
      const serializedAtts = serializeStudioAttachments(attachments);
      const serializedThumb = serializeThumbnailDraft(thumbnailDraft);

      if (effectiveAiContentType === 'ca') {
        const draft = sanitizeCustomArticle(aiData as any, {
          date: effectivePublishDate,
          topicId: normalizeTopicIdForStorage(caTopicId),
          isImp: caIsImp,
        });
        setCaDraft({
          ...draft,
          ...(serializedThumb ? { thumbnail: serializedThumb } : {}),
          ...(serializedAtts.length > 0 ? { attachments: serializedAtts } : {}),
        });
        setGcDraft(null);
      } else {
        const draft = sanitizeCustomGcertChapter(aiData as any, {
          standard: gcStd,
          stream: effectiveStream,
          subjectId: normalizeSubjectIdForStorage(gcSubjectId),
          chapterNo: gcChapterNo,
        });
        setGcDraft({
          ...draft,
          ...(serializedThumb ? { thumbnail: serializedThumb } : {}),
          ...(serializedAtts.length > 0 ? { attachments: serializedAtts } : {}),
          isAllStandards: isGcAllStd,
          isNotSelected: isGcNotSelectedStd,
        });
        setCaDraft(null);
      }

      setNotice(
        lang === 'gu'
          ? `✅ ${aiProvider === 'openai' ? 'ChatGPT' : 'Gemini'} (${parsed.data.modelUsed || aiProvider}) દ્વારા વિગતવાર કન્ટેન્ટ તૈયાર છે! નીચે ચકાસીને પબ્લિશ કરો.`
          : `✅ Detailed content generated via ${aiProvider === 'openai' ? 'ChatGPT' : 'Gemini'} (${parsed.data.modelUsed || aiProvider})! Review and publish below.`,
      );
    } catch (err) {
      setErrorMsg(redactSensitiveText(err instanceof Error ? err.message : 'AI generation failed.'));
    } finally {
      setGeneratingMode(null);
    }
  };

  const handlePublishMaterialDirect = async () => {
    const cleanGu = materialTitleGu.trim();
    const cleanEn = materialTitleEn.trim();
    const serializedAtts = serializeStudioAttachments(attachments);
    if (!cleanGu && !cleanEn) {
      setErrorMsg(
        lang === 'gu'
          ? 'કૃપા કરીને ઓછામાં ઓછું ગુજરાતી અથવા અંગ્રેજી શીર્ષક લખો.'
          : 'Please enter a title in Gujarati or English.',
      );
      return;
    }
    setPublishing(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const normalizedTopic = normalizeTopicIdForStorage(caTopicId);
      const resolvedModeLabel =
        resolveStudyModeLabel(selectedStudyModeId, studioOptions) ?? undefined;
      const serializedThumb = serializeThumbnailDraft(thumbnailDraft);
      const draft: Article = {
        ...sanitizeCustomArticle(
          {
            title: { gu: cleanGu || cleanEn, en: cleanEn || cleanGu },
            inShort: {
              gu: materialSummaryGu.trim() || materialSummaryEn.trim() || cleanGu || cleanEn,
              en: materialSummaryEn.trim() || materialSummaryGu.trim() || cleanEn || cleanGu,
            },
            keyFacts: [],
            story: [
              {
                heading: {
                  gu: lang === 'gu' ? 'વિગત / મટીરીયલ નોંધ' : 'Material Notes',
                  en: 'Material Notes',
                },
                paragraphs: [
                  {
                    gu: materialSummaryGu.trim() || materialSummaryEn.trim() || cleanGu || cleanEn,
                    en: materialSummaryEn.trim() || materialSummaryGu.trim() || cleanEn || cleanGu,
                  },
                ],
              },
            ],
            examPoints: [],
            mcqs: [],
            attachments: serializedAtts,
            contentCategory: contentType === 'not_selected' ? 'not_selected' : 'material',
          },
          {
            date: effectivePublishDate,
            topicId: normalizedTopic,
            isImp: caIsImp,
          },
        ),
        ...(serializedThumb ? { thumbnail: serializedThumb } : {}),
        studyModeId:
          selectedStudyModeId === NOT_SELECTED_OPTION_ID || selectedStudyModeId === ALL_OPTION_ID
            ? undefined
            : selectedStudyModeId,
        studyModeLabel: resolvedModeLabel,
        accessTier,
        isAdminAdded: true,
      };
      const docId = await saveCustomArticle(draft, true, editingDocId || undefined);
      setMaterialTitleGu('');
      setMaterialTitleEn('');
      setMaterialSummaryGu('');
      setMaterialSummaryEn('');
      setThumbnailDraft({ ...EMPTY_THUMBNAIL_DRAFT });
      setAttachments([]);
      setEditingDocId(null);
      await loadLibrary();
      onPublishedRef.current?.();
      setNotice(
        lang === 'gu'
          ? `✅ મટીરીયલ / પોસ્ટ (${serializedAtts.length} ફાઇલો સાથે) લાઇવ થઈ ગઈ છે! (ID: ${docId})`
          : `✅ Material post (${serializedAtts.length} attachments) published live! (ID: ${docId})`,
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Publish failed.');
    } finally {
      setPublishing(false);
    }
  };

  const handlePublish = async () => {
    setPublishing(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const serializedAtts = serializeStudioAttachments(attachments);
      const serializedThumb = serializeThumbnailDraft(thumbnailDraft);
      const resolvedModeLabel =
        resolveStudyModeLabel(selectedStudyModeId, studioOptions) ?? undefined;
      const normalizedModeId =
        selectedStudyModeId === NOT_SELECTED_OPTION_ID || selectedStudyModeId === ALL_OPTION_ID
          ? undefined
          : selectedStudyModeId;
      if (caDraft) {
        const normalizedTopic = normalizeTopicIdForStorage(caTopicId);
        const payload: Article = {
          ...caDraft,
          date: effectivePublishDate,
          topicId: normalizedTopic,
          isImp: caIsImp,
          thumbnail: serializedThumb ?? (thumbnailDraft.kind === 'not_selected' ? undefined : caDraft.thumbnail),
          attachments: serializedAtts.length > 0 ? serializedAtts : caDraft.attachments,
          studyModeId: normalizedModeId,
          studyModeLabel: resolvedModeLabel,
          accessTier,
          isAdminAdded: true,
        };
        const check = validateAiContentPayload('ca', payload);
        if (!check.valid) {
          throw new Error(
            lang === 'gu'
              ? `પબ્લિશ કરતાં પહેલાં માહિતી ચકાસો: ${check.errors[0]}`
              : `Please fix validation error before publishing: ${check.errors[0]}`,
          );
        }
        const docId = await saveCustomArticle(payload, true, editingDocId || undefined);
        setCaDraft(null);
        setThumbnailDraft({ ...EMPTY_THUMBNAIL_DRAFT });
        setAttachments([]);
        setEditingDocId(null);
        setPromptText('');
        await loadLibrary();
        onPublishedRef.current?.();
        setNotice(
          lang === 'gu'
            ? `✅ કરંટ અફેર્સ આર્ટિકલ લાઇવ થઈ ગયો છે! (ID: ${docId})`
            : `✅ Current Affairs article published live! (ID: ${docId})`,
        );
      } else if (gcDraft) {
        const normalizedSubj = normalizeSubjectIdForStorage(gcSubjectId);
        const payload: BoardChapter = {
          ...gcDraft,
          standard: gcStd,
          stream: effectiveStream,
          subjectId: normalizedSubj,
          chapterNo: gcChapterNo,
          isAllStandards: isGcAllStd,
          isNotSelected: isGcNotSelectedStd,
          thumbnail: serializedThumb ?? (thumbnailDraft.kind === 'not_selected' ? undefined : gcDraft.thumbnail),
          attachments: serializedAtts.length > 0 ? serializedAtts : gcDraft.attachments,
          studyModeId: normalizedModeId,
          studyModeLabel: resolvedModeLabel,
          accessTier,
          isAdminAdded: true,
        };
        const check = validateAiContentPayload('gcert', payload);
        if (!check.valid) {
          throw new Error(
            lang === 'gu'
              ? `પબ્લિશ કરતાં પહેલાં માહિતી ચકાસો: ${check.errors[0]}`
              : `Please fix validation error before publishing: ${check.errors[0]}`,
          );
        }
        const docId = await saveCustomGcertChapter(payload, true, editingDocId || undefined);
        setGcDraft(null);
        setThumbnailDraft({ ...EMPTY_THUMBNAIL_DRAFT });
        setAttachments([]);
        setEditingDocId(null);
        setPromptText('');
        await loadLibrary();
        onPublishedRef.current?.();
        setNotice(
          lang === 'gu'
            ? `✅ ધોરણ ${isGcAllStd ? 'All (બધા)' : isGcNotSelectedStd ? 'Not Selected' : gcStd} પ્રકરણ ${gcChapterNo} વેબસાઈટ પર લાઇવ થઈ ગયું છે! (ID: ${docId})`
            : `✅ Std ${isGcAllStd ? 'All' : isGcNotSelectedStd ? 'Not Selected' : gcStd} Ch. ${gcChapterNo} published live! (ID: ${docId})`,
        );
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Publish failed.');
    } finally {
      setPublishing(false);
    }
  };

  const handleEditArticle = (rec: CustomArticleRecord) => {
    setContentType(rec.article.contentCategory === 'material' ? 'material' : 'ca');
    setCaDate(rec.date);
    setCaTopicId(rec.topicId || NOT_SELECTED_OPTION_ID);
    setCaIsImp(rec.article.isImp);
    setCaDraft(rec.article);
    setMaterialTitleGu(rec.article.title.gu);
    setMaterialTitleEn(rec.article.title.en);
    setMaterialSummaryGu(rec.article.inShort.gu);
    setMaterialSummaryEn(rec.article.inShort.en);
    setThumbnailDraft(hydrateThumbnailDraft(rec.article.thumbnail));
    setAttachments(hydrateStudioAttachments(rec.article.attachments));
    setSelectedStudyModeId(rec.article.studyModeId || NOT_SELECTED_OPTION_ID);
    setAccessTier(normalizeAccessTier(rec.article.accessTier));
    setGcDraft(null);
    setEditingDocId(rec.id);
    setNotice(null);
    setErrorMsg(null);
  };

  const handleEditChapter = (rec: CustomGcertRecord) => {
    setContentType('gcert');
    setGcStdSelection(
      rec.chapter.isAllStandards
        ? ALL_OPTION_ID
        : rec.chapter.isNotSelected
          ? NOT_SELECTED_OPTION_ID
          : String(rec.standard),
    );
    setGcStreamSelection(rec.stream === 'general' ? ALL_OPTION_ID : rec.stream);
    setGcSubjectId(rec.subjectId || ALL_OPTION_ID);
    setGcChapterNo(rec.chapterNo);
    setGcDraft(rec.chapter);
    setThumbnailDraft(hydrateThumbnailDraft(rec.chapter.thumbnail));
    setAttachments(hydrateStudioAttachments(rec.chapter.attachments));
    setSelectedStudyModeId(rec.chapter.studyModeId || NOT_SELECTED_OPTION_ID);
    setAccessTier(normalizeAccessTier(rec.chapter.accessTier));
    setCaDraft(null);
    setEditingDocId(rec.id);
    setNotice(null);
    setErrorMsg(null);
  };

  const handleDeleteArticle = async (id: string) => {
    setBusyDeleteId(id);
    setErrorMsg(null);
    try {
      await deleteCustomArticle(id);
      await loadLibrary();
      onPublishedRef.current?.();
      setNotice(lang === 'gu' ? 'આર્ટિકલ દૂર કરવામાં આવ્યો.' : 'Article deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusyDeleteId(null);
    }
  };

  const handleDeleteChapter = async (id: string) => {
    setBusyDeleteId(id);
    setErrorMsg(null);
    try {
      await deleteCustomGcertChapter(id);
      await loadLibrary();
      onPublishedRef.current?.();
      setNotice(lang === 'gu' ? 'પ્રકરણ દૂર કરવામાં આવ્યું.' : 'Chapter deleted.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setBusyDeleteId(null);
    }
  };

  const subjectLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    map.set(ALL_OPTION_ID, lang === 'gu' ? 'All (બધા)' : 'All Subjects');
    map.set(NOT_SELECTED_OPTION_ID, lang === 'gu' ? 'Not Selected' : 'Not Selected');
    for (const s of BOARD_SUBJECTS) map.set(s.id, s.name[lang]);
    for (const cs of studioOptions.customSubjects) map.set(cs.id, cs.name[lang]);
    return map;
  }, [lang, studioOptions.customSubjects]);

  const topicLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    map.set(ALL_OPTION_ID, lang === 'gu' ? 'All (બધા)' : 'All');
    map.set(NOT_SELECTED_OPTION_ID, lang === 'gu' ? 'Not Selected' : 'Not Selected');
    for (const t of mergedTopics) map.set(t.id, t.name[lang]);
    return map;
  }, [lang, mergedTopics]);

  const visibleArticles = useMemo(() => {
    if (listFilter === 'gcert') return [];
    const q = listQuery.trim().toLowerCase();
    if (!q) return savedArticles;
    return savedArticles.filter(
      (a) =>
        a.titleGu.toLowerCase().includes(q) ||
        a.titleEn.toLowerCase().includes(q) ||
        a.date.includes(q) ||
        a.topicId.toLowerCase().includes(q),
    );
  }, [savedArticles, listFilter, listQuery]);

  const visibleChapters = useMemo(() => {
    if (listFilter === 'ca') return [];
    const q = listQuery.trim().toLowerCase();
    if (!q) return savedChapters;
    return savedChapters.filter(
      (c) =>
        c.titleGu.toLowerCase().includes(q) ||
        c.titleEn.toLowerCase().includes(q) ||
        String(c.standard).includes(q) ||
        c.subjectId.toLowerCase().includes(q),
    );
  }, [savedChapters, listFilter, listQuery]);

  return (
    <div className="space-y-5">
      {/* Studio Composer Card */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-3">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#0F766E]" />
              <span>
                {lang === 'gu'
                  ? 'કન્ટેન્ટ સ્ટુડિયો — ઝડપી લોકલ પાર્સ (Instant Local Parse)'
                  : 'Content Studio — Instant Local Parse'}
              </span>
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              {lang === 'gu'
                ? 'અહીં JSON અથવા તૈયાર નોટ્સ પેસ્ટ કરી "ઝડપી લોકલ પાર્સ (તુરંત)" દબાવો — તે સીધું જ BharatGyanPath પર લાઇવ પબ્લિશ થઈ જશે.'
                : 'Paste structured JSON or plain notes and click Instant Local Parse to preview and publish directly to BharatGyanPath.'}
            </p>
          </div>
          {editingDocId && (
            <button
              type="button"
              onClick={() => {
                setEditingDocId(null);
                setCaDraft(null);
                setGcDraft(null);
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-[11px] font-bold cursor-pointer"
            >
              {lang === 'gu' ? 'નવું કન્ટેન્ટ બનાવો' : 'Switch to New Item'}
            </button>
          )}
        </div>

        {/* Step 1: Scroll-down Dropdown Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs bg-[#FAF8F4] border border-stone-200 rounded-xl p-3.5">

          <label className="space-y-1">
            <span className="font-extrabold text-slate-700">
              {lang === 'gu' ? '1. કન્ટેન્ટ પ્રકાર' : '1. Content Type'}
            </span>
            <select
              aria-label="Content type"
              value={contentType}
              onChange={(e) => {
                const v = e.target.value as 'ca' | 'gcert' | 'material' | 'not_selected';
                setContentType(v);
                setCaDraft(null);
                setGcDraft(null);
                setEditingDocId(null);
                setNotice(null);
              }}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-bold text-slate-900"
            >
              <option value="ca">
                {lang === 'gu' ? 'કરંટ અફેર્સ (દૈનિક / નવું)' : 'Current Affairs Article'}
              </option>
              <option value="gcert">
                {lang === 'gu' ? 'GCERT ધોરણ 6–12 (નોટ્સ + MCQ)' : 'GCERT Std 6–12 Chapter'}
              </option>
              <option value="material">
                {lang === 'gu' ? 'ઇમેજ / PDF / PPT / મટીરીયલ પોસ્ટ' : 'Image / PDF / PPT / Material Post'}
              </option>
              <option value="not_selected">
                {lang === 'gu' ? 'Not Selected / ખાલી રાખો (Optional)' : 'Not Selected (Leave blank)'}
              </option>
            </select>
          </label>

          {contentType === 'gcert' ? (
            <>
              <label className="space-y-1">
                <span className="font-extrabold text-slate-700">
                  {lang === 'gu' ? '2. ધોરણ પસંદ કરો' : '2. Standard'}
                </span>
                <select
                  aria-label="GCERT standard"
                  value={gcStdSelection}
                  onChange={(e) => setGcStdSelection(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                >
                  <option value={ALL_OPTION_ID}>
                    {lang === 'gu' ? 'All / બધા ધોરણ (6–12)' : 'All Standards (6–12)'}
                  </option>
                  <option value={NOT_SELECTED_OPTION_ID}>
                    {lang === 'gu' ? 'Not Selected / ખાલી રાખો' : 'Not Selected (Leave blank)'}
                  </option>
                  {[6, 7, 8, 9, 10, 11, 12].map((s) => (
                    <option key={s} value={String(s)}>
                      {lang === 'gu' ? `ધોરણ ${s}` : `Standard ${s}`}
                    </option>
                  ))}
                </select>
              </label>

              {(isGcAllStd || gcStd === 11 || gcStd === 12) && (
                <label className="space-y-1">
                  <span className="font-extrabold text-slate-700">
                    {lang === 'gu' ? 'પ્રવાહ (Stream)' : 'Stream'}
                  </span>
                  <select
                    aria-label="GCERT stream"
                    value={gcStreamSelection}
                    onChange={(e) => setGcStreamSelection(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                  >
                    <option value={ALL_OPTION_ID}>
                      {lang === 'gu' ? 'All / બધા પ્રવાહ' : 'All Streams'}
                    </option>
                    <option value={NOT_SELECTED_OPTION_ID}>
                      {lang === 'gu' ? 'Not Selected / ખાલી રાખો' : 'Not Selected (Leave blank)'}
                    </option>
                    <option value="science">Science (વિજ્ઞાન)</option>
                    <option value="commerce">Commerce (વાણિજ્ય)</option>
                    <option value="arts">Arts (કલા)</option>
                    <option value="general">General (સામાન્ય)</option>
                  </select>
                </label>
              )}

              <label className="space-y-1">
                <span className="font-extrabold text-slate-700">
                  {lang === 'gu' ? '3. વિષય (Subject)' : '3. Subject'}
                </span>
                <select
                  aria-label="GCERT subject"
                  value={gcSubjectId}
                  onChange={(e) => setGcSubjectId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                >
                  <option value={ALL_OPTION_ID}>
                    {lang === 'gu' ? 'All / બધા વિષય' : 'All Subjects'}
                  </option>
                  <option value={NOT_SELECTED_OPTION_ID}>
                    {lang === 'gu' ? 'Not Selected / ખાલી રાખો' : 'Not Selected (Leave blank)'}
                  </option>
                  {availableSubjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name[lang]}
                    </option>
                  ))}
                  {studioOptions.customSubjects.map((cs) => (
                    <option key={cs.id} value={cs.id}>
                      {cs.name[lang]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-extrabold text-slate-700">
                  {lang === 'gu' ? '4. પ્રકરણ ક્રમ' : '4. Chapter No.'}
                </span>
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={gcChapterNo}
                  onChange={(e) =>
                    setGcChapterNo(Math.max(1, Math.min(99, Number(e.target.value) || 1)))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                />
              </label>
            </>
          ) : (
            <>
              <label className="space-y-1">
                <span className="font-extrabold text-slate-700 flex items-center justify-between">
                  <span>{lang === 'gu' ? '2. તારીખ (વૈકલ્પિક)' : '2. Publish Date (Optional)'}</span>
                  {caDate && (
                    <button
                      type="button"
                      onClick={() => setCaDate('')}
                      className="text-[10px] text-rose-600 hover:underline font-semibold cursor-pointer"
                    >
                      {lang === 'gu' ? 'ખાલી કરો' : 'Clear'}
                    </button>
                  )}
                </span>
                <input
                  type="date"
                  value={caDate}
                  onChange={(e) => setCaDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                />
              </label>

              <label className="space-y-1">
                <span className="font-extrabold text-slate-700">
                  {lang === 'gu' ? '3. વિષય (Subject / Topic)' : '3. Subject / Topic'}
                </span>
                <select
                  aria-label="Current affairs topic"
                  value={caTopicId}
                  onChange={(e) => setCaTopicId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                >
                  <option value={ALL_OPTION_ID}>
                    {lang === 'gu' ? 'All / બધા વિષય (All Subjects)' : 'All Subjects / Topics'}
                  </option>
                  <option value={NOT_SELECTED_OPTION_ID}>
                    {lang === 'gu' ? 'Not Selected / ખાલી રાખો' : 'Not Selected (Leave blank)'}
                  </option>
                  {mergedTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name[lang]}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex items-end pb-1">
                <label className="inline-flex items-center gap-2 cursor-pointer font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={caIsImp}
                    onChange={(e) => setCaIsImp(e.target.checked)}
                    className="w-4 h-4 accent-[#0F766E]"
                  />
                  <span>{lang === 'gu' ? 'IMP / પરીક્ષા માટે ખાસ' : 'Mark as IMP'}</span>
                </label>
              </div>
            </>
          )}
        </div>

        {/* Study / Revision Mode & Plan Access Lock */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-amber-50/45 border border-amber-200/80 rounded-xl p-3">
          <label className="space-y-1">
            <span className="font-extrabold text-slate-800">
              {lang === 'gu'
                ? 'સ્ટડી / રિવિઝન મોડ (દા.ત. Fast-Track Revision)'
                : 'Study / Revision Mode (e.g. Fast-Track Revision)'}
            </span>
            <select
              aria-label="Study or revision mode"
              value={selectedStudyModeId}
              onChange={(e) => setSelectedStudyModeId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
            >
              <option value={NOT_SELECTED_OPTION_ID}>
                {lang === 'gu' ? 'Not Selected / ખાલી રાખો' : 'Not Selected'}
              </option>
              {studyModes.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name[lang]}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="font-extrabold text-slate-800">
              {lang === 'gu'
                ? 'એક્સેસ લૉક (પ્લાન ખરીદનારને જ દેખાય)'
                : 'Access Lock (Plan Required by Default)'}
            </span>
            <select
              aria-label="Content access tier"
              value={accessTier}
              onChange={(e) => setAccessTier(normalizeAccessTier(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-bold text-slate-900"
            >
              {ACCESS_TIER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {lang === 'gu' ? opt.labelGu : opt.labelEn}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Future Custom Scroll-down Option Manager */}
        <AdminCustomOptionsBar
          lang={lang}
          options={studioOptions}
          onSaveOptions={handleSaveStudioOptions}
        />

        {/* Direct Image / PDF / PPT / Other Material Fields when Material or Not Selected */}
        {(contentType === 'material' || contentType === 'not_selected') && (
          <div className="rounded-xl border border-teal-200 bg-teal-50/35 p-3.5 space-y-3 text-xs">
            <p className="font-extrabold text-[#0F766E]">
              {lang === 'gu'
                ? 'સીધું મટીરીયલ / ઇમેજ / PDF / PPT પોસ્ટ કરો (AI વગર પણ પબ્લિશ થાય)'
                : 'Quick Direct Material Post (Publish images, PDFs, PPTs without AI)'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="font-bold text-slate-700">
                  {lang === 'gu' ? 'શીર્ષક (ગુજરાતી)' : 'Title (Gujarati)'}
                </span>
                <input
                  type="text"
                  value={materialTitleGu}
                  onChange={(e) => setMaterialTitleGu(e.target.value)}
                  placeholder={lang === 'gu' ? 'દા.ત. ડિસેમ્બર 2026 PDF & PPT પેક' : 'e.g. December 2026 PDF Pack'}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700">
                  {lang === 'gu' ? 'શીર્ષક (English - વૈકલ્પિક)' : 'Title (English - Optional)'}
                </span>
                <input
                  type="text"
                  value={materialTitleEn}
                  onChange={(e) => setMaterialTitleEn(e.target.value)}
                  placeholder="Optional English Title"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700">
                  {lang === 'gu' ? 'ટૂંકી નોંધ (ગુજરાતી - વૈકલ્પિક)' : 'Short Note (Gujarati - Optional)'}
                </span>
                <textarea
                  rows={2}
                  value={materialSummaryGu}
                  onChange={(e) => setMaterialSummaryGu(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700">
                  {lang === 'gu' ? 'ટૂંકી નોંધ (English - વૈકલ્પિક)' : 'Short Note (English - Optional)'}
                </span>
                <textarea
                  rows={2}
                  value={materialSummaryEn}
                  onChange={(e) => setMaterialSummaryEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                />
              </label>
            </div>
          </div>
        )}

        {/* Thumbnail Picker (Image any format, PDF, PPT, Other) for ALL content types */}
        <AdminThumbnailPicker
          lang={lang}
          value={thumbnailDraft}
          onChange={setThumbnailDraft}
          customAttachmentTypes={studioOptions.customAttachmentTypes}
          attachments={attachments}
        />

        {/* Multiple Images, PDFs, PPTs & Other Attachments (Optional for ALL content types) */}
        <AdminAttachmentsPanel
          lang={lang}
          items={attachments}
          onChange={setAttachments}
          customAttachmentTypes={studioOptions.customAttachmentTypes}
        />

        {(contentType === 'material' || contentType === 'not_selected') && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={publishing}
              onClick={() => void handlePublishMaterialDirect()}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {publishing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CheckCircle2 className="w-4 h-4" />
              )}
              <span>
                {editingDocId
                  ? lang === 'gu'
                    ? 'મટીરીયલ અપડેટ કરો'
                    : 'Update Material'
                  : lang === 'gu'
                    ? 'મટીરીયલ / ફાઇલો સીધી પબ્લિશ કરો'
                    : 'Publish Material Directly'}
              </span>
            </button>
          </div>
        )}

        {/* Step 2: Instant Local Parse Box */}
        <div className="space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="bgp-master-prompt-box" className="font-extrabold text-slate-800">
              {lang === 'gu'
                ? 'JSON અથવા નોટ્સ પેસ્ટ બોક્સ (Instant Local Parse)'
                : 'JSON or Notes Paste Box (Instant Local Parse)'}
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleCopyReadyPrompt()}
                className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedPrompt ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>
                  {copiedPrompt
                    ? lang === 'gu'
                      ? 'કોપી થઈ ગયું'
                      : 'Copied'
                    : lang === 'gu'
                      ? 'રેડી JSON ફોર્મેટ કોપી કરો'
                      : 'Copy JSON Template'}
                </span>
              </button>
              <span className="text-[11px] text-slate-400 tabular-nums">
                {promptText.length}/25000
              </span>
            </div>
          </div>
          <textarea
            id="bgp-master-prompt-box"
            rows={7}
            maxLength={25000}
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            placeholder={
              contentType === 'ca'
                ? lang === 'gu'
                  ? 'તમારો તૈયાર JSON અથવા કરંટ અફેર્સ નોટ્સ અહીં પેસ્ટ કરો → "ઝડપી લોકલ પાર્સ (તુરંત)" દબાવો → નીચે પ્રીવ્યૂ ચકાસીને "વેબસાઈટ પર પબ્લિશ કરો".'
                  : 'Paste your JSON or Current Affairs notes here → click "Instant Local Parse" → review preview and click Publish.'
                : lang === 'gu'
                  ? 'તમારા પ્રકરણનો JSON અથવા નોટ્સ અહીં પેસ્ટ કરો → "ઝડપી લોકલ પાર્સ (તુરંત)" દબાવો → નીચે પ્રીવ્યૂ ચકાસીને પબ્લિશ કરો.'
                  : 'Paste chapter JSON or formatted notes here → click "Instant Local Parse" → review preview and Publish.'
            }
            className="w-full px-3.5 py-3 rounded-xl border border-stone-300 bg-white text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0F766E]/30 focus:border-[#0F766E]"
          />

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <select
              aria-label="AI provider"
              value={aiProvider}
              onChange={(e) => setAiProvider(e.target.value as 'openai' | 'gemini')}
              className="px-3 py-2.5 rounded-xl border border-stone-300 bg-white font-bold text-slate-800"
            >
              <option value="openai">ChatGPT (OpenAI)</option>
              <option value="gemini">Gemini</option>
            </select>
            <button
              type="button"
              disabled={generatingMode !== null || promptText.trim().length < 5}
              onClick={() => void runAiGenerate('generate')}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {generatingMode === 'generate' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Bot className="w-4 h-4 text-teal-300" />
              )}
              <span>
                {generatingMode === 'generate'
                  ? lang === 'gu'
                    ? 'બનાવી રહ્યા છીએ...'
                    : 'Generating...'
                  : lang === 'gu'
                    ? `${aiProvider === 'openai' ? 'ChatGPT' : 'Gemini'} થી વિગતવાર બનાવો`
                    : `Generate via ${aiProvider === 'openai' ? 'ChatGPT' : 'Gemini'}`}
              </span>
            </button>
            <button
              type="button"
              disabled={generatingMode !== null || promptText.trim().length < 5}
              onClick={() => void runAiGenerate('structure')}
              className="px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {generatingMode === 'structure' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>
                {lang === 'gu' ? 'AI થી ગોઠવો' : 'AI Structure Notes'}
              </span>
            </button>
            <button
              type="button"
              disabled={generatingMode !== null || promptText.trim().length < 5}
              onClick={runLocalParse}
              className="px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {generatingMode === 'local' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <FileText className="w-4 h-4" />
              )}
              <span>
                {lang === 'gu' ? 'ઝડપી લોકલ પાર્સ (તુરંત)' : 'Instant Local Parse'}
              </span>
            </button>
          </div>
        </div>

        {notice && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
            {notice}
          </div>
        )}
        {errorMsg && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-800">
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Step 3: Live Editable Preview */}
        {caDraft && (
          <div className="rounded-2xl border-2 border-teal-200 bg-teal-50/30 p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-extrabold text-[#0F766E] flex items-center gap-1.5">
                <Newspaper className="w-4 h-4" />
                <span>
                  {lang === 'gu'
                    ? `પ્રીવ્યૂ: કરંટ અફેર્સ (${caDate})`
                    : `Preview: Current Affairs (${caDate})`}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-white border border-teal-200 font-bold text-slate-700">
                {caDraft.keyFacts.length} Facts · {caDraft.examPoints.length} Exam Pts · {caDraft.mcqs.length} MCQs
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="font-bold text-slate-700">Title (ગુજરાતી)</span>
                <input
                  type="text"
                  value={caDraft.title.gu}
                  onChange={(e) =>
                    setCaDraft({ ...caDraft, title: { ...caDraft.title, gu: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-bold"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700">Title (English)</span>
                <input
                  type="text"
                  value={caDraft.title.en}
                  onChange={(e) =>
                    setCaDraft({ ...caDraft, title: { ...caDraft.title, en: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-bold"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700">Short Summary (ગુજરાતી)</span>
                <textarea
                  rows={2}
                  value={caDraft.inShort.gu}
                  onChange={(e) =>
                    setCaDraft({ ...caDraft, inShort: { ...caDraft.inShort, gu: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700">Short Summary (English)</span>
                <textarea
                  rows={2}
                  value={caDraft.inShort.en}
                  onChange={(e) =>
                    setCaDraft({ ...caDraft, inShort: { ...caDraft.inShort, en: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                disabled={publishing}
                onClick={() => void handlePublish()}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {publishing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-4 h-4" />
                )}
                <span>
                  {editingDocId
                    ? lang === 'gu'
                      ? 'ફેરફાર સેવ કરો'
                      : 'Update Live Article'
                    : lang === 'gu'
                      ? 'વેબસાઈટ પર પબ્લિશ કરો'
                      : 'Publish to Live Website'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCaDraft(null);
                  setEditingDocId(null);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-slate-700 font-bold cursor-pointer"
              >
                {lang === 'gu' ? 'રદ કરો' : 'Discard'}
              </button>
            </div>
          </div>
        )}

        {gcDraft && (
          <div className="rounded-2xl border-2 border-teal-200 bg-teal-50/30 p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-extrabold text-[#0F766E] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>
                  {lang === 'gu'
                    ? `પ્રીવ્યૂ: ધોરણ ${gcStd} · ${subjectLabelMap.get(gcSubjectId) || gcSubjectId} · પ્રકરણ ${gcChapterNo}`
                    : `Preview: Std ${gcStd} · ${subjectLabelMap.get(gcSubjectId) || gcSubjectId} · Ch ${gcChapterNo}`}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-white border border-teal-200 font-bold text-slate-700">
                {gcDraft.theorySections.length} Sections · {gcDraft.mcqs.length} MCQs · {gcDraft.theoryQuestions.length} Theory Qs
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="font-bold text-slate-700">Chapter Title (ગુજરાતી)</span>
                <input
                  type="text"
                  value={gcDraft.title.gu}
                  onChange={(e) =>
                    setGcDraft({ ...gcDraft, title: { ...gcDraft.title, gu: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-bold"
                />
              </label>
              <label className="space-y-1">
                <span className="font-bold text-slate-700">Chapter Title (English)</span>
                <input
                  type="text"
                  value={gcDraft.title.en}
                  onChange={(e) =>
                    setGcDraft({ ...gcDraft, title: { ...gcDraft.title, en: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-bold"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-bold text-slate-700">Quick Summary (ગુજરાતી)</span>
                <textarea
                  rows={2}
                  value={gcDraft.quickBrief.gu}
                  onChange={(e) =>
                    setGcDraft({
                      ...gcDraft,
                      quickBrief: { ...gcDraft.quickBrief, gu: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                disabled={publishing}
                onClick={() => void handlePublish()}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {publishing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-4 h-4" />
                )}
                <span>
                  {editingDocId
                    ? lang === 'gu'
                      ? 'ફેરફાર સેવ કરો'
                      : 'Update Live Chapter'
                    : lang === 'gu'
                      ? 'વેબસાઈટ પર પબ્લિશ કરો'
                      : 'Publish to Live Website'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setGcDraft(null);
                  setEditingDocId(null);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-slate-700 font-bold cursor-pointer"
              >
                {lang === 'gu' ? 'રદ કરો' : 'Discard'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Published Custom Content Library */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-extrabold text-slate-900">
            {lang === 'gu'
              ? `તમારું પબ્લિશ કરેલું કન્ટેન્ટ (${savedArticles.length + savedChapters.length})`
              : `Your Published Content (${savedArticles.length + savedChapters.length})`}
          </h4>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter published content"
              value={listFilter}
              onChange={(e) => setListFilter(e.target.value as 'all' | 'ca' | 'gcert')}
              className="px-2.5 py-1.5 rounded-lg border border-stone-200 bg-[#FAF8F4] font-bold text-slate-700"
            >
              <option value="all">{lang === 'gu' ? 'બધું કન્ટેન્ટ' : 'All Content'}</option>
              <option value="ca">{lang === 'gu' ? 'ફક્ત કરંટ અફેર્સ' : 'Current Affairs'}</option>
              <option value="gcert">{lang === 'gu' ? 'ફક્ત ધોરણ 6–12' : 'GCERT Std 6–12'}</option>
            </select>
            <input
              type="search"
              value={listQuery}
              onChange={(e) => setListQuery(e.target.value)}
              placeholder={lang === 'gu' ? 'શોધો...' : 'Search...'}
              className="px-3 py-1.5 rounded-lg border border-stone-200 w-40"
            />
          </div>
        </div>

        {loadingList ? (
          <div className="py-6 flex items-center justify-center gap-2 text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{lang === 'gu' ? 'લોડ થઈ રહ્યું છે...' : 'Loading...'}</span>
          </div>
        ) : visibleArticles.length === 0 && visibleChapters.length === 0 ? (
          <p className="py-6 text-center text-slate-500">
            {lang === 'gu'
              ? 'હજી સુધી કોઈ કસ્ટમ કન્ટેન્ટ ઉમેર્યું નથી. ઉપરના બોક્સથી તમારું પહેલું આર્ટિકલ અથવા પ્રકરણ પબ્લિશ કરો.'
              : 'No custom content published yet. Use the box above to publish your first article or chapter.'}
          </p>
        ) : (
          <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
            {visibleArticles.map((rec) => (
              <div
                key={rec.id}
                className="rounded-xl border border-stone-200 bg-[#FAF8F4] p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {rec.article.thumbnail && (
                    <ContentThumbnailCard thumbnail={rec.article.thumbnail} lang={lang} size="xs" />
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px]">
                        {rec.article.contentCategory === 'material' ? 'MEDIA' : 'CA'}
                      </span>
                      <span className="font-extrabold text-slate-900 truncate">{rec.titleGu}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {rec.date} · {topicLabelMap.get(rec.topicId) || rec.topicId} · {rec.article.mcqs.length} MCQs
                      {rec.article.attachments && rec.article.attachments.length > 0
                        ? ` · ${rec.article.attachments.length} ${lang === 'gu' ? 'ફાઇલો' : 'files'}`
                        : ''}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={`/?article=${encodeURIComponent(rec.article.slug)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open live article"
                    className="p-1.5 rounded-lg bg-white border border-teal-200 hover:bg-teal-50 text-[#0F766E]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    aria-label="Edit article"
                    onClick={() => handleEditArticle(rec)}
                    className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-slate-700 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={busyDeleteId === rec.id}
                    aria-label="Delete article"
                    onClick={() => void handleDeleteArticle(rec.id)}
                    className="p-1.5 rounded-lg bg-white border border-rose-200 hover:bg-rose-50 text-rose-600 cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {visibleChapters.map((rec) => (
              <div
                key={rec.id}
                className="rounded-xl border border-stone-200 bg-[#FAF8F4] p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {rec.chapter.thumbnail && (
                    <ContentThumbnailCard thumbnail={rec.chapter.thumbnail} lang={lang} size="xs" />
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-1.5 py-0.5 rounded bg-teal-100 text-[#0F766E] font-bold text-[10px]">
                        {rec.chapter.isAllStandards
                          ? 'All Std'
                          : rec.chapter.isNotSelected
                            ? 'Not Selected'
                            : `Std ${rec.standard}`}{' '}
                        · Ch {rec.chapterNo}
                      </span>
                      <span className="font-extrabold text-slate-900 truncate">{rec.titleGu}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {subjectLabelMap.get(rec.subjectId) || rec.subjectId} · {rec.chapter.mcqs.length} MCQs
                      {rec.chapter.attachments && rec.chapter.attachments.length > 0
                        ? ` · ${rec.chapter.attachments.length} ${lang === 'gu' ? 'ફાઇલો' : 'files'}`
                        : ''}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    aria-label="Edit chapter"
                    onClick={() => handleEditChapter(rec)}
                    className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-slate-700 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={busyDeleteId === rec.id}
                    aria-label="Delete chapter"
                    onClick={() => void handleDeleteChapter(rec.id)}
                    className="p-1.5 rounded-lg bg-white border border-rose-200 hover:bg-rose-50 text-rose-600 cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
