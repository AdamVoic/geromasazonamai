import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICE_FILTER_OPTIONS,
  UNCONFIRMED_PRICE_LABEL,
  type ServiceCategory,
  type ServiceGroupFilter,
} from '../data/servicesData';

interface ServicesSectionProps {
  selectedServiceModal: ServiceCategory | null;
  onOpenServiceModal: (service: ServiceCategory, opener: HTMLElement | null) => void;
  onCloseServiceModal: () => void;
  onBookFromService: (serviceLabel: string, opener?: HTMLElement | null) => void;
}

function LaserIllustrationCard() {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center bg-[#ede4d8] px-6 text-center"
      aria-label="Minimalistinė iliustracija lazerinės epiliacijos kategorijai"
    >
      <svg viewBox="0 0 180 120" className="w-36 h-auto" aria-hidden="true">
        <circle cx="90" cy="60" r="44" fill="none" stroke="#A57C58" strokeWidth="1.2" strokeOpacity="0.55" />
        <circle cx="90" cy="60" r="28" fill="none" stroke="#879786" strokeWidth="1.2" strokeOpacity="0.7" />
        <path
          d="M90 18C98 34 102 48 90 60C78 48 82 34 90 18Z"
          fill="#879786"
          fillOpacity="0.45"
        />
        <path
          d="M90 102C98 86 102 72 90 60C78 72 82 86 90 102Z"
          fill="#A57C58"
          fillOpacity="0.32"
        />
        <line x1="48" y1="60" x2="132" y2="60" stroke="#302A26" strokeWidth="0.9" strokeOpacity="0.25" />
        <circle cx="90" cy="60" r="3.5" fill="#A57C58" />
      </svg>
      <span className="mt-2 text-xs text-[var(--color-ink-muted)]">
        Estetinė priežiūra · konsultacija prieš vizitą
      </span>
    </div>
  );
}

export function ServicesSection({
  selectedServiceModal,
  onOpenServiceModal,
  onCloseServiceModal,
  onBookFromService,
}: ServicesSectionProps) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<ServiceGroupFilter>('visos');
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const filteredServices = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return SERVICE_CATEGORIES.filter((service) => {
      const matchesFilter = activeFilter === 'visos' || service.filterGroup === activeFilter;
      if (!matchesFilter) return false;
      if (!normalized) return true;
      return (
        service.title.toLowerCase().includes(normalized) ||
        service.shortDescription.toLowerCase().includes(normalized) ||
        service.detailedDescription.toLowerCase().includes(normalized)
      );
    });
  }, [activeFilter, query]);

  useEffect(() => {
    if (!selectedServiceModal) return;
    closeBtnRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseServiceModal();
      }
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedServiceModal, onCloseServiceModal]);

  return (
    <>
      <section
        id="paslaugos"
        className="py-20 md:py-28 bg-[var(--color-ivory)]"
        aria-labelledby="services-heading"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          {/* Header & Intro */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 hairline-b">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)] mb-3">
                Paslaugų kategorijos · Redaguojamas katalogas
              </p>
              <h2
                id="services-heading"
                className="text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.1] text-[var(--color-ink)]"
              >
                Paslaugos ir procedūros
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)] max-w-[58ch]">
                Pasirinkite kategoriją, kad sužinotumėte daugiau arba pateiktumėte užklausą.
                Kainos ir trukmės rodomos tik patvirtinus katalogą savininkams.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-80">
              <label htmlFor="services-search" className="sr-only">
                Ieškoti paslaugų
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[var(--color-ink-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="services-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ieškoti paslaugos..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg bg-[var(--color-ivory-soft)] hairline text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/75 focus:outline-none focus:border-[var(--color-bronze-deep)]"
                />
              </div>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div
              className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-[var(--color-sand-light)]"
              role="group"
              aria-label="Filtruoti paslaugas pagal kategoriją"
            >
              {SERVICE_FILTER_OPTIONS.map((opt) => {
                const isActive = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(opt.id)}
                    className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[var(--color-ivory-soft)] text-[var(--color-ink)] shadow-xs'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[var(--color-ink-muted)] tabular-nums">
              Rodoma kategorijų: {filteredServices.length} iš {SERVICE_CATEGORIES.length}
            </p>
          </div>

          {/* Service Cards Grid */}
          {filteredServices.length === 0 ? (
            <div className="mt-12 py-16 text-center rounded-2xl bg-[var(--color-ivory-soft)] hairline">
              <p className="font-display text-2xl text-[var(--color-ink)]">
                Pagal paiešką paslaugų nerasta
              </p>
              <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                Pabandykite kitą raktažodį arba išvalykite filtrą.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveFilter('visos');
                }}
                className="btn-secondary mt-6 px-5 py-2.5 rounded-lg text-sm font-medium cursor-pointer"
              >
                Rodyti visas kategorijas
              </button>
            </div>
          ) : (
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {filteredServices.map((service, index) => (
                <article
                  key={service.id}
                  className="flex flex-col h-full group hairline-b pb-7"
                >
                  <button
                    type="button"
                    onClick={(e) => onOpenServiceModal(service, e.currentTarget)}
                    className="block w-full aspect-[4/3] rounded-xl overflow-hidden bg-[var(--color-sand-light)] text-left cursor-pointer"
                    aria-label={`Atidaryti išsamų aprašymą: ${service.title}`}
                  >
                    {service.image ? (
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <LaserIllustrationCard />
                    )}
                  </button>

                  <div className="mt-5 flex flex-col flex-1">
                    <p className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                      0{index + 1} · {service.confirmed && service.durationText ? service.durationText : 'Trukmė derinama'}
                    </p>

                    <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-[var(--color-ink)]">
                      <button
                        type="button"
                        onClick={(e) => onOpenServiceModal(service, e.currentTarget)}
                        className="text-left hover:text-[var(--color-bronze-deep)] transition-colors cursor-pointer"
                      >
                        {service.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)] flex-1">
                      {service.shortDescription}
                    </p>

                    <div className="mt-5 pt-4 hairline-t flex items-center justify-between gap-4">
                      <span className="text-xs text-[var(--color-ink-muted)]">
                        {service.confirmed && service.priceText
                          ? service.priceText
                          : 'Kaina derinama'}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => onOpenServiceModal(service, e.currentTarget)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-bronze-deep)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Plačiau
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Kainoraštis (Editable Price List Section) */}
      <section
        id="kainorastis"
        className="py-20 md:py-24 bg-[var(--color-ivory-soft)] hairline-t hairline-b"
        aria-labelledby="pricing-heading"
      >
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 hairline-b">
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)] mb-3">
                Katalogo informacija
              </p>
              <h2
                id="pricing-heading"
                className="text-3xl sm:text-4xl font-medium text-[var(--color-ink)]"
              >
                Kainoraštis
              </h2>
            </div>
            <p className="text-sm text-[var(--color-ink-muted)] max-w-md leading-relaxed">
              Tikslios kainos ir trukmės bus įrašytos savininkams patvirtinus galutinį kainoraštį.
              Šiuo metu visos sumos ir laikai derinami registracijos metu.
            </p>
          </div>

          <div className="divide-y divide-[var(--color-line)] hairline-b">
            {SERVICE_CATEGORIES.map((service) => (
              <div
                key={`price-${service.id}`}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6"
              >
                <div className="min-w-0">
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-[var(--color-ink)]">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--color-ink-muted)] mt-0.5">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-6 shrink-0">
                  <span className="text-xs sm:text-sm text-[var(--color-ink-muted)] tabular-nums">
                    {service.confirmed && service.priceText
                      ? `${service.durationText ? `${service.durationText} · ` : ''}${service.priceText}`
                      : UNCONFIRMED_PRICE_LABEL}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => onBookFromService(service.title, e.currentTarget)}
                    className="btn-secondary px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Registruotis
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedServiceModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#201b18]/55"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onCloseServiceModal();
            }
          }}
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--color-ivory)] hairline animate-soft-in">
            {selectedServiceModal.image ? (
              <div className="aspect-[16/9] w-full bg-[var(--color-sand-light)] overflow-hidden">
                <img
                  src={selectedServiceModal.image}
                  alt={selectedServiceModal.imageAlt}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ) : (
              <div className="h-44 w-full overflow-hidden">
                <LaserIllustrationCard />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[var(--color-bronze-deep)]">
                    Paslaugų kategorija
                  </p>
                  <h3
                    id="service-modal-title"
                    className="mt-1 font-display text-3xl sm:text-4xl font-medium text-[var(--color-ink)] leading-tight"
                  >
                    {selectedServiceModal.title}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onCloseServiceModal}
                  aria-label="Uždaryti paslaugos langą"
                  className="w-10 h-10 rounded-lg hairline inline-flex items-center justify-center text-[var(--color-ink)] hover:bg-[var(--color-sand-light)] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                {selectedServiceModal.detailedDescription}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[var(--color-ink)]">
                {selectedServiceModal.highlights.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span className="text-[var(--color-bronze-deep)]" aria-hidden="true">
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm font-medium text-[var(--color-ink)]">
                  {selectedServiceModal.confirmed && selectedServiceModal.priceText
                    ? `${selectedServiceModal.durationText ? `${selectedServiceModal.durationText} · ` : ''}${selectedServiceModal.priceText}`
                    : UNCONFIRMED_PRICE_LABEL}
                </p>

                <button
                  type="button"
                  onClick={(e) => onBookFromService(selectedServiceModal.title, e.currentTarget)}
                  className="btn-primary px-6 py-3 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Registruotis
                </button>
              </div>

              <p className="mt-4 text-xs text-[var(--color-ink-muted)]">
                Procedūros tinkamumą ir galimas kontraindikacijas rekomenduojame aptarti su
                specialistu prieš vizitą.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
