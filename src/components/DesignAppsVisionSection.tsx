import {
  Building2,
  GraduationCap,
  Factory,
  Landmark,
  Trees,
  FlaskConical,
  Maximize2,
  Cpu,
  Leaf,
  Sprout,
  BookOpen,
  Sun,
} from 'lucide-react';

const DIFFERENTIATORS = [
  {
    index: '01',
    title: 'Vertical Design',
    body: 'Engineered to explore compact integration into space-constrained urban interiors and building exteriors.',
    icon: Maximize2,
  },
  {
    index: '02',
    title: 'Biological CO₂ Utilisation',
    body: 'Demonstrates the natural capability of living microalgae cultures to utilize dissolved carbon dioxide.',
    icon: Leaf,
  },
  {
    index: '03',
    title: 'Smart Monitoring',
    body: 'Pairs electronic CO₂ and O₂ sensors with Arduino-based signal processing for clear experimental observation.',
    icon: Cpu,
  },
  {
    index: '04',
    title: 'Sustainable Concept',
    body: 'Bridges biological photosynthesis with practical mechanical circulation and low-footprint enclosure engineering.',
    icon: Sun,
  },
  {
    index: '05',
    title: 'Biomass Production',
    body: 'Generates visible algal biomass in a dedicated collection tank that can be harvested, measured, and studied.',
    icon: Sprout,
  },
  {
    index: '06',
    title: 'Educational Innovation',
    body: 'Unites biology, electronics, fluid mechanics, and environmental science inside one tangible prototype.',
    icon: BookOpen,
  },
];

const APPLICATIONS = [
  {
    title: 'Building Facades',
    note: 'Vertical bio-skin panels explored for dense architectural envelopes where ground planting is limited.',
    icon: Building2,
  },
  {
    title: 'Schools & Educational Institutions',
    note: 'Hands-on STEM laboratory unit for teaching photosynthesis, electronics, and environmental engineering.',
    icon: GraduationCap,
  },
  {
    title: 'Factories',
    note: 'Potential future localized CO₂-capture research setups adjacent to controlled exhaust streams.',
    icon: Factory,
  },
  {
    title: 'Commercial Complexes',
    note: 'Atrium or lobby bio-installations pairing environmental education with sustainable architecture.',
    icon: Landmark,
  },
  {
    title: 'Public Spaces',
    note: 'Transit hubs and civic plazas exploring modular green infrastructure concepts.',
    icon: Trees,
  },
  {
    title: 'Urban Sustainability Research',
    note: 'Testbed for studying microalgae strain behavior, illumination cycles, and gas exchange rates.',
    icon: FlaskConical,
  },
];

const FUTURE_USES = [
  {
    num: '01',
    title: 'Educational Demonstration',
    body: 'Schools, colleges, and science laboratories can demonstrate photosynthesis, CO₂ utilisation, and oxygen release.',
  },
  {
    num: '02',
    title: 'Environmental Research',
    body: 'Helps students and researchers observe microalgae growth rates under varying light and circulation conditions.',
  },
  {
    num: '03',
    title: 'Algae Biomass Collection',
    body: 'The secondary collection tank enables easy culture sampling for observation, density measurement, and research.',
  },
  {
    num: '04',
    title: 'Smart Environmental Monitoring',
    body: 'Integrated CO₂ and O₂ sensors let operators monitor gas trends across controlled classroom or lab experiments.',
  },
  {
    num: '05',
    title: 'Future Urban Integration',
    body: 'With further engineering, structural scaling, and safety testing, larger panels could be explored for building facades.',
  },
  {
    num: '06',
    title: 'Future Development Roadmap',
    body: 'Planned avenues include solar-powered operation, automated nutrient dosing, advanced sensors, and remote monitoring.',
  },
];

export function DesignDifferentiatorsAndApps() {
  return (
    <>
      {/* SECTION 11: WHY IS OUR DESIGN DIFFERENT? */}
      <section className="border-b border-[#DCE5E0] bg-[#F8FAF9] py-10 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#059669]">
              09 · Engineering Distinction
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
              Small Footprint. Big Scientific Potential.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.index}
                  className="rounded-2xl border border-[#DCE5E0] bg-white p-5 transition-colors hover:border-[#0A0F0D]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#059669]">
                      {item.index}
                    </span>
                    <Icon className="h-5 w-5 text-[#0A0F0D]" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#0A0F0D]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3D4F46]">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 12: REAL-WORLD APPLICATIONS */}
      <section className="border-b border-[#DCE5E0] bg-white py-10 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#059669]">
                10 · Potential Deployment Contexts
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
                Where Can This Technology Be Used?
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#3D4F46]">
                These represent potential future applications of photobioreactor
                panel concepts and require further engineering, testing, and
                validation prior to large-scale deployment.
              </p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#DCE5E0] bg-[#0A0F0D]">
            <div className="relative aspect-[16/7] min-h-[200px] w-full overflow-hidden">
              <img
                src="/src/assets/images/urban_green_facade_1794930827733.jpg"
                alt="Conceptual architectural visualization of a modern building integrated with vertical green microalgae photobioreactor facade panels"
                referrerPolicy="no-referrer"
                className="animate-ken-burns h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B09] via-[#050B09]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="font-mono text-xs text-[#39FF88]">
                    Conceptual Architectural Visualization
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    Bio-Integrated Building Facade Concept
                  </h3>
                </div>
                <p className="max-w-md text-xs text-[#C2D4CB]">
                  Long-term architectural vision requiring structural, thermal,
                  and biological validation beyond the 13 cm prototype.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {APPLICATIONS.map((app, idx) => {
              const Icon = app.icon;
              return (
                <article
                  key={app.title}
                  className="group overflow-hidden rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9]"
                >
                  <div className="flex items-center justify-between border-b border-[#DCE5E0] bg-white px-5 py-4">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-[#059669]">
                        Potential Use · 0{idx + 1}
                      </span>
                      <h3 className="mt-0.5 font-display text-base font-bold text-[#0A0F0D]">
                        {app.title}
                      </h3>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE5E0] bg-[#0A0F0D] text-[#39FF88]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-sm leading-relaxed text-[#3D4F46]">
                      {app.note}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export function FutureVisionSection() {
  return (
    <section className="border-b border-[#DCE5E0] bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#059669]">
            11 · Practical Purpose &amp; Roadmap
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
            Beyond a Prototype — Towards a Greener Tomorrow
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3D4F46] sm:text-base">
            Our final project demonstrates a compact, vertical microalgae
            cultivation system integrating air circulation, water circulation,
            artificial lighting, and electronic sensor monitoring.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FUTURE_USES.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-5"
            >
              <span className="font-mono text-xs font-bold text-[#059669]">
                {item.num}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#0A0F0D]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3D4F46]">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 rounded-2xl border border-[#0A0F0D] bg-[#0A0F0D] p-6 text-white lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#39FF88]">
              Scientific Scope &amp; Accuracy
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              Demonstrated Prototype vs. Scaled Possibilities
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#C2D4CB]">
              A single benchtop 13 cm prototype demonstrates core biological and
              electronic principles—it does not eliminate all urban pollution or
              independently clean an entire city on its own.
            </p>
          </div>
          <div className="border-t border-[#1E2E27] pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <blockquote className="font-display text-lg leading-relaxed font-semibold text-white sm:text-xl">
              &ldquo;This project is not just about growing algae. It is about
              exploring how biology and engineering can work together to rethink
              our relationship with the urban environment.&rdquo;
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
