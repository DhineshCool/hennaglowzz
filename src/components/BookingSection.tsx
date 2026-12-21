import { useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { DESIGNS } from '../data/hennaData';
import type { QuoteSelection } from '../types';

interface BookingSectionProps {
  selection: QuoteSelection;
  savedIds: Set<string>;
  onNotify: (msg: string) => void;
}

export function BookingSection({ selection, savedIds, onNotify }: BookingSectionProps) {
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
  }, [name, date, city, selection.packageName, addonsSummary, savedCodes, notes]);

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
    <section id="booking" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.22em] theme-accent-text font-semibold">
            Frictionless Inquiry
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1 theme-text">
            Check Date &amp; Get Your Custom Quote
          </h2>
          <p className="text-sm theme-muted mt-2">
            Your package choice, add-ons, and saved moodboard design codes are automatically
            formatted for WhatsApp or email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <form
            onSubmit={handleEmailSubmit}
            className="lg:col-span-7 theme-card rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="book-name" className="block text-xs font-semibold mb-1.5 theme-text">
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
                <label htmlFor="book-date" className="block text-xs font-semibold mb-1.5 theme-text">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                <label
                  htmlFor="book-package"
                  className="block text-xs font-semibold mb-1.5 theme-text"
                >
                  Selected Package
                </label>
                <input
                  id="book-package"
                  type="text"
                  readOnly
                  value={`${selection.packageName} (Custom Quote)`}
                  className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm font-medium theme-text opacity-90"
                />
              </div>
            </div>

            <div>
              <label htmlFor="book-codes" className="block text-xs font-semibold mb-1.5 theme-text">
                Saved Design Codes (from Moodboard)
              </label>
              <input
                id="book-codes"
                type="text"
                readOnly
                value={savedCodes}
                className="w-full px-3.5 py-2.5 rounded-xl theme-surface border theme-border text-sm font-mono theme-accent-text"
              />
            </div>

            <div>
              <label htmlFor="book-notes" className="block text-xs font-semibold mb-1.5 theme-text">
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

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 min-w-[170px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full theme-surface border theme-border text-sm font-semibold theme-text hover:border-amberGold/60 transition-colors"
              >
                <Mail className="w-4 h-4 theme-accent-text" />
                <span>Send via Email</span>
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full theme-surface border theme-border text-sm font-semibold theme-text hover:border-amberGold/60 transition-colors"
              >
                {copiedMsg ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 theme-accent-text" />
                )}
                <span>{copiedMsg ? 'Copied!' : 'Copy Details'}</span>
              </button>
            </div>
          </form>

          {/* Live WhatsApp Preview */}
          <div className="lg:col-span-5 theme-card rounded-3xl p-6 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#25D366]" />
                <span>Pre-Filled WhatsApp to {SITE_CONFIG.artistName}</span>
              </div>

              <div className="rounded-2xl theme-surface p-4 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-sans border theme-border theme-text">
                {whatsappMessage}
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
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
              <p className="text-[11px] theme-muted text-center">
                Typical response time: within a few hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
