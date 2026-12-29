import { ArrowRight, Heart, Moon, Sun } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId, anchorId?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  savedCount: number;
  onOpenMoodboard: () => void;
}

const NAV_LINKS: { page: PageId; label: string; anchorId?: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'lookbook', label: 'Lookbook' },
  { page: 'cones', label: 'Cones' },
  { page: 'home', label: 'Reviews', anchorId: 'reviews' },
  { page: 'cones', label: 'Aftercare', anchorId: 'aftercare' },
];

export function Navbar({
  activePage,
  onNavigate,
  isDark,
  onToggleTheme,
  savedCount,
  onOpenMoodboard,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 theme-glass border-b">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 group shrink-0 text-left"
        >
          <img
            src={SITE_CONFIG.logoCircle}
            alt={`${SITE_CONFIG.brandName} by ${SITE_CONFIG.artistName} logo`}
            className="w-11 h-11 rounded-full object-cover ring-1 ring-amberGold/40 shadow-md transition-transform group-hover:scale-105"
          />
          <div>
            <div className="font-serif text-xl sm:text-2xl font-semibold tracking-tight leading-none theme-text">
              {SITE_CONFIG.brandName}
            </div>
            <div className="text-[10px] uppercase tracking-[0.22em] theme-muted mt-0.5">
              by {SITE_CONFIG.artistName}
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {NAV_LINKS.map((link) => {
            const isPrimaryActive = !link.anchorId && activePage === link.page;
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => onNavigate(link.page, link.anchorId)}
                className={`transition-colors ${
                  isPrimaryActive
                    ? 'theme-accent-text font-semibold'
                    : 'theme-muted hover:text-emeraldBot dark:hover:text-amberGold'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-9 h-9 rounded-full theme-surface border theme-border flex items-center justify-center theme-text hover:border-amberGold/60 transition-colors"
            aria-label={isDark ? 'Switch to light botanical mode' : 'Switch to dark forest mode'}
            title={isDark ? 'Light Mode' : 'Dark Forest Mode'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amberGold" /> : <Moon className="w-4 h-4 text-emeraldBot" />}
          </button>

          <button
            type="button"
            onClick={onOpenMoodboard}
            className="relative flex items-center gap-1.5 px-3 py-2 rounded-full theme-surface border theme-border hover:border-amberGold/60 transition-all text-xs font-semibold theme-text"
            aria-label="Open saved moodboard"
          >
            <Heart className="w-4 h-4 theme-accent-text fill-current" />
            <span className="hidden sm:inline">Saved</span>
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full theme-accent-bg text-[10px] font-bold">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('book')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full theme-accent-bg text-xs font-semibold tracking-wide transition-all shadow-sm"
          >
            <span>Inquire Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
