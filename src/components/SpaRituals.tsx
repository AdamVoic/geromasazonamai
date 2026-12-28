import { SPA_RITUAL_PROGRAMS, UNCONFIRMED_PRICE_LABEL } from '../data/servicesData';

interface SpaRitualsProps {
  onBookService: (serviceLabel: string, opener: HTMLElement | null) => void;
}

export function SpaRituals({ onBookService }: SpaRitualsProps) {
  return (
    <section
      id="spa-ritualai"
      className="py-20 md:py-28 bg-[var(--color-ivory)]"
      aria-labelledby="spa-rituals-heading"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl pb-12">
          <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)] mb-3">
            Kompleksinės poilsio programos
          </p>
          <h2
            id="spa-rituals-heading"
            className="text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.1] text-[var(--color-ink)]"
          >
            SPA ritualai
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
            Programų kataloge numatytas pavadinimas, įeinančios procedūros, trukmė ir kaina.
            Kol duomenis patvirtina savininkai, žemiau pristatome kryptis ir kviečiame pasiteirauti.
          </p>
        </div>

        <div className="space-y-12 md:space-y-16">
          {SPA_RITUAL_PROGRAMS.map((program, idx) => {
            const reverseOnDesktop = idx % 2 === 1;
            return (
              <article
                key={program.id}
                className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-12 md:pb-16 hairline-b last:border-b-0 last:pb-0"
              >
                <div
                  className={`lg:col-span-7 ${reverseOnDesktop ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[var(--color-sand-light)]">
                    <img
                      src={program.image}
                      alt={program.imageAlt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    reverseOnDesktop ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                    0{idx + 1} · {program.subtitle}
                  </p>
                  <h3 className="mt-3 font-display text-3xl sm:text-[34px] font-medium leading-[1.15] text-[var(--color-ink)]">
                    {program.title}
                  </h3>

                  <ul className="mt-5 space-y-2.5 text-sm text-[var(--color-ink)]">
                    {program.includedProcedures.map((step) => (
                      <li key={step} className="flex items-baseline gap-2.5">
                        <span className="text-[var(--color-sage-deep)]" aria-hidden="true">
                          –
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 pt-5 hairline-t text-sm text-[var(--color-ink-muted)] tabular-nums">
                    {program.confirmed && program.priceText
                      ? `${program.durationText ? `${program.durationText} · ` : ''}${program.priceText}`
                      : UNCONFIRMED_PRICE_LABEL}
                  </p>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={(e) => onBookService(program.bookingServiceLabel, e.currentTarget)}
                      className="btn-secondary px-6 py-3 rounded-lg text-sm font-medium cursor-pointer"
                    >
                      Teirautis dėl šios programos
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
