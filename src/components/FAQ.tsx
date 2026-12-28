import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/businessData';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="duk"
      className="py-20 md:py-28 bg-[var(--color-ivory-soft)] hairline-t hairline-b"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-xl mx-auto pb-12">
          <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)] mb-3">
            Dažniausiai užduodami klausimai
          </p>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl lg:text-[42px] font-medium text-[var(--color-ink)]"
          >
            Naudinga informacija prieš vizitą
          </h2>
        </div>

        <div className="divide-y divide-[var(--color-line)] hairline-t hairline-b">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`answer-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="font-display text-xl sm:text-2xl font-medium text-[var(--color-ink)] group-hover:text-[var(--color-bronze-deep)] transition-colors">
                      {item.question}
                    </span>
                    <span
                      className="w-8 h-8 rounded-full hairline inline-flex items-center justify-center text-[var(--color-bronze-deep)] shrink-0"
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`answer-${item.id}`}
                    className="pb-6 pr-8 text-[15px] leading-[1.7] text-[var(--color-ink-muted)] animate-soft-in"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
