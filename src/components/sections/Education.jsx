import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

export default function Education() {
  const [primary, ...secondary] = EDUCATION;

  return (
    <section
      id="education"
      className="section-dots-light section-dots-dark border-t border-slate-200/80 bg-[#F7F6F2] py-14 text-slate-900 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#05070E] dark:text-slate-100 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          step="05"
          eyebrow="Education"
          title="Academic Foundation"
          subtitle="Computer Science Engineering degree and foundational academic track."
        />

        <div className="relative mt-12 pl-6 sm:pl-8">
          {/* Vertical Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2 top-4 w-px bg-gradient-to-b from-sky-500 via-teal-400/50 to-transparent sm:left-3"
          />

          <div className="space-y-5">
            {/* Primary Degree Card */}
            {primary && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-2xl border border-sky-400/45 bg-white p-6 shadow-card-light sm:p-8 dark:border-sky-400/35 dark:bg-[#0E1526] dark:shadow-card-dark"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-500 bg-white dark:bg-[#05070E] sm:-left-[29px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                </span>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-teal-500 text-slate-950 shadow-sm">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {primary.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                        {primary.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-700 dark:border-white/[0.08] dark:bg-[#141D33] dark:text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
                      {primary.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <Award className="h-3.5 w-3.5" />
                      {primary.grade}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Secondary Schooling Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {secondary.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card-light dark:border-white/[0.08] dark:bg-[#0E1526] dark:shadow-card-dark"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 dark:border-white/[0.08] dark:bg-[#141D33] dark:text-slate-200">
                      {edu.grade}
                    </span>
                  </div>
                  <p className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-500">
                    {edu.period}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
