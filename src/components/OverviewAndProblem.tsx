import { useState } from 'react';
import { motion } from 'motion/react';
import { Wind, Leaf, Sprout, Cpu } from 'lucide-react';

const OVERVIEW_CARDS = [
  {
    index: '01',
    title: 'CO₂ Utilisation',
    description:
      'Microalgae use carbon dioxide dissolved in the culture medium as a carbon source during photosynthesis.',
    discipline: 'Biotechnology',
    icon: Wind,
  },
  {
    index: '02',
    title: 'Oxygen Production',
    description:
      'Oxygen is generated as a natural photosynthetic byproduct and released from the illuminated liquid chamber.',
    discipline: 'Environmental Science',
    icon: Leaf,
  },
  {
    index: '03',
    title: 'Algal Biomass',
    description:
      'Growing microalgae produce organic biomass that can be collected in the secondary tank and studied.',
    discipline: 'Bio-Resource Study',
    icon: Sprout,
  },
  {
    index: '04',
    title: 'Smart Monitoring',
    description:
      'Electronic sensors and an Arduino-based architecture help observe environmental gas and system parameters.',
    discipline: 'Electronics & Control',
    icon: Cpu,
  },
];

const URBAN_STRESS_FACTORS = [
  {
    label: 'Urban CO₂ Concentration Pressure',
    conceptualNote: 'Dense traffic & combustion',
    stressLevel: 86,
    greenLevel: 44,
  },
  {
    label: 'Airborne Particulate & Smog Load',
    conceptualNote: 'Exhaust buildup in street canyons',
    stressLevel: 78,
    greenLevel: 38,
  },
  {
    label: 'Ground-Level Green Space',
    conceptualNote: 'Dense buildings limit trees',
    stressLevel: 22,
    greenLevel: 74,
  },
];

export default function OverviewAndProblem() {
  const [cityBlend, setCityBlend] = useState(65);
  const greenRatio = cityBlend / 100;

  return (
    <>
      {/* SECTION 3: PROJECT OVERVIEW */}
      <section className="border-b border-[#DCE5E0] bg-[#F8FAF9] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#059669]">
                01 · Project Overview
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
                Engineering a Greener Urban Future
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#3D4F46] sm:text-base">
                The Algae Green Panel is a vertical photobioreactor concept
                demonstrating biological CO₂ utilization through microalgae—uniting
                five disciplines in one compact prototype.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-[#DCE5E0] py-3 text-xs text-[#3D4F46]">
            <span className="font-bold text-[#0A0F0D]">Disciplines:</span>
            <span>Biotechnology</span>
            <span aria-hidden="true">·</span>
            <span>Environmental Science</span>
            <span aria-hidden="true">·</span>
            <span>Mechanical Engineering</span>
            <span aria-hidden="true">·</span>
            <span>Electronics</span>
            <span aria-hidden="true">·</span>
            <span>Sustainable Architecture</span>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OVERVIEW_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-white p-5 transition-colors hover:border-[#0A0F0D]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#059669]">
                        {card.index}
                      </span>
                      <Icon className="h-5 w-5 text-[#0A0F0D] transition-colors group-hover:text-[#059669]" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#0A0F0D]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D4F46]">
                      {card.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[#EBF0ED] pt-3 text-xs font-medium text-[#52655C]">
                    {card.discipline}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: THE PROBLEM */}
      <section className="border-b border-[#DCE5E0] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#059669]">
                02 · Urban Challenge
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
                Why Do We Need an Algae Green Wall?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3D4F46]">
                Modern cities concentrate emissions into vertical corridors
                where ground-level trees have scarce space. Vertical biological
                systems offer a promising research direction alongside urban
                sustainability strategies.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#0A0F0D]">
                <li className="border-b border-[#EBF0ED] pb-2.5">
                  <span className="font-bold text-[#059669]">Rising CO₂ Emissions: </span>
                  <span className="text-[#3D4F46]">Dense transport and energy use elevate local CO₂.</span>
                </li>
                <li className="border-b border-[#EBF0ED] pb-2.5">
                  <span className="font-bold text-[#059669]">Urban Air Pollution: </span>
                  <span className="text-[#3D4F46]">Street canyons trap warm exhaust air.</span>
                </li>
                <li className="border-b border-[#EBF0ED] pb-2.5">
                  <span className="font-bold text-[#059669]">Limited Green Spaces: </span>
                  <span className="text-[#3D4F46]">High land density leaves scarce room for parks.</span>
                </li>
                <li>
                  <span className="font-bold text-[#059669]">Sustainable Tech Demand: </span>
                  <span className="text-[#3D4F46]">Cities need compact, bio-integrated solutions.</span>
                </li>
              </ul>

              <div className="mt-6 rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-[#0A0F0D]">
                    Conceptual Environmental Model
                  </span>
                  <span className="font-mono text-[11px] text-[#52655C]">
                    Illustrative Trend
                  </span>
                </div>
                <div className="mt-3 space-y-3">
                  {URBAN_STRESS_FACTORS.map((item) => {
                    const currentVal = Math.round(
                      item.stressLevel + (item.greenLevel - item.stressLevel) * greenRatio
                    );
                    return (
                      <div key={item.label}>
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="font-medium text-[#0A0F0D]">{item.label}</span>
                          <span className="font-mono text-[11px] text-[#52655C]">
                            {item.conceptualNote}
                          </span>
                        </div>
                        <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#DCE5E0]">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${currentVal}%`,
                              backgroundColor:
                                greenRatio > 0.5 ? '#059669' : '#0A0F0D',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive City Transformation Illustration */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#DCE5E0] bg-[#0A0F0D] p-4 text-white sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E2E27] pb-4">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Urban Transition Simulation
                    </h3>
                    <p className="text-xs text-[#C2D4CB]">
                      Slide to explore how bio-integrated facades transform a city
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCityBlend(0)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        cityBlend < 30
                          ? 'bg-white text-[#0A0F0D]'
                          : 'text-[#C2D4CB] hover:text-white'
                      }`}
                    >
                      High-Emission
                    </button>
                    <button
                      type="button"
                      onClick={() => setCityBlend(100)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        cityBlend > 70
                          ? 'bg-[#39FF88] text-[#050B09]'
                          : 'text-[#C2D4CB] hover:text-white'
                      }`}
                    >
                      Bio-Integrated
                    </button>
                  </div>
                </div>

                <div className="relative mt-4 overflow-hidden rounded-xl border border-[#1E2E27]">
                  <svg
                    viewBox="0 0 720 360"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Illustration of an urban skyline transitioning from smoggy air to algae green panel integration"
                  >
                    <defs>
                      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor={greenRatio > 0.5 ? '#061D14' : '#141716'}
                        />
                        <stop
                          offset="100%"
                          stopColor={greenRatio > 0.5 ? '#092B1E' : '#1F2321'}
                        />
                      </linearGradient>
                    </defs>

                    <rect width="720" height="360" fill="url(#skyGrad)" />

                    <g opacity={Math.max(0, 1 - greenRatio * 1.1)}>
                      <ellipse cx="180" cy="100" rx="160" ry="42" fill="#464E4A" opacity="0.45" />
                      <ellipse cx="470" cy="84" rx="190" ry="48" fill="#525B56" opacity="0.42" />
                    </g>

                    <g opacity={greenRatio}>
                      <circle cx="580" cy="80" r="88" fill="#39FF88" opacity="0.1" />
                      <circle cx="240" cy="96" r="105" fill="#00C878" opacity="0.08" />
                    </g>

                    {[
                      { x: 40, y: 140, w: 85, h: 185, hasPanels: true },
                      { x: 140, y: 85, w: 96, h: 240, hasPanels: true },
                      { x: 255, y: 120, w: 80, h: 205, hasPanels: false },
                      { x: 350, y: 65, w: 112, h: 260, hasPanels: true },
                      { x: 480, y: 105, w: 92, h: 220, hasPanels: true },
                      { x: 590, y: 145, w: 88, h: 180, hasPanels: false },
                    ].map((b, i) => (
                      <g key={i}>
                        <rect
                          x={b.x}
                          y={b.y}
                          width={b.w}
                          height={b.h}
                          rx="3"
                          fill="#0A1913"
                          stroke="#1B3C2E"
                          strokeWidth="1.5"
                        />
                        {[0, 1, 2, 3].map((row) => (
                          <rect
                            key={row}
                            x={b.x + 12}
                            y={b.y + 18 + row * 34}
                            width={b.w - 24}
                            height="12"
                            rx="1"
                            fill="#163628"
                          />
                        ))}
                        {b.hasPanels && (
                          <g opacity={0.15 + greenRatio * 0.85}>
                            <rect
                              x={b.x + 8}
                              y={b.y + 14}
                              width="14"
                              height={b.h - 32}
                              rx="2"
                              fill="#00C878"
                              fillOpacity={0.35 + greenRatio * 0.45}
                              stroke="#39FF88"
                              strokeWidth="1"
                            />
                            <rect
                              x={b.x + b.w - 22}
                              y={b.y + 14}
                              width="14"
                              height={b.h - 32}
                              rx="2"
                              fill="#00C878"
                              fillOpacity={0.35 + greenRatio * 0.45}
                              stroke="#39FF88"
                              strokeWidth="1"
                            />
                          </g>
                        )}
                      </g>
                    ))}

                    <rect x="0" y="320" width="720" height="40" fill="#050B09" />
                    <line x1="0" y1="320" x2="720" y2="320" stroke="#1F4A37" strokeWidth="2" />

                    {[128, 342, 578].map((tx, idx) => (
                      <g key={idx} opacity={0.25 + greenRatio * 0.75}>
                        <rect x={tx - 2} y="299" width="4" height="21" fill="#3B5B4A" />
                        <circle
                          cx={tx}
                          cy="291"
                          r={8 + greenRatio * 6}
                          fill="#00C878"
                          fillOpacity="0.65"
                        />
                      </g>
                    ))}

                    <text
                      x="24"
                      y="32"
                      fill={greenRatio > 0.5 ? '#39FF88' : '#E2E8F0'}
                      fontSize="12"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {greenRatio > 0.5
                        ? 'Conceptual State: Bio-Integrated Urban Facades'
                        : 'Conceptual State: Unmitigated Urban Exhaust'}
                    </text>
                  </svg>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <label
                    htmlFor="urban-transition-slider"
                    className="text-xs font-medium text-[#C2D4CB] whitespace-nowrap"
                  >
                    Integration
                  </label>
                  <input
                    id="urban-transition-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={cityBlend}
                    onChange={(e) => setCityBlend(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer accent-[#39FF88]"
                  />
                  <span className="w-11 text-right font-mono text-xs tabular-nums text-[#39FF88]">
                    {cityBlend}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
