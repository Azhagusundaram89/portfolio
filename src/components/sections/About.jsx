import { motion } from 'framer-motion';
import { BrainCircuit, Cloud, Code2, Database, GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

const FOCUS_CARDS = [
  {
    icon: Database,
    title: 'Data Engineering & SQL',
    detail: 'Building SQL/MySQL queries, Pandas data cleaning pipelines, and structured CSV/Excel extraction.',
  },
  {
    icon: Code2,
    title: 'Python & FastAPI',
    detail: 'Designing modular REST APIs, clean error handling, and Pytest-verified backend services.',
  },
  {
    icon: Cloud,
    title: 'Cloud & CI/CD Automation',
    detail: 'Working with AWS EventBridge Scheduler and CI/CD automation for scheduled server workflows.',
  },
  {
    icon: BrainCircuit,
    title: 'AI / Machine Learning',
    detail: 'Applying Scikit-learn, OpenCV, YOLOv8, and OCR/Whisper models to practical problems.',
  },
];

const handleSpotlightMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
};

export default function About() {
  return (
    <section
      id="about"
      className="section-dots-light section-dots-dark bg-[#F7F6F2] py-14 text-slate-900 transition-colors duration-300 dark:bg-[#05070E] dark:text-slate-100 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          step="01"
          eyebrow="About Me"
          title="Engineering Data Pipelines, Backend APIs & AI Solutions"
          subtitle="Focused on Data Engineering, clean Python code, and reliable cloud automation."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Narrative + Quick Facts */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="min-w-0 lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <p className="text-justify text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {ABOUT_CONTENT.summary}
              </p>

              <p className="text-justify text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {ABOUT_CONTENT.mindset}
              </p>
            </div>

            {/* Verified Quick Fact Card */}
            <div
              onMouseMove={handleSpotlightMove}
              className="spotlight-card rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card-light dark:border-white/[0.08] dark:bg-[#0E1526] dark:shadow-card-dark space-y-3.5"
            >
              <div className="flex items-center gap-3 text-sm">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky-500/15 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/20">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    B.E. Computer Science &amp; Engineering (2025)
                  </p>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    MIET, Namakkal · CGPA 7.88
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm border-t border-slate-100 pt-3.5 dark:border-white/[0.06]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-500/15 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/20">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Preferred Location: {PERSONAL_INFO.preferredLocation}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Preferred roles: Data Engineer, Python Developer &amp; AI/ML (Entry-Level)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 2x2 Spotlight Engineering Pillars */}
          <div className="min-w-0 lg:col-span-7 grid gap-4 sm:grid-cols-2 sm:grid-rows-2">
            {FOCUS_CARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  onMouseMove={handleSpotlightMove}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="spotlight-card flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card-light transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/60 hover:shadow-card-light-hover dark:border-white/[0.08] dark:bg-[#0E1526] dark:shadow-card-dark dark:hover:border-sky-400/45 dark:hover:shadow-card-dark-hover"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky-500/15 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-justify text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
