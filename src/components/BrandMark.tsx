import { BUSINESS_DATA } from '../data/businessData';

interface BrandMarkProps {
  className?: string;
}

/**
 * Originalus demonstracinis ženklas (subalansuoti akmenys ir lapas).
 * Atitinka public/favicon.svg. Jei BUSINESS_DATA.logoUrl nurodytas, rodo tikrą logotipą.
 */
export function BrandMark({ className = 'w-9 h-9' }: BrandMarkProps) {
  if (BUSINESS_DATA.logoUrl) {
    return (
      <img
        src={BUSINESS_DATA.logoUrl}
        alt={`${BUSINESS_DATA.name} logotipas`}
        className={`${className} object-contain`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#F7F2E9" stroke="#DCCCB9" strokeWidth="1.5" />
      <path
        d="M17 44.5C17 37.8 23.8 33.5 32.5 33.5C41.2 33.5 48 37.8 48 44.5C48 48.2 41.2 50 32.5 50C23.8 50 17 48.2 17 44.5Z"
        fill="#DCCCB9"
        stroke="#A57C58"
        strokeWidth="1.6"
      />
      <path
        d="M23.5 32.2C23.5 28.4 27.6 25.5 32.5 25.5C37.4 25.5 41.5 28.4 41.5 32.2C41.5 34.8 37.4 36.4 32.5 36.4C27.6 36.4 23.5 34.8 23.5 32.2Z"
        fill="#879786"
        fillOpacity="0.32"
        stroke="#879786"
        strokeWidth="1.6"
      />
      <path
        d="M32.5 13C35.8 16.4 37.2 20.1 35.4 23.6C34.2 25.9 32.5 26.8 32.5 26.8C32.5 26.8 30.8 25.9 29.6 23.6C27.8 20.1 29.2 16.4 32.5 13Z"
        fill="#A57C58"
      />
      <path
        d="M32.5 16.5V25.5"
        stroke="#F7F2E9"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
