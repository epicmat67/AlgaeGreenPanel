import { Home, Microscope, Box, Cpu, Users } from 'lucide-react';

export type BookPageId = 'home' | 'biology' | 'model' | 'tech' | 'team';

export const BOOK_PAGES: {
  id: BookPageId;
  label: string;
  shortLabel: string;
  chapter: string;
}[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', chapter: 'Page 1 · Overview' },
  { id: 'biology', label: 'Biology', shortLabel: 'Biology', chapter: 'Page 2 · Microalgae & Loop' },
  { id: 'model', label: 'Our Model', shortLabel: 'Model', chapter: 'Page 3 · Prototype 04' },
  { id: 'tech', label: 'Tech Lab', shortLabel: 'Tech Lab', chapter: 'Page 4 · Sensors & Lab' },
  { id: 'team', label: 'Team', shortLabel: 'Team', chapter: 'Page 5 · Minds & Vision' },
];

interface NavbarProps {
  activePage: BookPageId;
  onSelectPage: (page: BookPageId) => void;
}

export default function Navbar({ activePage, onSelectPage }: NavbarProps) {
  const iconFor = (id: BookPageId) => {
    if (id === 'home') return Home;
    if (id === 'biology') return Microscope;
    if (id === 'model') return Box;
    if (id === 'tech') return Cpu;
    return Users;
  };

  return (
    <>
      {/* Top Bar Contract: 3 clean zones on crisp high-contrast white */}
      <header className="sticky top-0 z-30 border-b border-[#DCE5E0] bg-white/92 backdrop-blur-md">
        <div className="mx-auto flex h-12 max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6">
          <button
            type="button"
            onClick={() => onSelectPage('home')}
            className="font-display text-base font-bold tracking-tight text-[#0A0F0D] whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#059669]"
          >
            Algae Green Panel
          </button>

          {/* Desktop Tab Switcher */}
          <nav
            aria-label="Primary book page navigation"
            className="hidden md:flex items-center gap-2 text-sm font-medium"
          >
            {BOOK_PAGES.map((page) => {
              const isActive = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => onSelectPage(page.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#0A0F0D] text-white'
                      : 'text-[#3D4F46] hover:bg-[#EDF3F0] hover:text-[#0A0F0D]'
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Direct View Our Model CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectPage('model')}
              className="inline-flex min-h-[36px] items-center justify-center rounded-lg bg-[#00C878] px-3.5 py-1.5 text-xs font-bold text-[#050B09] whitespace-nowrap shrink-0 transition-colors hover:bg-[#059669] hover:text-white sm:min-h-[40px] sm:px-4 sm:py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0F0D]"
            >
              View Our Model
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Tab Bar (Thumb-Zone Navigation, <= 15% cap paired with 48px header) */}
      <nav
        aria-label="Mobile bottom page tabs"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#DCE5E0] bg-white/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-14 grid-cols-5 items-center">
          {BOOK_PAGES.map((page) => {
            const Icon = iconFor(page.id);
            const isActive = activePage === page.id;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => onSelectPage(page.id)}
                className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors ${
                  isActive ? 'text-[#059669]' : 'text-[#52655C]'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.75]'}`}
                />
                <span className="text-[10px] font-semibold tracking-tight leading-none">
                  {page.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
