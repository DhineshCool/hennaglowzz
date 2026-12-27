import { useState } from 'react';
import { ChevronDown, Instagram, MessageCircle, Quote, Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { FAQS, TESTIMONIALS } from '../data/hennaData';

function getInitial(name: string): string {
  const clean = name.trim();
  return clean ? clean[0].toUpperCase() : 'H';
}

export function TestimonialsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="reviews" className="py-16 sm:py-20 px-4 sm:px-6 border-t theme-border scroll-mt-16">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Real Client Reviews */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] theme-accent-text font-semibold">
              Real Bride &amp; Client Reviews
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold theme-text">
              Kind Words for {SITE_CONFIG.brandName}
            </h2>
            <p className="text-xs sm:text-sm theme-muted">
              Genuine feedback shared by clients on Instagram &amp; WhatsApp
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {TESTIMONIALS.map((item) => (
              <figure
                key={`${item.name}-${item.date ?? item.source}`}
                className={`theme-card rounded-3xl p-6 flex flex-col justify-between gap-5 shadow-sm hover:border-amberGold/40 transition-colors ${
                  item.featured ? 'md:col-span-3' : 'md:col-span-2'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amberGold" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full theme-surface border theme-border text-[10px] font-semibold theme-muted">
                      {item.source === 'Instagram' ? (
                        <Instagram className="w-3 h-3 theme-accent-text" />
                      ) : (
                        <MessageCircle className="w-3 h-3 text-emerald-500" />
                      )}
                      <span>{item.source}</span>
                      {item.date && <span className="opacity-70">• {item.date}</span>}
                    </span>
                  </div>

                  <Quote className="w-5 h-5 theme-gold-text opacity-55" aria-hidden="true" />

                  <blockquote className="text-sm theme-text opacity-90 leading-relaxed">
                    “{item.quote}”
                  </blockquote>

                  {item.translation && (
                    <p className="text-xs italic theme-muted leading-relaxed border-l-2 border-amberGold/40 pl-3">
                      {item.translation}
                    </p>
                  )}
                </div>

                <figcaption className="border-t theme-border pt-3.5 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full theme-surface border border-amberGold/35 flex items-center justify-center font-serif text-lg font-semibold theme-accent-text shrink-0"
                  >
                    {getInitial(item.name)}
                  </span>
                  <div className="min-w-0">
                    <div className="font-serif text-lg font-semibold leading-tight theme-text truncate">
                      {item.name}
                    </div>
                    <div className="text-[11px] uppercase tracking-wider theme-accent-text font-semibold mt-0.5">
                      {item.occasion}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full theme-card text-xs font-semibold theme-text hover:border-amberGold/55 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 theme-accent-text" />
              <span>See more reviews &amp; stories on {SITE_CONFIG.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-[0.22em] theme-accent-text font-semibold">
              Frequently Asked
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1 theme-text">
              Before You Book
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="theme-card rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-medium text-sm sm:text-base theme-text">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 theme-accent-text transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm theme-muted leading-relaxed border-t theme-border pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
