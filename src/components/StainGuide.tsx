import { useMemo, useState } from 'react';
import { STAIN_STAGE_PHOTOS } from '../data/hennaData';

function lerpColor(hexA: string, hexB: string, t: number): string {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * t);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * t);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

export function StainGuide() {
  const [hours, setHours] = useState(0);

  const stage = useMemo(() => {
    const color =
      hours <= 24
        ? lerpColor('#2B261B', '#D96B27', hours / 24)
        : lerpColor('#D96B27', '#5C1A12', (hours - 24) / 24);

    if (hours < 10) {
      return {
        color,
        tag: 'Stage 1 • Fresh Olive Paste',
        title: 'Fresh Henna Paste (0–6 hrs)',
        desc: 'Hand-mixed olive-green natural henna paste sits raised on the skin, releasing dye into the top layer of your epidermis. Keep it warm and sealed with lemon-sugar.',
        photoIdx: 0,
      };
    }
    if (hours < 32) {
      return {
        color,
        tag: 'Stage 2 • Early Oxidation',
        title: 'Bright Terracotta Orange (12–24 hrs)',
        desc: 'Right after gently scraping off the dried flakes, natural henna looks bright orange before deepening into dark maroon over the next day.',
        photoIdx: 1,
      };
    }
    return {
      color,
      tag: 'Stage 3 • Peak Bridal Maturity',
      title: 'Peak Deep Maroon Stain (48 hrs)',
      desc: 'After 48 hours of oxygen exposure and body warmth, the stain matures into a rich mahogany-espresso tone that lasts 10–14 days with gentle moisturization.',
      photoIdx: 2,
    };
  }, [hours]);

  return (
    <section id="stain-guide" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.22em] theme-accent-text font-semibold">
            Natural Oxidation Science
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1 theme-text">
            48-Hour Natural Cone Stain Guide
          </h2>
          <p className="text-sm theme-muted mt-2">
            Using our natural henna cones? Watch the stain shift from fresh olive paste to warm
            terracotta and peak deep mahogany over 48 hours. Short on time? Ask Angelin about
            instant synthetic cone options for faster, same-day color.
          </p>
        </div>

        <div className="theme-card rounded-3xl p-6 sm:p-8 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Interactive Lotus Motif Swatch */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[270px] aspect-square rounded-2xl bg-[#E5C2A3] flex items-center justify-center p-6 shadow-inner overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-black/15 via-transparent to-white/25 pointer-events-none" />
              <svg
                className="w-44 h-44 transition-colors duration-150"
                style={{ color: stage.color }}
                viewBox="0 0 200 200"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="76" strokeDasharray="4 4" />
                <circle cx="100" cy="100" r="56" />
                <path
                  d="M100 24 C118 52 118 76 100 96 C82 76 82 52 100 24 Z"
                  fill="currentColor"
                  fillOpacity="0.2"
                />
                <path
                  d="M100 176 C118 148 118 124 100 104 C82 124 82 148 100 176 Z"
                  fill="currentColor"
                  fillOpacity="0.2"
                />
                <path
                  d="M24 100 C52 82 76 82 96 100 C76 118 52 118 24 100 Z"
                  fill="currentColor"
                  fillOpacity="0.2"
                />
                <path
                  d="M176 100 C148 82 124 82 104 100 C124 118 148 118 176 100 Z"
                  fill="currentColor"
                  fillOpacity="0.2"
                />
                <circle cx="100" cy="100" r="22" fill="currentColor" fillOpacity="0.26" />
                <circle cx="100" cy="100" r="7" fill="currentColor" />
              </svg>

              <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-mossDark/85 text-[#F2F5EF] text-xs font-semibold backdrop-blur-sm">
                {hours} Hours
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="md:col-span-7 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emeraldBot/15 dark:bg-amberGold/15 theme-accent-text">
                {stage.tag}
              </span>
              <span
                className="w-6 h-6 rounded-full border-2 border-white/80 shadow"
                style={{ backgroundColor: stage.color }}
                aria-hidden="true"
              />
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold theme-text">
              {stage.title}
            </h3>
            <p className="text-sm theme-muted leading-relaxed">{stage.desc}</p>

            <div className="pt-2">
              <label
                htmlFor="stain-range"
                className="block text-xs font-semibold uppercase tracking-wider theme-muted mb-3"
              >
                Drag to Scrub Oxidation Time (0h → 48h)
              </label>
              <input
                id="stain-range"
                type="range"
                min={0}
                max={48}
                step={1}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="henna-slider"
              />
              <div className="flex justify-between text-[11px] font-medium theme-muted mt-2">
                <button
                  type="button"
                  onClick={() => setHours(0)}
                  className="hover:text-emeraldBot dark:hover:text-amberGold transition-colors"
                >
                  0h Fresh Paste
                </button>
                <button
                  type="button"
                  onClick={() => setHours(24)}
                  className="hover:text-emeraldBot dark:hover:text-amberGold transition-colors"
                >
                  24h Terracotta
                </button>
                <button
                  type="button"
                  onClick={() => setHours(48)}
                  className="hover:text-emeraldBot dark:hover:text-amberGold transition-colors"
                >
                  48h Peak Maroon
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Real HennaGlowzz Stain Photo Progression Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {STAIN_STAGE_PHOTOS.map((item, idx) => {
            const isActive = stage.photoIdx === idx;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setHours(item.hour)}
                className={`text-left rounded-2xl overflow-hidden theme-card transition-all group ${
                  isActive
                    ? 'ring-2 ring-emeraldBot dark:ring-amberGold shadow-md'
                    : 'opacity-80 hover:opacity-100'
                }`}
              >
                <div className="aspect-[16/10] bg-mossDark overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-mossDark/80 backdrop-blur-sm text-[11px] font-semibold text-amberGold">
                    {item.label}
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
