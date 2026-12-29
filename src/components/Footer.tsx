import { Instagram, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="py-12 pb-28 md:pb-12 px-4 sm:px-6 text-center text-xs theme-muted theme-surface border-t theme-border">
      <div className="max-w-4xl mx-auto space-y-3">
        <img
          src={SITE_CONFIG.logoCircle}
          alt={`${SITE_CONFIG.brandName} — Art by ${SITE_CONFIG.artistName}`}
          className="w-24 h-24 rounded-full mx-auto mb-3 ring-2 ring-amberGold/40 shadow-xl object-cover"
        />
        <div className="font-serif text-2xl font-semibold theme-text">
          {SITE_CONFIG.brandName} • Handcrafted Mehndi by {SITE_CONFIG.artistName}
        </div>
        <p>Natural &amp; Synthetic Henna Cones • Bridal, Arabic, Minimalist &amp; Festive Artistry</p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full theme-card hover:border-amberGold/50 transition-colors font-semibold theme-text"
          >
            <Instagram className="w-3.5 h-3.5 theme-accent-text" />
            <span>{SITE_CONFIG.instagramHandle}</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('book')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full theme-card hover:border-amberGold/50 transition-colors font-semibold theme-text"
          >
            <MessageCircle className="w-3.5 h-3.5 theme-accent-text" />
            <span>WhatsApp {SITE_CONFIG.artistName}</span>
          </button>
        </div>

        <p className="pt-4 opacity-70">
          © {SITE_CONFIG.bookingYear} {SITE_CONFIG.brandName} by {SITE_CONFIG.artistName}. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
