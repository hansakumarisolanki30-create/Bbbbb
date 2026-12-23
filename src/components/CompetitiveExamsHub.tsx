import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Folder,
  FolderOpen,
  Lock,
  Paperclip,
  Search,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { CompetitiveNode, Language, StudioDropdownOptions } from '../types/portal';
import {
  canAccessAdminContent,
  getActiveStudyModes,
  resolveStudyModeLabel,
} from '../utils/entitlementUtils';
import { AttachmentGallery } from './AttachmentGallery';
import { ContentThumbnailCard } from './ContentThumbnailCard';
import { LockedContentCard } from './LockedContentCard';

interface CompetitiveExamsHubProps {
  lang: Language;
  nodes: CompetitiveNode[];
  studioOptions: StudioDropdownOptions;
  activePlanId?: string | null;
  isAdmin?: boolean;
  isSignedIn?: boolean;
  onNavigatePlans: () => void;
  onOpenSignIn: () => void;
}

export function CompetitiveExamsHub({
  lang,
  nodes,
  studioOptions,
  activePlanId,
  isAdmin = false,
  isSignedIn = false,
  onNavigatePlans,
  onOpenSignIn,
}: CompetitiveExamsHubProps) {
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [studyModeFilter, setStudyModeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    document.title =
      lang === 'gu'
        ? 'ગુજરાત સ્પર્ધાત્મક પરીક્ષાઓ — ફોલ્ડર અને MCQ | BharatGyanPath'
        : 'Gujarat Competitive Exams Hub — Notes & MCQs | BharatGyanPath';
  }, [lang]);

  const publishedNodes = useMemo(
    () =>
      nodes
        .filter((n) => n.published !== false)
        .sort(
          (a, b) =>
            a.sortOrder - b.sortOrder ||
            (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''),
        ),
    [nodes],
  );

  const nodeMap = useMemo(
    () => new Map(publishedNodes.map((n) => [n.id, n])),
    [publishedNodes],
  );

  const studyModes = useMemo(() => getActiveStudyModes(studioOptions), [studioOptions]);

  // Compute breadcrumb chain from root down to currentFolderId
  const breadcrumbs = useMemo(() => {
    const trail: CompetitiveNode[] = [];
    const seen = new Set<string>();
    let cursor = currentFolderId;
    while (cursor && !seen.has(cursor)) {
      seen.add(cursor);
      const found = nodeMap.get(cursor);
      if (!found) break;
      trail.unshift(found);
      cursor = found.parentId;
    }
    return trail;
  }, [currentFolderId, nodeMap]);

  const countChildren = (folderId: string) => {
    let folders = 0;
    let items = 0;
    for (const n of publishedNodes) {
      if (n.parentId === folderId) {
        if (n.kind === 'folder') folders += 1;
        else items += 1;
      }
    }
    return { folders, items };
  };

  const selectedItem = selectedItemId ? nodeMap.get(selectedItemId) ?? null : null;

  const trimmedQuery = searchQuery.trim().toLowerCase();

  // When searching or filtering by study mode, show matching descendants across all levels; otherwise show direct children
  const visibleEntries = useMemo(() => {
    const isFiltering = Boolean(trimmedQuery) || studyModeFilter !== 'all';
    const base = isFiltering
      ? publishedNodes.filter((n) => {
          if (!trimmedQuery && n.kind === 'folder' && studyModeFilter !== 'all') {
            return n.studyModeId === studyModeFilter;
          }
          if (studyModeFilter !== 'all' && n.studyModeId !== studyModeFilter) return false;
          if (trimmedQuery) {
            const hay = `${n.title.gu} ${n.title.en} ${n.summary?.gu ?? ''} ${n.summary?.en ?? ''} ${n.studyModeLabel?.gu ?? ''} ${n.studyModeLabel?.en ?? ''}`.toLowerCase();
            return hay.includes(trimmedQuery);
          }
          return true;
        })
      : publishedNodes.filter((n) => n.parentId === currentFolderId);

    const folders = base.filter((n) => n.kind === 'folder');
    const items = base.filter((n) => n.kind === 'item');
    return { folders, items };
  }, [publishedNodes, currentFolderId, trimmedQuery, studyModeFilter]);

  const handleOpenFolder = (folderId: string | null) => {
    setSelectedItemId(null);
    setCurrentFolderId(folderId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenItem = (item: CompetitiveNode) => {
    setSelectedItemId(item.id);
    setMcqAnswers({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const checkAccess = (node: CompetitiveNode) =>
    canAccessAdminContent({
      scope: 'competitive',
      isAdminAdded: true,
      accessTier: node.accessTier ?? 'locked',
      activePlanId,
      isAdmin,
    });

  // Render full item view (or locked card if unpurchased)
  if (selectedItem) {
    const canRead = checkAccess(selectedItem);
    const modeLabel =
      resolveStudyModeLabel(selectedItem.studyModeId, studioOptions, selectedItem.studyModeLabel)?.[lang] ??
      selectedItem.studyModeLabel?.[lang];
    const mcqs = selectedItem.mcqs ?? [];
    const attachments = selectedItem.attachments ?? [];

    return (
      <div className="max-w-[1040px] mx-auto px-4 lg:px-6 py-6 space-y-5">
        <button
          type="button"
          onClick={() => setSelectedItemId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{lang === 'gu' ? 'ફોલ્ડરમાં પાછા જાઓ' : 'Back to folder'}</span>
        </button>

        <article className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-8 shadow-2xs space-y-6">
          <div className="space-y-2.5 border-b border-stone-100 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-[#0F766E]">
                {lang === 'gu' ? 'ગુજરાત સ્પર્ધાત્મક પરીક્ષાઓ' : 'Gujarat Competitive Exams'}
              </span>
              {modeLabel && (
                <>
                  <span aria-hidden="true" className="text-stone-300">·</span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-bold text-[11px]">
                    <Sparkles className="w-3 h-3" />
                    {modeLabel}
                  </span>
                </>
              )}
              {selectedItem.accessTier === 'admin' ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-bold text-[11px]">
                  <Lock className="w-3 h-3" />
                  {lang === 'gu' ? 'ફક્ત એડમિન' : 'Admin Only'}
                </span>
              ) : selectedItem.accessTier === 'free' ? (
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[11px]">
                  {lang === 'gu' ? 'ફ્રી ડેમો' : 'Free Demo'}
                </span>
              ) : selectedItem.accessTier === 'both' ? (
                <span className="px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] font-bold text-[11px]">
                  {lang === 'gu' ? 'બંને (ફ્રી + પ્લાન)' : 'Both (Free & Plan)'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 border border-stone-200 text-slate-700 font-bold text-[11px]">
                  <Lock className="w-3 h-3" />
                  {canRead
                    ? lang === 'gu'
                      ? 'અનલૉક'
                      : 'Unlocked'
                    : lang === 'gu'
                      ? 'પ્લાન જરૂરી'
                      : 'Plan Required'}
                </span>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
              {selectedItem.title[lang] || selectedItem.title.gu || selectedItem.title.en}
            </h1>

            {selectedItem.summary?.[lang] && (
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedItem.summary[lang]}
              </p>
            )}

            {selectedItem.thumbnail && (
              <div className="pt-2">
                <ContentThumbnailCard
                  thumbnail={selectedItem.thumbnail}
                  lang={lang}
                  size="hero"
                  clickable
                />
              </div>
            )}
          </div>

          {!canRead ? (
            <LockedContentCard
              lang={lang}
              title={selectedItem.title[lang] || selectedItem.title.gu || selectedItem.title.en}
              previewSummary={
                selectedItem.summary?.[lang] ||
                selectedItem.body?.[lang]?.slice(0, 180)
              }
              mcqCount={mcqs.length}
              attachmentCount={attachments.length}
              isSignedIn={isSignedIn}
              onViewPlans={onNavigatePlans}
              onOpenSignIn={onOpenSignIn}
            />
          ) : (
            <>
              {(selectedItem.body?.gu || selectedItem.body?.en) && (
                <section className="prose-sm max-w-none space-y-2">
                  <div className="rounded-xl bg-[#FAF8F4] border border-stone-200 p-4 sm:p-5 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                    {selectedItem.body[lang] || selectedItem.body.gu || selectedItem.body.en}
                  </div>
                </section>
              )}

              {attachments.length > 0 && (
                <AttachmentGallery attachments={attachments} lang={lang} />
              )}

              {mcqs.length > 0 && (
                <section className="space-y-4 pt-2 border-t border-stone-100">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-extrabold text-slate-900">
                      {lang === 'gu'
                        ? `પ્રેક્ટિસ MCQ (${mcqs.length})`
                        : `Practice MCQs (${mcqs.length})`}
                    </h2>
                    {Object.keys(mcqAnswers).length > 0 && (
                      <button
                        type="button"
                        onClick={() => setMcqAnswers({})}
                        className="text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                      >
                        {lang === 'gu' ? 'ફરી પ્રયાસ કરો' : 'Reset'}
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    {mcqs.map((q, idx) => {
                      const picked = mcqAnswers[q.id];
                      const answered = typeof picked === 'number';
                      const isRight = answered && picked === q.correctIndex;

                      return (
                        <div
                          key={q.id}
                          className="rounded-xl border border-stone-200 bg-white p-4 space-y-3"
                        >
                          <p className="text-sm font-bold text-slate-900 leading-snug">
                            <span className="text-[#0F766E] mr-1.5">Q{idx + 1}.</span>
                            {q.question[lang] || q.question.gu || q.question.en}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, optIdx) => {
                              const optText = opt[lang] || opt.gu || opt.en;
                              let cls =
                                'border-stone-200 bg-[#FAF9F6] hover:bg-stone-100 text-slate-800';
                              if (answered) {
                                if (optIdx === q.correctIndex) {
                                  cls =
                                    'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                                } else if (optIdx === picked) {
                                  cls = 'border-rose-400 bg-rose-50 text-rose-900';
                                } else {
                                  cls = 'border-stone-200 bg-white text-slate-500';
                                }
                              }
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={answered}
                                  onClick={() =>
                                    setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                  }
                                  className={`px-3 py-2.5 rounded-xl border text-left text-xs font-medium transition-colors flex items-start gap-2 cursor-pointer disabled:cursor-default ${cls}`}
                                >
                                  <span className="font-bold shrink-0">
                                    {String.fromCharCode(65 + optIdx)}.
                                  </span>
                                  <span>{optText}</span>
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <div
                              className={`rounded-lg px-3 py-2 text-xs leading-relaxed flex items-start gap-2 ${
                                isRight
                                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                                  : 'bg-rose-50 text-rose-900 border border-rose-200'
                              }`}
                            >
                              {isRight ? (
                                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                              ) : (
                                <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                              )}
                              <div>
                                <p className="font-extrabold">
                                  {isRight
                                    ? lang === 'gu'
                                      ? 'સાચો જવાબ!'
                                      : 'Correct!'
                                    : lang === 'gu'
                                      ? `ખોટો જવાબ. સાચો વિકલ્પ: ${String.fromCharCode(65 + q.correctIndex)}`
                                      : `Incorrect. Correct option: ${String.fromCharCode(65 + q.correctIndex)}`}
                                </p>
                                {(q.explanation[lang] || q.explanation.gu || q.explanation.en) && (
                                  <p className="mt-1">
                                    {q.explanation[lang] || q.explanation.gu || q.explanation.en}
                                  </p>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-[1380px] mx-auto px-4 lg:px-6 py-6 space-y-5">
      {/* Editorial Header */}
      <section className="rounded-2xl bg-gradient-to-br from-[#0F766E] via-[#0D625B] to-[#0B4641] text-white p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-200">
              {lang === 'gu'
                ? 'ગુજરાત સ્પર્ધાત્મક પરીક્ષા હબ'
                : 'Gujarat Competitive Exams Hub'}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              {lang === 'gu'
                ? 'ફોલ્ડર-આધારિત સ્પર્ધાત્મક પરીક્ષા મટીરીયલ અને MCQ'
                : 'Folder-Organized Competitive Exam Notes & MCQs'}
            </h1>
            <p className="text-xs sm:text-sm text-teal-100 leading-relaxed">
              {lang === 'gu'
                ? 'GPSC, GSSSB, પોલીસ, તલાટી, TAT/TET માટે ફોલ્ડરની અંદર પેટા-ફોલ્ડર, નોટ્સ, PDF/PPT અને પ્રેક્ટિસ MCQ. ફાસ્ટ-ટ્રેક રિવિઝન મોડ વડે ઝડપી પુનરાવર્તન કરો.'
                : 'Browse nested exam folders for GPSC, GSSSB, Police, Talati, and TET/TAT with notes, PDFs/PPTs, MCQs, and Fast-Track Revision Mode filtering.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onNavigatePlans}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold cursor-pointer transition-colors"
            >
              {lang === 'gu' ? 'સ્ટડી પાસ જુઓ' : 'View Study Passes'}
            </button>
          </div>
        </div>
      </section>

      {/* Filter & Breadcrumb Bar */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Breadcrumbs */}
          <nav aria-label="Folder breadcrumbs" className="flex flex-wrap items-center gap-1 text-xs">
            <button
              type="button"
              onClick={() => handleOpenFolder(null)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                currentFolderId === null
                  ? 'bg-teal-50 text-[#0F766E]'
                  : 'text-slate-600 hover:bg-stone-100'
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? 'મુખ્ય ફોલ્ડર' : 'All Exams'}</span>
            </button>
            {breadcrumbs.map((bc) => (
              <div key={bc.id} className="inline-flex items-center gap-1">
                <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                <button
                  type="button"
                  onClick={() => handleOpenFolder(bc.id)}
                  className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                    currentFolderId === bc.id
                      ? 'bg-teal-50 text-[#0F766E]'
                      : 'text-slate-600 hover:bg-stone-100'
                  }`}
                >
                  {bc.title[lang] || bc.title.gu || bc.title.en}
                </button>
              </div>
            ))}
          </nav>

          {/* Search + Study Mode Dropdown */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'gu' ? 'ફોલ્ડર કે નોટ્સ શોધો...' : 'Search folders or notes...'}
                className="w-full pl-8 pr-7 py-1.5 rounded-lg border border-stone-200 bg-[#FAF9F6] text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              aria-label={lang === 'gu' ? 'સ્ટડી / રિવિઝન મોડ' : 'Study / Revision Mode'}
              value={studyModeFilter}
              onChange={(e) => setStudyModeFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-stone-200 bg-[#FAF9F6] text-xs font-bold text-slate-800 cursor-pointer focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20"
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
          </div>
        </div>
      </div>

      {/* Empty State */}
      {visibleEntries.folders.length === 0 && visibleEntries.items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center space-y-3">
          <FolderOpen className="w-10 h-10 text-teal-600/60 mx-auto" />
          <h2 className="text-base font-extrabold text-slate-900">
            {trimmedQuery || studyModeFilter !== 'all'
              ? lang === 'gu'
                ? 'આ ફિલ્ટર મુજબ કોઈ ફોલ્ડર કે મટીરીયલ મળ્યું નથી.'
                : 'No matching folders or notes found.'
              : currentFolderId
                ? lang === 'gu'
                  ? 'આ ફોલ્ડરમાં હજી સુધી કોઈ મટીરીયલ ઉમેરાયું નથી.'
                  : 'No content has been added inside this folder yet.'
                : lang === 'gu'
                  ? 'ગુજરાત સ્પર્ધાત્મક પરીક્ષાના ફોલ્ડર ટૂંક સમયમાં અહીં ઉમેરાશે.'
                  : 'Competitive exam folders will appear here once added by Admin.'}
          </h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            {lang === 'gu'
              ? 'એડમિન પેનલ → "ફોલ્ડર્સ / Exams" માંથી નવા ફોલ્ડર, પેટા-ફોલ્ડર, PDF/PPT અને MCQ અહીં ઉમેરી શકાય છે.'
              : 'Administrators can add nested folders, notes, PDFs/PPTs, and MCQs from Admin Portal → Folders / Exams.'}
          </p>
          {(trimmedQuery || studyModeFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStudyModeFilter('all');
              }}
              className="px-4 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
            >
              {lang === 'gu' ? 'ફિલ્ટર રીસેટ કરો' : 'Reset Filters'}
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Sub-Folders */}
          {visibleEntries.folders.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {lang === 'gu'
                  ? `ફોલ્ડર્સ (${visibleEntries.folders.length})`
                  : `Folders (${visibleEntries.folders.length})`}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {visibleEntries.folders.map((folder) => {
                  const counts = countChildren(folder.id);
                  const modeLabel =
                    resolveStudyModeLabel(folder.studyModeId, studioOptions, folder.studyModeLabel)?.[lang] ??
                    folder.studyModeLabel?.[lang];
                  return (
                    <button
                      key={folder.id}
                      type="button"
                      onClick={() => handleOpenFolder(folder.id)}
                      className="text-left bg-white hover:border-[#0F766E]/60 rounded-2xl border border-stone-200 p-4 shadow-2xs transition-all cursor-pointer flex items-start gap-3.5 group"
                    >
                      {folder.thumbnail ? (
                        <ContentThumbnailCard thumbnail={folder.thumbnail} lang={lang} size="xs" />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200/70 flex items-center justify-center shrink-0 text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
                          <Folder className="w-5 h-5" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1 space-y-1">
                        <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-[#0F766E] leading-snug">
                          {folder.title[lang] || folder.title.gu || folder.title.en}
                        </h3>
                        {folder.summary?.[lang] && (
                          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                            {folder.summary[lang]}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-semibold text-slate-500">
                          {counts.folders > 0 && (
                            <span>
                              {counts.folders} {lang === 'gu' ? 'ફોલ્ડર' : 'subfolders'}
                            </span>
                          )}
                          <span>
                            {counts.items} {lang === 'gu' ? 'વિષય/નોટ્સ' : 'items'}
                          </span>
                          {modeLabel && (
                            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">
                              {modeLabel}
                            </span>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-stone-400 shrink-0 mt-1" />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Notes / MCQ Items */}
          {visibleEntries.items.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {lang === 'gu'
                  ? `મટીરીયલ અને MCQ (${visibleEntries.items.length})`
                  : `Notes & MCQs (${visibleEntries.items.length})`}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {visibleEntries.items.map((item) => {
                  const canRead = checkAccess(item);
                  const modeLabel =
                    resolveStudyModeLabel(item.studyModeId, studioOptions, item.studyModeLabel)?.[lang] ??
                    item.studyModeLabel?.[lang];
                  const mcqCount = item.mcqs?.length ?? 0;
                  const attCount = item.attachments?.length ?? 0;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleOpenItem(item)}
                      className="text-left bg-white hover:border-[#0F766E]/60 rounded-2xl border border-stone-200 p-4 shadow-2xs transition-all cursor-pointer space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <BookOpen className="w-4 h-4 text-[#0F766E] shrink-0" />
                          <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                            {item.title[lang] || item.title.gu || item.title.en}
                          </h3>
                        </div>
                        {item.accessTier === 'admin' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold shrink-0">
                            <Lock className="w-2.5 h-2.5" />
                            <span>{lang === 'gu' ? 'ફક્ત એડમિન' : 'Admin Only'}</span>
                          </span>
                        ) : canRead ? (
                          <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold shrink-0">
                            {item.accessTier === 'free'
                              ? lang === 'gu'
                                ? 'ફ્રી'
                                : 'Free'
                              : item.accessTier === 'both'
                                ? lang === 'gu'
                                  ? 'બંને'
                                  : 'Both'
                                : lang === 'gu'
                                  ? 'ખુલ્લું'
                                  : 'Unlocked'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold shrink-0">
                            <Lock className="w-2.5 h-2.5" />
                            <span>{lang === 'gu' ? 'લૉક' : 'Locked'}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1 space-y-1">
                          {item.summary?.[lang] && (
                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                              {item.summary[lang]}
                            </p>
                          )}
                        </div>
                        {item.thumbnail && (
                          <ContentThumbnailCard thumbnail={item.thumbnail} lang={lang} size="sm" />
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-500">
                        {modeLabel && (
                          <span className="px-2 py-0.5 rounded bg-teal-50 text-[#0F766E] border border-teal-200 text-[10px] font-bold">
                            {modeLabel}
                          </span>
                        )}
                        {mcqCount > 0 && <span>{mcqCount} MCQ</span>}
                        {attCount > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <Paperclip className="w-3 h-3" />
                            {attCount} {lang === 'gu' ? 'ફાઇલ' : 'files'}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
