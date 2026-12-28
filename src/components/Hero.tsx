import { Phone } from 'lucide-react';
import { ASSETS, BUSINESS_DATA } from '../data/businessData';

interface HeroProps {
  onOpenBooking: (opener: HTMLElement | null) => void;
  onPhoneClick: () => void;
}

export function Hero({ onOpenBooking, onPhoneClick }: HeroProps) {
  return (
    <section
      id="pradzia"
      className="relative surface-linen hairline-b"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-10 md:py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Editorial Headline & Primary Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)]">
                {BUSINESS_DATA.city} · {BUSINESS_DATA.address}
              </p>

              <h1
                id="hero-heading"
                className="mt-5 text-[clamp(2.4rem,4.5vw,4rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[var(--color-ink)]"
              >
                Masažai ir SPA ritualai Marijampolėje
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-[var(--color-ink-muted)] max-w-[44ch]">
                Skirkite laiko sau – atraskite masažus ir grožio procedūras jaukioje aplinkoje.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={(e) => onOpenBooking(e.currentTarget)}
                  className="btn-primary px-7 py-3.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Registruotis vizitui
                </button>
                <a
                  href="#paslaugos"
                  className="btn-secondary px-7 py-3.5 rounded-lg text-sm font-medium text-center whitespace-nowrap shrink-0"
                >
                  Peržiūrėti paslaugas
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--color-ink-muted)]">
                <a
                  href={BUSINESS_DATA.phoneHref}
                  onClick={onPhoneClick}
                  className="inline-flex items-center gap-2 font-medium text-[var(--color-ink)] hover:text-[var(--color-bronze-deep)] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[var(--color-bronze-deep)]" aria-hidden="true" />
                  {BUSINESS_DATA.phoneDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <span>{BUSINESS_DATA.hoursShort}</span>
              </div>
            </div>

            {/* Quiet unboxed note on rating submission & demo context */}
            <div className="mt-10 pt-6 hairline-t text-xs leading-relaxed text-[var(--color-ink-muted)] space-y-1.5">
              <p>
                Pateiktas įvertinimas:{' '}
                <strong className="font-semibold text-[var(--color-ink)] tabular-nums">
                  {BUSINESS_DATA.ratingSubmission.score} / {BUSINESS_DATA.ratingSubmission.outOf}
                </strong>
                {' · '}
                <span className="tabular-nums">
                  {BUSINESS_DATA.ratingSubmission.reviewsCount} atsiliepimai
                </span>
                {' '}(šaltinį ir aktualumą prieš viešinimą patvirtina savininkai).
              </p>
              <p>
                Svetainės atnaujinimo demonstracija – rodomi iliustraciniai vaizdai, ne tikros salono patalpos.
              </p>
            </div>
          </div>

          {/* Right: Large Editorial SPA Photograph */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[480px] rounded-2xl overflow-hidden bg-[var(--color-sand-light)]">
              <img
                src={ASSETS.hero}
                alt="Iliustracinis šviesios SPA aplinkos vaizdas su natūraliu linu, travertino stalu, bazalto akmenimis ir eukalipto šakele"
                className="w-full h-full object-cover"
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="mt-2.5 text-right text-[11.5px] text-[var(--color-ink-muted)]">
              Iliustracinė vizualizacija (vietą galima pakeisti tikromis salono nuotraukomis)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
