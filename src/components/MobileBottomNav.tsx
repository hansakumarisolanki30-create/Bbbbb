import { BarChart3, Bookmark, ClipboardCheck, FolderKanban, GraduationCap, Home } from 'lucide-react';
import { Language, ViewRoute } from '../types/portal';

interface MobileBottomNavProps {
  route: ViewRoute;
  onNavigate: (route: ViewRoute) => void;
  savedCount: number;
  lang: Language;
}

export function MobileBottomNav({
  route,
  onNavigate,
  savedCount,
  lang,
}: MobileBottomNavProps) {
  const items: { id: ViewRoute; label: string; icon: typeof Home }[] = [
    { id: 'home', label: lang === 'gu' ? 'હોમ' : 'Feed', icon: Home },
    { id: 'board', label: lang === 'gu' ? '6–12' : '6–12', icon: GraduationCap },
    { id: 'competitive', label: lang === 'gu' ? 'પરીક્ષા' : 'Exams', icon: FolderKanban },
    { id: 'rank', label: lang === 'gu' ? 'રેંક' : 'Rank', icon: BarChart3 },
    { id: 'quiz', label: lang === 'gu' ? 'ક્વિઝ' : 'Quiz', icon: ClipboardCheck },
    { id: 'saved', label: lang === 'gu' ? `સેવ(${savedCount})` : `(${savedCount})`, icon: Bookmark },
  ];

  return (
    <nav
      aria-label="Mobile app navigation"
      className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200/90 shadow-lg"
    >
      <div className="grid grid-cols-6 h-16 max-w-lg mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const active = route === item.id || (route === 'article' && item.id === 'home');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors cursor-pointer ${
                active ? 'text-[#0F766E]' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-[68px]">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
