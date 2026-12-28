import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_DATA } from '../data/businessData';
import type { ConsentStatus } from '../lib/analytics';

interface ContactSectionProps {
  onOpenBooking: (opener: HTMLElement | null) => void;
  onPhoneClick: () => void;
  analyticsConfigured: boolean;
  consentStatus: ConsentStatus;
  onUpdateConsent: (status: 'accepted' | 'declined') => void;
}

export function ContactSection({
  onOpenBooking,
  onPhoneClick,
  analyticsConfigured,
  consentStatus,
  onUpdateConsent,
}: ContactSectionProps) {
  return (
    <section
      id="kontaktai"
      className="py-20 md:py-28 bg-[var(--color-ivory)]"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Contact details */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)] mb-3">
              Susisiekite ir atvykite
            </p>
            <h2
              id="contact-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.1] text-[var(--color-ink)]"
            >
              Kontaktai
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)] max-w-[48ch]">
              Vizito laiką prašome suderinti iš anksto. Prieš galutinį svetainės viešinimą
              kontaktus ir darbo laiką patvirtina salono savininkai.
            </p>

            <dl className="mt-9 divide-y divide-[var(--color-line)] hairline-t hairline-b">
              <div className="py-5 flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-[var(--color-bronze-deep)] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Adresas</dt>
                  <dd className="mt-1 text-base font-medium text-[var(--color-ink)]">
                    {BUSINESS_DATA.address}
                  </dd>
                  <a
                    href={BUSINESS_DATA.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[var(--color-bronze-deep)] hover:text-[var(--color-ink)] transition-colors"
                  >
                    Maršrutas „Google Maps“
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone
                  className="w-5 h-5 text-[var(--color-bronze-deep)] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Telefonas ir SMS</dt>
                  <dd className="mt-1">
                    <a
                      href={BUSINESS_DATA.phoneHref}
                      onClick={onPhoneClick}
                      className="text-base font-medium text-[var(--color-ink)] hover:text-[var(--color-bronze-deep)] transition-colors tabular-nums"
                    >
                      {BUSINESS_DATA.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Mail
                  className="w-5 h-5 text-[var(--color-bronze-deep)] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">El. paštas</dt>
                  <dd className="mt-1">
                    <a
                      href={BUSINESS_DATA.emailHref}
                      className="text-base font-medium text-[var(--color-ink)] hover:text-[var(--color-bronze-deep)] transition-colors break-all"
                    >
                      {BUSINESS_DATA.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock
                  className="w-5 h-5 text-[var(--color-bronze-deep)] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-[var(--color-ink-muted)]">Darbo laikas</dt>
                  <dd className="mt-1 text-base font-medium text-[var(--color-ink)]">
                    {BUSINESS_DATA.hoursShort}
                  </dd>
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                    {BUSINESS_DATA.hoursNote}
                  </p>
                </div>
              </div>
            </dl>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={(e) => onOpenBooking(e.currentTarget)}
                className="btn-primary px-7 py-3.5 rounded-lg text-sm font-medium cursor-pointer"
              >
                Registruotis vizitui
              </button>
              <a
                href={BUSINESS_DATA.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-7 py-3.5 rounded-lg text-sm font-medium text-center"
              >
                Atidaryti žemėlapį
              </a>
            </div>
          </div>

          {/* Right: Directions summary card + Privacy & Analytics controls */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="rounded-2xl bg-[var(--color-sand-light)] p-7 sm:p-9 hairline flex flex-col justify-between min-h-[250px]">
              <div>
                <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)]">
                  Lokacija Marijampolėje
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium text-[var(--color-ink)]">
                  {BUSINESS_DATA.address}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  Norėdami suplanuoti maršrutą automobiliu ar pėsčiomis, atsidarykite adresą
                  „Google Maps“. Kad nebūtų kraunami nereikalingi trečiųjų šalių slapukai be
                  sutikimo, interaktyvus žemėlapis automatiškai neįterpiamas.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_DATA.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bronze px-5 py-2.5 rounded-lg text-sm font-medium inline-flex items-center gap-2"
                >
                  Sudaryti maršrutą
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS_DATA.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-5 py-2.5 rounded-lg text-sm font-medium"
                >
                  Peržiūrėti vietą
                </a>
              </div>
            </div>

            <div
              id="privatumas"
              className="rounded-2xl bg-[var(--color-ivory-soft)] p-7 sm:p-8 hairline"
            >
              <h3 className="font-display text-2xl font-medium text-[var(--color-ink)]">
                Privatumo informacija
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Registracijos formoje įvesti duomenys nėra siunčiami į serverį ir nėra saugomi
                naršyklės atmintyje (<code className="text-xs">localStorage</code>). Forma tik
                paruošia tekstą jūsų pasirinktai el. pašto arba SMS programai. Svetainė neprašo
                sveikatos istorijos.
              </p>

              <div className="mt-5 pt-5 hairline-t">
                <p className="text-xs font-medium text-[var(--color-ink)]">
                  Analitikos nustatymai (Google Analytics 4)
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  {analyticsConfigured
                    ? `Matavimo ID sukonfigūruotas. Dabartinis pasirinkimas: ${
                        consentStatus === 'accepted'
                          ? 'sutikta (įvykiai be asmens duomenų)'
                          : consentStatus === 'declined'
                            ? 'atsisakyta'
                            : 'nepasirinkta (analitika neįkelta)'
                      }.`
                    : 'Šioje demonstracinėje versijoje GA4 matavimo ID nėra įvestas, todėl jokie analitikos scenarijai neįkeliami.'}
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onUpdateConsent('accepted')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      consentStatus === 'accepted'
                        ? 'bg-[var(--color-ink)] text-[var(--color-ivory)]'
                        : 'btn-secondary'
                    }`}
                  >
                    Leisti anoniminę statistiką
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateConsent('declined')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      consentStatus === 'declined'
                        ? 'bg-[var(--color-ink)] text-[var(--color-ivory)]'
                        : 'btn-secondary'
                    }`}
                  >
                    Atsisakyti
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
