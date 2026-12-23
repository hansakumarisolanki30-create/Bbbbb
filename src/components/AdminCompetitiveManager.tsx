import {
  ChevronRight,
  Edit3,
  Folder,
  FolderPlus,
  Loader2,
  Lock,
  Plus,
  Save,
  Trash2,
  Unlock,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  deleteCompetitiveNode,
  loadCompetitiveNodes,
  saveCompetitiveNode,
  saveStudioOptions,
} from '../firebase';
import type {
  AccessTier,
  CompetitiveNode,
  Language,
  MCQ,
  StudioDropdownOptions,
} from '../types/portal';
import {
  AdminAttachmentsPanel,
  hydrateStudioAttachments,
  serializeStudioAttachments,
  type StudioAttachmentItem,
} from './AdminAttachmentsPanel';
import {
  AdminThumbnailPicker,
  EMPTY_THUMBNAIL_DRAFT,
  hydrateThumbnailDraft,
  serializeThumbnailDraft,
  type StudioThumbnailDraft,
} from './AdminThumbnailPicker';
import { ContentThumbnailCard } from './ContentThumbnailCard';
import {
  ACCESS_TIER_OPTIONS,
  getActiveStudyModes,
  normalizeAccessTier,
  resolveStudyModeLabel,
} from '../utils/entitlementUtils';
import { AdminCustomOptionsBar } from './AdminCustomOptionsBar';

interface AdminCompetitiveManagerProps {
  lang: Language;
  studioOptions: StudioDropdownOptions;
  onSaveOptions: (next: StudioDropdownOptions) => Promise<void>;
  onNodesUpdated?: () => void;
}

interface FolderOption {
  id: string;
  label: string;
  depth: number;
}

function buildFolderTreeOptions(
  nodes: CompetitiveNode[],
  lang: Language,
  excludeId?: string | null,
): FolderOption[] {
  const folders = nodes
    .filter((n) => n.kind === 'folder' && n.id !== excludeId)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const byParent = new Map<string, CompetitiveNode[]>();
  for (const f of folders) {
    const key = f.parentId || 'root';
    const arr = byParent.get(key) ?? [];
    arr.push(f);
    byParent.set(key, arr);
  }

  const out: FolderOption[] = [];
  const visit = (parentKey: string, depth: number, seen: Set<string>) => {
    const kids = byParent.get(parentKey) ?? [];
    for (const k of kids) {
      if (seen.has(k.id)) continue;
      seen.add(k.id);
      const prefix = depth > 0 ? `${'— '.repeat(depth)}` : '';
      out.push({
        id: k.id,
        label: `${prefix}${k.title[lang] || k.title.gu || k.title.en}`,
        depth,
      });
      visit(k.id, depth + 1, seen);
    }
  };
  visit('root', 0, new Set());
  return out;
}

export function AdminCompetitiveManager({
  lang,
  studioOptions,
  onSaveOptions,
  onNodesUpdated,
}: AdminCompetitiveManagerProps) {
  const [nodes, setNodes] = useState<CompetitiveNode[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busyDeleteId, setBusyDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Browse folder in admin list
  const [browseParentId, setBrowseParentId] = useState<string | null>(null);

  // Editor form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [kind, setKind] = useState<'folder' | 'item'>('folder');
  const [parentId, setParentId] = useState<string>('root');
  const [titleGu, setTitleGu] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [descGu, setDescGu] = useState('');
  const [descEn, setDescEn] = useState('');
  const [bodyGu, setBodyGu] = useState('');
  const [bodyEn, setBodyEn] = useState('');
  const [studyModeId, setStudyModeId] = useState<string>('not_selected');
  const [accessTier, setAccessTier] = useState<AccessTier>('locked');
  const [order, setOrder] = useState<number>(1);
  const [isPublished, setIsPublished] = useState<boolean>(true);
  const [thumbnailDraft, setThumbnailDraft] = useState<StudioThumbnailDraft>({
    ...EMPTY_THUMBNAIL_DRAFT,
  });
  const [attachments, setAttachments] = useState<StudioAttachmentItem[]>([]);
  const [mcqs, setMcqs] = useState<MCQ[]>([]);

  // Quick manual MCQ draft
  const [mcqQ, setMcqQ] = useState('');
  const [mcqA, setMcqA] = useState('');
  const [mcqB, setMcqB] = useState('');
  const [mcqC, setMcqC] = useState('');
  const [mcqD, setMcqD] = useState('');
  const [mcqAnsIdx, setMcqAnsIdx] = useState(0);
  const [mcqExp, setMcqExp] = useState('');
  const [mcqJsonText, setMcqJsonText] = useState('');

  const studyModes = useMemo(() => getActiveStudyModes(studioOptions), [studioOptions]);

  const reloadNodes = useCallback(async () => {
    setLoading(true);
    try {
      const list = await loadCompetitiveNodes(false);
      setNodes(list);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : 'Could not load folders.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reloadNodes();
  }, [reloadNodes]);

  const folderOptions = useMemo(
    () => buildFolderTreeOptions(nodes, lang, editingId),
    [nodes, lang, editingId],
  );

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  const breadcrumbs = useMemo(() => {
    const trail: CompetitiveNode[] = [];
    const seen = new Set<string>();
    let cur = browseParentId;
    while (cur && !seen.has(cur)) {
      seen.add(cur);
      const found = nodeMap.get(cur);
      if (!found) break;
      trail.unshift(found);
      cur = found.parentId;
    }
    return trail;
  }, [browseParentId, nodeMap]);

  const visibleChildren = useMemo(
    () =>
      nodes
        .filter((n) => n.parentId === browseParentId)
        .sort((a, b) => {
          if (a.kind !== b.kind) return a.kind === 'folder' ? -1 : 1;
          return a.sortOrder - b.sortOrder;
        }),
    [nodes, browseParentId],
  );

  const resetForm = (nextKind: 'folder' | 'item' = kind) => {
    setEditingId(null);
    setKind(nextKind);
    setParentId(browseParentId || 'root');
    setTitleGu('');
    setTitleEn('');
    setDescGu('');
    setDescEn('');
    setBodyGu('');
    setBodyEn('');
    setStudyModeId('not_selected');
    setAccessTier('locked');
    setOrder(visibleChildren.length + 1);
    setIsPublished(true);
    setThumbnailDraft({ ...EMPTY_THUMBNAIL_DRAFT });
    setAttachments([]);
    setMcqs([]);
    setMcqQ('');
    setMcqA('');
    setMcqB('');
    setMcqC('');
    setMcqD('');
    setMcqAnsIdx(0);
    setMcqExp('');
    setMcqJsonText('');
    setErrorMsg(null);
  };

  const handleEdit = (node: CompetitiveNode) => {
    setEditingId(node.id);
    setKind(node.kind);
    setParentId(node.parentId || 'root');
    setTitleGu(node.title.gu);
    setTitleEn(node.title.en);
    setDescGu(node.summary?.gu ?? '');
    setDescEn(node.summary?.en ?? '');
    setBodyGu(node.body?.gu ?? '');
    setBodyEn(node.body?.en ?? '');
    setStudyModeId(node.studyModeId || 'not_selected');
    setAccessTier(normalizeAccessTier(node.accessTier));
    setOrder(node.sortOrder || 1);
    setIsPublished(node.published !== false);
    setThumbnailDraft(hydrateThumbnailDraft(node.thumbnail));
    setAttachments(hydrateStudioAttachments(node.attachments));
    setMcqs(node.mcqs ?? []);
    setNotice(null);
    setErrorMsg(null);
  };

  const handleAddManualMcq = () => {
    if (!mcqQ.trim() || !mcqA.trim() || !mcqB.trim()) {
      setErrorMsg(
        lang === 'gu'
          ? 'MCQ માટે પ્રશ્ન અને ઓછામાં ઓછા વિકલ્પ A અને B લખો.'
          : 'Enter a question and at least options A and B.',
      );
      return;
    }
    const opts = [mcqA, mcqB, mcqC || '-', mcqD || '-'].map((o) => ({
      gu: o.trim(),
      en: o.trim(),
    }));
    const item: MCQ = {
      id: `cmcq_${Date.now()}_${mcqs.length}`,
      articleId: editingId || 'competitive',
      question: { gu: mcqQ.trim(), en: mcqQ.trim() },
      options: opts,
      correctIndex: Math.max(0, Math.min(3, mcqAnsIdx)),
      explanation: { gu: mcqExp.trim(), en: mcqExp.trim() },
    };
    setMcqs((prev) => [...prev, item]);
    setMcqQ('');
    setMcqA('');
    setMcqB('');
    setMcqC('');
    setMcqD('');
    setMcqAnsIdx(0);
    setMcqExp('');
    setErrorMsg(null);
  };

  const handleImportMcqJson = () => {
    if (!mcqJsonText.trim()) return;
    try {
      const cleaned = mcqJsonText
        .trim()
        .replace(/^```(?:json)?/i, '')
        .replace(/```$/i, '')
        .trim();
      const parsed = JSON.parse(cleaned);
      const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.mcqs) ? parsed.mcqs : [];
      if (arr.length === 0) {
        throw new Error(lang === 'gu' ? 'JSON માં MCQs મળ્યા નથી.' : 'No MCQs array found in JSON.');
      }
      const normalized: MCQ[] = arr
        .map((m: Record<string, unknown>, idx: number) => {
          const qObj = m.question as { gu?: string; en?: string } | string | undefined;
          const qGu = typeof qObj === 'string' ? qObj : qObj?.gu || qObj?.en || '';
          const qEn = typeof qObj === 'string' ? qObj : qObj?.en || qObj?.gu || '';
          const rawOpts = Array.isArray(m.options) ? m.options : [];
          const options = rawOpts.slice(0, 4).map((o: unknown) => {
            if (typeof o === 'string') return { gu: o, en: o };
            const oo = o as { gu?: string; en?: string };
            return { gu: oo.gu || oo.en || '', en: oo.en || oo.gu || '' };
          });
          while (options.length < 4) options.push({ gu: '-', en: '-' });
          const expObj = m.explanation as { gu?: string; en?: string } | string | undefined;
          return {
            id: `cmcq_${Date.now()}_${idx}`,
            articleId: editingId || 'competitive',
            question: { gu: qGu, en: qEn },
            options,
            correctIndex: Math.max(0, Math.min(3, Number(m.correctIndex) || 0)),
            explanation: {
              gu: typeof expObj === 'string' ? expObj : expObj?.gu || expObj?.en || '',
              en: typeof expObj === 'string' ? expObj : expObj?.en || expObj?.gu || '',
            },
          };
        })
        .filter((m: MCQ) => m.question.gu.trim().length > 0);

      setMcqs((prev) => [...prev, ...normalized]);
      setMcqJsonText('');
      setNotice(
        lang === 'gu'
          ? `✅ ${normalized.length} MCQ ઉમેરાઈ ગયા!`
          : `✅ Imported ${normalized.length} MCQs!`,
      );
      setErrorMsg(null);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : 'Invalid MCQ JSON.');
    }
  };

  const handleSaveNode = async () => {
    const gu = titleGu.trim();
    const en = titleEn.trim();
    if (!gu && !en) {
      setErrorMsg(
        lang === 'gu'
          ? 'કૃપા કરીને ફોલ્ડર કે વિષયનું નામ લખો.'
          : 'Please enter a title in Gujarati or English.',
      );
      return;
    }

    setSaving(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const modeLabel = resolveStudyModeLabel(studyModeId, studioOptions) ?? undefined;
      const docId = await saveCompetitiveNode(
        {
          parentId: parentId === 'root' ? null : parentId,
          kind,
          title: { gu: gu || en, en: en || gu },
          summary: {
            gu: descGu.trim() || descEn.trim(),
            en: descEn.trim() || descGu.trim(),
          },
          body: {
            gu: kind === 'item' ? bodyGu.trim() || bodyEn.trim() : '',
            en: kind === 'item' ? bodyEn.trim() || bodyGu.trim() : '',
          },
          studyModeId:
            studyModeId === 'not_selected' || studyModeId === 'all' ? 'not_selected' : studyModeId,
          studyModeLabel: modeLabel,
          accessTier,
          sortOrder: Math.max(0, Number(order) || 0),
          published: isPublished,
          thumbnail: serializeThumbnailDraft(thumbnailDraft),
          attachments: kind === 'item' ? serializeStudioAttachments(attachments) : [],
          mcqs: kind === 'item' ? mcqs : [],
        },
        editingId || undefined,
      );

      await reloadNodes();
      onNodesUpdated?.();
      resetForm(kind);
      setNotice(
        lang === 'gu'
          ? `✅ "${gu || en}" સાચવી લેવામાં આવ્યું! (ID: ${docId})`
          : `✅ Saved "${en || gu}"! (ID: ${docId})`,
      );
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : 'Could not save node.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNode = async (node: CompetitiveNode) => {
    setBusyDeleteId(node.id);
    setErrorMsg(null);
    try {
      await deleteCompetitiveNode(node.id);
      await reloadNodes();
      onNodesUpdated?.();
      if (editingId === node.id) resetForm('folder');
      setNotice(
        lang === 'gu' ? `🗑️ "${node.title.gu}" દૂર કર્યું.` : `🗑️ Deleted "${node.title.en}".`,
      );
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : 'Could not delete item.');
    } finally {
      setBusyDeleteId(null);
    }
  };

  const handleOptionsSave = async (next: StudioDropdownOptions) => {
    await saveStudioOptions(next);
    await onSaveOptions(next);
  };

  return (
    <div className="space-y-5">
      {/* Intro & Dropdown Option Manager */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-stone-100 pb-3">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
              <FolderPlus className="w-4 h-4 text-[#0F766E]" />
              <span>
                {lang === 'gu'
                  ? 'ગુજરાત સ્પર્ધાત્મક પરીક્ષા — નેસ્ટેડ ફોલ્ડર અને MCQ મેનેજર'
                  : 'Gujarat Competitive Exams — Nested Folders & MCQ Manager'}
              </span>
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
              {lang === 'gu'
                ? 'અહીં ફોલ્ડરની અંદર પેટા-ફોલ્ડર, નોટ્સ, PDF/PPT, MCQ અને Fast-Track Revision Mode જેવા નવા સ્ક્રોલ-ડાઉન ઓપ્શન બનાવી કે ડિલીટ કરી શકો છો. એડમિન ઉમેરેલું કન્ટેન્ટ ડિફોલ્ટ લૉક રહેશે.'
                : 'Create nested folders, notes, attachments, MCQs, and custom Study / Revision Modes (like Fast-Track Revision Mode). Added items default to Locked until students buy a plan.'}
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={() => resetForm(kind)}
              className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-[11px] font-bold cursor-pointer"
            >
              {lang === 'gu' ? 'નવું ઉમેરો' : 'Switch to New'}
            </button>
          )}
        </div>

        {/* Dynamic Dropdown Options Manager (Add & Delete any including defaults) */}
        <AdminCustomOptionsBar
          lang={lang}
          options={studioOptions}
          onSaveOptions={handleOptionsSave}
        />

        {/* Editor Form */}
        <div className="rounded-xl border border-stone-200 bg-[#FAF8F4] p-4 space-y-3.5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <label className="space-y-1">
              <span className="font-extrabold text-slate-700">
                {lang === 'gu' ? 'પ્રકાર' : 'Item Type'}
              </span>
              <select
                value={kind}
                onChange={(e) => setKind(e.target.value === 'item' ? 'item' : 'folder')}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-bold"
              >
                <option value="folder">
                  {lang === 'gu' ? 'ફોલ્ડર / પેટા-ફોલ્ડર' : 'Folder / Subfolder'}
                </option>
                <option value="item">
                  {lang === 'gu' ? 'નોટ્સ / મટીરીયલ + MCQ' : 'Notes / Material + MCQ'}
                </option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-extrabold text-slate-700">
                {lang === 'gu' ? 'કયા ફોલ્ડરની અંદર?' : 'Parent Folder'}
              </span>
              <select
                value={parentId}
                onChange={(e) => setParentId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
              >
                <option value="root">
                  {lang === 'gu' ? 'મુખ્ય ફોલ્ડર (Root)' : 'Root (Top Level)'}
                </option>
                {folderOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-extrabold text-slate-700">
                {lang === 'gu' ? 'સ્ટડી / રિવિઝન મોડ' : 'Study / Revision Mode'}
              </span>
              <select
                value={studyModeId}
                onChange={(e) => setStudyModeId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
              >
                <option value="not_selected">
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
              <span className="font-extrabold text-slate-700">
                {lang === 'gu' ? 'એક્સેસ લૉક' : 'Access Lock'}
              </span>
              <select
                value={accessTier}
                onChange={(e) => setAccessTier(normalizeAccessTier(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-bold"
              >
                {ACCESS_TIER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {lang === 'gu' ? opt.labelGu : opt.labelEn}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-extrabold text-slate-700">
                {lang === 'gu' ? 'ક્રમ (Order)' : 'Sort Order'}
              </span>
              <input
                type="number"
                min={0}
                value={order}
                onChange={(e) => setOrder(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-bold text-slate-700">
                {lang === 'gu' ? 'નામ (ગુજરાતી)' : 'Title (Gujarati)'}
              </span>
              <input
                type="text"
                value={titleGu}
                onChange={(e) => setTitleGu(e.target.value)}
                placeholder={lang === 'gu' ? 'દા.ત. GPSC Prelims / બંધારણ' : 'e.g. GPSC Prelims'}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">
                {lang === 'gu' ? 'નામ (English - વૈકલ્પિક)' : 'Title (English - Optional)'}
              </span>
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g. Constitution Notes"
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white font-semibold"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">
                {lang === 'gu' ? 'ટૂંકો પરિચય (ડેમો પ્રિવ્યૂમાં દેખાશે)' : 'Short Description (Demo Preview)'}
              </span>
              <textarea
                rows={2}
                value={descGu}
                onChange={(e) => setDescGu(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">
                {lang === 'gu' ? 'ટૂંકો પરિચય (English)' : 'Short Description (English)'}
              </span>
              <textarea
                rows={2}
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
              />
            </label>
          </div>

          {/* Thumbnail Picker for both Folders and Items */}
          <AdminThumbnailPicker
            lang={lang}
            value={thumbnailDraft}
            onChange={setThumbnailDraft}
            customAttachmentTypes={studioOptions.customAttachmentTypes}
            attachments={kind === 'item' ? attachments : []}
          />

          {kind === 'item' && (
            <div className="space-y-3.5 pt-2 border-t border-stone-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">
                    {lang === 'gu' ? 'વિગતવાર નોટ્સ (ગુજરાતી)' : 'Full Notes (Gujarati)'}
                  </span>
                  <textarea
                    rows={4}
                    value={bodyGu}
                    onChange={(e) => setBodyGu(e.target.value)}
                    placeholder={
                      lang === 'gu'
                        ? 'અહીં આખા પ્રકરણની નોટ્સ અથવા ફાસ્ટ-ટ્રેક વન-લાઇનર લખો...'
                        : 'Write complete study notes or one-liners here...'
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">
                    {lang === 'gu' ? 'વિગતવાર નોટ્સ (English)' : 'Full Notes (English)'}
                  </span>
                  <textarea
                    rows={4}
                    value={bodyEn}
                    onChange={(e) => setBodyEn(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white"
                  />
                </label>
              </div>

              <AdminAttachmentsPanel
                lang={lang}
                items={attachments}
                onChange={setAttachments}
                customAttachmentTypes={studioOptions.customAttachmentTypes}
              />

              {/* MCQ Builder */}
              <div className="rounded-xl border border-stone-200 bg-white p-3.5 space-y-3">
                <h4 className="font-extrabold text-slate-900">
                  {lang === 'gu'
                    ? `MCQs ઉમેરો (હાલ ${mcqs.length})`
                    : `Add MCQs (${mcqs.length} added)`}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={mcqQ}
                    onChange={(e) => setMcqQ(e.target.value)}
                    placeholder={lang === 'gu' ? 'પ્રશ્ન લખો...' : 'Question text...'}
                    className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-stone-300"
                  />
                  <input
                    type="text"
                    value={mcqA}
                    onChange={(e) => setMcqA(e.target.value)}
                    placeholder="Option A"
                    className="px-3 py-1.5 rounded-lg border border-stone-300"
                  />
                  <input
                    type="text"
                    value={mcqB}
                    onChange={(e) => setMcqB(e.target.value)}
                    placeholder="Option B"
                    className="px-3 py-1.5 rounded-lg border border-stone-300"
                  />
                  <input
                    type="text"
                    value={mcqC}
                    onChange={(e) => setMcqC(e.target.value)}
                    placeholder="Option C"
                    className="px-3 py-1.5 rounded-lg border border-stone-300"
                  />
                  <input
                    type="text"
                    value={mcqD}
                    onChange={(e) => setMcqD(e.target.value)}
                    placeholder="Option D"
                    className="px-3 py-1.5 rounded-lg border border-stone-300"
                  />
                  <select
                    value={mcqAnsIdx}
                    onChange={(e) => setMcqAnsIdx(Number(e.target.value))}
                    className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white font-bold"
                  >
                    <option value={0}>Correct: A</option>
                    <option value={1}>Correct: B</option>
                    <option value={2}>Correct: C</option>
                    <option value={3}>Correct: D</option>
                  </select>
                  <input
                    type="text"
                    value={mcqExp}
                    onChange={(e) => setMcqExp(e.target.value)}
                    placeholder={lang === 'gu' ? 'સમજૂતી (વૈકલ્પિક)' : 'Explanation (optional)'}
                    className="px-3 py-1.5 rounded-lg border border-stone-300"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddManualMcq}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{lang === 'gu' ? 'MCQ ઉમેરો' : 'Add MCQ'}</span>
                </button>

                {/* Quick JSON paste */}
                <div className="pt-2 border-t border-stone-100 space-y-1.5">
                  <textarea
                    rows={2}
                    value={mcqJsonText}
                    onChange={(e) => setMcqJsonText(e.target.value)}
                    placeholder={
                      lang === 'gu'
                        ? 'અથવા MCQ JSON Array પેસ્ટ કરો: [{"question":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}]'
                        : 'Or paste MCQ JSON array...'
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-stone-300 font-mono text-[11px]"
                  />
                  {mcqJsonText.trim() && (
                    <button
                      type="button"
                      onClick={handleImportMcqJson}
                      className="px-3 py-1 rounded-lg bg-teal-50 border border-teal-200 text-[#0F766E] font-bold cursor-pointer"
                    >
                      {lang === 'gu' ? 'JSON માંથી MCQ ઉમેરો' : 'Import JSON MCQs'}
                    </button>
                  )}
                </div>

                {mcqs.length > 0 && (
                  <div className="space-y-1.5 max-h-40 overflow-y-auto">
                    {mcqs.map((q, idx) => (
                      <div
                        key={q.id}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#FAF8F4] border border-stone-200 text-[11px]"
                      >
                        <span className="truncate font-semibold text-slate-800">
                          {idx + 1}. {q.question[lang] || q.question.gu}
                        </span>
                        <button
                          type="button"
                          onClick={() => setMcqs((prev) => prev.filter((m) => m.id !== q.id))}
                          className="text-rose-600 hover:text-rose-800 shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <label className="inline-flex items-center gap-2 font-bold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 accent-[#0F766E]"
              />
              <span>{lang === 'gu' ? 'વેબસાઈટ પર લાઇવ બતાવો' : 'Published on live site'}</span>
            </label>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSaveNode()}
              className="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>
                {editingId
                  ? lang === 'gu'
                    ? 'ફેરફાર સાચવો'
                    : 'Update Item'
                  : kind === 'folder'
                    ? lang === 'gu'
                      ? 'ફોલ્ડર બનાવો'
                      : 'Create Folder'
                    : lang === 'gu'
                      ? 'મટીરીયલ પબ્લિશ કરો'
                      : 'Publish Item'}
              </span>
            </button>
          </div>

          {errorMsg && <p className="text-xs font-bold text-rose-700">{errorMsg}</p>}
          {notice && <p className="text-xs font-bold text-emerald-700">{notice}</p>}
        </div>
      </div>

      {/* Folder Tree Browser */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2.5">
          <nav className="flex flex-wrap items-center gap-1 text-xs">
            <button
              type="button"
              onClick={() => setBrowseParentId(null)}
              className={`px-2 py-1 rounded-lg font-bold cursor-pointer ${
                browseParentId === null ? 'bg-teal-50 text-[#0F766E]' : 'text-slate-600'
              }`}
            >
              {lang === 'gu' ? 'મુખ્ય ફોલ્ડર' : 'Root'}
            </button>
            {breadcrumbs.map((bc) => (
              <span key={bc.id} className="inline-flex items-center gap-1">
                <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                <button
                  type="button"
                  onClick={() => setBrowseParentId(bc.id)}
                  className={`px-2 py-1 rounded-lg font-bold cursor-pointer ${
                    browseParentId === bc.id ? 'bg-teal-50 text-[#0F766E]' : 'text-slate-600'
                  }`}
                >
                  {bc.title[lang] || bc.title.gu}
                </button>
              </span>
            ))}
          </nav>

          {loading && <Loader2 className="w-4 h-4 animate-spin text-[#0F766E]" />}
        </div>

        {visibleChildren.length === 0 ? (
          <p className="text-xs text-slate-500 py-6 text-center">
            {lang === 'gu'
              ? 'આ ફોલ્ડરમાં હજી કોઈ વસ્તુ નથી.'
              : 'This folder is currently empty.'}
          </p>
        ) : (
          <div className="divide-y divide-stone-100">
            {visibleChildren.map((node) => {
              const modeLabel =
                resolveStudyModeLabel(node.studyModeId, studioOptions, node.studyModeLabel)?.[lang] ??
                node.studyModeLabel?.[lang];
              return (
                <div
                  key={node.id}
                  className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (node.kind === 'folder') {
                        setBrowseParentId(node.id);
                        setParentId(node.id);
                      } else {
                        handleEdit(node);
                      }
                    }}
                    className="flex items-center gap-2 text-left min-w-0 flex-1 cursor-pointer group"
                  >
                    {node.thumbnail ? (
                      <ContentThumbnailCard thumbnail={node.thumbnail} lang={lang} size="xs" />
                    ) : node.kind === 'folder' ? (
                      <Folder className="w-4 h-4 text-[#0F766E] shrink-0" />
                    ) : node.accessTier === 'admin' ? (
                      <Lock className="w-4 h-4 text-rose-600 shrink-0" />
                    ) : node.accessTier === 'free' || node.accessTier === 'both' ? (
                      <Unlock className={`w-4 h-4 shrink-0 ${node.accessTier === 'both' ? 'text-teal-600' : 'text-emerald-600'}`} />
                    ) : (
                      <Lock className="w-4 h-4 text-amber-600 shrink-0" />
                    )}
                    <span className="font-bold text-slate-900 group-hover:text-[#0F766E] truncate">
                      {node.title[lang] || node.title.gu || node.title.en}
                    </span>
                    {modeLabel && (
                      <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold shrink-0">
                        {modeLabel}
                      </span>
                    )}
                    {node.kind === 'item' && (node.mcqs?.length ?? 0) > 0 && (
                      <span className="text-[10px] font-semibold text-slate-500 shrink-0">
                        {node.mcqs?.length} MCQ
                      </span>
                    )}
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {node.kind === 'folder' && (
                      <button
                        type="button"
                        onClick={() => {
                          setBrowseParentId(node.id);
                          setParentId(node.id);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-teal-50 text-[#0F766E] font-bold cursor-pointer"
                      >
                        {lang === 'gu' ? 'ખોલો' : 'Open'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleEdit(node)}
                      aria-label={`Edit ${node.title.en}`}
                      className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={busyDeleteId === node.id}
                      onClick={() => void handleDeleteNode(node)}
                      aria-label={`Delete ${node.title.en}`}
                      className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer disabled:opacity-50"
                    >
                      {busyDeleteId === node.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
