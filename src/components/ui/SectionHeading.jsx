import { motion } from 'framer-motion';

export default function SectionHeading({ step, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-2xl"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/[0.08] px-3 py-1 dark:border-sky-400/25 dark:bg-sky-500/10">
        {step && (
          <span className="font-mono text-[11px] font-bold text-sky-700 dark:text-sky-300">
            {step}
          </span>
        )}
        {step && <span className="h-3 w-px bg-sky-500/30" />}
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-sky-700 dark:text-sky-400">
          {eyebrow}
        </p>
      </div>

      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-justify text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
