import { Check, Copy, Leaf, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { DESIGNS } from '../data/hennaData';
import type { HennaDesign } from '../types';

interface MoodboardDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedIds: Set<string>;
  onToggleSave: (design: HennaDesign) => void;
  shareUrl: string;
  onSendToBooking: () => void;
  onCopySuccess: (message: string) => void;
}

export function MoodboardDrawer({
  isOpen,
  onClose,
  savedIds,
  onToggleSave,
  shareUrl,
  onSendToBooking,
  onCopySuccess,
}: MoodboardDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const savedDesigns = Array.from(savedIds)
    .map((id) => DESIGNS.find((d) => d.id === id))
    .filter((d): d is HennaDesign => Boolean(d));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onCopySuccess('Shareable moodboard link copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end items-end md:items-stretch"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saved Moodboard"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full md:max-w-md h-[80vh] md:h-full theme-bg border-t md:border-t-0 md:border-l theme-border rounded-t-3xl md:rounded-none shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-5 border-b theme-border flex items-center justify-between">
          <div>
            <h3 className="font-serif text-2xl font-semibold theme-text">Saved Moodboard</h3>
            <p className="text-xs theme-muted">
              {savedDesigns.length} shortlisted{' '}
              {savedDesigns.length === 1 ? 'design' : 'designs'} for your inquiry
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close moodboard"
            className="w-9 h-9 rounded-full theme-surface border theme-border flex items-center justify-center theme-text hover:border-amberGold/50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {savedDesigns.length === 0 ? (
            <div className="text-center py-14 theme-muted text-sm space-y-2">
              <Leaf className="w-8 h-8 mx-auto opacity-60 theme-accent-text" />
              <p className="font-medium theme-text">Your moodboard is empty</p>
              <p className="text-xs">
                Tap the heart on any lookbook design to shortlist it for Angelin.
              </p>
            </div>
          ) : (
            savedDesigns.map((design) => (
              <div
                key={design.id}
                className="theme-card rounded-2xl p-2.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={design.image}
                    alt={design.alt}
                    className="w-14 h-14 rounded-xl object-cover shrink-0 border theme-border"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono theme-accent-text font-semibold">
                      {design.code}
                    </div>
                    <div className="font-serif text-lg font-semibold leading-tight theme-text truncate">
                      {design.title}
                    </div>
                    <div className="text-[11px] theme-muted">
                      {design.category} • {design.duration}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleSave(design)}
                  aria-label={`Remove ${design.title}`}
                  className="p-2 rounded-full theme-muted hover:text-rose-400 hover:bg-rose-500/10 transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Share & CTA Footer */}
        <div className="p-5 border-t theme-border theme-surface space-y-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider theme-muted mb-1.5">
              Shareable Moodboard Link
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={shareUrl}
                aria-label="Shareable moodboard URL"
                className="flex-1 px-3 py-2 rounded-xl theme-card text-xs font-mono theme-text truncate focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="px-3.5 py-2 rounded-xl theme-card text-xs font-semibold theme-text hover:border-amberGold/50 inline-flex items-center gap-1.5 shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onSendToBooking}
            className="w-full py-3 rounded-full theme-accent-bg text-sm font-semibold transition-all"
          >
            Attach Designs &amp; Inquire on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
