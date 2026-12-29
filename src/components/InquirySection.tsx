import { useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, MessageCircle, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { DESIGNS, PACKAGE_TIERS } from '../data/hennaData';
import type { ConePreference, PageId, QuoteSelection } from '../types';

const CONE_OPTIONS: { value: ConePreference; label: string; hint: string }[] = [
  { value: 'Natural Cones', label: 'Natural Cones', hint: '48h deep maroon stain' },
  { value: 'Synthetic Cones', label: 'Synthetic Cones', hint: 'Faster same-day color' },
  { value: 'Open to Either', label: 'Open to Either', hint: 'Angelin will advise' },
];

interface InquirySectionProps {
  selection: QuoteSelection;
  onChange: (next: QuoteSelection) => void;
  savedIds: Set<string>;
  onNavigate: (page: PageId) => void;
  onNotify: (msg: string) => void;
}

export function InquirySection({
  selection,
  onChange,
  savedIds,
  onNavigate,
  onNotify,
}: InquirySectionProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('2027-03-18');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedMsg, setCopiedMsg] = useState(false);

  const savedCodes = useMemo(() => {
    const codes = Array.from(savedIds)
      .map((id) => DESIGNS.find((d) => d.id === id)?.code)
      .filter((c): c is string => Boolean(c));
    return codes.length > 0 ? codes.join(', ') : 'None shortlisted yet';
  }, [savedIds]);

  const addonsSummary = useMemo(() => {
    const parts: string[] = [];
    if (selection.includeFeet) parts.push('Full Bridal Feet');
    if (selection.guestHands > 0) parts.push(`${selection.guestHands} Extra Guest Hands`);
    if (selection.outstationTravel) parts.push('Outstation Venue Travel');
    return parts.length > 0 ? parts.join(', ') : 'None';
  }, [selection]);

  const whatsappMessage = useMemo(() => {
    const displayName = name.trim() || '[Your Name]';
    const displayDate = date || '[Event Date]';
    const displayCity = city.trim() || '[City / Venue]';
    const extraLine = notes.trim() ? `\n• Notes: ${notes.trim()}` : '';

    return `Hi ${SITE_CONFIG.artistName}! 🌿 I'd love to check your availability at ${SITE_CONFIG.brandName} and inquire for best pricing.

• Name: ${displayName}
• Event Date: ${displayDate}
• City / Venue: ${displayCity}
• Package: ${selection.packageName}
• Cone Preference: ${selection.conePreference}
• Add-Ons: ${addonsSummary}
• Saved Designs: ${savedCodes}${extraLine}

Could you please share availability and custom quote details?`;
  }, [name, date, city, selection.packageName, selection.conePreference, addonsSummary, savedCodes, notes]);

  const hasWhatsApp = Boolean(SITE_CONFIG.whatsappNumber);
  const hasEmail = Boolean(SITE_CONFIG.email);

  const whatsappUrl = hasWhatsApp
    ? `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : '#booking';

  const mailtoUrl = hasEmail
    ? `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
        `HennaGlowzz Booking Inquiry — ${name.trim() || 'New Event'} (${date || 'TBD'})`
      )}&body=${encodeURIComponent(whatsappMessage)}`
    : '';

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = whatsappMessage;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedMsg(true);
    onNotify('Inquiry message copied to clipboard!');
    setTimeout(() => setCopiedMsg(false), 2000);
  };

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!hasEmail) {
      onNotify('Contact email is not configured yet (set VITE_CONTACT_EMAIL).');
      return;
    }
    window.location.href = mailtoUrl;
    onNotify(`Opening email draft for ${SITE_CONFIG.artistName} at ${SITE_CONFIG.brandName}!`);
  };

  return (
    <section
      id="booking"
      className="py-16 sm:py-20 px-4 sm:px-6 theme-surface border-y theme-border scroll-mt-16"
    >
      <div id="packages" className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.22em] theme-accent-text font-semibold">
            Packages &amp; Inquiry
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1 theme-text">
            Customize &amp; Check Date with {SITE_CONFIG.artistName}
          </h2>
          <p className="text-sm theme-muted mt-2">
            Choose your package, cone preference, and event details in one place to get a tailored
            quote with the best available pricing.
          </p>
        </div>

        <form onSubmit={handleEmailSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Unified 3-Step Builder */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Package Selection */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full theme-accent-bg text-[11px] font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <h3 className="font-serif text-2xl font-semibold theme-text">Choose Package</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PACKAGE_TIERS.map((tier) => {
                  const active = selection.packageId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() =>
                        onChange({ ...selection, packageId: tier.id, packageName: tier.name })
                      }
                      aria-pressed={active}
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
                        <p className="text-xs theme-muted mt-1.5 leading-relaxed">
                          {tier.subtitle}
                        </p>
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
            </div>

            {/* Step 2: Cone Preference & Add-Ons */}
            <div className="theme-card rounded-3xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full theme-accent-bg text-[11px] font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <h3 className="font-serif text-2xl font-semibold theme-text">
                  Cone Preference &amp; Add-Ons
                </h3>
              </div>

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
                        aria-pressed={active}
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
                      Approximate guest count for a bundled quote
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

            {/* Step 3: Event Details */}
            <div className="theme-card rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full theme-accent-bg text-[11px] font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <h3 className="font-serif text-2xl font-semibold theme-text">Your Event Details</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="book-name"
                    className="block text-xs font-semibold mb-1.5 theme-text"
                  >
                    Your Name *
                  </label>
                  <input
                    id="book-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Keerthana S."
                    className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm theme-text focus:outline-none focus:ring-1 focus:ring-amberGold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="book-date"
                    className="block text-xs font-semibold mb-1.5 theme-text"
                  >
                    Event Date *
                  </label>
                  <input
                    id="book-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm theme-text focus:outline-none focus:ring-1 focus:ring-amberGold"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="book-city" className="block text-xs font-semibold mb-1.5 theme-text">
                  City / Venue *
                </label>
                <input
                  id="book-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Chennai / Coimbatore"
                  className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm theme-text focus:outline-none focus:ring-1 focus:ring-amberGold"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label htmlFor="book-codes" className="block text-xs font-semibold theme-text">
                    Saved Design Codes (from Moodboard)
                  </label>
                  <button
                    type="button"
                    onClick={() => onNavigate('lookbook')}
                    className="text-[11px] font-semibold theme-accent-text hover:underline"
                  >
                    {savedIds.size > 0 ? 'Add more →' : 'Browse lookbook →'}
                  </button>
                </div>
                <input
                  id="book-codes"
                  type="text"
                  readOnly
                  value={savedCodes}
                  placeholder="None shortlisted yet"
                  className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm font-mono theme-accent-text"
                />
              </div>

              <div>
                <label
                  htmlFor="book-notes"
                  className="block text-xs font-semibold mb-1.5 theme-text"
                >
                  Custom Design Idea / Requests (optional)
                </label>
                <textarea
                  id="book-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Couple initials, Tamil/custom script, theme, or note that you'll share reference photos on WhatsApp..."
                  className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm theme-text focus:outline-none focus:ring-1 focus:ring-amberGold resize-none"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Single Sticky Quote Summary & Inquiry Actions */}
          <div className="lg:col-span-5">
            <div className="theme-card rounded-3xl p-6 sm:p-7 shadow-xl lg:sticky lg:top-24 space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] theme-accent-text font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Your Custom Quote</span>
                </div>
                <div className="font-serif text-3xl font-semibold theme-text mt-1 leading-tight">
                  Custom Pricing
                </div>
                <p className="text-xs theme-muted mt-1 leading-relaxed">
                  Send your selections to {SITE_CONFIG.artistName} for best tailored pricing and
                  date availability.
                </p>
              </div>

              {/* Compact Selection Summary */}
              <div className="space-y-2 text-xs sm:text-sm border-y theme-border py-4">
                <div className="flex justify-between gap-2">
                  <span className="theme-muted">Package</span>
                  <span className="font-semibold theme-text text-right">
                    {selection.packageName}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="theme-muted">Cone Type</span>
                  <span className="font-semibold theme-text text-right">
                    {selection.conePreference}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="theme-muted">Add-Ons</span>
                  <span className="font-semibold theme-text text-right">{addonsSummary}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="theme-muted">Saved Designs</span>
                  <span className="font-mono text-xs theme-accent-text text-right">
                    {savedIds.size > 0 ? savedCodes : 'None'}
                  </span>
                </div>
              </div>

              {/* Live WhatsApp Message Preview */}
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#25D366]" />
                  <span>Pre-Filled Message to {SITE_CONFIG.artistName}</span>
                </div>
                <div className="rounded-2xl theme-surface p-3.5 text-xs leading-relaxed whitespace-pre-line font-sans border theme-border theme-text max-h-56 overflow-y-auto">
                  {whatsappMessage}
                </div>
              </div>

              {/* Single Unified Action Set */}
              <div className="space-y-2.5">
                <a
                  href={whatsappUrl}
                  target={hasWhatsApp ? '_blank' : undefined}
                  rel={hasWhatsApp ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (!hasWhatsApp) {
                      e.preventDefault();
                      onNotify('WhatsApp number is not configured yet (set VITE_WHATSAPP_NUMBER).');
                      return;
                    }
                    onNotify(`Opening WhatsApp inquiry for ${SITE_CONFIG.artistName}!`);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#1C8F66] hover:bg-[#177A57] text-white text-sm font-semibold transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full theme-surface border theme-border text-xs font-semibold theme-text hover:border-amberGold/60 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 theme-accent-text" />
                    <span>Email Draft</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full theme-surface border theme-border text-xs font-semibold theme-text hover:border-amberGold/60 transition-colors"
                  >
                    {copiedMsg ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 theme-accent-text" />
                    )}
                    <span>{copiedMsg ? 'Copied!' : 'Copy Details'}</span>
                  </button>
                </div>

                <p className="text-[11px] theme-muted text-center pt-1">
                  Typical response time: within a few hours
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
