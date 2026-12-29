import { useState } from 'react';
import { Expand, Heart, MessageCircle, Sparkles, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { DESIGNS, DESIGN_CATEGORIES } from '../data/hennaData';
import type { DesignCategory, HennaDesign, PageId } from '../types';

interface LookbookGalleryProps {
  savedIds: Set<string>;
  onToggleSave: (design: HennaDesign) => void;
  onNavigate: (page: PageId) => void;
}

export function LookbookGallery({ savedIds, onToggleSave, onNavigate }: LookbookGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<DesignCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<HennaDesign | null>(null);

  const filtered =
    activeCategory === 'All'
      ? DESIGNS
      : DESIGNS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-16 sm:py-20 px-4 sm:px-6 theme-surface border-y theme-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] theme-accent-text font-semibold">
              Curated Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1 theme-text">
              Save Designs to Your Moodboard
            </h2>
            <p className="text-sm theme-muted mt-1.5 max-w-xl">
              Real bridal, Arabic, minimalist, and festive artistry by Angelin. Tap the heart to
              shortlist patterns and auto-attach their codes to your WhatsApp inquiry.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter designs by style">
            {DESIGN_CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isActive
                      ? 'theme-accent-bg shadow-sm'
                      : 'theme-card theme-muted hover:border-amberGold/50 hover:text-emeraldBot dark:hover:text-amberGold'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Photo Grid — 2 columns on mobile to cut scrolling in half */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {filtered.map((item) => {
            const isSaved = savedIds.has(item.id);
            return (
              <article
                key={item.id}
                className="theme-card rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                <div className="relative aspect-[4/5] bg-mossDark overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    onClick={() => setLightboxItem(item)}
                    className="w-full h-full object-cover cursor-zoom-in transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25" />

                  {/* Design Code Badge */}
                  <span className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-black/55 backdrop-blur-sm text-[9px] sm:text-[11px] font-mono text-amberGold tracking-wide border border-white/10">
                    {item.code}
                  </span>

                  {/* Action Buttons */}
                  <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      aria-label={`View full size photo of ${item.title}`}
                      className="hidden sm:flex w-9 h-9 rounded-full bg-black/55 backdrop-blur-sm text-white items-center justify-center hover:bg-black/75 transition-colors"
                    >
                      <Expand className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSave(item)}
                      aria-label={isSaved ? `Remove ${item.title} from moodboard` : `Save ${item.title} to moodboard`}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/55 backdrop-blur-sm flex items-center justify-center transition-transform active:scale-90 hover:bg-black/75"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                          isSaved ? 'text-rose-400 fill-rose-400' : 'text-white'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Category Overlay Tag */}
                  <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-mossDark/75 backdrop-blur-sm text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#F2F5EF] font-semibold">
                    {item.category}
                  </span>
                </div>

                <div className="p-3 sm:p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3 flex-1">
                  <div className="min-w-0">
                    <h3 className="font-serif text-base sm:text-xl font-semibold leading-tight theme-text">
                      {item.title}
                    </h3>
                    <p className="hidden sm:block text-xs theme-muted mt-1 leading-relaxed">
                      {item.note}
                    </p>
                    <div className="text-[10px] sm:text-[11px] font-medium theme-gold-text mt-1 sm:mt-2">
                      Est. {item.duration}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSave(item)}
                    className={`shrink-0 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border transition-colors self-start ${
                      isSaved
                        ? 'border-amberGold/50 bg-emeraldBot/15 dark:bg-amberGold/15 theme-accent-text'
                        : 'theme-surface theme-border theme-muted hover:text-emeraldBot dark:hover:text-amberGold'
                    }`}
                  >
                    {isSaved ? 'Saved ✓' : '+ Save'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Custom Design CTA Banner */}
        <div className="mt-10 theme-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-md">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] theme-accent-text font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bespoke &amp; Custom Designs</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold theme-text">
              Have Your Own Reference Photo or Idea?
            </h3>
            <p className="text-xs sm:text-sm theme-muted leading-relaxed">
              We also create fully custom designs—couple names, wedding dates, portraits, Tamil or
              personalized calligraphy, maternity themes, and designs inspired by your bridal outfit.
            </p>
          </div>
          <a
            href={
              SITE_CONFIG.whatsappNumber
                ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    `Hi ${SITE_CONFIG.artistName}! 🌿 I have a custom mehndi design idea/reference photo I'd love to discuss for ${SITE_CONFIG.brandName}.`
                  )}`
                : '#booking'
            }
            target={SITE_CONFIG.whatsappNumber ? '_blank' : undefined}
            rel={SITE_CONFIG.whatsappNumber ? 'noopener noreferrer' : undefined}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full theme-accent-bg text-sm font-semibold transition-all shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Share Reference on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div
            className="relative max-w-3xl w-full theme-card rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo preview"
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black/85"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-7 bg-mossDark max-h-[65vh] md:max-h-[82vh] flex items-center justify-center overflow-hidden">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="md:col-span-5 p-6 flex flex-col justify-between gap-6">
              <div>
                <span className="text-xs font-mono theme-accent-text font-semibold">
                  {lightboxItem.code} • {lightboxItem.category}
                </span>
                <h3 className="font-serif text-3xl font-semibold mt-1 theme-text">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm theme-muted mt-3 leading-relaxed">{lightboxItem.note}</p>
                <div className="mt-4 pt-4 border-t theme-border text-xs theme-muted space-y-1">
                  <div>
                    <strong className="theme-text">Estimated Session:</strong>{' '}
                    {lightboxItem.duration}
                  </div>
                  <div>
                    <strong className="theme-text">Pricing:</strong> Custom quote based on length
                    &amp; coverage
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => onToggleSave(lightboxItem)}
                  className="w-full py-3 rounded-full theme-accent-bg text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all"
                >
                  <Heart
                    className={`w-4 h-4 ${savedIds.has(lightboxItem.id) ? 'fill-current' : ''}`}
                  />
                  <span>
                    {savedIds.has(lightboxItem.id)
                      ? 'Saved in Moodboard'
                      : 'Save to Moodboard'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxItem(null);
                    onNavigate('book');
                  }}
                  className="w-full py-3 rounded-full theme-surface border theme-border text-sm font-semibold theme-text inline-flex items-center justify-center hover:border-amberGold/50 transition-colors"
                >
                  Inquire for This Style
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
