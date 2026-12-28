import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_DATA, NAV_ITEMS } from '../data/businessData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenBooking: (opener: HTMLElement | null) => void;
  onPhoneClick: () => void;
}

export function Header({ onOpenBooking, onPhoneClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#f7f2e9]/96 hairline-b">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#pradzia"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 text-[var(--color-ink)]"
        >
          <BrandMark className="w-8 h-8 md:w-9 md:h-9 shrink-0" />
          <span className="font-display text-xl md:text-2xl font-semibold tracking-tight leading-none">
            {BUSINESS_DATA.name}
          </span>
        </a>

        {/* Zone 2: Desktop single-line navigation */}
        <nav
          aria-label="Pagrindinė navigacija"
          className="hidden xl:flex items-center gap-6 text-[13.5px] font-medium text-[var(--color-ink-muted)]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[var(--color-ink)] transition-colors whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[var(--color-bronze-deep)] after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={(e) => onOpenBooking(e.currentTarget)}
            className="hidden sm:inline-flex items-center justify-center btn-bronze px-5 py-2.5 rounded-lg text-[13.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            Registruotis
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg hairline text-[var(--color-ink)] hover:bg-[var(--color-sand-light)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="xl:hidden fixed inset-x-0 top-16 md:top-20 bottom-0 z-50 bg-[var(--color-ivory)] overflow-y-auto animate-soft-in"
        >
          <nav
            aria-label="Mobilioji navigacija"
            className="px-6 py-8 flex flex-col divide-y divide-[var(--color-line)]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 font-display text-2xl font-medium text-[var(--color-ink)] hover:text-[var(--color-bronze-deep)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="px-6 pb-28 pt-4 space-y-4">
            <button
              type="button"
              onClick={(e) => {
                setMobileOpen(false);
                onOpenBooking(e.currentTarget);
              }}
              className="btn-bronze w-full py-3.5 rounded-lg text-sm font-medium cursor-pointer"
            >
              Registruotis vizitui
            </button>
            <a
              href={BUSINESS_DATA.phoneHref}
              onClick={() => {
                onPhoneClick();
                setMobileOpen(false);
              }}
              className="btn-secondary w-full py-3.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {BUSINESS_DATA.phoneDisplay}
            </a>
            <p className="text-xs text-[var(--color-ink-muted)] pt-2">
              {BUSINESS_DATA.address} · {BUSINESS_DATA.hoursShort}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
