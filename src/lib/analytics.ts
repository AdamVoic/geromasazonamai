/**
 * Pasirenkama Google Analytics 4 integracija per VITE_GA_MEASUREMENT_ID.
 * Scenarijus NEĮKELIAMAS, kol nėra matavimo ID ir aiškaus lankytojo sutikimo.
 * Jokie asmens duomenys (vardas, telefonas, el. paštas, žinutė) nesiunčiami.
 */

export type ConsentStatus = 'unset' | 'accepted' | 'declined';

const CONSENT_STORAGE_KEY = 'gmn_analytics_consent_v1';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let isScriptLoaded = false;

export function getMeasurementId(): string | null {
  const id = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim();
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) {
    return null;
  }
  return id;
}

export function getStoredConsent(): ConsentStatus {
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'declined') {
      return val;
    }
  } catch {
    // localStorage gali būti nepasiekiamas privačiame režime
  }
  return 'unset';
}

export function setStoredConsent(status: Exclude<ConsentStatus, 'unset'>): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignoruoti saugojimo klaidą
  }

  if (status === 'accepted') {
    loadGa4IfAllowed();
  }
}

export function loadGa4IfAllowed(): void {
  const measurementId = getMeasurementId();
  if (!measurementId) return;
  if (getStoredConsent() !== 'accepted') return;
  if (isScriptLoaded) return;

  isScriptLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export type AnalyticsEventName = 'phone_click' | 'service_select' | 'booking_open';

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: { label?: string }
): void {
  if (!getMeasurementId()) return;
  if (getStoredConsent() !== 'accepted') return;
  if (typeof window.gtag !== 'function') return;

  // Siunčiame tik neasmeninę kategorijos / veiksmo etiketę
  window.gtag('event', eventName, {
    event_category: 'engagement',
    event_label: params?.label ? params.label.slice(0, 60) : undefined,
  });
}
