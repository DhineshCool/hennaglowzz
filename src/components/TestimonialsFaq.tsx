import { useState } from 'react';
import { ChevronDown, Quote } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/hennaData';

export function TestimonialsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 border-t theme-border">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Testimonials */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.22em] theme-accent-text font-semibold">
              Bride &amp; Client Stories
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1 theme-text">
              Kind Words for {`HennaGlowzz`}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="theme-card rounded-3xl p-6 flex flex-col justify-between gap-5 shadow-sm"
              >
                <div className="space-y-3">
                  <Quote className="w-6 h-6 theme-gold-text opacity-70" />
                  <blockquote className="text-sm theme-muted leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="border-t theme-border pt-3">
                  <div className="font-serif text-lg font-semibold theme-text">{item.name}</div>
                  <div className="text-[11px] uppercase tracking-wider theme-accent-text font-semibold">
                    {item.occasion}
                  </div>
                </figcaption>
              </figure>
            ))}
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
