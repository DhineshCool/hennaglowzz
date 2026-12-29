import { useState } from 'react';
import { ExternalLink, Heart, Leaf, MessageCircle, Package, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const PACK_OPTIONS = [
  'Single Cone',
  'Pack of 5 Cones',
  'Bridal / Bulk Set',
  'Custom Quantity',
] as const;

interface OrganicConesSectionProps {
  onNotify: (msg: string) => void;
}

export function OrganicConesSection({ onNotify }: OrganicConesSectionProps) {
  const [selectedPack, setSelectedPack] = useState<(typeof PACK_OPTIONS)[number]>('Pack of 5 Cones');

  const orderMessage = `Hi ${SITE_CONFIG.artistName}! 🌿 I'd love to order ${SITE_CONFIG.brandName} Organic Henna Cones.

• Pack Option: ${selectedPack}

Could you please share pricing and delivery details?`;

  const hasWhatsApp = Boolean(SITE_CONFIG.whatsappNumber);
  const orderUrl = hasWhatsApp
    ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(orderMessage)}`
    : '#booking';

  return (
    <section
      id="cones"
      className="py-16 sm:py-20 px-4 sm:px-6 border-t theme-border scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Dual Studio Product Gallery */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            <div className="sm:col-span-7 theme-card rounded-3xl p-2.5 shadow-xl overflow-hidden flex flex-col">
              <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden bg-mossDark">
                <img
                  src={SITE_CONFIG.organicConesFan}
                  alt="Seven hand-rolled HennaGlowzz organic silver-patterned henna cones arranged on dark forest slate"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-mossDark/80 backdrop-blur-sm text-[10px] uppercase tracking-[0.2em] text-amberGold font-semibold border border-amberGold/30">
                  Signature Hand-Rolled
                </span>
              </div>
            </div>

            <div className="sm:col-span-5 theme-card rounded-3xl p-2.5 shadow-xl overflow-hidden flex flex-col">
              <div className="relative flex-1 aspect-[3/4] sm:aspect-auto rounded-2xl overflow-hidden bg-mossDark">
                <img
                  src={SITE_CONFIG.organicConesPack}
                  alt="HennaGlowzz gift pack of five organic cones with a handwritten thank-you card tied with a red ribbon"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-xl bg-mossDark/80 backdrop-blur-sm text-[11px] text-[#F2F5EF] font-medium border border-white/10">
                  Wrapped with love &amp; a handwritten note by {SITE_CONFIG.artistName}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Details & WhatsApp Order */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] theme-accent-text font-semibold">
                <Leaf className="w-3.5 h-3.5" />
                <span>Our Own Organic Cones</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight theme-text">
                {SITE_CONFIG.brandName} Hand-Rolled Organic Henna Cones
              </h2>
              <p className="text-sm theme-muted leading-relaxed">
                Want to create your own designs at home or gift them for a wedding? Order our
                signature hand-rolled organic cones—sealed fresh in silver-patterned foil with
                fine precision tips for neat detailing and rich, deep stains.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 theme-gold-text shrink-0 mt-0.5" />
                <span className="theme-muted">
                  <strong className="theme-text">Smooth Precision Flow:</strong> Easy-grip foil
                  cones rolled for delicate mandalas, florals, and bridal lines.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Package className="w-4 h-4 theme-gold-text shrink-0 mt-0.5" />
                <span className="theme-muted">
                  <strong className="theme-text">Single, Gift &amp; Bulk Packs:</strong> Available
                  for personal practice, return gifts, bridesmaids, and events.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Heart className="w-4 h-4 theme-gold-text shrink-0 mt-0.5" />
                <span className="theme-muted">
                  <strong className="theme-text">Thoughtful Packaging:</strong> Every pouch
                  includes a personal handwritten thank-you card from {SITE_CONFIG.artistName}.
                </span>
              </div>
            </div>

            {/* Pack Selector */}
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider theme-muted">
                Choose Pack Option
              </div>
              <div className="grid grid-cols-2 gap-2">
                {PACK_OPTIONS.map((option) => {
                  const active = selectedPack === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedPack(option)}
                      aria-pressed={active}
                      className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all text-left ${
                        active
                          ? 'theme-accent-bg border-transparent shadow-sm'
                          : 'theme-surface theme-border theme-text hover:border-amberGold/55'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Order CTA (No Hardcoded Prices) */}
            <div className="space-y-2 pt-1">
              <a
                href={orderUrl}
                target={hasWhatsApp ? '_blank' : undefined}
                rel={hasWhatsApp ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!hasWhatsApp) {
                    e.preventDefault();
                    onNotify('WhatsApp number is not configured yet (set VITE_WHATSAPP_NUMBER).');
                    return;
                  }
                  onNotify(`Opening WhatsApp order for ${selectedPack}!`);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1C8F66] hover:bg-[#177A57] text-white text-sm font-semibold transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order Cones on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
              <p className="text-[11px] theme-muted text-center">
                Inquire directly for best pricing on single packs &amp; bulk event orders
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
