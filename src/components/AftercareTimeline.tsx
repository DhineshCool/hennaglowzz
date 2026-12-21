import { useState } from 'react';
import { AFTERCARE_STEPS } from '../data/hennaData';

export function AftercareTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const step = AFTERCARE_STEPS[activeIndex];

  return (
    <section
      id="aftercare"
      className="py-16 sm:py-20 px-4 sm:px-6 theme-surface border-t theme-border"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] theme-accent-text font-semibold">
              Client Care Guide
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1 theme-text">
              48-Hour Henna Aftercare Timeline
            </h2>
          </div>
          <span className="text-xs theme-muted">
            Link this section directly via QR code on bridal care cards
          </span>
        </div>

        {/* Step Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {AFTERCARE_STEPS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.badge}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`p-3.5 rounded-2xl text-left transition-all ${
                  active
                    ? 'theme-accent-bg shadow-md'
                    : 'theme-card theme-muted hover:border-amberGold/50'
                }`}
              >
                <div className="text-[11px] font-semibold opacity-80">{item.badge}</div>
                <div className="font-serif text-lg font-semibold leading-tight mt-0.5">
                  {item.title.split('&')[0].trim()}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Card */}
        <div className="theme-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-6 shadow-sm">
          <div className="w-14 h-14 rounded-2xl theme-surface flex items-center justify-center text-3xl shrink-0 border theme-border">
            {step.icon}
          </div>
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider theme-accent-text">
              {step.badge}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold theme-text">
              {step.title}
            </h3>
            <p className="text-sm theme-muted leading-relaxed">{step.body}</p>
            <div className="pt-2 text-xs font-medium theme-gold-text">
              Pro Tip: {step.tip}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
