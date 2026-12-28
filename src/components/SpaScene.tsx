import { Component, lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  RITUAL_THEMES,
  SERVICE_CATEGORIES,
  type RitualThemeId,
  type ServiceCategory,
} from '../data/servicesData';

const LazySpaCanvas = lazy(() => import('./spa3d/SpaCanvas'));

interface SpaSceneProps {
  onSelectService: (service: ServiceCategory) => void;
  onBookService: (serviceLabel: string) => void;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticSpaFallback({ theme }: { theme: RitualThemeId }) {
  const palette =
    theme === 'veidas'
      ? { bg: '#EDF0EA', ring: '#879786', stone: '#5B655D', water: '#9FB3A6' }
      : theme === 'dviem'
        ? { bg: '#ECE0D0', ring: '#A57C58', stone: '#302A26', water: '#9E9382' }
        : { bg: '#EFE7DA', ring: '#A57C58', stone: '#3C3632', water: '#829485' };

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center px-6 text-center transition-colors duration-500"
      style={{ backgroundColor: palette.bg }}
    >
      <svg
        viewBox="0 0 360 220"
        className="w-full max-w-sm h-auto"
        role="img"
        aria-label="Statinė SPA akmenų ir ramaus vandens iliustracija"
      >
        <ellipse cx="180" cy="148" rx="142" ry="44" fill="#DCCCB9" stroke={palette.ring} strokeWidth="1.5" />
        <ellipse cx="180" cy="142" rx="116" ry="33" fill={palette.water} fillOpacity="0.65" />
        <ellipse cx="180" cy="142" rx="82" ry="22" fill="none" stroke="#F7F2E9" strokeWidth="1.2" strokeOpacity="0.65" />
        <ellipse cx="180" cy="142" rx="54" ry="14" fill="none" stroke="#F7F2E9" strokeWidth="1" strokeOpacity="0.45" />
        {theme === 'dviem' ? (
          <>
            <ellipse cx="132" cy="126" rx="34" ry="16" fill={palette.stone} />
            <ellipse cx="132" cy="108" rx="22" ry="11" fill={palette.stone} fillOpacity="0.88" />
            <ellipse cx="222" cy="124" rx="44" ry="20" fill={palette.stone} />
            <ellipse cx="222" cy="100" rx="30" ry="14" fill={palette.stone} fillOpacity="0.88" />
            <ellipse cx="222" cy="82" rx="18" ry="9" fill={palette.stone} fillOpacity="0.78" />
          </>
        ) : (
          <>
            <ellipse cx="180" cy="126" rx="50" ry="22" fill={palette.stone} />
            <ellipse cx="180" cy="100" rx="34" ry="15" fill={palette.stone} fillOpacity="0.9" />
            <ellipse cx="180" cy="80" rx="20" ry="9.5" fill={palette.stone} fillOpacity="0.8" />
          </>
        )}
        <path
          d="M90 156C106 146 124 148 136 158"
          stroke="#5E6D5D"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="110" cy="148" rx="9" ry="4" transform="rotate(-24 110 148)" fill="#879786" />
        <ellipse cx="126" cy="153" rx="8" ry="3.5" transform="rotate(18 126 153)" fill="#879786" />
      </svg>
      <p className="mt-3 text-xs text-[var(--color-ink-muted)] max-w-xs">
        Rodoma statinė iliustracija. Temos ir paslaugų pasirinkimas veikia visiškai įprastai.
      </p>
    </div>
  );
}

export function SpaScene({ onSelectService, onBookService }: SpaSceneProps) {
  const [activeTheme, setActiveTheme] = useState<RitualThemeId>('poilsis');
  const [resetSignal, setResetSignal] = useState(0);
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Check WebGL availability cleanly
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) {
        setWebglSupported(false);
      } else {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch {
      setWebglSupported(false);
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleWebGLFailed = useCallback(() => {
    setWebglSupported(false);
  }, []);

  const currentTheme = RITUAL_THEMES.find((t) => t.id === activeTheme) ?? RITUAL_THEMES[0];
  const matchedServices = SERVICE_CATEGORIES.filter((s) =>
    currentTheme.matchingServiceIds.includes(s.id)
  );

  return (
    <section
      id="atraskite-rituala"
      className="py-20 md:py-28 surface-sand hairline-t hairline-b"
      aria-labelledby="ritual-scene-heading"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Interactive 3D viewport */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:flex-1 min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden bg-[#efe7da] hairline">
              {webglSupported ? (
                <SceneErrorBoundary fallback={<StaticSpaFallback theme={activeTheme} />}>
                  <Suspense fallback={<StaticSpaFallback theme={activeTheme} />}>
                    <LazySpaCanvas
                      theme={activeTheme}
                      resetSignal={resetSignal}
                      reducedMotion={reducedMotion}
                      onWebGLFailed={handleWebGLFailed}
                    />
                  </Suspense>
                </SceneErrorBoundary>
              ) : (
                <StaticSpaFallback theme={activeTheme} />
              )}

              {/* Bottom bar inside viewport (solid rgba, NO backdrop-blur over WebGL) */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
                <p className="text-xs text-[var(--color-ink)] bg-[#f7f2e9]/90 px-3 py-1.5 rounded-lg pointer-events-auto">
                  {webglSupported
                    ? 'Pasukite sceną pele ar pirštu'
                    : 'Statinė vizualizacija'}
                </p>
                {webglSupported && (
                  <button
                    type="button"
                    onClick={() => setResetSignal((prev) => prev + 1)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink)] bg-[#f7f2e9]/92 hover:bg-[#f7f2e9] px-3 py-1.5 rounded-lg hairline transition-colors pointer-events-auto cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Atkurti vaizdą
                  </button>
                )}
              </div>
            </div>
            <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
              Tai paslaugų vizualizacija nuotaikai pasirinkti – ne medicininė diagnostika.
            </p>
          </div>

          {/* Right: "Atraskite savo ritualą" switcher & matched services */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-wide text-[var(--color-bronze-deep)] font-medium mb-3">
                Interaktyvi peržiūra · Nuotaikos gidas
              </p>
              <h2
                id="ritual-scene-heading"
                className="text-3xl sm:text-4xl font-medium text-[var(--color-ink)] leading-[1.15]"
              >
                Atraskite savo ritualą
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
                Pasirinkite norimą poilsio kryptį – 3D scenoje švelniai pasikeis apšvietimas bei
                detalės, o žemiau pamatysite atitinkančias paslaugų kategorijas.
              </p>

              {/* Segmented theme controls */}
              <div
                className="mt-7 inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[var(--color-ivory)] hairline"
                role="tablist"
                aria-label="Pasirinkite ritualo temą"
              >
                {RITUAL_THEMES.map((item) => {
                  const isActive = item.id === activeTheme;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTheme(item.id)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[var(--color-ink)] text-[var(--color-ivory)]'
                          : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-sand-light)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 hairline-t">
                <p className="text-sm font-medium text-[var(--color-ink)]">{currentTheme.subtitle}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {currentTheme.description}
                </p>

                <ul className="mt-6 divide-y divide-[var(--color-line)] hairline-t hairline-b">
                  {matchedServices.map((service) => (
                    <li
                      key={service.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="text-left group cursor-pointer flex-1 min-w-0"
                      >
                        <span className="block text-[15px] font-medium text-[var(--color-ink)] group-hover:text-[var(--color-bronze-deep)] transition-colors">
                          {service.title}
                        </span>
                        <span className="block text-xs text-[var(--color-ink-muted)] mt-0.5 truncate">
                          {service.shortDescription}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-bronze-deep)] hover:text-[var(--color-ink)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        aria-label={`Plačiau apie ${service.title}`}
                      >
                        Plačiau
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onBookService(`${currentTheme.label} – konsultacija ir pasirinkimas`)}
                className="btn-primary w-full sm:w-auto px-7 py-3.5 rounded-lg text-sm font-medium cursor-pointer"
              >
                Registruotis pagal šią temą
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
