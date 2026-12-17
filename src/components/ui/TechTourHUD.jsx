import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowDown, Compass, RotateCcw } from 'lucide-react';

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

      {/* Centered Floating Command-Style Tech Tour Dock */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.5 }}
        className="fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 md:flex items-center gap-3 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-2 shadow-glass backdrop-blur-xl dark:border-sky-400/20 dark:bg-[#0A0F1C]/90 dark:shadow-black/60"
      >
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400">
          <Compass className="h-3.5 w-3.5" />
          <span>{currentStop.step}/07</span>
        </span>

        {/* Stepper Dots */}
        <div className="flex items-center gap-1.5">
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

        <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
          {currentStop.label}
        </span>

        <button
          type="button"
          onClick={() => handleJump(nextStop.id)}
          className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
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
        </button>
      </motion.div>
    </>
  );
}
