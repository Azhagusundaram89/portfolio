import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 bg-white py-14 text-slate-900 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#0A0F1C] dark:text-slate-100 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          step="04"
          eyebrow="Experience"
          title="Industry Internship"
          subtitle="Hands-on backend and AI module development in a real production workflow."
        />

        <div className="relative mt-12 pl-6 sm:pl-8">
          {/* Vertical Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2 top-4 w-px bg-gradient-to-b from-sky-500 via-teal-400/60 to-transparent sm:left-3"
          />

          <div className="space-y-6">
            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative rounded-2xl border border-slate-200/90 bg-[#F7F6F2] p-6 shadow-card-light sm:p-8 dark:border-white/[0.08] dark:bg-[#0E1526] dark:shadow-card-dark"
              >
                {/* Glowing Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-500 bg-white dark:bg-[#05070E] sm:-left-[29px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                </span>

                <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center dark:border-white/[0.06]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 ring-1 ring-sky-500/20 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/20">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-sky-600 dark:text-sky-400">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono dark:border-white/[0.08] dark:bg-[#141D33]">
                      <Calendar className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono dark:border-white/[0.08] dark:bg-[#141D33]">
                      <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {item.responsibilities.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-justify text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
