import { ArrowUpRight, Megaphone } from 'lucide-react';
import { useEffect } from 'react';
import {
  ADSENSE_CLIENT_ID,
  ADSENSE_SLOT_FEED,
  ADSENSE_SLOT_SIDEBAR,
} from '../config/monetization';
import { Language } from '../types/portal';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdBannerProps {
  variant: 'feed' | 'sidebar';
  lang: Language;
  onAdvertiseClick: () => void;
}

let adScriptInjected = false;

export function AdBanner({ variant, lang, onAdvertiseClick }: AdBannerProps) {
  const slotId = variant === 'feed' ? ADSENSE_SLOT_FEED : ADSENSE_SLOT_SIDEBAR;
  const hasAdSense = Boolean(ADSENSE_CLIENT_ID && slotId);

  useEffect(() => {
    if (!hasAdSense) return;

    const existingScript = document.querySelector(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]',
    );
    if (!adScriptInjected && !existingScript) {
      adScriptInjected = true;
      const script = document.createElement('script');
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADSENSE_CLIENT_ID)}`;
      document.head.appendChild(script);
    } else if (existingScript) {
      adScriptInjected = true;
    }

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense push timing errors before script finishes loading
    }
  }, [hasAdSense, slotId]);

  if (hasAdSense) {
    return (
      <div
        aria-label={lang === 'gu' ? 'જાહેરાત' : 'Advertisement'}
        className="no-print bg-white rounded-2xl border border-stone-200/85 p-3.5 shadow-2xs overflow-hidden"
      >
        <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
          {lang === 'gu' ? 'જાહેરાત · Sponsored' : 'Advertisement'}
        </div>
        <ins
          className="adsbygoogle block"
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={slotId}
          data-ad-format={variant === 'feed' ? 'fluid' : 'auto'}
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className="no-print bg-white rounded-2xl border border-stone-200/85 p-4 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          <span>{lang === 'gu' ? 'જાહેરાત · સ્પોન્સર' : 'Sponsored Partner'}</span>
          <Megaphone className="w-3.5 h-3.5 text-amber-600" />
        </div>
        <div className="text-xs font-bold text-slate-900 leading-snug">
          {lang === 'gu'
            ? 'તમારા કોચિંગ ક્લાસ, બુક અથવા ટેસ્ટ સીરીઝની અહીં જાહેરાત કરો'
            : 'Promote Coaching Classes, Books & Test Series Here'}
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          {lang === 'gu'
            ? 'દરરોજ હજારો GPSC, UPSC અને CCE વિદ્યાર્થીઓ સુધી પહોંચો.'
            : 'Reach thousands of daily GPSC, UPSC & CCE aspirants directly.'}
        </p>
        <button
          type="button"
          onClick={onAdvertiseClick}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 hover:bg-[#FAF9F6] text-xs font-bold text-teal-700 transition-colors cursor-pointer"
        >
          <span>{lang === 'gu' ? 'જાહેરાત બુક કરો' : 'Advertise With Us'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="no-print bg-[#FAF9F6]/90 rounded-2xl border border-stone-200/90 p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="space-y-1 min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {lang === 'gu'
            ? 'જાહેરાત સ્લોટ · AdSense / Direct Sponsor'
            : 'Sponsored Slot · AdSense Ready'}
        </div>
        <p className="text-sm font-bold text-slate-900">
          {lang === 'gu'
            ? 'GPSC / GSSSB બુક્સ, મોક ટેસ્ટ અને એકેડેમીની જાહેરાત માટે સ્થાન ઉપલબ્ધ'
            : 'Featured Sponsorship Available for Coaching Institutes & Exam Publishers'}
        </p>
        <p className="text-xs text-slate-600">
          {lang === 'gu'
            ? 'Google AdSense અથવા ડાયરેક્ટ બેનર જાહેરાત દ્વારા સીધી આવક મેળવો.'
            : 'Connect Google AdSense in settings or book direct educational placements.'}
        </p>
      </div>

      <button
        type="button"
        onClick={onAdvertiseClick}
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-stone-200 hover:border-teal-300 hover:text-teal-700 text-xs font-bold text-slate-800 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
      >
        <Megaphone className="w-3.5 h-3.5 text-amber-600" />
        <span>{lang === 'gu' ? 'જાહેરાત આપો' : 'Advertise'}</span>
      </button>
    </div>
  );
}
