import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageSquare, X } from 'lucide-react';
import { BUSINESS_DATA } from '../data/businessData';
import { SERVICE_CATEGORIES } from '../data/servicesData';

interface BookingModalProps {
  isOpen: boolean;
  initialService: string;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  contact?: string;
  service?: string;
}

function validateContact(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = trimmed.replace(/[^\d+]/g, '');
  const phoneRegex = /^\+?\d{7,15}$/;
  return emailRegex.test(trimmed) || phoneRegex.test(digitsOnly);
}

export function BookingModal({ isOpen, initialService, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(initialService || SERVICE_CATEGORIES[0].title);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedText, setPreparedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const firstFieldRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setService(initialService || SERVICE_CATEGORIES[0].title);
      setErrors({});
      setPreparedText(null);
      setCopied(false);
      // Personal fields are intentionally NOT persisted in localStorage
      window.setTimeout(() => firstFieldRef.current?.focus(), 20);
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const serviceOptions = useMemo(() => {
    const base = SERVICE_CATEGORIES.map((s) => s.title);
    if (initialService && !base.includes(initialService)) {
      return [initialService, ...base];
    }
    return base;
  }, [initialService]);

  if (!isOpen) return null;

  const buildMessageBody = () => {
    const lines = [
      'Sveiki,',
      '',
      `Norėčiau pateikti užklausą dėl paslaugos: ${service}.`,
      `Vardas: ${name.trim()}`,
      `Kontaktas atsakymui: ${contact.trim()}`,
    ];
    if (preferredDate.trim()) {
      lines.push(`Pageidaujama diena: ${preferredDate.trim()}`);
    }
    if (message.trim()) {
      lines.push(`Žinutė: ${message.trim()}`);
    }
    lines.push('', 'Suprantu, kad vizito laiką turi patvirtinti salonas.');
    return lines.join('\n');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Įveskite savo vardą (bent 2 simboliai).';
    }
    if (!validateContact(contact)) {
      nextErrors.contact = 'Įveskite teisingą telefono numerį arba el. pašto adresą.';
    }
    if (!service.trim()) {
      nextErrors.service = 'Pasirinkite norimą paslaugą.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedText(null);
      return;
    }

    setPreparedText(buildMessageBody());
    setCopied(false);
  };

  const mailtoSubject = `Registracijos užklausa – ${service}`;
  const mailtoHref = preparedText
    ? `${BUSINESS_DATA.emailHref}?subject=${encodeURIComponent(
        mailtoSubject
      )}&body=${encodeURIComponent(preparedText)}`
    : BUSINESS_DATA.emailHref;

  const smsHref = preparedText
    ? `${BUSINESS_DATA.smsHrefBase}?&body=${encodeURIComponent(preparedText)}`
    : BUSINESS_DATA.smsHrefBase;

  const handleCopy = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#201b18]/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[var(--color-ivory)] hairline p-6 sm:p-8 animate-soft-in">
        <div className="flex items-start justify-between gap-4 pb-5 hairline-b">
          <div>
            <p className="text-xs font-medium text-[var(--color-bronze-deep)]">
              Užklausa salonui · {BUSINESS_DATA.name}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-display text-3xl font-medium text-[var(--color-ink)] leading-tight"
            >
              Registracija vizitui
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Uždaryti registracijos langą"
            className="w-10 h-10 rounded-lg hairline inline-flex items-center justify-center text-[var(--color-ink)] hover:bg-[var(--color-sand-light)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Ši forma automatiškai nerezervuoja laiko – vizito laiką turi patvirtinti salonas.
          Neprašome jokių sveikatos duomenų, o įvesta informacija nesaugoma naršyklėje.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="booking-name"
              className="block text-xs font-medium text-[var(--color-ink)] mb-1.5"
            >
              Vardas *
            </label>
            <input
              ref={firstFieldRef}
              id="booking-name"
              type="text"
              autoComplete="given-name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'booking-name-error' : undefined}
              placeholder="Pvz., Agnė"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-ivory-soft)] hairline text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-bronze-deep)]"
            />
            {errors.name && (
              <p id="booking-name-error" className="mt-1 text-xs text-[#8b2c2c]" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-contact"
              className="block text-xs font-medium text-[var(--color-ink)] mb-1.5"
            >
              Telefono numeris arba el. paštas *
            </label>
            <input
              id="booking-contact"
              type="text"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
                if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
              }}
              aria-invalid={Boolean(errors.contact)}
              aria-describedby={errors.contact ? 'booking-contact-error' : undefined}
              placeholder="+370 6XX XXXXX arba vardas@pastas.lt"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-ivory-soft)] hairline text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-bronze-deep)]"
            />
            {errors.contact && (
              <p id="booking-contact-error" className="mt-1 text-xs text-[#8b2c2c]" role="alert">
                {errors.contact}
              </p>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-service"
                className="block text-xs font-medium text-[var(--color-ink)] mb-1.5"
              >
                Norima paslauga *
              </label>
              <select
                id="booking-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-ivory-soft)] hairline text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-bronze-deep)]"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="mt-1 text-xs text-[#8b2c2c]" role="alert">
                  {errors.service}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-date"
                className="block text-xs font-medium text-[var(--color-ink)] mb-1.5"
              >
                Pageidaujama diena
              </label>
              <input
                id="booking-date"
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-ivory-soft)] hairline text-sm text-[var(--color-ink)] tabular-nums focus:outline-none focus:border-[var(--color-bronze-deep)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-message"
              className="block text-xs font-medium text-[var(--color-ink)] mb-1.5"
            >
              Žinutė (neprivaloma)
            </label>
            <textarea
              id="booking-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Pvz., patogiausias metas po pietų (prašome neįrašyti sveikatos istorijos)."
              className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-ivory-soft)] hairline text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-bronze-deep)] resize-y"
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full py-3 rounded-lg text-sm font-medium cursor-pointer"
          >
            Paruošti užklausos tekstą
          </button>
        </form>

        {/* Prepared message preview & honest send-in-own-app actions */}
        {preparedText && (
          <div className="mt-6 pt-6 hairline-t animate-soft-in" aria-live="polite">
            <p className="text-xs font-medium text-[var(--color-bronze-deep)]">
              Paruošta žinutė (dar neišsiųsta)
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)]">
              Kad užklausa pasiektų saloną, pasirinkite el. paštą arba SMS ir{' '}
              <strong className="font-medium text-[var(--color-ink)]">
                išsiųskite žinutę savo programoje
              </strong>
              .
            </p>

            <pre className="mt-3 p-4 rounded-xl bg-[var(--color-sand-light)]/75 hairline text-xs leading-relaxed text-[var(--color-ink)] whitespace-pre-wrap font-sans">
              {preparedText}
            </pre>

            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              <a
                href={mailtoHref}
                className="btn-bronze px-4 py-3 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Atidaryti el. pašte
              </a>
              <a
                href={smsHref}
                className="btn-secondary px-4 py-3 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                Atidaryti SMS
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="mt-3 w-full py-2.5 rounded-lg hairline text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-sand-light)] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--color-sage-deep)]" aria-hidden="true" />
                  Tekstas nukopijuotas
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Nukopijuoti tekstą
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
