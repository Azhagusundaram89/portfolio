import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowDown, ChevronUp, Compass, RotateCcw } from 'lucide-react';

const TOUR_STOPS = [
  { id: 'home', step: '01', label: 'Intro' },
  { id: 'about', step: '02', label: 'About' },
  { id: 'skills', step: '03', label: 'Stack' },
  { id: 'projects', step: '04', label: 'Projects' },
  { id: 'experience', step: '05', label: 'Experience' },
  { id: 'education', step: '06', label: 'Education' },
  { id: 'contact', step: '07', label: 'Contact' },
];

export default function TechTourHUD() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateActiveStop = () => {
      if (window.scrollY < 100) {
        setActiveIndex(0);
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 70
      ) {
        setActiveIndex(TOUR_STOPS.length - 1);
        return;
      }

      const probeY = window.innerHeight * 0.4;
      for (let i = TOUR_STOPS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(TOUR_STOPS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY) {
            setActiveIndex(i);
            break;
          }
        }
      }
    };

    updateActiveStop();
    window.addEventListener('scroll', updateActiveStop, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveStop);
  }, []);

  const currentStop = TOUR_STOPS[activeIndex];
  const isLastStop = activeIndex >= TOUR_STOPS.length - 1;
  const nextStop = isLastStop ? TOUR_STOPS[0] : TOUR_STOPS[activeIndex + 1];

  const handleJump = (stopId) => {
    setMenuOpen(false);
    if (stopId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(stopId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-sky-400 via-teal-400 to-amber-400"
      />

      {/* Mobile & Desktop Floating Tech Tour Dock */}
      <div className="fixed bottom-3 inset-x-3 z-40 flex flex-col items-center sm:bottom-4 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2">
        {/* Expandable Quick-Jump Menu (Mobile & Tablet Friendly) */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="mb-2 w-full max-w-xs rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-xl backdrop-blur-xl dark:border-sky-400/20 dark:bg-[#0A0F1C]/95"
            >
              <div className="grid grid-cols-2 gap-1.5">
                {TOUR_STOPS.map((stop, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => handleJump(stop.id)}
                      className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-75">{stop.step}</span>
                      <span>{stop.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="flex w-full max-w-sm sm:w-auto sm:max-w-none items-center justify-between sm:justify-start gap-2.5 sm:gap-3 rounded-full border border-slate-200/90 bg-white/92 px-3 py-2 shadow-glass backdrop-blur-xl dark:border-sky-400/20 dark:bg-[#0A0F1C]/92 dark:shadow-black/60"
        >
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle section tour menu"
            className="inline-flex items-center gap-1.5 rounded-full px-1.5 py-0.5 text-left transition-colors hover:bg-slate-100 dark:hover:bg-white/[0.06]"
          >
            <Compass className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span className="font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400">
              {currentStop.step}/07
            </span>
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
              {currentStop.label}
            </span>
            <ChevronUp
              className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 md:hidden ${
                menuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Desktop Stepper Dots */}
          <div className="hidden md:flex items-center gap-1.5">
            {TOUR_STOPS.map((stop, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => handleJump(stop.id)}
                  title={`${stop.step} · ${stop.label}`}
                  aria-label={`Jump to ${stop.label}`}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    active
                      ? 'w-5 bg-sky-500'
                      : 'w-2 bg-slate-300 hover:bg-sky-400 dark:bg-slate-700 dark:hover:bg-sky-400'
                  }`}
                />
              );
            })}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleJump(nextStop.id)}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {isLastStop ? (
              <>
                <RotateCcw className="h-3 w-3" />
                Top
              </>
            ) : (
              <>
                Next: {nextStop.label}
                <ArrowDown className="h-3 w-3" />
              </>
            )}
          </motion.button>
        </motion.div>
      </div>
    </>
  );
}
