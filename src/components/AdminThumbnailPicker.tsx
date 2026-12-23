import { Image as ImageIcon, Link2, Sparkles, Trash2, Upload } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type {
  AttachmentKind,
  ContentAttachment,
  CustomDropdownOption,
  Language,
} from '../types/portal';
import { detectAttachmentKind, normalizeAttachmentUrl } from '../utils/attachmentUtils';
import type { StudioAttachmentItem } from './AdminAttachmentsPanel';
import { ContentThumbnailCard } from './ContentThumbnailCard';

export interface StudioThumbnailDraft {
  kind: AttachmentKind;
  url: string;
  title: string;
  customTypeId?: string;
  customTypeLabel?: string;
  fileName?: string;
  mimeType?: string;
  localPreviewUrl?: string;
}

export const EMPTY_THUMBNAIL_DRAFT: StudioThumbnailDraft = {
  kind: 'not_selected',
  url: '',
  title: '',
};

export function hydrateThumbnailDraft(thumb?: ContentAttachment): StudioThumbnailDraft {
  if (!thumb || !thumb.url || thumb.kind === 'not_selected') {
    return { ...EMPTY_THUMBNAIL_DRAFT };
  }
  return {
    kind: thumb.kind,
    url: thumb.url,
    title: thumb.title || '',
    customTypeLabel: thumb.customTypeLabel,
    fileName: thumb.fileName,
    mimeType: thumb.mimeType,
  };
}

export function serializeThumbnailDraft(
  draft: StudioThumbnailDraft,
): ContentAttachment | undefined {
  if (draft.kind === 'not_selected') return undefined;
  const safeUrl = normalizeAttachmentUrl(draft.url);
  if (!safeUrl) return undefined;
  const title =
    draft.title.trim() ||
    draft.fileName ||
    (draft.kind === 'pdf'
      ? 'PDF'
      : draft.kind === 'ppt'
        ? 'PPT'
        : draft.kind === 'image'
          ? 'Image'
          : 'Resource');
  return {
    id: 'thumb_main',
    kind: draft.kind,
    url: safeUrl.slice(0, 800),
    title: title.slice(0, 100),
    ...(draft.fileName ? { fileName: draft.fileName.slice(0, 140) } : {}),
    ...(draft.mimeType ? { mimeType: draft.mimeType.slice(0, 80) } : {}),
    ...(draft.customTypeLabel ? { customTypeLabel: draft.customTypeLabel.slice(0, 60) } : {}),
  };
}

interface AdminThumbnailPickerProps {
  lang: Language;
  value: StudioThumbnailDraft;
  onChange: (next: StudioThumbnailDraft) => void;
  customAttachmentTypes?: CustomDropdownOption[];
  attachments?: StudioAttachmentItem[];
  headingGu?: string;
  headingEn?: string;
}

export function AdminThumbnailPicker({
  lang,
  value,
  onChange,
  customAttachmentTypes = [],
  attachments = [],
  headingGu = 'થમ્બનેલ / કવર (ઇમેજ · PDF · PPT · અન્ય — વૈકલ્પિક)',
  headingEn = 'Thumbnail / Cover (Image · PDF · PPT · Other — Optional)',
}: AdminThumbnailPickerProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [blobUrls, setBlobUrls] = useState<string[]>([]);

  useEffect(() => {
    return () => {
      for (const u of blobUrls) {
        try {
          URL.revokeObjectURL(u);
        } catch {
          // Ignore
        }
      }
    };
  }, [blobUrls]);

  const validAttachments = attachments.filter((a) => Boolean(normalizeAttachmentUrl(a.url)));
  const urlValid = Boolean(normalizeAttachmentUrl(value.url));
  const selectValue = value.customTypeId ? `custom:${value.customTypeId}` : value.kind;

  const handleFilePick = (file: File | null) => {
    if (!file) return;
    const detected = detectAttachmentKind(file.name, file.type);
    let localPreview: string | undefined;
    if (detected === 'image') {
      localPreview = URL.createObjectURL(file);
      setBlobUrls((prev) => [...prev, localPreview!]);
    }
    onChange({
      ...value,
      kind: detected === 'not_selected' ? 'other' : detected,
      title: value.title.trim() || file.name.replace(/\.[^.]+$/, '').slice(0, 90),
      fileName: file.name,
      mimeType: file.type,
      localPreviewUrl: localPreview,
    });
    if (fileRef.current) fileRef.current.value = '';
  };

  const previewAttachment = serializeThumbnailDraft(value);

  return (
    <div className="rounded-xl border border-teal-200/80 bg-white p-3.5 space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-extrabold text-slate-900 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{lang === 'gu' ? headingGu : headingEn}</span>
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
            {lang === 'gu'
              ? 'JPG, PNG, WEBP, GIF, SVG, HEIC સહિત કોઈ પણ ફોર્મેટની ઇમેજ, PDF, PPT અથવા અન્ય લિંક થમ્બનેલમાં મૂકી શકો છો. ખાલી રાખવું હોય તો Not Selected રહેવા દો.'
              : 'Supports any image format (JPG, PNG, WEBP, GIF, SVG, HEIC, etc.), PDF, PPT, or other URL. Leave on Not Selected if not needed.'}
          </p>
        </div>

        {(value.kind !== 'not_selected' || value.url || value.title) && (
          <button
            type="button"
            onClick={() => onChange({ ...EMPTY_THUMBNAIL_DRAFT })}
            className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <Trash2 className="w-3 h-3" />
            <span>{lang === 'gu' ? 'હટાવો' : 'Clear'}</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <label className="space-y-1">
          <span className="text-[10px] font-bold text-slate-600">
            {lang === 'gu' ? 'થમ્બનેલ પ્રકાર' : 'Thumbnail Type'}
          </span>
          <select
            aria-label="Thumbnail type"
            value={selectValue}
            onChange={(e) => {
              const val = e.target.value;
              if (val.startsWith('custom:')) {
                const cid = val.slice(7);
                const found = customAttachmentTypes.find((c) => c.id === cid);
                onChange({
                  ...value,
                  kind: 'other',
                  customTypeId: cid,
                  customTypeLabel: found ? found.name[lang] : cid,
                });
              } else {
                onChange({
                  ...value,
                  kind: val as AttachmentKind,
                  customTypeId: undefined,
                  customTypeLabel: undefined,
                });
              }
            }}
            className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-[#FAF8F4] font-semibold"
          >
            <option value="not_selected">
              {lang === 'gu' ? 'Not Selected / ખાલી રાખો' : 'Not Selected (Leave blank)'}
            </option>
            <option value="image">
              {lang === 'gu' ? 'ઇમેજ — કોઈ પણ ફોર્મેટ (JPG/PNG/WEBP/SVG/HEIC)' : 'Image — Any Format'}
            </option>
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
            {lang === 'gu' ? 'થમ્બનેલ લખાણ / લેબલ (વૈકલ્પિક)' : 'Caption / Label (Optional)'}
          </span>
          <input
            type="text"
            maxLength={100}
            value={value.title}
            onChange={(e) => onChange({ ...value, title: e.target.value })}
            placeholder={
              lang === 'gu'
                ? 'દા.ત. આજનું કરંટ અફેર્સ — 23 Dec'
                : "e.g. Today's Current Affairs"
            }
            className="w-full px-2.5 py-2 rounded-lg border border-stone-300 bg-white"
          />
        </label>

        <label className="space-y-1">
          <span className="text-[10px] font-bold text-slate-600 flex items-center gap-1">
            <Link2 className="w-3 h-3" />
            <span>{lang === 'gu' ? 'URL / Google Drive લિંક' : 'URL / Google Drive Link'}</span>
          </span>
          <input
            type="url"
            value={value.url}
            onChange={(e) => {
              const nextUrl = e.target.value;
              const autoKind =
                value.kind === 'not_selected' && nextUrl.trim().length > 6
                  ? detectAttachmentKind(nextUrl)
                  : value.kind;
              onChange({
                ...value,
                url: nextUrl,
                kind: autoKind === 'not_selected' ? 'not_selected' : autoKind,
              });
            }}
            placeholder="https://drive.google.com/..."
            className={`w-full px-2.5 py-2 rounded-lg border bg-white ${
              value.url.trim() && !urlValid ? 'border-rose-400' : 'border-stone-300'
            }`}
          />
        </label>
      </div>

      {/* File picker + reuse from attachments */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={fileRef}
          type="file"
          accept="image/*,.pdf,.ppt,.pptx,.odp,.doc,.docx,.xls,.xlsx,.txt"
          onChange={(e) => handleFilePick(e.target.files?.[0] ?? null)}
          className="hidden"
          aria-label="Pick thumbnail file"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="px-2.5 py-1.5 rounded-lg bg-[#FAF8F4] hover:bg-stone-100 border border-stone-300 text-slate-800 font-bold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5 text-[#0F766E]" />
          <span>{lang === 'gu' ? 'ફોન/PC થી ફાઇલ પસંદ કરો' : 'Pick File from Device'}</span>
        </button>

        {validAttachments.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold text-slate-500 inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" />
              {lang === 'gu' ? 'ઉમેરેલી ફાઇલમાંથી લો:' : 'Use attachment:'}
            </span>
            {validAttachments.slice(0, 4).map((att, idx) => (
              <button
                key={att.id}
                type="button"
                onClick={() =>
                  onChange({
                    kind: att.kind === 'not_selected' ? 'other' : att.kind,
                    url: att.url,
                    title: att.title || att.fileName || '',
                    customTypeId: att.customTypeId,
                    customTypeLabel: att.customTypeLabel,
                    fileName: att.fileName,
                    mimeType: att.mimeType,
                    localPreviewUrl: att.localPreviewUrl,
                  })
                }
                className="px-2 py-1 rounded-md bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#0F766E] text-[10px] font-bold cursor-pointer max-w-[140px] truncate"
              >
                {att.title || att.fileName || `#${idx + 1} (${att.kind.toUpperCase()})`}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Warning when local file chosen without remote URL */}
      {value.localPreviewUrl && !urlValid && (
        <p className="text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
          {lang === 'gu'
            ? 'ફાઇલ પસંદ થઈ છે! આ થમ્બનેલ બધા વિદ્યાર્થીઓને લાઇવ દેખાય તે માટે ઉપર https:// અથવા Google Drive શેર લિંક મૂકો.'
            : 'File picked! Paste a permanent https:// or Google Drive link above so all students can see this thumbnail.'}
        </p>
      )}

      {/* Live Preview */}
      {(previewAttachment || value.localPreviewUrl) && (
        <div className="flex items-center gap-3 pt-1 border-t border-stone-100">
          {value.localPreviewUrl && !urlValid ? (
            <img
              src={value.localPreviewUrl}
              alt={value.title || 'preview'}
              className="w-24 h-16 rounded-xl object-cover border border-stone-200 shrink-0"
            />
          ) : previewAttachment ? (
            <ContentThumbnailCard thumbnail={previewAttachment} lang={lang} size="sm" />
          ) : null}
          <div className="min-w-0 text-[11px]">
            <p className="font-extrabold text-slate-800">
              {lang === 'gu' ? 'લાઇવ થમ્બનેલ પ્રીવ્યૂ' : 'Live Thumbnail Preview'}
            </p>
            <p className="text-slate-500 truncate">
              {value.title || value.fileName || value.kind.toUpperCase()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
