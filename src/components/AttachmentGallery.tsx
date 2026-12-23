import {
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Paperclip,
  Presentation,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { ContentAttachment, Language } from '../types/portal';
import {
  formatFileSize,
  getAttachmentImageSrc,
  getAttachmentOpenUrl,
  normalizeAttachmentUrl,
} from '../utils/attachmentUtils';

interface AttachmentGalleryProps {
  attachments?: ContentAttachment[];
  lang: Language;
}

export function AttachmentGallery({ attachments, lang }: AttachmentGalleryProps) {
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string; openUrl: string } | null>(null);

  const safeList = (attachments || []).filter((a) => Boolean(normalizeAttachmentUrl(a.url)));
  if (safeList.length === 0) return null;

  const images = safeList.filter((a) => a.kind === 'image');
  const docs = safeList.filter((a) => a.kind !== 'image');

  return (
    <section
      id="attachments"
      className="rounded-2xl border border-stone-200/90 bg-[#FAF8F4] p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <Paperclip className="w-4 h-4 text-[#0F766E]" />
          <span>
            {lang === 'gu'
              ? `જોડાયેલ ફાઇલો / ઇમેજ / PDF / PPT (${safeList.length})`
              : `Attached Files & Media (${safeList.length})`}
          </span>
        </h2>
      </div>

      {/* Multiple Images Gallery */}
      {images.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{lang === 'gu' ? `ઇમેજ ગેલેરી (${images.length})` : `Images (${images.length})`}</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {images.map((img) => {
              const previewSrc = getAttachmentImageSrc(img);
              const openUrl = normalizeAttachmentUrl(img.url);
              if (!previewSrc) return null;
              return (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setLightboxImg({ src: previewSrc, title: img.title, openUrl })}
                  className="group text-left rounded-xl overflow-hidden border border-stone-200 bg-white hover:border-[#0F766E]/60 transition-colors cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full bg-stone-100 overflow-hidden">
                    <img
                      src={previewSrc}
                      alt={img.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="px-3 py-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 truncate">{img.title}</span>
                    {img.customTypeLabel && (
                      <span className="text-[10px] font-semibold text-teal-700 shrink-0">
                        {img.customTypeLabel}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* PDFs, PPTs & Other Resource Cards */}
      {docs.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {docs.map((docItem) => {
            const openUrl = getAttachmentOpenUrl(docItem);
            if (!openUrl) return null;
            const isPdf = docItem.kind === 'pdf';
            const isPpt = docItem.kind === 'ppt';
            const sizeLabel = formatFileSize(docItem.fileSize);
            const badgeText =
              docItem.customTypeLabel ||
              (isPdf
                ? 'PDF'
                : isPpt
                  ? 'PPT / Slides'
                  : docItem.kind === 'not_selected'
                    ? lang === 'gu'
                      ? 'ફાઇલ'
                      : 'File'
                    : lang === 'gu'
                      ? 'અન્ય'
                      : 'Resource');

            return (
              <a
                key={docItem.id}
                href={openUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white hover:border-[#0F766E]/60 hover:bg-teal-50/30 p-3 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isPdf
                        ? 'bg-rose-50 text-rose-700'
                        : isPpt
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-teal-50 text-[#0F766E]'
                    }`}
                  >
                    {isPdf ? (
                      <FileText className="w-4 h-4" />
                    ) : isPpt ? (
                      <Presentation className="w-4 h-4" />
                    ) : (
                      <FileSpreadsheet className="w-4 h-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900 truncate group-hover:text-[#0F766E]">
                      {docItem.title}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium truncate">
                      {badgeText}
                      {sizeLabel ? ` · ${sizeLabel}` : ''}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FAF8F4] border border-stone-200 text-[11px] font-bold text-[#0F766E] shrink-0">
                  <span>{lang === 'gu' ? 'ખોલો' : 'Open'}</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal for Images */}
      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.title}
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs p-4 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-stone-200">
              <p className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                {lightboxImg.title}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={lightboxImg.openUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-teal-50 text-[#0F766E] text-[11px] font-bold inline-flex items-center gap-1"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>{lang === 'gu' ? 'મૂળ ખોલો' : 'Open Full'}</span>
                </a>
                <button
                  type="button"
                  aria-label="Close image preview"
                  onClick={() => setLightboxImg(null)}
                  className="p-1.5 rounded-lg hover:bg-stone-100 text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="bg-slate-950 flex items-center justify-center max-h-[75vh] overflow-auto">
              <img
                src={lightboxImg.src}
                alt={lightboxImg.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
