import {
  Bell,
  Bookmark,
  ClipboardCheck,
  Crown,
  ExternalLink,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  LogIn,
  Menu,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AdminAnnouncement, Language, StudentProfile, StudioDropdownOptions, ViewRoute } from '../types/portal';
import { getAttachmentOpenUrl } from '../utils/attachmentUtils';
import { getActiveMainFolders } from '../utils/entitlementUtils';
import { BrandMark, BrandWordmark } from './BrandLogo';
import { ContentThumbnailCard } from './ContentThumbnailCard';
import { PWAInstallButton } from './PWAInstallBanner';

interface HeaderProps {
  route: ViewRoute;
  onNavigate: (route: ViewRoute) => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  savedCount: number;
  profile: StudentProfile | null;
  isAdmin?: boolean;
  announcements?: AdminAnnouncement[];
  unreadCount?: number;
  onMarkNotificationsRead?: () => void;
  notificationPermission?: NotificationPermission | 'unsupported';
  onTestMobileNotification?: () => void;
  onOpenSignIn: () => void;
  onOpenAdmin?: () => void;
  studioOptions?: StudioDropdownOptions;
}

export function Header({
  route,
  onNavigate,
  lang,
  onChangeLang,
  savedCount,
  profile,
  isAdmin = false,
  announcements = [],
  unreadCount = 0,
  onMarkNotificationsRead,
  notificationPermission,
  onTestMobileNotification,
  onOpenSignIn,
  onOpenAdmin,
  studioOptions,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const bellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!bellOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) {
        setBellOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [bellOpen]);

  const deletedMainIds = new Set(studioOptions?.deletedMainFolderIds ?? []);
  const customMainFolders = getActiveMainFolders(studioOptions).filter(
    (f) => f.id !== 'current_affairs' && f.id !== 'gcert_6_12' && f.id !== 'competitive_exams',
  );

  const navItems: { id: ViewRoute; label: string; icon: typeof Home }[] = [
    ...(!deletedMainIds.has('current_affairs')
      ? [{ id: 'home' as ViewRoute, label: lang === 'gu' ? 'હોમ' : 'Home', icon: Home }]
      : []),
    ...(!deletedMainIds.has('gcert_6_12')
      ? [{ id: 'board' as ViewRoute, label: lang === 'gu' ? '6–12' : '6–12', icon: GraduationCap }]
      : []),
    ...(!deletedMainIds.has('competitive_exams')
      ? [{ id: 'competitive' as ViewRoute, label: lang === 'gu' ? 'પરીક્ષા' : 'Exams', icon: FolderKanban }]
      : []),
    { id: 'quiz', label: lang === 'gu' ? 'ક્વિઝ' : 'Quiz', icon: ClipboardCheck },
    { id: 'notes', label: lang === 'gu' ? 'PDF' : 'Notes', icon: FileText },
    { id: 'plans', label: lang === 'gu' ? 'પ્લાન' : 'Plans', icon: Crown },
    { id: 'saved', label: lang === 'gu' ? `સેવ(${savedCount})` : `(${savedCount})`, icon: Bookmark },
  ];

  const handleNav = (id: ViewRoute) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-stone-200/90 shadow-[0_1px_0_rgba(28,25,23,0.03)]">
      {/* Subtle BharatGyanPath signature accent ribbon */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-gradient-to-r from-[#F59E0B] via-[#0F766E] to-[#2DD4BF]"
      />
      <div className="max-w-[1380px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-3 lg:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('landing')}
          aria-label="BharatGyanPath — welcome"
          className="group flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-xl py-1"
        >
          <BrandMark
            size={36}
            className="drop-shadow-xs transition-transform duration-200 group-hover:scale-[1.04]"
          />
          <BrandWordmark size="md" />
        </button>

        {/* Zone 2: Center Segmented Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 bg-stone-100/90 border border-stone-200/80 rounded-full p-1"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = route === item.id || (route === 'article' && item.id === 'home');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-teal-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
          {customMainFolders.slice(0, 2).map((fld) => (
            <button
              key={fld.id}
              type="button"
              onClick={() => handleNav('competitive')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{fld.name[lang]}</span>
            </button>
          ))}
        </nav>

        {/* Zone 3: App Install, Language Switch & Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:block">
            <PWAInstallButton lang={lang} />
          </div>

          <div
            role="radiogroup"
            aria-label="Content language"
            className="inline-flex items-center bg-stone-100 border border-stone-200/90 rounded-full p-0.5"
          >
            <button
              type="button"
              role="radio"
              aria-checked={lang === 'gu'}
              onClick={() => onChangeLang('gu')}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'gu'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ગુજ
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={lang === 'en'}
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>

          {/* Live Admin Notification Bell */}
          <div ref={bellRef} className="relative">
            <button
              type="button"
              aria-label={lang === 'gu' ? 'નોટિફિકેશન જુઓ' : 'View notifications'}
              aria-expanded={bellOpen}
              onClick={() => {
                const next = !bellOpen;
                setBellOpen(next);
                if (next && unreadCount > 0) {
                  onMarkNotificationsRead?.();
                }
              }}
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200/80 border border-stone-200/90 text-slate-700 cursor-pointer transition-colors"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center shadow-xs">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {bellOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl border border-stone-200 shadow-2xl overflow-hidden z-50">
                <div className="px-4 py-2.5 bg-[#FAF8F4] border-b border-stone-200 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-900">
                    {lang === 'gu' ? 'એડમિન નોટિફિકેશન' : 'Notifications'}
                  </span>
                  <span className="text-[11px] font-semibold text-[#0F766E]">
                    {announcements.length}
                  </span>
                </div>
                {onTestMobileNotification && (
                  <div className="px-4 py-2 bg-teal-50/70 border-b border-stone-200/80 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-teal-900 truncate">
                      {notificationPermission === 'granted'
                        ? lang === 'gu'
                          ? 'મોબાઈલ એલર્ટ: ચાલુ'
                          : 'Mobile Alerts: ON'
                        : lang === 'gu'
                          ? 'મોબાઈલ એલર્ટ: બંધ'
                          : 'Mobile Alerts: OFF'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onTestMobileNotification()}
                      className="px-2.5 py-1 rounded-lg bg-[#0F766E] hover:bg-[#0D5F59] text-white text-[10px] font-bold shrink-0 cursor-pointer transition-colors"
                    >
                      {notificationPermission === 'granted'
                        ? lang === 'gu'
                          ? 'ટેસ્ટ મોકલો'
                          : 'Send Test'
                        : lang === 'gu'
                          ? 'Allow કરો'
                          : 'Enable'}
                    </button>
                  </div>
                )}
                <div className="max-h-72 overflow-y-auto divide-y divide-stone-100">
                  {announcements.length === 0 ? (
                    <p className="px-4 py-6 text-center text-xs text-slate-500">
                      {lang === 'gu'
                        ? 'હાલ કોઈ નવું નોટિફિકેશન નથી.'
                        : 'No announcements right now.'}
                    </p>
                  ) : (
                    announcements.map((item) => (
                      <div key={item.id} className="px-4 py-3 space-y-2 text-xs">
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-extrabold text-slate-900 leading-snug">
                            {item.title}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase shrink-0 ${
                              item.kind === 'urgent'
                                ? 'bg-rose-100 text-rose-800'
                                : item.kind === 'offer'
                                  ? 'bg-amber-100 text-amber-900'
                                  : item.kind === 'update'
                                    ? 'bg-teal-100 text-teal-900'
                                    : 'bg-sky-100 text-sky-900'
                            }`}
                          >
                            {item.kind}
                          </span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          {item.thumbnailUrl && (
                            <ContentThumbnailCard
                              thumbnail={{
                                id: `bell_${item.id}`,
                                kind: item.thumbnailKind || 'image',
                                url: item.thumbnailUrl,
                                title: item.thumbnailLabel || item.title,
                              }}
                              lang={lang}
                              size="sm"
                              clickable
                            />
                          )}
                          <p className="text-[11px] text-slate-600 leading-relaxed whitespace-pre-line flex-1 min-w-0">
                            {item.message}
                          </p>
                        </div>
                        {item.attachments && item.attachments.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {item.attachments.map((att) => (
                              <a
                                key={att.id}
                                href={getAttachmentOpenUrl(att)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#0F766E] text-[10px] font-bold"
                              >
                                <ExternalLink className="w-2.5 h-2.5" />
                                <span className="truncate max-w-[160px]">
                                  {att.title || att.kind.toUpperCase()}
                                </span>
                              </a>
                            ))}
                          </div>
                        )}
                        {item.createdAt && (
                          <p className="text-[10px] text-slate-400">
                            {new Date(item.createdAt).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {isAdmin && onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#0F766E] hover:bg-[#0D5F59] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{lang === 'gu' ? 'એડમિન' : 'Admin'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSignIn}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {profile ? (
              <>
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span className="max-w-[110px] truncate">{profile.name}</span>
              </>
            ) : (
              <>
                <LogIn className="w-3.5 h-3.5" />
                <span>{lang === 'gu' ? 'સાઇન અપ' : 'Sign up'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-stone-200 text-slate-700 hover:bg-[#FAF9F6] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-teal-50 border-teal-200 text-teal-700'
                      : 'bg-[#FAF9F6] border-stone-200/70 text-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSignIn();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 text-white cursor-pointer"
            >
              <LogIn className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {profile ? profile.name : lang === 'gu' ? 'સાઇન અપ / ઇન' : 'Sign up / in'}
              </span>
            </button>
            {isAdmin && onOpenAdmin && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold bg-[#0F766E] text-white cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span className="truncate">{lang === 'gu' ? 'એડમિન પોર્ટલ' : 'Admin Portal'}</span>
              </button>
            )}
          </div>
          <PWAInstallButton lang={lang} compact />
        </div>
      )}
    </header>
  );
}
