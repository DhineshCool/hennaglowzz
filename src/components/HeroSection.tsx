import { ArrowRight, Leaf, Sparkles, Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { PageId } from '../types';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 px-4 sm:px-6"
    >
      {/* Ambient Botanical Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-emeraldBot/25 dark:bg-emeraldBot/35 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-gold/15 dark:bg-amberGold/15 blur-[90px]"
      />

      {/* Rotating Subtle Mandala Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 w-[26rem] h-[26rem] opacity-[0.06] dark:opacity-[0.08] animate-slow-spin text-emeraldBot dark:text-amberGold"
      >
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="100" cy="100" r="92" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="72" />
          <circle cx="100" cy="100" r="46" strokeDasharray="2 3" />
          <path d="M100 8 L116 54 L164 36 L146 84 L192 100 L146 116 L164 164 L116 146 L100 192 L84 146 L36 164 L54 116 L8 100 L54 84 L36 36 L84 54 Z" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full theme-surface border theme-border text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>
              Bookings open for {SITE_CONFIG.bookingYear} •{' '}
              <strong className="theme-accent-text">Limited Bridal Slots Available</strong>
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] theme-text">
            Bridal &amp; Festive Mehndi Artistry by{' '}
            <span className="italic theme-accent-text">{SITE_CONFIG.artistName}</span>.
          </h1>

          <p className="text-sm sm:text-base theme-muted max-w-xl leading-relaxed">
            Welcome to <strong className="theme-text">{SITE_CONFIG.brandName}</strong>. Every
            custom bridal story, temple dome, delicate lotus, and festive vine is hand-piped using
            your choice of natural or synthetic henna cones—tailored to your event timing and
            desired stain depth.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full theme-accent-bg text-sm font-semibold transition-all shadow-lg"
            >
              <span>Check Date &amp; Get Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('lookbook')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full theme-card text-sm font-semibold theme-text hover:border-amberGold/60 transition-all"
            >
              <Sparkles className="w-4 h-4 theme-gold-text" />
              <span>Explore Lookbook</span>
            </button>
          </div>

          {/* Trust Highlights */}
          <div className="grid grid-cols-3 gap-4 pt-5 border-t theme-border max-w-lg">
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold theme-text">450+</div>
              <div className="text-[11px] theme-muted mt-0.5">Brides Adorned</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold theme-text">2 Types</div>
              <div className="text-[11px] theme-muted mt-0.5">Natural &amp; Synthetic Cones</div>
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl font-semibold theme-text">48hr</div>
              <div className="text-[11px] theme-muted mt-0.5">Deep Maroon Peak</div>
            </div>
          </div>
        </div>

        {/* Right Editorial Real-Photo Showcase */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl theme-card p-3.5 sm:p-4 shadow-2xl">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-mossDark">
              <img
                src={SITE_CONFIG.heroImage}
                alt="Peak deep mahogany bridal henna stain on both hands paired with red silk saree and gold bangles"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mossDark/85 via-mossDark/15 to-transparent" />

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 text-[#F5F7F2]">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-amberGold font-semibold">
                  <Sparkles className="w-3 h-3" />
                  Peak 48-Hour Deep Stain
                </span>
                <p className="font-serif text-2xl italic leading-tight mt-1">
                  “Crafted with natural &amp; synthetic cone options”
                </p>
              </div>
            </div>

            {/* Secondary Floating Botanical Inset */}
            <div className="hidden sm:flex absolute -left-8 top-10 w-24 h-24 rounded-2xl overflow-hidden border-2 border-amberGold/55 shadow-2xl bg-mossDark ring-4 ring-mossDark/40">
              <img
                src={SITE_CONFIG.heroInsetImage}
                alt="Fresh minimalist henna photographed against green banana leaves"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Footer Badge Strip */}
            <div className="mt-3.5 flex items-center justify-between px-1.5">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Leaf className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold theme-text">Natural &amp; Synthetic Cones</div>
                  <div className="text-[11px] theme-muted">Matched to your timeline &amp; event</div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold theme-accent-text">
                <Star className="w-3.5 h-3.5 fill-current" />
                4.9 (180+)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
