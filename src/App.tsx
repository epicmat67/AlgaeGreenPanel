/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import WelcomePopup from './components/WelcomePopup';
import Navbar, { BOOK_PAGES, type BookPageId } from './components/Navbar';
import HeroSection from './components/HeroSection';
import OverviewAndProblem from './components/OverviewAndProblem';
import MicroalgaeSection from './components/MicroalgaeSection';
import HowItWorksSection from './components/HowItWorksSection';
import WaterLoopAndPhotosynthesis from './components/WaterLoopAndPhotosynthesis';
import SensorsAndDashboard from './components/SensorsAndDashboard';
import InteractiveLabHub from './components/InteractiveLabHub';
import {
  DesignDifferentiatorsAndApps,
  FutureVisionSection,
} from './components/DesignAppsVisionSection';
import ScienceQuizSection from './components/ScienceQuizAndPalette';
import TeamTimelineFooter from './components/TeamTimelineFooter';

const pageVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 44 : -44,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -44 : 44,
    opacity: 0,
  }),
};

export default function App() {
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [activePage, setActivePage] = useState<BookPageId>('home');
  const [direction, setDirection] = useState(1);

  const touchStartRef = useRef<{
    x: number;
    y: number;
    time: number;
    ignore: boolean;
  } | null>(null);

  const currentIdx = BOOK_PAGES.findIndex((p) => p.id === activePage);
  const currentMeta = BOOK_PAGES[currentIdx] ?? BOOK_PAGES[0];
  const prevPage = currentIdx > 0 ? BOOK_PAGES[currentIdx - 1] : null;
  const nextPage =
    currentIdx < BOOK_PAGES.length - 1 ? BOOK_PAGES[currentIdx + 1] : null;

  const navigateToPage = (target: BookPageId) => {
    if (target === activePage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetIdx = BOOK_PAGES.findIndex((p) => p.id === target);
    setDirection(targetIdx >= currentIdx ? 1 : -1);
    setActivePage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    const ignore = Boolean(
      target?.closest(
        'input, select, textarea, button, a, canvas, .recharts-wrapper, [data-no-swipe="true"]'
      )
    );
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now(),
      ignore,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.ignore || e.changedTouches.length !== 1) return;

    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    const elapsed = Date.now() - start.time;

    if (elapsed > 650) return;
    if (Math.abs(dx) < 65 || Math.abs(dx) < Math.abs(dy) * 1.4) return;

    // Swipe left -> turn to next book page; Swipe right -> turn to previous book page
    if (dx < 0 && nextPage) {
      navigateToPage(nextPage.id);
    } else if (dx > 0 && prevPage) {
      navigateToPage(prevPage.id);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAF9] pb-16 text-[#0A0F0D] md:pb-0">
        <CustomCursor />

        <WelcomePopup
          open={welcomeOpen}
          onClose={() => setWelcomeOpen(false)}
          onViewModel={() => {
            setWelcomeOpen(false);
            navigateToPage('model');
          }}
        />

        <Navbar activePage={activePage} onSelectPage={navigateToPage} />

        {/* Mobile Book-Swipe Indicator Bar */}
        <div className="border-b border-[#DCE5E0] bg-white px-4 py-2 md:hidden">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between text-[11px] font-mono">
            <span className="font-bold text-[#059669]">
              {currentMeta.chapter}
            </span>
            <span className="text-[#52655C]">
              ← Swipe to flip pages →
            </span>
          </div>
        </div>

        <main
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="overflow-x-hidden"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activePage}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {activePage === 'home' && (
                <>
                  <HeroSection onNavigate={navigateToPage} />
                  <OverviewAndProblem />
                </>
              )}

              {activePage === 'biology' && (
                <>
                  <MicroalgaeSection />
                  <WaterLoopAndPhotosynthesis />
                </>
              )}

              {activePage === 'model' && (
                <>
                  <HowItWorksSection />
                  <DesignDifferentiatorsAndApps />
                </>
              )}

              {activePage === 'tech' && (
                <>
                  <SensorsAndDashboard />
                  <InteractiveLabHub />
                  <ScienceQuizSection />
                </>
              )}

              {activePage === 'team' && (
                <>
                  <FutureVisionSection />
                  <TeamTimelineFooter
                    onNavigate={navigateToPage}
                    onOpenWelcome={() => setWelcomeOpen(true)}
                  />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Book Chapter Turn Footer Bar */}
        <section
          aria-label="Book page navigation"
          className="border-t border-[#DCE5E0] bg-white px-4 py-4 sm:px-6"
        >
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3">
            <button
              type="button"
              disabled={!prevPage}
              onClick={() => prevPage && navigateToPage(prevPage.id)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#DCE5E0] bg-[#F8FAF9] px-3.5 py-2 text-xs font-bold text-[#0A0F0D] transition-colors hover:border-[#0A0F0D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">
                {prevPage ? prevPage.label : 'Start'}
              </span>
              <span className="sm:hidden">Prev</span>
            </button>

            <div className="flex flex-col items-center gap-1.5 text-center">
              <p className="font-mono text-[11px] font-bold text-[#059669]">
                Page {currentIdx + 1} of {BOOK_PAGES.length} · {currentMeta.label}
              </p>
              <div className="flex items-center gap-1.5">
                {BOOK_PAGES.map((p) => {
                  const isCurrent = p.id === activePage;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-label={`Go to ${p.label}`}
                      onClick={() => navigateToPage(p.id)}
                      className={`h-2 rounded-full transition-all ${
                        isCurrent
                          ? 'w-6 bg-[#0A0F0D]'
                          : 'w-2 bg-[#C8D4CE] hover:bg-[#059669]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              disabled={!nextPage}
              onClick={() => nextPage && navigateToPage(nextPage.id)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#0A0F0D] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#059669] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="hidden sm:inline">
                {nextPage ? nextPage.label : 'End'}
              </span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
