import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Box, Microscope, Users } from 'lucide-react';
import type { BookPageId } from './Navbar';

type GasFocusMode = 'full' | 'co2' | 'o2';

const BUBBLES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: 16 + ((i * 37) % 68),
  size: 4 + (i % 4) * 2.5,
  delay: (i * 0.35) % 4,
  duration: 3.4 + (i % 5) * 0.65,
}));

const ALGAE_CELLS = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  cx: 18 + ((i * 29) % 64),
  cy: 18 + ((i * 41) % 66),
  r: 2 + (i % 3) * 1.1,
  duration: 4.5 + (i % 4),
}));

interface HeroSectionProps {
  onNavigate: (page: BookPageId) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [chamberIlluminated, setChamberIlluminated] = useState(true);
  const [gasMode, setGasMode] = useState<GasFocusMode>('full');
  const [bgError, setBgError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 7, y: nx * 9 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section className="relative overflow-hidden border-b border-[#DCE5E0] bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(10,15,13,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,15,13,0.04) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
        {/* Left Column: Crisp Black & White Typography + View Our Model CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-semibold tracking-wider text-[#059669]">
            Environmental Biotechnology · Vertical Photobioreactor
          </p>

          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0A0F0D] sm:text-5xl lg:text-6xl">
            Algae Green{' '}
            <span className="text-[#059669]">Panel</span>
          </h1>

          <p className="mt-3 font-display text-lg font-semibold text-[#0A0F0D] sm:text-2xl">
            &ldquo;Turning Urban CO₂ into Cleaner Air&rdquo;
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#3D4F46] sm:text-base">
            An innovative biotechnology and engineering concept exploring how
            microalgae utilize carbon dioxide through photosynthesis while
            producing oxygen and algal biomass.
          </p>

          {/* Primary Home CTAs with Dedicated "View Our Model" Button */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('model')}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0A0F0D] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#059669] active:scale-[0.98] sm:flex-initial whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0F0D]"
            >
              <Box className="h-4 w-4 text-[#39FF88]" />
              <span>View Our Model</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('biology')}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE5E0] bg-[#F8FAF9] px-5 py-3 text-sm font-semibold text-[#0A0F0D] transition-colors hover:border-[#0A0F0D] hover:bg-white sm:flex-initial whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
            >
              <Microscope className="h-4 w-4 text-[#059669]" />
              <span>Explore Science</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#DCE5E0] bg-white px-4 py-3 text-sm font-semibold text-[#0A0F0D] transition-colors hover:border-[#0A0F0D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
            >
              <Users className="h-4 w-4 text-[#059669]" />
              <span>Team</span>
            </button>
          </div>

          {/* Interactive 3-Step Reactor Sync Strip */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => setGasMode('co2')}
              className={`rounded-xl border p-3 text-left transition-colors ${
                gasMode === 'co2'
                  ? 'border-[#0A0F0D] bg-white shadow-sm'
                  : 'border-transparent hover:bg-white'
              }`}
            >
              <p className="font-mono text-[11px] font-bold text-[#059669]">
                01 · Air In
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#0A0F0D]">
                CO₂-rich air enters the illuminated chamber
              </p>
            </button>
            <button
              type="button"
              onClick={() => {
                setGasMode('full');
                setChamberIlluminated(true);
              }}
              className={`rounded-xl border p-3 text-left transition-colors ${
                gasMode === 'full'
                  ? 'border-[#0A0F0D] bg-white shadow-sm'
                  : 'border-transparent hover:bg-white'
              }`}
            >
              <p className="font-mono text-[11px] font-bold text-[#059669]">
                02 · Algae Action
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#0A0F0D]">
                Microalgae absorb CO₂ using light energy
              </p>
            </button>
            <button
              type="button"
              onClick={() => setGasMode('o2')}
              className={`rounded-xl border p-3 text-left transition-colors ${
                gasMode === 'o2'
                  ? 'border-[#0A0F0D] bg-white shadow-sm'
                  : 'border-transparent hover:bg-white'
              }`}
            >
              <p className="font-mono text-[11px] font-bold text-[#059669]">
                03 · Clean Output
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#0A0F0D]">
                Oxygen gas &amp; algal biomass are produced
              </p>
            </button>
          </div>
        </motion.div>

        {/* Right Column: High-Contrast Obsidian 3D Reactor Showcase */}
        <motion.div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className="relative rounded-3xl border border-[#DCE5E0] bg-[#070E0B] p-4 sm:p-6 lg:col-span-6"
        >
          {/* Subtle Lab Backdrop inside the Obsidian Showcase Card */}
          {!bgError && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
            >
              <img
                src="/src/assets/images/hero_bioreactor_lab_1794930826127.jpg"
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setBgError(true)}
                className="animate-ken-burns h-full w-full object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070E0B] via-[#070E0B]/60 to-[#070E0B]/70" />
            </div>
          )}

          <div className="relative">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <div className="flex items-center gap-1 rounded-lg border border-[#1E3F31] bg-[#0B1712] p-0.5">
                {(['full', 'co2', 'o2'] as GasFocusMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setGasMode(mode)}
                    className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                      gasMode === mode
                        ? 'bg-[#39FF88] text-[#050B09]'
                        : 'text-[#C2D4CB] hover:text-white'
                    }`}
                  >
                    {mode === 'full' ? 'Full Cycle' : mode === 'co2' ? 'CO₂ In' : 'O₂ Out'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setChamberIlluminated((prev) => !prev)}
                className="rounded-lg border border-[#1E3F31] bg-[#0B1712] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#39FF88]"
              >
                {chamberIlluminated ? 'LED: On' : 'LED: Dim'}
              </button>
            </div>

            <div
              className="relative mx-auto w-full max-w-[380px] transition-transform duration-200 ease-out"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div className="relative mx-auto aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-[#2C6B4F] bg-[#071510]/90 shadow-[0_24px_60px_rgba(0,200,120,0.2)]">
                {/* Top LED Array */}
                <div
                  className={`absolute inset-x-4 top-3 h-2.5 rounded-sm transition-opacity duration-300 ${
                    chamberIlluminated
                      ? 'bg-[#F4FFF8] shadow-[0_0_24px_rgba(57,255,136,0.8)] opacity-100'
                      : 'bg-[#1D3C2E] opacity-40'
                  }`}
                />
                {chamberIlluminated && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-5 h-52 bg-gradient-to-b from-[#39FF88]/22 via-[#00C878]/8 to-transparent"
                  />
                )}

                {/* Left Air Inlet (CO2) */}
                <div
                  className={`absolute top-12 left-0 flex items-center gap-2 transition-opacity ${
                    gasMode === 'o2' ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <div className="flex h-11 w-3.5 items-center justify-center rounded-r border border-l-0 border-[#2D5E47] bg-[#0A1E16]">
                    <span className="h-5 w-0.5 rounded-full bg-white" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-white">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-300" />
                    <span>CO₂ In →</span>
                  </div>
                </div>

                {/* Right O2 Outlet */}
                <div
                  className={`absolute top-12 right-0 flex items-center gap-2 transition-opacity ${
                    gasMode === 'co2' ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#39FF88]">
                    <span>→ O₂ Out</span>
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#39FF88]" />
                  </div>
                  <div className="flex h-11 w-3.5 items-center justify-center rounded-l border border-r-0 border-[#2D5E47] bg-[#0A1E16]">
                    <span className="h-5 w-0.5 rounded-full bg-[#39FF88]" />
                  </div>
                </div>

                {/* Liquid Chamber */}
                <div
                  className={`absolute inset-x-3 top-20 bottom-14 overflow-hidden rounded-xl border border-[#39FF88]/30 transition-all duration-500 ${
                    chamberIlluminated
                      ? 'bg-gradient-to-b from-[#0E5938]/90 via-[#083F27]/95 to-[#042416]'
                      : 'bg-gradient-to-b from-[#07261A] to-[#04140D]'
                  }`}
                >
                  {ALGAE_CELLS.map((cell) => (
                    <span
                      key={cell.id}
                      aria-hidden="true"
                      className="animate-float-slow absolute rounded-full bg-[#39FF88]/75"
                      style={{
                        left: `${cell.cx}%`,
                        top: `${cell.cy}%`,
                        width: `${cell.r * 2}px`,
                        height: `${cell.r * 2}px`,
                        animationDuration: `${cell.duration}s`,
                      }}
                    />
                  ))}

                  <div className="absolute bottom-2 left-1/2 h-3 w-16 -translate-x-1/2 rounded-sm border border-[#2D5E47] bg-[#10261D]" />

                  {BUBBLES.map((bubble) => (
                    <span
                      key={bubble.id}
                      aria-hidden="true"
                      className="animate-rise-bubble absolute bottom-5 rounded-full border border-white/50 bg-[#39FF88]/25"
                      style={{
                        left: `${bubble.left}%`,
                        width: `${bubble.size}px`,
                        height: `${bubble.size}px`,
                        animationDelay: `${bubble.delay}s`,
                        animationDuration: `${bubble.duration}s`,
                      }}
                    />
                  ))}
                </div>

                {/* Base Electronics */}
                <div className="absolute inset-x-0 bottom-0 flex h-14 items-center justify-between border-t border-[#1D4031] bg-[#08120E] px-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded border border-[#1B3A2C] bg-[#050B09] px-2 py-1 font-mono text-[10px] text-[#39FF88]">
                      O₂ Sensor
                    </span>
                    <span className="rounded border border-[#1B3A2C] bg-[#050B09] px-2 py-1 font-mono text-[10px] text-white">
                      CO₂ Sensor
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#C2D4CB]">
                    13 cm Chamber
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
