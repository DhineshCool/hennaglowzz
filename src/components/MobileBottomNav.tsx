import { Calendar, Heart, Home, LayoutGrid, Leaf } from 'lucide-react';
import type { PageId } from '../types';

interface MobileBottomNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  savedCount: number;
  onOpenMoodboard: () => void;
}

export function MobileBottomNav({
  activePage,
  onNavigate,
  savedCount,
  onOpenMoodboard,
}: MobileBottomNavProps) {
  const itemClass = (page: PageId) =>
    `flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
      activePage === page
        ? 'theme-accent-text bg-emeraldBot/10 dark:bg-amberGold/10'
        : 'theme-muted hover:text-emeraldBot dark:hover:text-amberGold'
    }`;

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 theme-glass border-t px-1.5 py-1.5 flex items-center justify-around"
    >
      <button
        type="button"
        onClick={() => onNavigate('home')}
        aria-current={activePage === 'home' ? 'page' : undefined}
        className={itemClass('home')}
      >
        <Home className="w-5 h-5" />
        <span>Home</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('lookbook')}
        aria-current={activePage === 'lookbook' ? 'page' : undefined}
        className={itemClass('lookbook')}
      >
        <LayoutGrid className="w-5 h-5" />
        <span>Lookbook</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('cones')}
        aria-current={activePage === 'cones' ? 'page' : undefined}
        className={itemClass('cones')}
      >
        <Leaf className="w-5 h-5" />
        <span>Cones</span>
      </button>

      <button
        type="button"
        onClick={onOpenMoodboard}
        className="relative flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl text-[10px] font-semibold theme-muted hover:text-emeraldBot dark:hover:text-amberGold transition-colors"
      >
        <Heart className="w-5 h-5 theme-accent-text fill-current" />
        <span>Saved</span>
        <span className="absolute top-0 right-0.5 min-w-[16px] h-[16px] px-1 rounded-full theme-accent-bg text-[9px] font-bold flex items-center justify-center">
          {savedCount}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('book')}
        aria-current={activePage === 'book' ? 'page' : undefined}
        className={itemClass('book')}
      >
        <Calendar className="w-5 h-5" />
        <span>Book</span>
      </button>
    </nav>
  );
}
