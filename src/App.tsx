import { useCallback, useEffect, useRef, useState } from 'react';
import { Calendar, Phone } from 'lucide-react';
import { AboutGallery } from './components/AboutGallery';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { GiftVoucherSection } from './components/GiftVoucherSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { SpaRituals } from './components/SpaRituals';
import { SpaScene } from './components/SpaScene';
import { BUSINESS_DATA } from './data/businessData';
import { SERVICE_CATEGORIES, type ServiceCategory } from './data/servicesData';
import {
  getMeasurementId,
  getStoredConsent,
  loadGa4IfAllowed,
  setStoredConsent,
  trackEvent,
  type ConsentStatus,
} from './lib/analytics';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string>(SERVICE_CATEGORIES[0].title);
  const [selectedServiceModal, setSelectedServiceModal] = useState<ServiceCategory | null>(null);

  const [analyticsConfigured] = useState<boolean>(() => Boolean(getMeasurementId()));
  const [consentStatus, setConsentStatus] = useState<ConsentStatus>(() => getStoredConsent());

  const bookingOpenerRef = useRef<HTMLElement | null>(null);
  const serviceOpenerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    loadGa4IfAllowed();
  }, []);

  const handleUpdateConsent = useCallback((status: 'accepted' | 'declined') => {
    setStoredConsent(status);
    setConsentStatus(status);
  }, []);

  const handlePhoneClick = useCallback(() => {
    trackEvent('phone_click', { label: 'header_or_cta' });
  }, []);

  const openBooking = useCallback(
    (serviceLabel: string, opener: HTMLElement | null) => {
      if (opener) {
        bookingOpenerRef.current = opener;
      }
      setBookingService(serviceLabel || SERVICE_CATEGORIES[0].title);
      setSelectedServiceModal(null);
      setBookingOpen(true);
      trackEvent('booking_open', { label: serviceLabel });
    },
    []
  );

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
    window.setTimeout(() => {
      bookingOpenerRef.current?.focus();
    }, 0);
  }, []);

  const handleOpenServiceModal = useCallback(
    (service: ServiceCategory, opener: HTMLElement | null) => {
      serviceOpenerRef.current = opener;
      setSelectedServiceModal(service);
      trackEvent('service_select', { label: service.id });
    },
    []
  );

  const handleCloseServiceModal = useCallback(() => {
    setSelectedServiceModal(null);
    window.setTimeout(() => {
      serviceOpenerRef.current?.focus();
    }, 0);
  }, []);

  const handleBookFromServiceModal = useCallback(
    (serviceLabel: string) => {
      // Return focus to the button that opened the service modal when booking closes
      const targetOpener = serviceOpenerRef.current;
      openBooking(serviceLabel, targetOpener);
    },
    [openBooking]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-ivory)] text-[var(--color-ink)]">
      <a
        href="#turinys"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--color-ink)] focus:text-[var(--color-ivory)] focus:text-sm"
      >
        Pereiti prie turinio
      </a>

      <Header
        onOpenBooking={(opener) => openBooking(SERVICE_CATEGORIES[0].title, opener)}
        onPhoneClick={handlePhoneClick}
      />

      <main id="turinys" className="flex-1">
        <Hero
          onOpenBooking={(opener) => openBooking(SERVICE_CATEGORIES[0].title, opener)}
          onPhoneClick={handlePhoneClick}
        />

        <ServicesSection
          selectedServiceModal={selectedServiceModal}
          onOpenServiceModal={handleOpenServiceModal}
          onCloseServiceModal={handleCloseServiceModal}
          onBookFromService={(label, opener) => {
            if (selectedServiceModal) {
              handleBookFromServiceModal(label);
            } else {
              openBooking(label, opener ?? null);
            }
          }}
        />

        <SpaScene
          onSelectService={(service) => handleOpenServiceModal(service, null)}
          onBookService={(label) => openBooking(label, null)}
        />

        <SpaRituals
          onBookService={(label, opener) => openBooking(label, opener)}
        />

        <GiftVoucherSection
          onInquireVoucher={(label, opener) => openBooking(label, opener)}
        />

        <AboutGallery />

        <FAQ />

        <ContactSection
          onOpenBooking={(opener) => openBooking(SERVICE_CATEGORIES[0].title, opener)}
          onPhoneClick={handlePhoneClick}
          analyticsConfigured={analyticsConfigured}
          consentStatus={consentStatus}
          onUpdateConsent={handleUpdateConsent}
        />
      </main>

      <Footer onPhoneClick={handlePhoneClick} />

      {/* Mobile fixed bottom bar ("Skambinti" and "Registruotis") — compact height respecting 15% mobile cap */}
      <div
        className="md:hidden fixed inset-x-0 bottom-0 z-30 bg-[#f7f2e9]/98 hairline-t px-3 py-2 flex items-center gap-2.5"
        role="region"
        aria-label="Greitieji veiksmai"
      >
        <a
          href={BUSINESS_DATA.phoneHref}
          onClick={handlePhoneClick}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg hairline text-sm font-medium text-[var(--color-ink)] bg-[var(--color-ivory-soft)] whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[var(--color-bronze-deep)]" aria-hidden="true" />
          Skambinti
        </a>
        <button
          type="button"
          onClick={(e) => openBooking(SERVICE_CATEGORIES[0].title, e.currentTarget)}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg btn-bronze text-sm font-medium whitespace-nowrap cursor-pointer"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          Registruotis
        </button>
      </div>

      {/* Optional GA4 consent prompt — shown ONLY when VITE_GA_MEASUREMENT_ID is actually set */}
      {analyticsConfigured && consentStatus === 'unset' && (
        <aside
          aria-label="Analitikos sutikimo pasirinkimas"
          className="fixed bottom-16 md:bottom-5 right-4 left-4 md:left-auto md:max-w-sm z-40 rounded-xl bg-[var(--color-ink)] text-[var(--color-ivory)] p-4 hairline border-[#f7f2e9]/15"
        >
          <p className="text-xs leading-relaxed text-[#f7f2e9]/90">
            Ar sutinkate su anonimine lankomumo statistika (GA4)? Jokie asmens duomenys nesiunčiami.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleUpdateConsent('accepted')}
              className="px-3.5 py-1.5 rounded-lg bg-[var(--color-ivory)] text-[var(--color-ink)] text-xs font-medium cursor-pointer"
            >
              Sutinku
            </button>
            <button
              type="button"
              onClick={() => handleUpdateConsent('declined')}
              className="px-3.5 py-1.5 rounded-lg border border-[#f7f2e9]/30 text-[var(--color-ivory)] text-xs font-medium cursor-pointer"
            >
              Nesutinku
            </button>
          </div>
        </aside>
      )}

      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingService}
        onClose={closeBooking}
      />
    </div>
  );
}
