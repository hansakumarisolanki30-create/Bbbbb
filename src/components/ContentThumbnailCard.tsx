import { ExternalLink, FileText, Image as ImageIcon, Link2, Presentation } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ContentAttachment, Language } from '../types/portal';
import {
  getAttachmentImageSrc,
  getAttachmentOpenUrl,
  normalizeAttachmentUrl,
} from '../utils/attachmentUtils';

interface ContentThumbnailCardProps {
  thumbnail: ContentAttachment;
  lang: Language;
  size?: 'xs' | 'sm' | 'md' | 'hero';
  clickable?: boolean;
  onImageError?: () => void;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ContentThumbnailCardProps['size']>, string> = {
  xs: 'w-12 h-12 rounded-lg',
  sm: 'w-20 h-16 rounded-xl',
  md: 'w-32 sm:w-44 h-24 sm:h-28 rounded-xl',
  hero: 'w-full aspect-[16/9] rounded-2xl',
};

export function ContentThumbnailCard({
  thumbnail,
  lang,
  size = 'md',
  clickable = false,
  onImageError,
  className = '',
}: ContentThumbnailCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [thumbnail.url, thumbnail.kind]);

  const safeUrl = normalizeAttachmentUrl(thumbnail.url);
  if (!safeUrl || thumbnail.kind === 'not_selected') return null;

  const isImage = thumbnail.kind === 'image';
  const imgSrc = isImage ? getAttachmentImageSrc(thumbnail) : '';
  const openUrl = getAttachmentOpenUrl(thumbnail);
  const label =
    thumbnail.title ||
    thumbnail.customTypeLabel ||
    (thumbnail.kind === 'pdf'
      ? 'PDF'
      : thumbnail.kind === 'ppt'
        ? 'PPT'
        : thumbnail.kind === 'image'
          ? lang === 'gu'
            ? 'ઇમેજ'
            : 'Image'
          : lang === 'gu'
            ? 'લિંક'
            : 'Link');

  const sizeCls = SIZE_CLASSES[size];

  const badgeTone =
    thumbnail.kind === 'pdf'
      ? 'from-rose-600 to-red-700'
      : thumbnail.kind === 'ppt'
        ? 'from-amber-500 to-orange-600'
        : thumbnail.kind === 'image'
          ? 'from-[#0F766E] to-teal-800'
          : 'from-slate-700 to-slate-900';

  const typeLabel =
    thumbnail.customTypeLabel ||
    (thumbnail.kind === 'pdf'
      ? 'PDF'
      : thumbnail.kind === 'ppt'
        ? 'PPT'
        : thumbnail.kind === 'image'
          ? 'IMAGE'
          : 'FILE');

  const inner =
    isImage && imgSrc && !imgFailed ? (
      <div
        className={`relative overflow-hidden bg-stone-100 border border-stone-200/80 shrink-0 ${sizeCls} ${className}`}
      >
        <img
          src={imgSrc}
          alt={label}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => {
            setImgFailed(true);
            onImageError?.();
          }}
          className="w-full h-full object-cover"
        />
        {size !== 'xs' && label && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent px-2 py-1.5 flex items-end justify-between gap-1">
            <span
              className={`font-semibold text-white truncate leading-tight ${
                size === 'hero' ? 'text-xs sm:text-sm' : 'text-[10px]'
              }`}
            >
              {label}
            </span>
          </div>
        )}
      </div>
    ) : (
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${badgeTone} text-white shrink-0 flex flex-col justify-between ${
          size === 'xs'
            ? 'items-center justify-center p-1'
            : size === 'sm'
              ? 'p-2'
              : size === 'hero'
                ? 'p-6 sm:p-8'
                : 'p-3'
        } ${sizeCls} ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute -right-5 -top-5 w-16 h-16 rounded-full bg-white/15 pointer-events-none"
        />
        {size === 'xs' ? (
          thumbnail.kind === 'pdf' ? (
            <FileText className="w-5 h-5" />
          ) : thumbnail.kind === 'ppt' ? (
            <Presentation className="w-5 h-5" />
          ) : thumbnail.kind === 'image' ? (
            <ImageIcon className="w-5 h-5" />
          ) : (
            <Link2 className="w-5 h-5" />
          )
        ) : (
          <>
            <div className="relative z-10 flex items-center justify-between gap-1">
              <span
                className={`inline-flex items-center gap-1 font-extrabold tracking-wide uppercase bg-white/20 backdrop-blur-xs rounded px-1.5 py-0.5 ${
                  size === 'hero' ? 'text-xs' : 'text-[9px]'
                }`}
              >
                {thumbnail.kind === 'pdf' ? (
                  <FileText className={size === 'hero' ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5'} />
                ) : thumbnail.kind === 'ppt' ? (
                  <Presentation className={size === 'hero' ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5'} />
                ) : thumbnail.kind === 'image' ? (
                  <ImageIcon className={size === 'hero' ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5'} />
                ) : (
                  <Link2 className={size === 'hero' ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5'} />
                )}
                {typeLabel}
              </span>
              {clickable && <ExternalLink className={size === 'hero' ? 'w-4 h-4 text-white/80' : 'w-3 h-3 text-white/80'} />}
            </div>
            <p
              className={`relative z-10 font-bold leading-snug text-white ${
                size === 'hero'
                  ? 'text-lg sm:text-2xl line-clamp-2'
                  : size === 'md'
                    ? 'text-[11px] sm:text-xs line-clamp-2'
                    : 'text-[10px] line-clamp-1'
              }`}
            >
              {label}
            </p>
          </>
        )}
      </div>
    );

  if (clickable && openUrl) {
    return (
      <a
        href={openUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={label}
        onClick={(e) => e.stopPropagation()}
        className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-xl"
      >
        {inner}
      </a>
    );
  }

  return inner;
}
