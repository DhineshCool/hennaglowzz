import { Calendar, Heart, Home, LayoutGrid } from 'lucide-react';

interface MobileBottomNavProps {
  savedCount: number;
  onOpenMoodboard: () => void;
}

export function MobileBottomNav({ savedCount, onOpenMoodboard }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 theme-glass border-t px-2 py-2 flex items-center justify-around"
    >
      <a
        href="#home"
        className="flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-semibold theme-muted hover:text-emeraldBot dark:hover:text-amberGold transition-colors"
      >
        <Home className="w-5 h-5" />
        <span>Home</span>
      </a>

      <a
        href="#gallery"
        className="flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-semibold theme-muted hover:text-emeraldBot dark:hover:text-amberGold transition-colors"
      >
        <LayoutGrid className="w-5 h-5" />
        <span>Lookbook</span>
      </a>

      <button
        type="button"
        onClick={onOpenMoodboard}
        className="relative flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-semibold theme-muted hover:text-emeraldBot dark:hover:text-amberGold transition-colors"
      >
        <Heart className="w-5 h-5 theme-accent-text fill-current" />
        <span>Saved</span>
        <span className="absolute -top-0.5 right-1 min-w-[16px] h-[16px] px-1 rounded-full theme-accent-bg text-[9px] font-bold flex items-center justify-center">
          {savedCount}
        </span>
      </button>

      <a
        href="#booking"
        className="flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-semibold theme-accent-text transition-colors"
      >
        <Calendar className="w-5 h-5" />
        <span>Book</span>
      </a>
    </nav>
  );
}
