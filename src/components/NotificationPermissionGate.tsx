import { Bell, BellRing, Check, Download, Share, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types/portal';
import {
  getNotificationPermission,
  isIOSDevice,
  isStandalonePWA,
  NotificationPermissionState,
  requestNotificationPermission,
  showMobileNotification,
} from '../utils/mobileNotifications';

const CHOICE_KEY = 'bgp_notif_prompt_choice_v1';

type StoredPromptChoice = 'allowed' | 'declined' | null;

function readPromptChoice(): StoredPromptChoice {
  try {
    const val = window.localStorage.getItem(CHOICE_KEY);
    return val === 'allowed' || val === 'declined' ? val : null;
  } catch {
    return null;
  }
}

function savePromptChoice(choice: 'allowed' | 'declined'): void {
  try {
    window.localStorage.setItem(CHOICE_KEY, choice);
  } catch {
    // Ignore storage errors
  }
}

interface NotificationPermissionGateProps {
  lang: Language;
  onPermissionChange?: (state: NotificationPermissionState) => void;
}

export function NotificationPermissionGate({
  lang,
  onPermissionChange,
}: NotificationPermissionGateProps) {
  const [permission, setPermission] = useState<NotificationPermissionState>(() =>
    getNotificationPermission(),
  );
  const [choice, setChoice] = useState<StoredPromptChoice>(() => readPromptChoice());
  const [requesting, setRequesting] = useState(false);

  const isIOS = isIOSDevice();
  const isStandalone = isStandalonePWA();
  const { isInstallable, install } = usePWAInstall();

  useEffect(() => {
    onPermissionChange?.(permission);
  }, [permission, onPermissionChange]);

  // Re-check permission silently if user toggles it from browser settings
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        const current = getNotificationPermission();
        setPermission(current);
        if (current === 'granted') {
          savePromptChoice('allowed');
          setChoice('allowed');
        }
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Optional prompt: only show once when the site opens if permission is still 'default'
  // (or iOS Safari not installed yet) and user hasn't already chosen Allow or Don't Allow.
  const canPrompt =
    permission === 'default' || (permission === 'unsupported' && isIOS && !isStandalone);
  const visible = canPrompt && choice === null;

  if (!visible) {
    return null;
  }

  const handleAllow = async () => {
    if (permission === 'unsupported' && isIOS && !isStandalone) {
      savePromptChoice('declined');
      setChoice('declined');
      return;
    }

    setRequesting(true);
    try {
      const next = await requestNotificationPermission();
      setPermission(next);
      onPermissionChange?.(next);
      if (next === 'granted') {
        savePromptChoice('allowed');
        setChoice('allowed');
        await showMobileNotification({
          title:
            lang === 'gu'
              ? 'BharatGyanPath નોટિફિકેશન ચાલુ!'
              : 'BharatGyanPath Alerts Enabled!',
          body:
            lang === 'gu'
              ? 'હવે દૈનિક કરંટ અફેર્સ અને નવા અપડેટ્સ તમારા મોબાઈલમાં ઉપર દેખાશે.'
              : 'Daily current affairs and new updates will now appear in your notification bar.',
          tag: 'bgp-welcome-notification',
          url: '/',
        });
      } else {
        savePromptChoice('declined');
        setChoice('declined');
      }
    } finally {
      setRequesting(false);
    }
  };

  const handleDontAllow = () => {
    savePromptChoice('declined');
    setChoice('declined');
  };

  const gu = lang === 'gu';

  return (
    <div
      role="region"
      aria-label={gu ? 'નોટિફિકેશન વિકલ્પ' : 'Notification preference'}
      className="no-print fixed top-20 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-1.5rem)] max-w-md rounded-2xl bg-white/98 backdrop-blur-md border border-teal-200/90 shadow-2xl shadow-slate-900/15 p-4"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 text-[#0F766E]">
          {requesting ? (
            <BellRing className="w-5 h-5 animate-bounce" />
          ) : (
            <Bell className="w-5 h-5" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
              {gu
                ? 'નોટિફિકેશન ચાલુ કરવા માંગો છો?'
                : 'Enable Notifications?'}
            </h3>
            <button
              type="button"
              onClick={handleDontAllow}
              aria-label={gu ? 'બંધ કરો' : 'Dismiss'}
              className="p-0.5 -mr-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-stone-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {permission === 'unsupported' && isIOS && !isStandalone ? (
            <p className="text-xs text-slate-600 leading-relaxed mt-1 flex items-start gap-1.5">
              <Share className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#0F766E]" />
              <span>
                {gu
                  ? 'iPhone માં નોટિફિકેશન મેળવવા Safari ના Share બટનથી “Add to Home Screen” કરો.'
                  : 'On iPhone, tap Share → “Add to Home Screen” to receive mobile alerts.'}
              </span>
            </p>
          ) : (
            <p className="text-xs text-slate-600 leading-relaxed mt-1">
              {gu
                ? 'દૈનિક કરંટ અફેર્સ, GCERT અપડેટ્સ અને નવી પરીક્ષા નોટિસ તમારા મોબાઈલમાં ઉપર મેળવવા Allow પસંદ કરો.'
                : 'Allow to receive daily current affairs, GCERT updates, and exam alerts at the top of your screen.'}
            </p>
          )}

          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={handleDontAllow}
              className="flex-1 px-3 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              {gu ? "Don't Allow / ના" : "Don't Allow"}
            </button>

            {permission === 'unsupported' && isIOS && !isStandalone ? (
              isInstallable ? (
                <button
                  type="button"
                  onClick={() => void install()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{gu ? 'Install App' : 'Install App'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleDontAllow}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold transition-colors cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{gu ? 'ઠીક છે' : 'Got it'}</span>
                </button>
              )
            ) : (
              <button
                type="button"
                disabled={requesting}
                onClick={() => void handleAllow()}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-70"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>
                  {requesting
                    ? gu
                      ? 'રાહ જુઓ...'
                      : 'Asking...'
                    : gu
                      ? 'Allow / હા'
                      : 'Allow'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
