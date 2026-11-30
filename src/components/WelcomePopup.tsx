import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Box, X } from 'lucide-react';

interface WelcomePopupProps {
  open: boolean;
  onClose: () => void;
  onViewModel: () => void;
}

export default function WelcomePopup({
  open,
  onClose,
  onViewModel,
}: WelcomePopupProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-popup-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F0D]/75 px-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#DCE5E0] bg-white p-6 text-[#0A0F0D] shadow-[0_32px_90px_rgba(0,0,0,0.35)] sm:p-8"
          >
            {/* Subtle Animated Emerald Top Accent Aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-[#00C878]/18 blur-2xl"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close welcome dialog"
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE5E0] bg-[#F8FAF9] text-[#0A0F0D] transition-colors hover:border-[#0A0F0D] hover:bg-[#0A0F0D] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative flex flex-col items-center text-center">
              {/* Animated Botanical Emblem */}
              <motion.div
                initial={{ rotate: -12, scale: 0.8 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00C878]/35 bg-[#0A0F0D] shadow-lg"
              >
                <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
                  <path
                    d="M24 6C15.5 14 11 22 11 29.5C11 36.4 16.8 42 24 42C31.2 42 37 36.4 37 29.5C37 22 32.5 14 24 6Z"
                    fill="#00C878"
                    fillOpacity="0.3"
                    stroke="#39FF88"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M24 14V38M24 23L30 18M24 29L18 24"
                    stroke="#FFFFFF"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>

              <p className="mt-5 font-mono text-xs font-semibold tracking-wider text-[#059669]">
                WELCOME TO BIO-TECHNOLOGY
              </p>

              <h2
                id="welcome-popup-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-3xl"
              >
                Namaste! Algae Green Panel aapka swagat karti hai
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#3D4F46]">
                Turning urban CO₂ into cleaner air. Swipe left or right like a
                book on mobile, or switch tabs instantly to explore our living
                photobioreactor model and smart sensors.
              </p>

              <div className="mt-6 grid w-full gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={onViewModel}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#0A0F0D] bg-white px-4 py-3 text-xs font-bold text-[#0A0F0D] transition-colors hover:bg-[#F1F5F3]"
                >
                  <Box className="h-4 w-4 text-[#059669]" />
                  <span>View Our Model</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0A0F0D] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[#059669]"
                >
                  <span>Start Exploring</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
