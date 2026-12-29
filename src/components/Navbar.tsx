import { ArrowRight, Heart, Moon, Sun } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  savedCount: number;
  onOpenMoodboard: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#gallery', label: 'Lookbook' },
  { href: '#cones', label: 'Cones' },
  { href: '#stain-guide', label: 'Stain Proof' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#aftercare', label: 'Aftercare' },
];

export function Navbar({ isDark, onToggleTheme, savedCount, onOpenMoodboard }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 theme-glass border-b">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2.5 group shrink-0">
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
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium theme-muted">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-emeraldBot dark:hover:text-amberGold transition-colors"
            >
              {link.label}
            </a>
          ))}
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

          <a
            href="#booking"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full theme-accent-bg text-xs font-semibold tracking-wide transition-all shadow-sm"
          >
            <span>Inquire Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
