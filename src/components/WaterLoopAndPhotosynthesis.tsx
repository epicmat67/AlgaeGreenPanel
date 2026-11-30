import { useState } from 'react';
import { Droplets, Sun, ArrowRight } from 'lucide-react';

type FlowSpeed = 'slow' | 'standard' | 'high';

const WATER_STAGES = [
  'Water Tank',
  'Water Pump',
  'Algae Panel',
  'Collection Tank',
  'Recirculation',
];

const CIRCULATION_BENEFITS = [
  'Helps distribute dissolved nutrients uniformly throughout the liquid medium.',
  'Supports continuous mixing so microalgae cells do not settle at the base.',
  'Improves light exposure by rotating cells near the illuminated glass surfaces.',
  'Helps maintain a more uniform thermal and chemical culture environment.',
  'Supports continuous prototype operation alongside collection tank sampling.',
];

interface EquationTerm {
  id: 'co2' | 'h2o' | 'light' | 'biomass' | 'o2';
  symbol: string;
  name: string;
  explanation: string;
}

const EQUATION_TERMS: EquationTerm[] = [
  {
    id: 'co2',
    symbol: 'CO₂',
    name: 'Carbon Dioxide',
    explanation:
      'Ambient CO₂ enters the photobioreactor and dissolves into the culture medium, providing carbon atoms for organic synthesis.',
  },
  {
    id: 'h2o',
    symbol: 'H₂O',
    name: 'Water Medium',
    explanation:
      'Water serves as both the liquid suspension habitat and the electron donor split during light-dependent reactions.',
  },
  {
    id: 'light',
    symbol: 'Light Energy',
    name: 'LED / Solar Photons',
    explanation:
      'Photons strike chlorophyll molecules inside the chloroplast, energizing electrons that drive carbon fixation.',
  },
  {
    id: 'biomass',
    symbol: 'Organic Matter',
    name: 'Algal Biomass',
    explanation:
      'Fixed carbon builds carbohydrates, lipids, and proteins—forming collectable microalgae biomass.',
  },
  {
    id: 'o2',
    symbol: 'O₂',
    name: 'Oxygen Gas',
    explanation:
      'Oxygen molecules formed during water photolysis diffuse out of cells and rise as bubbles toward the exhaust port.',
  },
];

export default function WaterLoopAndPhotosynthesis() {
  const [flowSpeed, setFlowSpeed] = useState<FlowSpeed>('standard');
  const [activeTerm, setActiveTerm] = useState<EquationTerm>(EQUATION_TERMS[2]);
  const [photonIntensity, setPhotonIntensity] = useState<number>(85);

  const animDuration =
    flowSpeed === 'slow' ? '3.4s' : flowSpeed === 'standard' ? '2s' : '1.1s';
  const photonDur = `${Math.max(0.5, 2.2 - (photonIntensity / 100) * 1.4).toFixed(2)}s`;

  return (
    <>
      {/* SECTION 7: WATER AND ALGAE CIRCULATION */}
      <section className="border-b border-[#DCE5E0] bg-[#F8FAF9] py-10 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#059669]">
                05 · Fluid Dynamics
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
                The Continuous Water Loop
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3D4F46] sm:text-base">
                Static water causes algae sedimentation and uneven light
                exposure. A continuous hydraulic circuit powered by an inline
                water motor circulates culture between the main panel and the
                collection tank.
              </p>

              <ul className="mt-5 space-y-2.5">
                {CIRCULATION_BENEFITS.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 font-mono text-xs font-bold text-[#059669]">
                      0{idx + 1}
                    </span>
                    <span className="text-[#3D4F46]">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#DCE5E0] bg-[#0A0F0D] p-4 text-white sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E2E27] pb-4">
                <div className="flex items-center gap-2.5">
                  <Droplets className="h-5 w-5 text-[#60A5FA]" />
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Closed Hydraulic Recirculation Diagram
                    </h3>
                    <p className="text-xs text-[#C2D4CB]">
                      Adjust pump circulation speed to observe fluid velocity
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 rounded-lg border border-[#1E3A2D] bg-[#050B09] p-1">
                  {(['slow', 'standard', 'high'] as FlowSpeed[]).map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setFlowSpeed(spd)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                        flowSpeed === spd
                          ? 'bg-[#39FF88] text-[#050B09]'
                          : 'text-[#C2D4CB] hover:text-white'
                      }`}
                    >
                      {spd === 'high' ? 'High Mixing' : spd}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-xs">
                {WATER_STAGES.map((stage, idx) => (
                  <div key={stage} className="flex items-center gap-1.5">
                    <span className="rounded-md border border-[#1E3A2D] bg-[#050B09] px-2.5 py-1 font-medium text-white">
                      {stage}
                    </span>
                    {idx < WATER_STAGES.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-[#39FF88]" />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-[#1E2E27] bg-[#050B09] p-3">
                <svg
                  viewBox="0 0 640 250"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Animated continuous water and microalgae circulation loop"
                >
                  <defs>
                    <linearGradient id="fluidGlow" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="50%" stopColor="#00C878" />
                      <stop offset="100%" stopColor="#39FF88" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M 95 186 L 95 70 L 320 70 L 545 70 L 545 186 L 320 186 Z"
                    fill="none"
                    stroke="#0F2D21"
                    strokeWidth="12"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 95 186 L 95 70 L 320 70 L 545 70 L 545 186 L 320 186 Z"
                    fill="none"
                    stroke="url(#fluidGlow)"
                    strokeWidth="4"
                    strokeLinejoin="round"
                    strokeDasharray="12 10"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="44"
                      to="0"
                      dur={animDuration}
                      repeatCount="indefinite"
                    />
                  </path>

                  <rect x="44" y="148" width="104" height="72" rx="6" fill="#081A14" stroke="#38BDF8" strokeWidth="1.6" />
                  <rect x="48" y="170" width="96" height="46" rx="3" fill="#0E4B63" fillOpacity="0.65" />
                  <text x="96" y="194" textAnchor="middle" fill="#F4FFF8" fontSize="11" fontWeight="600">
                    Water Tank
                  </text>

                  <circle cx="95" cy="70" r="24" fill="#092118" stroke="#39FF88" strokeWidth="1.8" />
                  <text x="95" y="74" textAnchor="middle" fill="#39FF88" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    PUMP
                  </text>

                  <rect x="230" y="32" width="180" height="76" rx="6" fill="#082419" stroke="#39FF88" strokeWidth="1.8" />
                  <rect x="236" y="40" width="168" height="60" rx="3" fill="#0B5B34" fillOpacity="0.6" />
                  <text x="320" y="66" textAnchor="middle" fill="#F4FFF8" fontSize="12" fontWeight="600">
                    Algae Panel
                  </text>
                  <text x="320" y="83" textAnchor="middle" fill="#39FF88" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    Mixing + Light Exposure
                  </text>

                  <rect x="492" y="148" width="108" height="72" rx="6" fill="#081A14" stroke="#00C878" strokeWidth="1.6" />
                  <rect x="496" y="172" width="100" height="44" rx="3" fill="#0D6339" fillOpacity="0.7" />
                  <text x="546" y="194" textAnchor="middle" fill="#F4FFF8" fontSize="11" fontWeight="600">
                    Collection Tank
                  </text>

                  <rect x="252" y="170" width="136" height="30" rx="4" fill="#050B09" stroke="#1E4735" />
                  <text x="320" y="189" textAnchor="middle" fill="#C2D4CB" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    Recirculation Return
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: THE SCIENCE — PHOTOSYNTHESIS */}
      <section className="border-b border-[#DCE5E0] bg-white py-10 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#059669]">
              06 · Biochemical Mechanism
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
              The Power of Photosynthesis
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3D4F46] sm:text-base">
              Tap any term in the equation below to inspect its role inside
              illuminated microalgae cells.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-center gap-2 text-center sm:gap-3">
              {EQUATION_TERMS.map((term, idx) => {
                const isSelected = activeTerm.id === term.id;
                return (
                  <div key={term.id} className="flex items-center gap-2 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTerm(term)}
                      className={`rounded-xl border px-3 py-2 font-mono text-xs font-bold transition-all sm:px-4 sm:py-3 sm:text-base ${
                        isSelected
                          ? 'border-[#0A0F0D] bg-[#0A0F0D] text-[#39FF88] shadow-sm'
                          : 'border-[#DCE5E0] bg-white text-[#0A0F0D] hover:border-[#0A0F0D]'
                      }`}
                    >
                      {term.symbol}
                    </button>
                    {idx < 2 && (
                      <span className="font-mono text-base font-bold text-[#3D4F46]">
                        +
                      </span>
                    )}
                    {idx === 2 && (
                      <span className="font-mono text-lg font-bold text-[#059669]">
                        →
                      </span>
                    )}
                    {idx === 3 && (
                      <span className="font-mono text-base font-bold text-[#3D4F46]">
                        +
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="overflow-hidden rounded-xl border border-[#DCE5E0] bg-[#0A0F0D] p-3 lg:col-span-7">
                <svg
                  viewBox="0 0 600 250"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Animated photosynthesis reaction inside a microalgae cell"
                >
                  <g opacity={photonIntensity / 100}>
                    {[150, 210, 270].map((lx, i) => (
                      <line
                        key={i}
                        x1={lx - 35}
                        y1="14"
                        x2={lx + 20}
                        y2="92"
                        stroke="#FACC15"
                        strokeWidth={activeTerm.id === 'light' ? '3.2' : '2'}
                        strokeDasharray="6 6"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="24"
                          to="0"
                          dur={photonDur}
                          repeatCount="indefinite"
                        />
                      </line>
                    ))}
                    <text x="115" y="28" fill="#FACC15" fontSize="11" fontFamily="JetBrains Mono, monospace">
                      Light Energy ({photonIntensity}% Photons)
                    </text>
                  </g>

                  <ellipse
                    cx="300"
                    cy="144"
                    rx="118"
                    ry="76"
                    fill="#09291C"
                    stroke={activeTerm.id === 'biomass' ? '#39FF88' : '#256146'}
                    strokeWidth="2.5"
                  />
                  <ellipse
                    cx="292"
                    cy="146"
                    rx="74"
                    ry="45"
                    fill="#0E4A31"
                    stroke="#39FF88"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                  <text x="292" y="142" textAnchor="middle" fill="#F4FFF8" fontSize="12" fontWeight="600">
                    Microalgae Chloroplast
                  </text>
                  <text x="292" y="161" textAnchor="middle" fill="#39FF88" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    Carbon Fixation → Biomass
                  </text>

                  <path d="M 48 114 L 172 128" stroke="#E2E8F0" strokeWidth={activeTerm.id === 'co2' ? '3' : '1.8'} strokeDasharray="6 4" />
                  <text x="42" y="104" fill="#F4FFF8" fontSize="12" fontFamily="JetBrains Mono, monospace">
                    CO₂ In
                  </text>

                  <path d="M 48 184 L 176 164" stroke="#60A5FA" strokeWidth={activeTerm.id === 'h2o' ? '3' : '1.8'} strokeDasharray="6 4" />
                  <text x="42" y="202" fill="#60A5FA" fontSize="12" fontFamily="JetBrains Mono, monospace">
                    H₂O In
                  </text>

                  <path d="M 424 124 L 548 102" stroke="#39FF88" strokeWidth={activeTerm.id === 'o2' ? '3.2' : '2'} strokeDasharray="6 4" />
                  <text x="478" y="92" fill="#39FF88" fontSize="12" fontFamily="JetBrains Mono, monospace">
                    O₂ Released
                  </text>

                  <path d="M 418 168 L 548 188" stroke="#00C878" strokeWidth={activeTerm.id === 'biomass' ? '3.2' : '2'} />
                  <text x="448" y="210" fill="#F4FFF8" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    Organic Biomass
                  </text>
                </svg>
              </div>

              <div className="rounded-xl border border-[#DCE5E0] bg-white p-5 lg:col-span-5">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#059669]">
                  <Sun className="h-4 w-4" />
                  <span>Active Reaction Step</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0A0F0D] sm:text-2xl">
                  {activeTerm.symbol} — {activeTerm.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D4F46]">
                  {activeTerm.explanation}
                </p>

                <div className="mt-4 rounded-xl border border-[#DCE5E0] bg-[#F8FAF9] p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="photon-slider" className="font-bold text-[#0A0F0D]">
                      Simulated Photon Energy
                    </label>
                    <span className="font-mono font-bold text-[#059669] tabular-nums">
                      {photonIntensity}%
                    </span>
                  </div>
                  <input
                    id="photon-slider"
                    type="range"
                    min={10}
                    max={100}
                    value={photonIntensity}
                    onChange={(e) => setPhotonIntensity(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer accent-[#059669]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
