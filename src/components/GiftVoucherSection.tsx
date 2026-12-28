import { useState } from 'react';
import { Gift } from 'lucide-react';
import { BUSINESS_DATA } from '../data/businessData';
import { GIFT_VOUCHER_AMOUNTS, SERVICE_CATEGORIES } from '../data/servicesData';
import { BrandMark } from './BrandMark';

interface GiftVoucherSectionProps {
  onInquireVoucher: (prefilledLabel: string, opener: HTMLElement | null) => void;
}

export function GiftVoucherSection({ onInquireVoucher }: GiftVoucherSectionProps) {
  const [mode, setMode] = useState<'suma' | 'paslauga'>('suma');
  const [selectedAmount, setSelectedAmount] = useState<number>(75);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICE_CATEGORIES[0].id);

  const selectedService =
    SERVICE_CATEGORIES.find((s) => s.id === selectedServiceId) ?? SERVICE_CATEGORIES[0];

  const amountDisplay =
    customAmount.trim() && Number(customAmount) > 0
      ? `${Number(customAmount)} €`
      : `${selectedAmount} €`;

  const voucherSummary =
    mode === 'suma'
      ? `Dovanų kuponas (${amountDisplay})`
      : `Dovanų kuponas – ${selectedService.title}`;

  return (
    <section
      id="dovanu-kuponai"
      className="py-20 md:py-28 surface-sand hairline-t hairline-b"
      aria-labelledby="voucher-heading"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Elegant Gift Voucher Card Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-2xl bg-[var(--color-ink)] text-[var(--color-ivory)] p-7 sm:p-10 flex flex-col justify-between overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 w-72 h-72 rounded-full border border-[#dcccb9]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 w-52 h-52 rounded-full border border-[#a57c58]/30"
              />

              <div className="flex items-center justify-between gap-4 relative">
                <div className="inline-flex items-center gap-3">
                  <BrandMark className="w-8 h-8" />
                  <span className="font-display text-xl sm:text-2xl font-medium tracking-wide text-[var(--color-ivory)]">
                    {BUSINESS_DATA.name}
                  </span>
                </div>
                <span className="text-xs text-[#dcccb9] whitespace-nowrap">Dovanų kuponas</span>
              </div>

              <div className="relative">
                <p className="text-xs tracking-wide text-[#dcccb9]">
                  {mode === 'suma' ? 'Pageidaujama suma' : 'Pasirinkta kategorija'}
                </p>
                <p className="mt-1.5 font-display text-3xl sm:text-5xl font-medium text-[var(--color-ivory)] tabular-nums">
                  {mode === 'suma' ? amountDisplay : selectedService.title}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#f7f2e9]/15 text-xs text-[#dcccb9] relative">
                <span>{BUSINESS_DATA.address}</span>
                <span className="tabular-nums">{BUSINESS_DATA.phoneDisplay}</span>
              </div>
            </div>
          </div>

          {/* Right: Selection & Inquiry CTA */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[var(--color-bronze-deep)] mb-3">
              Rami dovana artimiesiems
            </p>
            <h2
              id="voucher-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.12] text-[var(--color-ink)]"
            >
              Dovanų kuponai
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)] max-w-[50ch]">
              Pasirinkite pageidaujamą sumą arba paslaugų kategoriją ir pateikite užklausą.
              Dėl kupono paruošimo, galiojimo sąlygų ir atsiskaitymo susitarsite tiesiogiai su
              salonu – internetu mokėjimai nevykdomi.
            </p>

            {/* Mode Switch */}
            <div
              className="mt-7 inline-flex p-1 rounded-xl bg-[var(--color-ivory)] hairline"
              role="tablist"
              aria-label="Pasirinkite dovanų kupono tipą"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'suma'}
                onClick={() => setMode('suma')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'suma'
                    ? 'bg-[var(--color-ink)] text-[var(--color-ivory)]'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                Pagal sumą
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'paslauga'}
                onClick={() => setMode('paslauga')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'paslauga'
                    ? 'bg-[var(--color-ink)] text-[var(--color-ivory)]'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                Pagal paslaugą
              </button>
            </div>

            {mode === 'suma' ? (
              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap gap-2.5">
                  {GIFT_VOUCHER_AMOUNTS.map((amount) => {
                    const active = !customAmount.trim() && selectedAmount === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amount);
                          setCustomAmount('');
                        }}
                        className={`px-5 py-2.5 rounded-lg text-sm font-medium tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'bg-[var(--color-bronze-deep)] text-[var(--color-ivory-soft)]'
                            : 'bg-[var(--color-ivory)] text-[var(--color-ink)] hairline hover:border-[var(--color-bronze-deep)]'
                        }`}
                      >
                        {amount} €
                      </button>
                    );
                  })}
                </div>
                <div className="max-w-[220px]">
                  <label
                    htmlFor="custom-voucher-amount"
                    className="block text-xs text-[var(--color-ink-muted)] mb-1.5"
                  >
                    Arba kita pageidaujama suma (€)
                  </label>
                  <input
                    id="custom-voucher-amount"
                    type="number"
                    min="10"
                    step="5"
                    inputMode="numeric"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Pvz., 120"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-ivory)] hairline text-sm text-[var(--color-ink)] tabular-nums focus:outline-none focus:border-[var(--color-bronze-deep)]"
                  />
                </div>
              </div>
            ) : (
              <div className="mt-6 max-w-md">
                <label
                  htmlFor="voucher-service-select"
                  className="block text-xs text-[var(--color-ink-muted)] mb-1.5"
                >
                  Pasirinkite paslaugos kategoriją
                </label>
                <select
                  id="voucher-service-select"
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[var(--color-ivory)] hairline text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-bronze-deep)]"
                >
                  {SERVICE_CATEGORIES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="mt-8">
              <button
                type="button"
                onClick={(e) => onInquireVoucher(voucherSummary, e.currentTarget)}
                className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-lg text-sm font-medium cursor-pointer"
              >
                <Gift className="w-4 h-4" aria-hidden="true" />
                Teirautis dėl kupono
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
