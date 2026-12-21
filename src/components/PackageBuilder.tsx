import { ArrowRight, Check, MessageCircle, Sparkles } from 'lucide-react';
import { PACKAGE_TIERS } from '../data/hennaData';
import type { ConePreference, QuoteSelection } from '../types';

const CONE_OPTIONS: { value: ConePreference; label: string; hint: string }[] = [
  { value: 'Natural Cones', label: 'Natural Cones', hint: '48h deep maroon stain' },
  { value: 'Synthetic Cones', label: 'Synthetic Cones', hint: 'Faster same-day color' },
  { value: 'Open to Either', label: 'Open to Either', hint: 'Angelin will advise' },
];

interface PackageBuilderProps {
  selection: QuoteSelection;
  onChange: (next: QuoteSelection) => void;
  onRequestQuote: () => void;
}

export function PackageBuilder({ selection, onChange, onRequestQuote }: PackageBuilderProps) {
  const handleSelectTier = (id: string, name: string) => {
    onChange({ ...selection, packageId: id, packageName: name });
  };

  return (
    <section
      id="packages"
      className="py-16 sm:py-20 px-4 sm:px-6 theme-surface border-y theme-border"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.22em] theme-accent-text font-semibold">
            Bespoke Quotes
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1 theme-text">
            Customize Your Package &amp; Inquire for Best Pricing
          </h2>
          <p className="text-sm theme-muted mt-2">
            Every design is tailored to your celebration. Pick a package and any add-ons below,
            then message Angelin directly for custom pricing and date availability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Tier Cards + Add-on Preferences */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PACKAGE_TIERS.map((tier) => {
                const active = selection.packageId === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => handleSelectTier(tier.id, tier.name)}
                    className={`text-left p-4 rounded-2xl theme-card transition-all flex flex-col justify-between ${
                      active
                        ? 'ring-2 ring-emeraldBot dark:ring-amberGold shadow-lg'
                        : 'hover:border-amberGold/50'
                    }`}
                  >
                    <div>
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wider ${
                          active ? 'theme-accent-text' : 'theme-muted'
                        }`}
                      >
                        {tier.badge}
                      </span>
                      <div className="font-serif text-xl font-semibold mt-1 theme-text">
                        {tier.name}
                      </div>
                      <p className="text-xs theme-muted mt-1.5 leading-relaxed">{tier.subtitle}</p>
                    </div>

                    <ul className="mt-4 pt-3 border-t theme-border space-y-1.5">
                      {tier.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-1.5 text-[11px] theme-muted">
                          <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 theme-accent-text" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>

            {/* Add-ons Card */}
            <div className="theme-card rounded-2xl p-5 sm:p-6 space-y-5">
              <h3 className="font-serif text-xl font-semibold theme-text">
                Cone Preference &amp; Add-Ons
              </h3>

              {/* Cone Type Selector */}
              <div>
                <div className="text-sm font-semibold theme-text mb-2">Preferred Cone Type</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {CONE_OPTIONS.map((option) => {
                    const active = selection.conePreference === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => onChange({ ...selection, conePreference: option.value })}
                        className={`px-3 py-2.5 rounded-xl border text-left transition-all ${
                          active
                            ? 'theme-accent-bg border-transparent shadow-sm'
                            : 'theme-surface theme-border theme-text hover:border-amberGold/50'
                        }`}
                      >
                        <div className="text-xs font-semibold leading-tight">{option.label}</div>
                        <div
                          className={`text-[10px] mt-0.5 ${
                            active ? 'opacity-85' : 'theme-muted'
                          }`}
                        >
                          {option.hint}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="theme-border" />

              <label className="flex items-center justify-between cursor-pointer gap-4">
                <div>
                  <div className="text-sm font-semibold theme-text">Full Bridal Feet Coverage</div>
                  <div className="text-xs theme-muted">
                    Matching ankle-length lotus, vine, or jaali foot artistry
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={selection.includeFeet}
                  onChange={(e) => onChange({ ...selection, includeFeet: e.target.checked })}
                  className="w-5 h-5 accent-emeraldBot dark:accent-amberGold rounded cursor-pointer shrink-0"
                />
              </label>

              <hr className="theme-border" />

              <div>
                <div className="flex items-center justify-between mb-2 gap-3">
                  <div>
                    <div className="text-sm font-semibold theme-text">
                      Extra Guest Hands ({selection.guestHands}{' '}
                      {selection.guestHands === 1 ? 'hand' : 'hands'})
                    </div>
                    <div className="text-xs theme-muted">
                      Indicate approximate guest count for a bundled quote
                    </div>
                  </div>
                  <span className="text-xs font-semibold theme-accent-text shrink-0">
                    {selection.guestHands > 0 ? `${selection.guestHands} selected` : 'None'}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={15}
                  value={selection.guestHands}
                  onChange={(e) => onChange({ ...selection, guestHands: Number(e.target.value) })}
                  className="guest-slider"
                />
              </div>

              <hr className="theme-border" />

              <label className="flex items-center justify-between cursor-pointer gap-4">
                <div>
                  <div className="text-sm font-semibold theme-text">Outstation Venue Travel</div>
                  <div className="text-xs theme-muted">
                    Destination weddings or venues outside the studio city
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={selection.outstationTravel}
                  onChange={(e) =>
                    onChange({ ...selection, outstationTravel: e.target.checked })
                  }
                  className="w-5 h-5 accent-emeraldBot dark:accent-amberGold rounded cursor-pointer shrink-0"
                />
              </label>
            </div>
          </div>

          {/* Right: Custom Quote Summary */}
          <div className="lg:col-span-5">
            <div className="theme-card rounded-3xl p-6 sm:p-7 shadow-xl sticky top-24">
              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] theme-accent-text font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Your Quote Summary</span>
              </div>

              <div className="font-serif text-3xl sm:text-4xl font-semibold theme-text mt-2 leading-tight">
                Custom Pricing
              </div>
              <p className="text-xs theme-muted mt-1.5 leading-relaxed">
                Inquire directly with Angelin for the best tailored pricing based on intricacy,
                length, date, and group size.
              </p>

              <div className="mt-6 space-y-2.5 text-sm border-t theme-border pt-4">
                <div className="flex justify-between gap-2">
                  <span className="theme-muted">Base Package</span>
                  <span className="font-semibold theme-text">{selection.packageName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="theme-muted">Cone Type</span>
                  <span className="font-semibold theme-text">{selection.conePreference}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="theme-muted">Bridal Feet</span>
                  <span className="font-semibold theme-text">
                    {selection.includeFeet ? 'Included' : 'Not added'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="theme-muted">Extra Guest Hands</span>
                  <span className="font-semibold theme-text">
                    {selection.guestHands > 0 ? `${selection.guestHands} hands` : 'None'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="theme-muted">Venue Travel</span>
                  <span className="font-semibold theme-text">
                    {selection.outstationTravel ? 'Outstation requested' : 'Local / Studio'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onRequestQuote}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full theme-accent-bg text-sm font-semibold transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Inquire for Best Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] theme-muted text-center mt-3">
                All selections are automatically attached to your WhatsApp &amp; email inquiry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
