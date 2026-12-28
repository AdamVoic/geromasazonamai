import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react';
import { BUSINESS_DATA, GALLERY_ITEMS, VISIT_STEPS } from '../data/businessData';

export function AboutGallery() {
  const photosOnly = GALLERY_ITEMS.filter((item) => Boolean(item.src));
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = (photoId: string, opener: HTMLElement | null) => {
    const idx = photosOnly.findIndex((p) => p.id === photoId);
    if (idx === -1) return;
    openerRef.current = opener;
    setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    window.setTimeout(() => {
      openerRef.current?.focus();
    }, 0);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + photosOnly.length) % photosOnly.length
    );
  }, [photosOnly.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photosOnly.length));
  }, [photosOnly.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    closeBtnRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? photosOnly[lightboxIndex] : null;

  return (
    <section
      id="apie-mus"
      className="py-20 md:py-28 bg-[var(--color-ivory)]"
      aria-labelledby="about-heading"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* About Intro */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 pb-16 hairline-b">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)] mb-3">
              Apie mus · {BUSINESS_DATA.city}
            </p>
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.1] text-[var(--color-ink)]"
            >
              Jauki aplinka ir dėmesys jūsų poilsiui
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-base leading-[1.7] text-[var(--color-ink-muted)] max-w-[62ch]">
              „{BUSINESS_DATA.name}“ Marijampolėje kviečia skirti ramaus laiko sau – nuo
              atpalaiduojančių ir klasikinių masažų iki SPA ritualų dviem, veido bei kūno
              priežiūros procedūrų. Kiekvienas vizitas pradedamas nuo individualaus pasitarimo,
              kad pasirinkta procedūra atitiktų jūsų lūkesčius.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-muted)] max-w-[62ch]">
              Šioje demonstracinėje versijoje nepateikiame išgalvotų specialistų vardų,
              kvalifikacijų ar nepatvirtintų klientų atsiliepimų tekstų – juos savininkai gali
              pridėti prieš galutinį svetainės viešinimą.
            </p>
          </div>
        </div>

        {/* Visit Flow */}
        <div className="py-14 hairline-b">
          <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)] mb-6">
            Vizito eiga
          </p>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {VISIT_STEPS.map((step) => (
              <div key={step.number} className="space-y-3">
                <p className="font-display text-4xl font-medium text-[var(--color-bronze-deep)] tabular-nums leading-none">
                  {step.number}.
                </p>
                <h3 className="font-display text-2xl font-medium text-[var(--color-ink)]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)] mb-2">
                Nuotaikos galerija
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-[var(--color-ink)]">
                Iliustraciniai vaizdai ir vieta salono nuotraukoms
              </h3>
            </div>
            <p className="text-xs text-[var(--color-ink-muted)] max-w-xs">
              Spustelėkite nuotrauką, kad padidintumėte. Naviguoti galima rodyklėmis ir uždaryti
              Escape klavišu.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) =>
              item.isOwnerSlot ? (
                <div
                  key={item.id}
                  className="aspect-[4/3] rounded-xl bg-[var(--color-sand-light)]/60 border border-dashed border-[var(--color-bronze)]/55 flex flex-col items-center justify-center p-6 text-center"
                >
                  <ImagePlus
                    className="w-7 h-7 text-[var(--color-bronze-deep)] mb-3"
                    aria-hidden="true"
                  />
                  <p className="font-display text-xl font-medium text-[var(--color-ink)]">
                    Vieta salono nuotraukoms
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)] max-w-[26ch]">
                    Prieš viešinimą čia bus įkeltos tikros „{BUSINESS_DATA.name}“ erdvių
                    nuotraukos ({BUSINESS_DATA.address}).
                  </p>
                </div>
              ) : (
                <figure key={item.id} className="group">
                  <button
                    type="button"
                    onClick={(e) => openLightbox(item.id, e.currentTarget)}
                    className="block w-full aspect-[4/3] rounded-xl overflow-hidden bg-[var(--color-sand-light)] cursor-zoom-in"
                    aria-label={`Padidinti vaizdą: ${item.caption}`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                  <figcaption className="mt-2.5 text-xs text-[var(--color-ink-muted)]">
                    {item.caption}
                  </figcaption>
                </figure>
              )
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#1a1614]/88"
          role="dialog"
          aria-modal="true"
          aria-label="Nuotraukos peržiūra"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Uždaryti nuotrauką"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-[#f7f2e9]/15 hover:bg-[#f7f2e9]/25 text-[#f7f2e9] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Ankstesnė nuotrauka"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#f7f2e9]/15 hover:bg-[#f7f2e9]/25 text-[#f7f2e9] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <figure className="max-w-4xl w-full flex flex-col items-center">
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain"
              referrerPolicy="no-referrer"
            />
            <figcaption className="mt-4 text-center text-sm text-[#f7f2e9]/90">
              {activePhoto.caption}{' '}
              <span className="text-[#dcccb9] tabular-nums ml-2">
                ({lightboxIndex + 1} / {photosOnly.length})
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={showNext}
            aria-label="Kita nuotrauka"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#f7f2e9]/15 hover:bg-[#f7f2e9]/25 text-[#f7f2e9] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
