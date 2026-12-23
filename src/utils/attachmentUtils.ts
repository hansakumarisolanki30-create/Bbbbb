import type {
  AttachmentKind,
  ContentAttachment,
  CustomDropdownOption,
  StudioDropdownOptions,
  Topic,
} from '../types/portal';

export const ALL_OPTION_ID = 'all';
export const NOT_SELECTED_OPTION_ID = 'not_selected';
export const MAX_ATTACHMENTS_PER_ITEM = 20;
export const MAX_CUSTOM_OPTIONS_PER_LIST = 50;

export const EMPTY_STUDIO_OPTIONS: StudioDropdownOptions = {
  customTopics: [],
  customSubjects: [],
  customAttachmentTypes: [],
  customStudyModes: [],
  customMainFolders: [],
  deletedTopicIds: [],
  deletedSubjectIds: [],
  deletedStudyModeIds: [],
  deletedMainFolderIds: [],
};

const VALID_ATTACHMENT_KINDS = new Set<AttachmentKind>([
  'image',
  'pdf',
  'ppt',
  'other',
  'not_selected',
]);

/**
 * Validates and trims an external attachment URL.
 * Rejects javascript:, data:, vbscript:, file:, or malformed URLs.
 */
export function normalizeAttachmentUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return '';
    }
    return parsed.toString();
  } catch {
    return '';
  }
}

/**
 * Extracts a Google Drive file ID from common share/view/open URLs.
 */
export function extractGoogleDriveFileId(url: string): string | null {
  const safe = normalizeAttachmentUrl(url);
  if (!safe) return null;
  try {
    const parsed = new URL(safe);
    if (!parsed.hostname.includes('google.com')) return null;

    const fileMatch = parsed.pathname.match(/\/(?:file|document|presentation|spreadsheets)\/d\/([a-zA-Z0-9_-]{10,})/);
    if (fileMatch) return fileMatch[1];

    const idParam = parsed.searchParams.get('id');
    if (idParam && /^[a-zA-Z0-9_-]{10,}$/.test(idParam)) return idParam;

    return null;
  } catch {
    return null;
  }
}

/**
 * Returns a direct thumbnail URL for Google Drive images or the original safe URL.
 */
export function getAttachmentImageSrc(att: Pick<ContentAttachment, 'url'>): string {
  const safe = normalizeAttachmentUrl(att.url);
  if (!safe) return '';
  const driveId = extractGoogleDriveFileId(safe);
  if (driveId) {
    return `https://drive.google.com/thumbnail?id=${driveId}&sz=w1200`;
  }
  return safe;
}

/**
 * Returns a preview-friendly URL (e.g. Google Drive /preview embed link for PDF/PPT).
 */
export function getAttachmentOpenUrl(att: Pick<ContentAttachment, 'url' | 'kind'>): string {
  const safe = normalizeAttachmentUrl(att.url);
  if (!safe) return '';
  const driveId = extractGoogleDriveFileId(safe);
  if (driveId && (att.kind === 'pdf' || att.kind === 'ppt')) {
    return `https://drive.google.com/file/d/${driveId}/preview`;
  }
  return safe;
}

/**
 * Detects attachment kind from filename, URL path, or MIME type.
 */
export function detectAttachmentKind(fileNameOrUrl: string, mimeType = ''): AttachmentKind {
  const mime = mimeType.trim().toLowerCase();
  if (mime.startsWith('image/')) return 'image';
  if (mime === 'application/pdf') return 'pdf';
  if (
    mime.includes('presentation') ||
    mime.includes('powerpoint') ||
    mime === 'application/vnd.ms-powerpoint'
  ) {
    return 'ppt';
  }

  const cleaned = fileNameOrUrl.trim().toLowerCase().split(/[?#]/)[0];
  if (
    /\.(jpe?g|jpe|jfif|png|webp|gif|svg|bmp|avif|heic|heif|tiff?|ico|apng|pjpeg|pjp|raw|dng)$/.test(
      cleaned,
    )
  ) {
    return 'image';
  }
  if (/\.pdf$/.test(cleaned)) return 'pdf';
  if (/\.(pptx?|odp|key)$/.test(cleaned)) return 'ppt';
  if (/\.(docx?|xlsx?|csv|txt|zip|mp3|mp4|wav|webm)$/.test(cleaned)) return 'other';
  if (cleaned.startsWith('http') || cleaned.length > 0) return 'other';
  return 'not_selected';
}

export function formatFileSize(bytes?: number): string {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function slugifyOptionId(raw: string, prefix = 'opt'): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
  if (cleaned.length >= 2) return cleaned;
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    hash = (hash * 31 + raw.charCodeAt(i)) >>> 0;
  }
  return `${prefix}_${hash.toString(36).slice(0, 8) || 'custom'}`;
}

export function normalizeTopicIdForStorage(raw?: string | null): string {
  const trimmed = (raw || '').trim().toLowerCase();
  if (!trimmed || trimmed === NOT_SELECTED_OPTION_ID) return NOT_SELECTED_OPTION_ID;
  if (trimmed === ALL_OPTION_ID) return ALL_OPTION_ID;
  const safe = trimmed.replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  return safe || NOT_SELECTED_OPTION_ID;
}

export function normalizeSubjectIdForStorage(raw?: string | null): string {
  const trimmed = (raw || '').trim().toLowerCase();
  if (!trimmed || trimmed === NOT_SELECTED_OPTION_ID) return NOT_SELECTED_OPTION_ID;
  if (trimmed === ALL_OPTION_ID) return ALL_OPTION_ID;
  const safe = trimmed.replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  return safe || NOT_SELECTED_OPTION_ID;
}

export function sanitizeAttachment(raw: unknown, fallbackIndex = 0): ContentAttachment | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const safeUrl = normalizeAttachmentUrl(typeof obj.url === 'string' ? obj.url : '');
  if (!safeUrl) return null;

  const rawKind = typeof obj.kind === 'string' ? (obj.kind.toLowerCase() as AttachmentKind) : undefined;
  const kind: AttachmentKind =
    rawKind && VALID_ATTACHMENT_KINDS.has(rawKind)
      ? rawKind
      : detectAttachmentKind(
          typeof obj.fileName === 'string' && obj.fileName ? obj.fileName : safeUrl,
          typeof obj.mimeType === 'string' ? obj.mimeType : '',
        );

  const rawId = typeof obj.id === 'string' ? obj.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48) : '';
  const id = rawId || `att_${fallbackIndex + 1}`;
  const rawTitle = typeof obj.title === 'string' ? obj.title.trim() : '';
  const rawFileName = typeof obj.fileName === 'string' ? obj.fileName.trim() : '';
  const title = (rawTitle || rawFileName || (kind === 'pdf' ? 'PDF File' : kind === 'ppt' ? 'PPT Presentation' : kind === 'image' ? 'Image' : 'Resource Link')).slice(0, 140);

  const out: ContentAttachment = {
    id,
    kind,
    url: safeUrl.slice(0, 800),
    title,
  };
  if (rawFileName) out.fileName = rawFileName.slice(0, 140);
  if (typeof obj.fileSize === 'number' && Number.isFinite(obj.fileSize) && obj.fileSize > 0) {
    out.fileSize = Math.round(obj.fileSize);
  }
  if (typeof obj.mimeType === 'string' && obj.mimeType.trim()) {
    out.mimeType = obj.mimeType.trim().slice(0, 80);
  }
  if (typeof obj.customTypeLabel === 'string' && obj.customTypeLabel.trim()) {
    out.customTypeLabel = obj.customTypeLabel.trim().slice(0, 60);
  }
  return out;
}

export function sanitizeAttachmentList(raw: unknown): ContentAttachment[] {
  if (!Array.isArray(raw)) return [];
  const list: ContentAttachment[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < raw.length && list.length < MAX_ATTACHMENTS_PER_ITEM; i++) {
    const clean = sanitizeAttachment(raw[i], i);
    if (!clean) continue;
    const dedupeKey = `${clean.kind}|${clean.url}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    list.push(clean);
  }
  return list;
}

export const MAX_ANNOUNCEMENT_ATTACHMENTS_JSON_BYTES = 12000;

/**
 * Sanitizes an optional content or notification thumbnail object.
 */
export function sanitizeThumbnail(raw: unknown): ContentAttachment | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const obj = raw as Record<string, unknown>;
  const rawKind = typeof obj.kind === 'string' ? (obj.kind.toLowerCase() as AttachmentKind) : 'not_selected';
  if (rawKind === 'not_selected') return undefined;

  const safeUrl = normalizeAttachmentUrl(typeof obj.url === 'string' ? obj.url : '');
  const title = typeof obj.title === 'string' ? obj.title.trim().slice(0, 100) : '';
  const customTypeLabel =
    typeof obj.customTypeLabel === 'string' ? obj.customTypeLabel.trim().slice(0, 60) : '';

  if (!safeUrl && !title) return undefined;
  if (!safeUrl) return undefined;

  const kind: AttachmentKind = VALID_ATTACHMENT_KINDS.has(rawKind)
    ? rawKind
    : detectAttachmentKind(
        typeof obj.fileName === 'string' && obj.fileName ? obj.fileName : safeUrl,
        typeof obj.mimeType === 'string' ? obj.mimeType : '',
      );

  const out: ContentAttachment = {
    id:
      typeof obj.id === 'string' && obj.id.trim()
        ? obj.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48)
        : 'thumb_main',
    kind,
    url: safeUrl.slice(0, 800),
    title:
      title ||
      (kind === 'pdf'
        ? 'PDF Thumbnail'
        : kind === 'ppt'
          ? 'PPT Thumbnail'
          : kind === 'image'
            ? 'Image'
            : 'Resource'),
  };
  if (typeof obj.fileName === 'string' && obj.fileName.trim()) {
    out.fileName = obj.fileName.trim().slice(0, 140);
  }
  if (typeof obj.mimeType === 'string' && obj.mimeType.trim()) {
    out.mimeType = obj.mimeType.trim().slice(0, 80);
  }
  if (customTypeLabel) {
    out.customTypeLabel = customTypeLabel;
  }
  return out;
}

/**
 * Serializes sanitized announcement attachments into a bounded JSON string for Firestore.
 */
export function serializeAnnouncementAttachments(raw: ContentAttachment[]): string {
  const clean = sanitizeAttachmentList(raw);
  if (clean.length === 0) return '';
  let json = JSON.stringify(clean);
  while (json.length > MAX_ANNOUNCEMENT_ATTACHMENTS_JSON_BYTES && clean.length > 0) {
    clean.pop();
    json = clean.length > 0 ? JSON.stringify(clean) : '';
  }
  return json;
}

/**
 * Safely parses announcement attachments JSON from Firestore.
 */
export function parseAnnouncementAttachments(raw: unknown): ContentAttachment[] {
  if (Array.isArray(raw)) return sanitizeAttachmentList(raw);
  if (typeof raw !== 'string' || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    return sanitizeAttachmentList(parsed);
  } catch {
    return [];
  }
}

function sanitizeCustomOptionList(
  raw: unknown,
  category: CustomDropdownOption['category'],
): CustomDropdownOption[] {
  if (!Array.isArray(raw)) return [];
  const items: CustomDropdownOption[] = [];
  const seen = new Set<string>();
  for (const entry of raw) {
    if (items.length >= MAX_CUSTOM_OPTIONS_PER_LIST) break;
    if (!entry || typeof entry !== 'object') continue;
    const obj = entry as Record<string, unknown>;
    const nameObj =
      obj.name && typeof obj.name === 'object' ? (obj.name as Record<string, unknown>) : null;
    const gu = typeof nameObj?.gu === 'string' ? nameObj.gu.trim().slice(0, 80) : '';
    const en = typeof nameObj?.en === 'string' ? nameObj.en.trim().slice(0, 80) : '';
    if (!gu && !en) continue;

    const rawId = typeof obj.id === 'string' ? obj.id : en || gu;
    const prefix =
      category === 'topic'
        ? 'top'
        : category === 'subject'
          ? 'sub'
          : category === 'study_mode'
            ? 'mode'
            : category === 'main_folder'
              ? 'fld'
              : 'att';
    const id = slugifyOptionId(rawId, prefix);
    if (id === ALL_OPTION_ID || id === NOT_SELECTED_OPTION_ID || seen.has(id)) continue;
    seen.add(id);

    items.push({
      id,
      name: { gu: gu || en, en: en || gu },
      category,
      accentColor:
        typeof obj.accentColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(obj.accentColor)
          ? obj.accentColor
          : '#0F766E',
    });
  }
  return items;
}

function sanitizeIdList(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const entry of raw) {
    if (out.length >= 100) break;
    if (typeof entry !== 'string') continue;
    const cleaned = entry.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    out.push(cleaned);
  }
  return out;
}

export function sanitizeStudioOptions(raw: unknown): StudioDropdownOptions {
  if (!raw || typeof raw !== 'object') return EMPTY_STUDIO_OPTIONS;
  const obj = raw as Record<string, unknown>;
  return {
    customTopics: sanitizeCustomOptionList(obj.customTopics, 'topic'),
    customSubjects: sanitizeCustomOptionList(obj.customSubjects, 'subject'),
    customAttachmentTypes: sanitizeCustomOptionList(obj.customAttachmentTypes, 'attachment_type'),
    customStudyModes: sanitizeCustomOptionList(obj.customStudyModes, 'study_mode'),
    customMainFolders: sanitizeCustomOptionList(obj.customMainFolders, 'main_folder'),
    deletedTopicIds: sanitizeIdList(obj.deletedTopicIds),
    deletedSubjectIds: sanitizeIdList(obj.deletedSubjectIds),
    deletedStudyModeIds: sanitizeIdList(obj.deletedStudyModeIds),
    deletedMainFolderIds: sanitizeIdList(obj.deletedMainFolderIds),
  };
}

export function mergeTopicsWithStudioOptions(
  baseTopics: Topic[],
  customTopics: CustomDropdownOption[],
): Topic[] {
  const seen = new Set(baseTopics.map((t) => t.id));
  const merged = [...baseTopics];
  for (const ct of customTopics) {
    if (seen.has(ct.id)) continue;
    seen.add(ct.id);
    merged.push({
      id: ct.id,
      name: ct.name,
      iconKey: 'sparkles',
      accentColor: ct.accentColor || '#0F766E',
    });
  }
  return merged;
}
