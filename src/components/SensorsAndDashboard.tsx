import { useEffect, useState } from 'react';
import {
  Activity,
  Cpu,
  Pause,
  Play,
  Radio,
  Thermometer,
  Wind,
  AlertCircle,
  Download,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type LightPreset = 'low' | 'standard' | 'peak';

interface TelemetryPoint {
  tick: string;
  co2Ppm: number;
  o2Pct: number;
  tempC: number;
}

const O2_STEPS = [
  'Air reaches the sensor’s electrochemical sensing element.',
  'The sensing membrane responds chemically to oxygen molecules.',
  'The transducer generates a proportional electrical voltage signal.',
  'Arduino reads and processes the analog/digital input signal.',
  'Oxygen concentration (%) is formatted and displayed on an LCD.',
];

const CO2_STEPS = [
  'Ambient air enters the optical measuring chamber.',
  'An infrared emitter projects light across the chamber.',
  'CO₂ molecules absorb infrared light at a specific 4.26 µm wavelength.',
  'An optical detector measures the remaining unabsorbed infrared light.',
  'The microcontroller calculates CO₂ concentration in PPM.',
];

function CircularGauge({
  value,
  min,
  max,
  label,
  unit,
  accent,
  displayValue,
}: {
  value: number;
  min: number;
  max: number;
  label: string;
  unit: string;
  accent: string;
  displayValue: string;
}) {
  const ratio = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - ratio);

  return (
    <div className="flex flex-col items-center rounded-2xl border border-[#DCE5E0] bg-white p-4 sm:p-5">
      <p className="text-xs font-bold text-[#0A0F0D]">{label}</p>
      <div className="relative mt-3 flex h-24 w-24 items-center justify-center">
        <svg viewBox="0 0 96 96" className="h-24 w-24 -rotate-90" aria-hidden="true">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="#E6ECE9"
            strokeWidth="7"
          />
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke={accent}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-lg font-bold tabular-nums text-[#0A0F0D]">
            {displayValue}
          </span>
          <span className="font-mono text-[10px] text-[#52655C]">{unit}</span>
        </div>
      </div>
      <span className="mt-2 font-mono text-[11px] text-[#52655C]">
        Simulated Demo
      </span>
    </div>
  );
}

export default function SensorsAndDashboard() {
  const [activeO2Step, setActiveO2Step] = useState(0);
  const [activeCo2Step, setActiveCo2Step] = useState(0);

  const [isStreaming, setIsStreaming] = useState(true);
  const [lightPreset, setLightPreset] = useState<LightPreset>('standard');
  const [pumpActive, setPumpActive] = useState(true);

  const [history, setHistory] = useState<TelemetryPoint[]>(() => {
    const base: TelemetryPoint[] = [];
    for (let i = 9; i >= 0; i--) {
      base.push({
        tick: `-${i * 2}s`,
        co2Ppm: 545 - (9 - i) * 6 + (i % 3) * 4,
        o2Pct: Number((20.88 + (9 - i) * 0.03).toFixed(2)),
        tempC: Number((24.2 + (i % 2) * 0.2).toFixed(1)),
      });
    }
    return base;
  });

  useEffect(() => {
    if (!isStreaming) return;

    const interval = window.setInterval(() => {
      setHistory((prev) => {
        const last = prev[prev.length - 1];
        const targetCo2 =
          lightPreset === 'peak'
            ? pumpActive
              ? 435
              : 495
            : lightPreset === 'standard'
            ? pumpActive
              ? 485
              : 540
            : 585;

        const targetO2 =
          lightPreset === 'peak'
            ? pumpActive
              ? 21.45
              : 21.15
            : lightPreset === 'standard'
            ? pumpActive
              ? 21.18
              : 20.98
            : 20.86;

        const targetTemp =
          lightPreset === 'peak' ? 26.4 : lightPreset === 'standard' ? 24.6 : 22.8;

        const jitter = (Math.random() - 0.5) * 6;
        const nextCo2 = Math.round(
          last.co2Ppm + (targetCo2 - last.co2Ppm) * 0.22 + jitter
        );
        const nextO2 = Number(
          (
            last.o2Pct +
            (targetO2 - last.o2Pct) * 0.22 +
            (Math.random() - 0.5) * 0.03
          ).toFixed(2)
        );
        const nextTemp = Number(
          (
            last.tempC +
            (targetTemp - last.tempC) * 0.2 +
            (Math.random() - 0.5) * 0.1
          ).toFixed(1)
        );

        const nowLabel = new Date().toLocaleTimeString([], {
          minute: '2-digit',
          second: '2-digit',
        });

        return [
          ...prev.slice(1),
          {
            tick: nowLabel,
            co2Ppm: Math.max(380, Math.min(800, nextCo2)),
            o2Pct: Math.max(20.5, Math.min(22.0, nextO2)),
            tempC: Math.max(20.0, Math.min(30.0, nextTemp)),
          },
        ];
      });
    }, 1800);

    return () => window.clearInterval(interval);
  }, [isStreaming, lightPreset, pumpActive]);

  const latest = history[history.length - 1];

  const handleSimulateCo2Spike = () => {
    const nowLabel = new Date().toLocaleTimeString([], {
      minute: '2-digit',
      second: '2-digit',
    });
    setHistory((prev) => [
      ...prev.slice(1),
      {
        tick: nowLabel,
        co2Ppm: 720,
        o2Pct: Number(Math.max(20.6, prev[prev.length - 1].o2Pct - 0.12).toFixed(2)),
        tempC: prev[prev.length - 1].tempC,
      },
    ]);
  };

  const handleExportCsv = () => {
    const header = 'Time,Simulated_CO2_PPM,Simulated_O2_Pct,Simulated_Temp_C\n';
    const rows = history
      .map((pt) => `${pt.tick},${pt.co2Ppm},${pt.o2Pct},${pt.tempC}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'algae-panel-simulated-telemetry.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* SECTION 9: SMART SENSOR TECHNOLOGY */}
      <section className="border-b border-[#DCE5E0] bg-white py-10 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#059669]">
                07 · Electronic Instrumentation
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
                Intelligence Behind the Green Panel
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3D4F46] sm:text-base">
                Electronic sensing modules translate gas composition into
                digital readings via an Arduino microcontroller. Live numerals
                shown below are simulated demonstrations.
              </p>
            </div>
            <p className="font-mono text-xs font-semibold text-[#52655C]">
              Sensor Display · Simulated Demonstration
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9]">
            <div className="grid lg:grid-cols-12 lg:items-center">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0F0D] lg:col-span-5 lg:aspect-auto lg:h-full">
                <img
                  src="/src/assets/images/arduino_sensor_rig_1794930828223.jpg"
                  alt="Studio hardware setup showing Arduino Uno wired to infrared CO2 sensor, electrochemical O2 sensor, and green 16x2 LCD display"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050B09]/90 via-[#050B09]/40 to-transparent p-4">
                  <p className="font-mono text-[11px] text-[#39FF88]">
                    Illustrative Hardware Bench · Simulated Values on LCD
                  </p>
                </div>
              </div>
              <div className="p-5 sm:p-6 lg:col-span-7">
                <p className="font-mono text-xs font-bold text-[#059669]">
                  Arduino Sensing Architecture
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#0A0F0D] sm:text-2xl">
                  How Physical Sensors Connect to the Panel
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3D4F46]">
                  Both the oxygen sensor and the NDIR infrared CO₂ module feed
                  signal lines into an Arduino microcontroller mounted inside
                  the base housing, converting signals into readable % and PPM
                  values on a backlit 16×2 LCD.
                </p>
                <div className="mt-4 grid gap-3 border-t border-[#DCE5E0] pt-4 sm:grid-cols-3 text-xs">
                  <div>
                    <p className="font-bold text-[#0A0F0D]">1. Gas Sampling</p>
                    <p className="mt-0.5 text-[#3D4F46]">Air reaches O₂ &amp; CO₂ cells</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#0A0F0D]">2. Arduino ADC</p>
                    <p className="mt-0.5 text-[#3D4F46]">Signal calibration &amp; scaling</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#0A0F0D]">3. LCD Output</p>
                    <p className="mt-0.5 text-[#3D4F46]">Instant local readability</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* A. OXYGEN SENSOR CARD */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-5 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#DCE5E0] pb-4">
                  <div>
                    <p className="font-mono text-xs font-bold text-[#059669]">
                      Module A · Oxygen Sensor
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0A0F0D] sm:text-xl">
                      Electrochemical O₂ Sensing &amp; LCD Output
                    </h3>
                  </div>
                  <Cpu className="h-5 w-5 shrink-0 text-[#0A0F0D]" />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#3D4F46]">
                  Measures oxygen concentration at the designated sampling point
                  and relays calibrated electrical signals to Arduino.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DCE5E0] bg-[#0A0F0D] p-3">
                    <svg
                      viewBox="0 0 240 130"
                      className="h-auto w-full"
                      role="img"
                      aria-label="Oxygen sensor sensing element to Arduino signal diagram"
                    >
                      <rect x="14" y="25" width="74" height="80" rx="6" fill="#09251B" stroke="#39FF88" strokeWidth="1.5" />
                      <circle cx="51" cy="58" r="18" fill="#050B09" stroke="#00C878" strokeWidth="1.5" />
                      <text x="51" y="62" textAnchor="middle" fill="#39FF88" fontSize="11" fontFamily="JetBrains Mono, monospace">
                        O₂
                      </text>
                      <text x="51" y="95" textAnchor="middle" fill="#C2D4CB" fontSize="9" fontFamily="JetBrains Mono, monospace">
                        Sensing Cell
                      </text>
                      <path d="M 92 65 L 148 65" stroke="#39FF88" strokeWidth="2" strokeDasharray="6 6">
                        <animate attributeName="stroke-dashoffset" from="24" to="0" dur="1.4s" repeatCount="indefinite" />
                      </path>
                      <rect x="150" y="32" width="76" height="66" rx="5" fill="#0B1F2E" stroke="#38BDF8" strokeWidth="1.5" />
                      <text x="188" y="62" textAnchor="middle" fill="#F4FFF8" fontSize="10" fontWeight="600">
                        Arduino
                      </text>
                      <text x="188" y="78" textAnchor="middle" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                        ADC Read
                      </text>
                    </svg>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-[#DCE5E0] bg-[#0A0F0D] p-3.5 text-white">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#C2D4CB]">
                      <span>16×2 LCD Interface</span>
                      <span>SIMULATED</span>
                    </div>
                    <div className="my-2.5 rounded border-2 border-[#1E3B2B] bg-[#0B3B1E] p-3 font-mono text-xs leading-relaxed text-[#A7FFCB]">
                      <div>AGP O2 MONITOR</div>
                      <div className="tabular-nums">
                        O2 CONC: {latest.o2Pct.toFixed(2)} %
                      </div>
                    </div>
                    <p className="text-[11px] text-[#C2D4CB]">
                      Simulated Arduino LCD readout.
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="mb-2 text-xs font-bold text-[#0A0F0D]">
                    5-Step Process (Tap step to highlight)
                  </p>
                  <div className="space-y-1.5">
                    {O2_STEPS.map((step, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveO2Step(idx)}
                        className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                          activeO2Step === idx
                            ? 'border-[#0A0F0D] bg-[#0A0F0D] text-white'
                            : 'border-[#DCE5E0] bg-white text-[#3D4F46] hover:border-[#0A0F0D]'
                        }`}
                      >
                        <span className="font-mono font-bold text-[#059669]">
                          0{idx + 1}
                        </span>
                        <span>{step}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* B. CO2 SENSOR CARD */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-5 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#DCE5E0] pb-4">
                  <div>
                    <p className="font-mono text-xs font-bold text-[#059669]">
                      Module B · CO₂ Sensor (NDIR)
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0A0F0D] sm:text-xl">
                      Infrared Absorption &amp; PPM Calculation
                    </h3>
                  </div>
                  <Wind className="h-5 w-5 shrink-0 text-[#0A0F0D]" />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#3D4F46]">
                  Measures carbon dioxide concentration by detecting how much
                  specific-wavelength infrared light is absorbed by CO₂
                  molecules inside the optical chamber.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DCE5E0] bg-[#0A0F0D] p-3">
                    <svg
                      viewBox="0 0 240 130"
                      className="h-auto w-full"
                      role="img"
                      aria-label="NDIR infrared beam passing through CO2 molecules to detector"
                    >
                      <rect x="14" y="20" width="212" height="90" rx="6" fill="#071611" stroke="#1E4735" strokeWidth="1.5" />
                      <rect x="20" y="45" width="22" height="40" rx="3" fill="#7C2D12" stroke="#FB923C" strokeWidth="1.4" />
                      <text x="31" y="102" textAnchor="middle" fill="#FB923C" fontSize="9" fontFamily="JetBrains Mono, monospace">
                        IR LED
                      </text>
                      <line x1="46" y1="65" x2="194" y2="65" stroke="#FB923C" strokeWidth="2.5" strokeDasharray="8 6">
                        <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1s" repeatCount="indefinite" />
                      </line>
                      {[88, 122, 156].map((cx, idx) => (
                        <g key={idx}>
                          <circle cx={cx} cy={52 + (idx % 2) * 24} r="7" fill="#1F3D30" stroke="#A0B3A8" strokeWidth="1.2" />
                          <text x={cx} y={55 + (idx % 2) * 24} textAnchor="middle" fill="#F4FFF8" fontSize="7" fontFamily="JetBrains Mono, monospace">
                            CO₂
                          </text>
                        </g>
                      ))}
                      <rect x="198" y="45" width="22" height="40" rx="3" fill="#09251B" stroke="#39FF88" strokeWidth="1.4" />
                      <text x="206" y="102" textAnchor="middle" fill="#39FF88" fontSize="9" fontFamily="JetBrains Mono, monospace">
                        Detector
                      </text>
                    </svg>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-[#DCE5E0] bg-[#0A0F0D] p-3.5 text-white">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#C2D4CB]">
                      <span>Serial Monitor</span>
                      <span>SIMULATED</span>
                    </div>
                    <div className="my-2.5 rounded border border-[#1E3B2B] bg-[#030806] p-3">
                      <p className="text-[10px] font-mono text-[#C2D4CB]">
                        CONCENTRATION
                      </p>
                      <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#39FF88]">
                        {latest.co2Ppm}{' '}
                        <span className="text-xs font-normal text-[#C2D4CB]">
                          PPM
                        </span>
                      </p>
                    </div>
                    <p className="text-[11px] text-[#C2D4CB]">
                      Simulated PPM readout from IR light.
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="mb-2 text-xs font-bold text-[#0A0F0D]">
                    5-Step Infrared Process (Tap step to highlight)
                  </p>
                  <div className="space-y-1.5">
                    {CO2_STEPS.map((step, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveCo2Step(idx)}
                        className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                          activeCo2Step === idx
                            ? 'border-[#0A0F0D] bg-[#0A0F0D] text-white'
                            : 'border-[#DCE5E0] bg-white text-[#3D4F46] hover:border-[#0A0F0D]'
                        }`}
                      >
                        <span className="font-mono font-bold text-[#059669]">
                          0{idx + 1}
                        </span>
                        <span>{step}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 10: INTERACTIVE LIVE MONITORING DASHBOARD */}
      <section className="border-b border-[#DCE5E0] bg-[#F8FAF9] py-10 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#059669]">
                08 · Simulated Control Console
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
                Interactive Environmental Dashboard
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3D4F46] sm:text-base">
                Test how lighting presets, circulation, and CO₂ intake bursts
                affect simulated sensor curves.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-amber-600/35 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
              <span>SIMULATED DATA · Physical Arduino not connected</span>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#DCE5E0] bg-white p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EBF0ED] pb-4">
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                <div className="flex items-center gap-2">
                  {isStreaming && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#059669]"
                    />
                  )}
                  <span className="font-bold text-[#0A0F0D]">
                    Status:{' '}
                    <span className="text-[#059669]">
                      {isStreaming ? 'Simulated Stream Active' : 'Paused'}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[#52655C]">
                  <Radio className="h-3.5 w-3.5 text-amber-600" />
                  <span>Hardware Offline (Demo Mode)</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 rounded-xl border border-[#DCE5E0] bg-[#F8FAF9] p-1">
                  {(
                    [
                      { id: 'low', label: 'Low' },
                      { id: 'standard', label: 'Standard' },
                      { id: 'peak', label: 'Peak LED' },
                    ] as const
                  ).map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setLightPreset(preset.id)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        lightPreset === preset.id
                          ? 'bg-[#0A0F0D] text-white'
                          : 'text-[#3D4F46] hover:text-[#0A0F0D]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setPumpActive((p) => !p)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    pumpActive
                      ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                      : 'border-[#DCE5E0] bg-[#F8FAF9] text-[#52655C]'
                  }`}
                >
                  {pumpActive ? 'Pump: On' : 'Pump: Off'}
                </button>

                <button
                  type="button"
                  onClick={handleSimulateCo2Spike}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap"
                >
                  <Zap className="h-3.5 w-3.5 text-amber-600" />
                  <span>CO₂ Spike</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-white px-3 py-2 text-xs font-semibold text-[#0A0F0D] hover:border-[#0A0F0D] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 text-[#059669]" />
                  <span>CSV</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsStreaming((s) => !s)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A0F0D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#059669] whitespace-nowrap"
                >
                  {isStreaming ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Resume</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Gauges Row */}
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              <CircularGauge
                value={latest.co2Ppm}
                min={350}
                max={750}
                label="CO₂ Level"
                unit="PPM"
                accent="#0A0F0D"
                displayValue={`${latest.co2Ppm}`}
              />
              <CircularGauge
                value={latest.o2Pct}
                min={20.0}
                max={22.0}
                label="Oxygen Level"
                unit="%"
                accent="#059669"
                displayValue={latest.o2Pct.toFixed(2)}
              />
              <CircularGauge
                value={latest.tempC}
                min={18}
                max={34}
                label="Temperature"
                unit="°C"
                accent="#0284C7"
                displayValue={latest.tempC.toFixed(1)}
              />

              <div className="flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0A0F0D]">
                    Telemetry
                  </span>
                  <Activity className="h-4 w-4 text-[#059669]" />
                </div>
                <div className="my-2 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#52655C]">Mode</span>
                    <span className="font-mono font-bold text-amber-700">DEMO</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#52655C]">LED</span>
                    <span className="font-mono font-bold text-[#0A0F0D] capitalize">
                      {lightPreset}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#52655C]">Motor</span>
                    <span className="font-mono font-bold text-[#059669]">
                      {pumpActive ? 'On' : 'Off'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 border-t border-[#DCE5E0] pt-2 text-[11px] text-[#52655C]">
                  <Thermometer className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span>Simulated model</span>
                </div>
              </div>
            </div>

            {/* Recharts Chart */}
            <div className="mt-5 rounded-2xl border border-[#DCE5E0] bg-[#0A0F0D] p-4 text-white sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-sm font-bold text-white sm:text-base">
                    Simulated CO₂ (PPM) &amp; O₂ (%) Trend Window
                  </h3>
                  <p className="text-xs text-[#C2D4CB]">
                    Illustrative correlation model — simulated demonstration data
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="text-[#E2E8F0]">— CO₂ (PPM)</span>
                  <span className="text-[#39FF88]">— O₂ (%)</span>
                </div>
              </div>

              <div className="h-56 w-full sm:h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={history}
                    margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="co2Area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E2E8F0" stopOpacity={0.22} />
                        <stop offset="95%" stopColor="#E2E8F0" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="o2Area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#39FF88" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#39FF88" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#1A2C23" strokeDasharray="3 3" />
                    <XAxis dataKey="tick" stroke="#C2D4CB" fontSize={11} tickLine={false} />
                    <YAxis yAxisId="left" domain={[360, 750]} stroke="#E2E8F0" fontSize={11} tickLine={false} width={38} />
                    <YAxis yAxisId="right" orientation="right" domain={[20.5, 22.0]} stroke="#39FF88" fontSize={11} tickLine={false} width={42} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#050B09',
                        border: '1px solid #2B5743',
                        borderRadius: '8px',
                        fontSize: '12px',
                        color: '#F4FFF8',
                      }}
                    />
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="co2Ppm"
                      name="Simulated CO₂ (PPM)"
                      stroke="#E2E8F0"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#co2Area)"
                      isAnimationActive={false}
                    />
                    <Area
                      yAxisId="right"
                      type="monotone"
                      dataKey="o2Pct"
                      name="Simulated O₂ (%)"
                      stroke="#39FF88"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#o2Area)"
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
