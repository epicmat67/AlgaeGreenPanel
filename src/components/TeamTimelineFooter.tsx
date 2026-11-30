import { useState } from 'react';
import {
  ArrowRight,
  Box,
  Code2,
  Terminal,
  Layers,
  Cpu,
  ShieldCheck,
  Briefcase,
  Package,
  Coins,
  Sparkles,
} from 'lucide-react';
import BioVideoBackdrop from './BioVideoBackdrop';
import type { BookPageId } from './Navbar';

type TeamCategory = 'all' | 'executive' | 'tech' | 'support';

interface TeamMember {
  id: string;
  name: string;
  initials: string;
  roleCode: string;
  roleTitle: string;
  category: Exclude<TeamCategory, 'all'>;
  responsibility: string;
  ownedSystems: string[];
  focusArea: string;
  isFeaturedTech?: boolean;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'krishan',
    name: 'KRISHAN',
    initials: 'KR',
    roleCode: 'CTO',
    roleTitle: 'Chief Technology Officer',
    category: 'tech',
    responsibility:
      'Engineering, Technology, Website Development & Digital Infrastructure.',
    ownedSystems: [
      'Website Design & Full-Stack Architecture',
      'Interactive Prototype Schematic & Data Visualizations',
      'Sensor-to-Dashboard Digital Interface',
    ],
    focusArea: 'Technical Architecture & Digital Experience',
    isFeaturedTech: true,
  },
  {
    id: 'shivam',
    name: 'SHIVAM',
    initials: 'SH',
    roleCode: 'CEO',
    roleTitle: 'Chief Executive Officer',
    category: 'executive',
    responsibility: 'Vision, Leadership & Project Direction.',
    ownedSystems: [
      'Project Vision & Sustainability Mission',
      'Cross-Team Strategic Alignment',
      'Concept Presentation & Roadmap Direction',
    ],
    focusArea: 'Leadership & Vision',
  },
  {
    id: 'kanish',
    name: 'KANISH',
    initials: 'KA',
    roleCode: 'COO',
    roleTitle: 'Chief Operating Officer',
    category: 'executive',
    responsibility: 'Technical Operations & Operational Management.',
    ownedSystems: [
      'Prototype Assembly & Workflow Execution',
      'Operational Scheduling & Testing Coordination',
      'System Integration Support',
    ],
    focusArea: 'Technical Operations',
  },
  {
    id: 'sahil',
    name: 'SAHIL.Y',
    initials: 'SY',
    roleCode: 'HR',
    roleTitle: 'Human Resources',
    category: 'support',
    responsibility:
      'Recruitment, Hiring, Team Coordination & Providing Required Project Materials.',
    ownedSystems: [
      'Team Coordination & Onboarding',
      'Hardware & Laboratory Material Sourcing',
      'Cross-Role Resource Readiness',
    ],
    focusArea: 'People & Material Coordination',
  },
  {
    id: 'jitender',
    name: 'JITENDER',
    initials: 'JI',
    roleCode: 'FM',
    roleTitle: 'Finance Manager',
    category: 'support',
    responsibility: 'Finance, Budget Planning & Financial Management.',
    ownedSystems: [
      'Component & Material Budget Planning',
      'Cost Tracking & Resource Allocation',
      'Prototype Financial Sustainability',
    ],
    focusArea: 'Budget & Financial Planning',
  },
];

const JOURNEY_STAGES = [
  {
    step: '01',
    title: 'Research & Planning',
    description:
      'Understanding urban environmental challenges and microalgae biology.',
  },
  {
    step: '02',
    title: 'Concept Development',
    description: 'Designing the compact vertical algae green panel architecture.',
  },
  {
    step: '03',
    title: 'Engineering & Construction',
    description:
      'Integrating the photobioreactor chamber, air circulation, water circulation, and LED lighting.',
  },
  {
    step: '04',
    title: 'Electronic Integration',
    description:
      'Working with O₂ and CO₂ sensors, switches, and Arduino-based monitoring.',
  },
  {
    step: '05',
    title: 'Testing & Observation',
    description:
      'Studying the working prototype and observing fluid mixing and illumination behavior.',
  },
  {
    step: '06',
    title: 'Future Improvements',
    description:
      'Exploring higher efficiency, solar power, automated nutrient dosing, and scalability.',
  },
];

const KRISHAN_TABS = [
  {
    id: 'frontend',
    label: 'Website Design & UI',
    detail:
      'Architected the high-contrast Black & White emerald interface, mobile-first book swipe navigation, and responsive layout.',
  },
  {
    id: 'diagrams',
    label: 'Interactive Visuals',
    detail:
      'Engineered the live microalgae microscope canvas, fluid circulation schematics, and prototype subsystem inspector.',
  },
  {
    id: 'digital',
    label: 'Digital Infrastructure',
    detail:
      'Built the interactive monitoring console, simulated sensor visualizations, and modular TypeScript architecture.',
  },
];

function HexAvatar({
  initials,
  featured,
  darkSurface = false,
}: {
  initials: string;
  featured?: boolean;
  darkSurface?: boolean;
}) {
  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-16 sm:w-16">
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        <polygon
          points="32,3 58,18 58,46 32,61 6,46 6,18"
          fill={darkSurface ? '#0B2F21' : featured ? '#0A0F0D' : '#F8FAF9'}
          stroke={darkSurface ? '#39FF88' : featured ? '#059669' : '#B7C9BF'}
          strokeWidth={featured ? '2.2' : '1.5'}
        />
        <polygon
          points="32,9 52,21 52,43 32,55 12,43 12,21"
          fill="none"
          stroke={darkSurface ? '#39FF88' : '#059669'}
          strokeOpacity={featured ? '0.45' : '0.22'}
          strokeWidth="1"
        />
      </svg>
      <span
        className={`absolute font-display text-base font-bold tracking-tight sm:text-lg ${
          darkSurface
            ? 'text-[#39FF88]'
            : featured
            ? 'text-[#39FF88]'
            : 'text-[#0A0F0D]'
        }`}
      >
        {initials}
      </span>
    </div>
  );
}

interface TeamTimelineFooterProps {
  onNavigate: (page: BookPageId) => void;
  onOpenWelcome: () => void;
}

export default function TeamTimelineFooter({
  onNavigate,
  onOpenWelcome,
}: TeamTimelineFooterProps) {
  const [activeCategory, setActiveCategory] = useState<TeamCategory>('all');
  const [selectedMember, setSelectedMember] = useState<TeamMember>(TEAM_MEMBERS[0]);
  const [krishanTab, setKrishanTab] = useState(KRISHAN_TABS[0]);
  const [activeStage, setActiveStage] = useState(0);

  const filteredMembers =
    activeCategory === 'all'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.category === activeCategory);

  const roleIcon = (code: string) => {
    if (code === 'CEO') return ShieldCheck;
    if (code === 'COO') return Briefcase;
    if (code === 'CTO') return Cpu;
    if (code === 'HR') return Package;
    return Coins;
  };

  return (
    <>
      {/* SECTION 14: HIGH-TECH TEAM GUI CONSOLE */}
      <section className="border-b border-[#DCE5E0] bg-[#F8FAF9] py-10 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#059669]">
                12 · Leadership &amp; Engineering Roster
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
                The Minds Behind the Project
              </h2>
              <p className="mt-2 text-sm text-[#3D4F46] sm:text-base">
                Different strengths. One sustainable vision.
              </p>
            </div>

            {/* Department Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter team members by department"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-[#DCE5E0] bg-white p-1"
            >
              {[
                { id: 'all', label: 'All Members' },
                { id: 'executive', label: 'Executive & Ops' },
                { id: 'tech', label: 'Tech & Architecture' },
                { id: 'support', label: 'Resources & Finance' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === tab.id}
                  onClick={() => setActiveCategory(tab.id as TeamCategory)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeCategory === tab.id
                      ? 'bg-[#0A0F0D] text-white'
                      : 'text-[#3D4F46] hover:bg-[#F1F5F3] hover:text-[#0A0F0D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Featured CTO Technical Architect Console (Krishan) */}
          {(activeCategory === 'all' || activeCategory === 'tech') && (
            <article className="relative mt-8 overflow-hidden rounded-2xl border border-[#0A0F0D] bg-[#0A0F0D] p-5 text-white shadow-[0_24px_60px_rgba(10,15,13,0.16)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(57,255,136,0.35) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              <div className="relative grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-6">
                  <HexAvatar initials="KR" featured darkSurface />
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-wider text-[#39FF88]">
                      WEBSITE DEVELOPER &amp; TECHNICAL ARCHITECT
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                      KRISHAN
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#C2D4CB]">
                      CTO · Chief Technology Officer
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#E5EFE9]">
                      Engineering, Technology, Website Development &amp; Digital
                      Infrastructure.
                    </p>
                  </div>
                </div>

                {/* Interactive Architecture Layer Inspector inside Krishan's Card */}
                <div className="rounded-xl border border-[#1E3A2D] bg-[#060E0B] p-4 sm:p-5 lg:col-span-6">
                  <div className="flex flex-wrap gap-1.5 border-b border-[#143326] pb-3">
                    {KRISHAN_TABS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setKrishanTab(t)}
                        className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                          krishanTab.id === t.id
                            ? 'bg-[#39FF88] text-[#050B09]'
                            : 'text-[#C2D4CB] hover:text-white'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#C2D4CB]">
                    {krishanTab.detail}
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#143326] pt-3 text-[11px] font-mono text-[#39FF88]">
                    <div className="flex items-center gap-1.5">
                      <Code2 className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">Web Design</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">Architecture</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Terminal className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">Implementation</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Interactive GUI Grid + System Ownership Matrix */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-stretch">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {filteredMembers
                .filter((m) => !m.isFeaturedTech || activeCategory === 'tech')
                .map((member) => {
                  const Icon = roleIcon(member.roleCode);
                  const isSelected = selectedMember.id === member.id;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setSelectedMember(member)}
                      className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                        isSelected
                          ? 'border-[#0A0F0D] bg-white shadow-[0_12px_32px_rgba(10,15,13,0.08)]'
                          : 'border-[#DCE5E0] bg-white hover:border-[#059669]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <HexAvatar
                            initials={member.initials}
                            featured={isSelected}
                          />
                          <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#059669]">
                            <Icon className="h-4 w-4" />
                            <span>{member.roleCode}</span>
                          </div>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-bold text-[#0A0F0D]">
                          {member.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-[#52655C]">
                          {member.roleTitle}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-[#E6EEE9] pt-3.5">
                        <p className="text-sm leading-relaxed text-[#3D4F46]">
                          {member.responsibility}
                        </p>
                        <p className="mt-2.5 font-mono text-[11px] font-semibold text-[#059669]">
                          {isSelected ? 'Active in Inspector →' : 'Tap to inspect role'}
                        </p>
                      </div>
                    </button>
                  );
                })}
            </div>

            {/* Interactive Team Member Console Inspector */}
            <aside className="flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-white p-5 sm:p-6 lg:col-span-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[#059669]">
                  Team Role Inspector
                </p>
                <div className="mt-4 flex items-center gap-3.5">
                  <HexAvatar initials={selectedMember.initials} featured />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0A0F0D] sm:text-2xl">
                      {selectedMember.name}
                    </h3>
                    <p className="text-xs font-medium text-[#52655C]">
                      {selectedMember.roleCode} · {selectedMember.roleTitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#E6EEE9] pt-4">
                  <p className="text-xs font-bold text-[#0A0F0D]">
                    Primary Focus
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#059669]">
                    {selectedMember.focusArea}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-bold text-[#0A0F0D]">
                    Key Responsibilities
                  </p>
                  <ul className="mt-2 space-y-2">
                    {selectedMember.ownedSystems.map((sys, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#3D4F46]"
                      >
                        <span className="font-mono font-bold text-[#059669]">
                          0{idx + 1}
                        </span>
                        <span>{sys}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E6EEE9] pt-4">
                <p className="mb-2 text-[11px] font-semibold text-[#52655C]">
                  Quick Switch Profile
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {TEAM_MEMBERS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMember(m)}
                      className={`min-h-[34px] rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        selectedMember.id === m.id
                          ? 'bg-[#0A0F0D] font-bold text-white'
                          : 'border border-[#DCE5E0] bg-[#F8FAF9] text-[#3D4F46] hover:border-[#0A0F0D] hover:text-[#0A0F0D]'
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 15: PROJECT DEVELOPMENT JOURNEY */}
      <section className="border-b border-[#DCE5E0] bg-white py-10 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#059669]">
              13 · Engineering Timeline
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
              Project Development Journey
            </h2>
          </div>

          {/* Desktop Horizontal Timeline */}
          <div className="mt-10 hidden lg:block">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute top-5 right-8 left-8 h-0.5 bg-[#DCE5E0]"
              />
              <div
                aria-hidden="true"
                className="absolute top-5 left-8 h-0.5 bg-[#059669] transition-all duration-300"
                style={{
                  width: `calc(${(activeStage / (JOURNEY_STAGES.length - 1)) * 100}% - 2rem)`,
                }}
              />

              <div className="relative grid grid-cols-6 gap-4">
                {JOURNEY_STAGES.map((stage, idx) => {
                  const isActive = idx === activeStage;
                  const isCompleted = idx <= activeStage;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className="group flex flex-col items-start text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#059669]"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors ${
                          isActive
                            ? 'border-[#0A0F0D] bg-[#0A0F0D] text-[#39FF88]'
                            : isCompleted
                            ? 'border-[#059669] bg-[#ECFDF5] text-[#059669]'
                            : 'border-[#DCE5E0] bg-[#F8FAF9] text-[#52655C]'
                        }`}
                      >
                        {stage.step}
                      </div>
                      <h3
                        className={`mt-3.5 font-display text-sm font-bold transition-colors ${
                          isActive
                            ? 'text-[#059669]'
                            : 'text-[#0A0F0D] group-hover:text-[#059669]'
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#3D4F46]">
                        {stage.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile / Tablet Compact Timeline */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:hidden">
            {JOURNEY_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="flex gap-3.5 rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#059669] bg-white font-mono text-xs font-bold text-[#059669]">
                  {stage.step}
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0A0F0D]">
                    {stage.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#3D4F46]">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 16: FINAL CALL TO ACTION (Obsidian Accent Showcase) */}
      <section className="relative overflow-hidden border-b border-[#DCE5E0] bg-[#0A0F0D] py-14 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(57,255,136,0.14),transparent_62%)]"
        />
        <BioVideoBackdrop intensity="subtle" />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className="animate-float-slow absolute rounded-full bg-[#39FF88]/30"
              style={{
                left: `${8 + ((i * 19) % 84)}%`,
                top: `${15 + ((i * 23) % 70)}%`,
                width: `${4 + (i % 3) * 3}px`,
                height: `${4 + (i % 3) * 3}px`,
                animationDuration: `${4 + (i % 4)}s`,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#39FF88]">
            Algae Green Panel · Nature + Engineering + Innovation
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            THE FUTURE IS GREEN. THE FUTURE IS BIO-ENGINEERED.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#C2D4CB] sm:text-base">
            Combining the power of nature with modern engineering, one living
            photobioreactor concept at a time.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('model')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#39FF88] px-6 py-3 text-sm font-bold text-[#050B09] transition-colors hover:bg-[#00C878] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF88]"
            >
              <Box className="h-4 w-4" />
              <span>View Our Model</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#2C463B] bg-[#0E1A15] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#39FF88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF88]"
            >
              <span>Back to Overview</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* QUIET CRISP FOOTER */}
      <footer className="bg-white py-8 text-[#0A0F0D]">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display text-base font-bold text-[#0A0F0D]">
              ALGAE GREEN PANEL PROJECT
            </p>
            <p className="mt-0.5 text-xs text-[#52655C]">
              &ldquo;Turning Urban CO₂ into Cleaner Air&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#3D4F46]">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#0A0F0D]"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => onNavigate('biology')}
              className="hover:text-[#0A0F0D]"
            >
              Biology
            </button>
            <button
              type="button"
              onClick={() => onNavigate('model')}
              className="hover:text-[#0A0F0D]"
            >
              Our Model
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tech')}
              className="hover:text-[#0A0F0D]"
            >
              Tech Lab
            </button>
            <button
              type="button"
              onClick={onOpenWelcome}
              className="inline-flex items-center gap-1 text-[#059669] hover:text-[#0A0F0D]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Welcome Card</span>
            </button>
          </div>

          <p className="text-xs font-semibold text-[#059669]">
            Designed &amp; Developed by Krishan — CTO
          </p>
        </div>
      </footer>
    </>
  );
}
