import { ArrowRight, Calendar, LayoutGrid, Leaf } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { PageId } from '../types';

interface HomeHighlightsProps {
  onNavigate: (page: PageId) => void;
}

const HIGHLIGHTS: {
  page: PageId;
  icon: typeof LayoutGrid;
  eyebrow: string;
  title: string;
  desc: string;
  image: string;
  cta: string;
}[] = [
  {
    page: 'lookbook',
    icon: LayoutGrid,
    eyebrow: '12 Real Designs',
    title: 'Explore Lookbook',
    desc: 'Bridal, Arabic, minimalist & custom stories. Tap to shortlist designs.',
    image: '/images/henna-01.jpg',
    cta: 'View Photos',
  },
  {
    page: 'cones',
    icon: Leaf,
    eyebrow: 'Hand-Rolled',
    title: 'Our Organic Cones',
    desc: 'Order our signature cones & read the 48-hour aftercare guide.',
    image: SITE_CONFIG.organicConesFan,
    cta: 'See Cones',
  },
  {
    page: 'book',
    icon: Calendar,
    eyebrow: 'Custom Quote',
    title: 'Book with Angelin',
    desc: 'Pick your package, cone type, and send directly on WhatsApp.',
    image: '/images/henna-08.jpg',
    cta: 'Check Date',
  },
];

export function HomeHighlights({ onNavigate }: HomeHighlightsProps) {
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 theme-surface border-y theme-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] theme-accent-text font-semibold">
              Quick Navigation
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold theme-text mt-0.5">
              Jump Straight to What You Need
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="theme-card rounded-2xl overflow-hidden text-left group hover:border-amberGold/55 transition-all flex sm:flex-col shadow-sm"
              >
                <div className="w-28 sm:w-full sm:aspect-[16/10] shrink-0 bg-mossDark overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex flex-col justify-between flex-1 gap-2">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] theme-accent-text font-semibold">
                      <Icon className="w-3 h-3" />
                      <span>{item.eyebrow}</span>
                    </div>
                    <div className="font-serif text-xl font-semibold theme-text leading-tight mt-0.5">
                      {item.title}
                    </div>
                    <p className="text-xs theme-muted mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold theme-gold-text pt-1">
                    <span>{item.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
