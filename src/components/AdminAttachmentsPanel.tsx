import {
  FileText,
  Image as ImageIcon,
  Link2,
  Paperclip,
  Plus,
  Presentation,
  Trash2,
  Upload,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import type {
  AttachmentKind,
  ContentAttachment,
  CustomDropdownOption,
  Language,
} from '../types/portal';
import {
  MAX_ATTACHMENTS_PER_ITEM,
  detectAttachmentKind,
  formatFileSize,
  normalizeAttachmentUrl,
} from '../utils/attachmentUtils';

export interface StudioAttachmentItem {
  id: string;
  kind: AttachmentKind;
  customTypeId?: string;
  customTypeLabel?: string;
  title: string;
  url: string;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  localPreviewUrl?: string;
  needsRemoteUrl?: boolean;
}

interface AdminAttachmentsPanelProps {
  lang: Language;
  items: StudioAttachmentItem[];
  onChange: (next: StudioAttachmentItem[]) => void;
  customAttachmentTypes: CustomDropdownOption[];
}

export function serializeStudioAttachments(items: StudioAttachmentItem[]): ContentAttachment[] {
  const out: ContentAttachment[] = [];
  for (const item of items) {
    if (out.length >= MAX_ATTACHMENTS_PER_ITEM) break;
    const safeUrl = normalizeAttachmentUrl(item.url);
    if (!safeUrl) continue;
    out.push({
      id: item.id,
      kind: item.kind,
      url: safeUrl,
      title:
        item.title.trim() ||
        item.fileName ||
        (item.kind === 'image'
          ? 'Image'
          : item.kind === 'pdf'
            ? 'PDF File'
            : item.kind === 'ppt'
              ? 'PPT File'
              : 'Resource'),
      ...(item.fileName ? { fileName: item.fileName } : {}),
      ...(item.fileSize ? { fileSize: item.fileSize } : {}),
      ...(item.mimeType ? { mimeType: item.mimeType } : {}),
      ...(item.customTypeLabel ? { customTypeLabel: item.customTypeLabel } : {}),
    });
  }
  return out;
}

export function hydrateStudioAttachments(attachments?: ContentAttachment[]): StudioAttachmentItem[] {
  if (!attachments || attachments.length === 0) return [];
  return attachments.map((att) => ({
    id: att.id,
    kind: att.kind,
    customTypeLabel: att.customTypeLabel,
    title: att.title,
    url: att.url,
    fileName: att.fileName,
    fileSize: att.fileSize,
    mimeType: att.mimeType,
  }));
}

export function AdminAttachmentsPanel({
  lang,
  items,
  onChange,
  customAttachmentTypes,
}: AdminAttachmentsPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const blobUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = blobUrlsRef.current;
    return () => {
      for (const u of urls) {
        try {
          URL.revokeObjectURL(u);
        } catch {
          // Ignore
        }
      }
    };
  }, []);

  const handleFilesSelected = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const remaining = Math.max(0, MAX_ATTACHMENTS_PER_ITEM - items.length);
    const chosen = Array.from(fileList).slice(0, remaining);
    const nextAdded: StudioAttachmentItem[] = chosen.map((file, idx) => {
      const detected = detectAttachmentKind(file.name, file.type);
      let previewUrl: string | undefined;
      if (detected === 'image') {
        previewUrl = URL.createObjectURL(file);
        blobUrlsRef.current.push(previewUrl);
      }
      return {
        id: `att_${Date.now().toString(36)}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
        kind: detected,
        title: file.name.replace(/\.[^.]+$/, '').slice(0, 120) || file.name,
        url: '',
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type,
        localPreviewUrl: previewUrl,
        needsRemoteUrl: true,
      };
    });
    onChange([...items, ...nextAdded]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAddLinkRow = (defaultKind: AttachmentKind = 'not_selected') => {
    if (items.length >= MAX_ATTACHMENTS_PER_ITEM) return;
    onChange([
      ...items,
      {
        id: `att_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
        kind: defaultKind,
        title: '',
        url: '',
      },
    ]);
  };

  const updateItem = (id: string, patch: Partial<StudioAttachmentItem>) => {
    onChange(items.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((it) => it.id !== id));
  };

  const missingUrlCount = items.filter((it) => !normalizeAttachmentUrl(it.url)).length;

  return (
    <div className="rounded-xl border border-stone-200 bg-[#FAF8F4] p-3.5 space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-extrabold text-slate-900 flex items-center gap-1.5">
            <Paperclip className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>
              {lang === 'gu'
                ? `ઇમેજ / PDF / PPT / અન્ય ફાઇલો ઉમેરો (મલ્ટીપલ · વૈકલ્પિક · ${items.length}/${MAX_ATTACHMENTS_PER_ITEM})`
                : `Images / PDF / PPT / Other Attachments (Multiple · Optional · ${items.length}/${MAX_ATTACHMENTS_PER_ITEM})`}
            </span>
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
            {lang === 'gu'
              ? 'તમે ખાલી પણ રાખી શકો છો. એકસાથે અનેક ઇમેજ, PDF, PPT અથવા અન્ય લિંક ઉમેરો. ફોનમાંથી પસંદ કરેલી ફાઇલ માટે Google Drive / Direct URL લિંક મૂકવાથી બધા વિદ્યાર્થીઓને કાયમ દેખાશે.'
              : 'Optional — leave empty if not needed. Add multiple images, PDFs, PPTs, or links. Add a Google Drive or direct HTTPS share link beside any picked file so all students can open it.'}
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,.txt"
          onChange={(e) => handleFilesSelected(e.target.files)}
          className="hidden"
          aria-label="Pick multiple images, PDFs, PPTs, or other files"
        />
        <button
          type="button"
          disabled={items.length >= MAX_ATTACHMENTS_PER_ITEM}
          onClick={() => fileInputRef.current?.click()}
          className="px-3 py-2 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>{lang === 'gu' ? 'ફાઇલો પસંદ કરો (મલ્ટીપલ)' : 'Pick Files (Multiple)'}</span>
        </button>

        <button
          type="button"
          disabled={items.length >= MAX_ATTACHMENTS_PER_ITEM}
          onClick={() => handleAddLinkRow('image')}
          className="px-2.5 py-2 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-slate-800 font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
        >
          <ImageIcon className="w-3.5 h-3.5 text-[#0F766E]" />
          <span>{lang === 'gu' ? '+ ઇમેજ' : '+ Image'}</span>
        </button>

        <button
          type="button"
          disabled={items.length >= MAX_ATTACHMENTS_PER_ITEM}
          onClick={() => handleAddLinkRow('pdf')}
          className="px-2.5 py-2 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-slate-800 font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
        >
          <FileText className="w-3.5 h-3.5 text-rose-600" />
          <span>+ PDF</span>
        </button>

        <button
          type="button"
          disabled={items.length >= MAX_ATTACHMENTS_PER_ITEM}
          onClick={() => handleAddLinkRow('ppt')}
          className="px-2.5 py-2 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-slate-800 font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
        >
          <Presentation className="w-3.5 h-3.5 text-amber-600" />
          <span>+ PPT</span>
        </button>

        <button
          type="button"
          disabled={items.length >= MAX_ATTACHMENTS_PER_ITEM}
          onClick={() => handleAddLinkRow('not_selected')}
          className="px-2.5 py-2 rounded-lg bg-white hover:bg-stone-100 border border-stone-300 text-slate-800 font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
        >
          <Plus className="w-3.5 h-3.5 text-slate-600" />
          <span>{lang === 'gu' ? 'અન્ય લિંક / ખાલી' : 'Other / Blank'}</span>
        </button>
      </div>

      {items.length > 0 && (
        <div className="space-y-2.5 pt-1">
          {items.map((item, idx) => {
            const urlValid = Boolean(normalizeAttachmentUrl(item.url));
            const selectValue = item.customTypeId ? `custom:${item.customTypeId}` : item.kind;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-stone-200 bg-white p-3 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {item.localPreviewUrl ? (
                      <img
                        src={item.localPreviewUrl}
                        alt={item.title || 'preview'}
                        className="w-9 h-9 rounded-lg object-cover border border-stone-200 shrink-0"
                      />
                    ) : (
                      <span className="w-8 h-8 rounded-lg bg-stone-100 text-slate-600 flex items-center justify-center shrink-0 font-bold">
                        {idx + 1}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="font-bold text-slate-800 truncate">
                        {item.fileName || item.title || (lang === 'gu' ? `ફાઇલ #${idx + 1}` : `Attachment #${idx + 1}`)}
                      </p>
                      {item.fileSize ? (
                        <p className="text-[10px] text-slate-500">{formatFileSize(item.fileSize)}</p>
                      ) : null}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Remove attachment"
                    onClick={() => removeItem(item.id)}
                    className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <label className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-600">
                      {lang === 'gu' ? 'ફાઇલ પ્રકાર' : 'Type'}
                    </span>
                    <select
                      aria-label="Attachment type"
                      value={selectValue}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val.startsWith('custom:')) {
                          const cid = val.slice(7);
                          const found = customAttachmentTypes.find((c) => c.id === cid);
                          updateItem(item.id, {
                            kind: 'other',
                            customTypeId: cid,
                            customTypeLabel: found ? found.name[lang] : cid,
                          });
                        } else if (val === 'all') {
                          updateItem(item.id, {
                            kind: 'other',
                            customTypeId: undefined,
                            customTypeLabel: lang === 'gu' ? 'All / બધા પ્રકાર' : 'All Types',
                          });
                        } else {
                          updateItem(item.id, {
                            kind: val as AttachmentKind,
                            customTypeId: undefined,
                            customTypeLabel: undefined,
                          });
                        }
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white font-semibold"
                    >
                      <option value="all">{lang === 'gu' ? 'All / બધા પ્રકાર' : 'All Types'}</option>
                      <option value="not_selected">
                        {lang === 'gu' ? 'Not Selected / ખાલી રાખો' : 'Not Selected (Leave blank)'}
                      </option>
                      <option value="image">{lang === 'gu' ? 'ઇમેજ (Image)' : 'Image'}</option>
                      <option value="pdf">PDF</option>
                      <option value="ppt">PPT / Presentation</option>
                      <option value="other">{lang === 'gu' ? 'અન્ય (Other)' : 'Other'}</option>
                      {customAttachmentTypes.map((ct) => (
                        <option key={ct.id} value={`custom:${ct.id}`}>
                          {ct.name[lang]}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-600">
                      {lang === 'gu' ? 'ફાઇલનું નામ / શીર્ષક' : 'Title / Label'}
                    </span>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => updateItem(item.id, { title: e.target.value })}
                      placeholder={lang === 'gu' ? 'દા.ત. આજની PDF નોટ્સ' : 'e.g. Daily PDF Notes'}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-600 flex items-center gap-1">
                      <Link2 className="w-3 h-3" />
                      <span>{lang === 'gu' ? 'Google Drive / URL લિંક' : 'Share URL / Drive Link'}</span>
                    </span>
                    <input
                      type="url"
                      value={item.url}
                      onChange={(e) => {
                        const nextUrl = e.target.value;
                        const autoKind =
                          item.kind === 'not_selected' && nextUrl.trim().length > 6
                            ? detectAttachmentKind(nextUrl)
                            : item.kind;
                        updateItem(item.id, { url: nextUrl, kind: autoKind });
                      }}
                      placeholder="https://drive.google.com/..."
                      className={`w-full px-2.5 py-1.5 rounded-lg border bg-white ${
                        item.url.trim() && !urlValid ? 'border-rose-400' : 'border-stone-300'
                      }`}
                    />
                  </label>
                </div>

                {!urlValid && (
                  <p className="text-[10px] font-semibold text-amber-800">
                    {lang === 'gu'
                      ? 'નોંધ: આ ફાઇલ વેબસાઈટ પર બધા વિદ્યાર્થીઓને દેખાય તે માટે ઉપર https:// અથવા Google Drive શેર લિંક મૂકો (લિંક વિનાની ફાઇલ સેવ થશે નહીં).'
                      : 'Note: Paste a permanent https:// or Google Drive share link so all students can open this file (rows without a valid URL are skipped on publish).'}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {missingUrlCount > 0 && (
        <p className="text-[11px] font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          {lang === 'gu'
            ? `${missingUrlCount} ફાઇલમાં હજી Share URL / Google Drive લિંક બાકી છે — લિંક મૂક્યા પછી જ તે લાઇવ પોસ્ટ સાથે સેવ થશે.`
            : `${missingUrlCount} attachment(s) still need a valid https:// or Google Drive share link to be saved live.`}
        </p>
      )}
    </div>
  );
}
