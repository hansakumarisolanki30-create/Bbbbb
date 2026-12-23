import { Check, Copy, Share2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Language } from '../types/portal';
import { buildTelegramHref, buildWhatsAppHref } from '../utils/shareUtils';

interface FloatingShareButtonProps {
  lang: Language;
}

export function FloatingShareButton({ lang }: FloatingShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [open]);

  const siteUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/`
      : 'https://www.bharatgyanpathclasses.com/';
  const shareText =
    lang === 'gu'
      ? '📚 BharatGyanPath — GPSC, UPSC, GSSSB CCE, પોલીસ અને ધો. 6–12 GCERT માટે દૈનિક કરંટ અફેર્સ, નોટ્સ અને MCQs:'
      : '📚 BharatGyanPath — Bilingual Daily Current Affairs, GCERT Std 6–12 Notes & Competitive Exam MCQs:';

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'BharatGyanPath', text: shareText, url: siteUrl });
        setOpen(false);
        return;
      } catch {
        // Fallback to popover toggle
      }
    }
    setOpen((v) => !v);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText} ${siteUrl}`);
    } catch {
      // Ignore if clipboard blocked
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      ref={ref}
      className="no-print fixed bottom-[132px] lg:bottom-[68px] right-4 z-40 flex flex-col items-end"
    >
      {open && (
        <div className="mb-2 w-60 rounded-2xl bg-white border border-stone-200 shadow-2xl p-3 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-slate-900">
              {lang === 'gu' ? 'વેબસાઇટ શેર કરો' : 'Share Website'}
            </span>
            <button
              type="button"
              aria-label="Close share menu"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-stone-100 text-slate-500 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <a
              href={buildWhatsAppHref(shareText, siteUrl)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="py-2 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-center"
            >
              WhatsApp
            </a>
            <a
              href={buildTelegramHref(shareText, siteUrl)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="py-2 px-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-center"
            >
              Telegram
            </a>
          </div>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="w-full py-2 px-3 rounded-xl border border-stone-200 bg-[#FAF8F4] hover:bg-stone-100 text-slate-800 font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>
              {copied
                ? lang === 'gu'
                  ? 'લિંક કોપી થઈ!'
                  : 'Link Copied!'
                : lang === 'gu'
                  ? 'લિંક કોપી કરો'
                  : 'Copy Website Link'}
            </span>
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => void handleNativeShare()}
        aria-label={lang === 'gu' ? 'વેબસાઇટ શેર કરો' : 'Share website'}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-stone-50 text-slate-900 text-xs font-extrabold shadow-lg border border-stone-200/95 transition-transform hover:scale-[1.03] cursor-pointer"
      >
        <Share2 className="w-3.5 h-3.5 text-[#0F766E]" />
        <span>{lang === 'gu' ? 'શેર કરો' : 'Share'}</span>
      </button>
    </div>
  );
}
