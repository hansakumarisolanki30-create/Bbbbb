import { Download, WifiOff, X } from 'lucide-react';
import { useState } from 'react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types/portal';
import { BrandMark } from './BrandLogo';

interface PWAInstallButtonProps {
  lang: Language;
  compact?: boolean;
}

export function PWAInstallButton({ lang, compact = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setGuideOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        className={
          compact
            ? 'w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold transition-colors cursor-pointer'
            : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer'
        }
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>
          {lang === 'gu' ? 'મોબાઇલ એપ ઇન્સ્ટોલ' : 'Install App'}
        </span>
      </button>

      {guideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <BrandMark size={36} className="drop-shadow-xs" />
                <div>
                  <h2 id="pwa-guide-title" className="text-base font-extrabold text-slate-900">
                    {lang === 'gu'
                      ? 'BharatGyanPath મોબાઇલ એપ ઇન્સ્ટોલ કરો'
                      : 'Install BharatGyanPath App'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {lang === 'gu'
                      ? '100% મફત · ઓફલાઇન વાંચન સપોર્ટ સાથે'
                      : 'Free Android & iOS Web App · Works Offline'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close app install guide"
                onClick={() => setGuideOpen(false)}
                className="p-1.5 rounded-lg hover:bg-stone-100 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="rounded-xl bg-[#FAF9F6] border border-stone-200/80 p-4 space-y-2 text-xs text-slate-700 leading-relaxed">
                <p className="font-bold text-slate-900">
                  {lang === 'gu' ? 'iPhone / iPad (Safari):' : 'On iPhone / iPad (Safari):'}
                </p>
                <p>
                  {lang === 'gu'
                    ? '1. નીચે Safari બારમાં Share આઇકોન પર ટૅપ કરો.'
                    : '1. Tap the Share button in Safari.'}
                </p>
                <p>
                  {lang === 'gu'
                    ? '2. નીચે સ્ક્રોલ કરીને "Add to Home Screen" પસંદ કરો.'
                    : '2. Scroll down and tap "Add to Home Screen".'}
                </p>
              </div>
            ) : (
              <div className="rounded-xl bg-[#FAF9F6] border border-stone-200/80 p-4 space-y-2 text-xs text-slate-700 leading-relaxed">
                <p className="font-bold text-slate-900">
                  {lang === 'gu'
                    ? 'Android Chrome / Desktop બ્રાઉઝર:'
                    : 'On Android Chrome / Desktop:'}
                </p>
                <p>
                  {lang === 'gu'
                    ? '1. બ્રાઉઝરમાં ઉપર જમણી બાજુ મેનુ (⋮) અથવા એડ્રેસ બારમાં Install આઇકોન ખોલો.'
                    : '1. Open browser menu (⋮) or click the Install icon in the address bar.'}
                </p>
                <p>
                  {lang === 'gu'
                    ? '2. "Install app" અથવા "Add to Home screen" પર ક્લિક કરો — તરત જ ફોનમાં એપ બની જશે!'
                    : '2. Select "Install app" or "Add to Home screen" for the native app experience.'}
                </p>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
              >
                {lang === 'gu' ? 'સમજાયું' : 'Got it'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator({ lang }: { lang: Language }) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="no-print fixed bottom-20 lg:bottom-5 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>
        {lang === 'gu'
          ? 'ઓફલાઇન મોડ — સેવ કરેલ ડેટા ઉપલબ્ધ છે'
          : 'Offline Mode — Cached content available'}
      </span>
    </div>
  );
}
