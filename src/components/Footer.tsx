import { BUSINESS_DATA, NAV_ITEMS } from '../data/businessData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onPhoneClick: () => void;
}

export function Footer({ onPhoneClick }: FooterProps) {
  return (
    <footer className="bg-[var(--color-ink)] text-[var(--color-ivory)] pt-16 pb-24 md:pb-12">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-[#f7f2e9]/15">
          {/* Brand & Demo Note */}
          <div className="md:col-span-5">
            <a href="#pradzia" className="inline-flex items-center gap-3 text-[var(--color-ivory)]">
              <BrandMark className="w-9 h-9 shrink-0" />
              <span className="font-display text-2xl font-medium leading-none">
                {BUSINESS_DATA.name}
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#dcccb9] max-w-[42ch]">
              {BUSINESS_DATA.demoNotice}
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-wide text-[#dcccb9] mb-4">Navigacija</p>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={`footer-${item.href}`}>
                  <a
                    href={item.href}
                    className="text-[#f7f2e9]/85 hover:text-[#dcccb9] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts Mirror */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#dcccb9] mb-4">Kontaktai</p>
            <ul className="space-y-2.5 text-sm text-[#f7f2e9]/90">
              <li>{BUSINESS_DATA.address}</li>
              <li>
                <a
                  href={BUSINESS_DATA.phoneHref}
                  onClick={onPhoneClick}
                  className="hover:text-[#dcccb9] transition-colors tabular-nums"
                >
                  {BUSINESS_DATA.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_DATA.emailHref}
                  className="hover:text-[#dcccb9] transition-colors break-all"
                >
                  {BUSINESS_DATA.email}
                </a>
              </li>
              <li className="text-[#dcccb9]">{BUSINESS_DATA.hoursShort}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#dcccb9]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_DATA.name}. Svetainės atnaujinimo demonstracija.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#privatumas" className="hover:text-[#f7f2e9] transition-colors">
              Privatumas ir analitika
            </a>
            <a href="#duk" className="hover:text-[#f7f2e9] transition-colors">
              DUK
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
