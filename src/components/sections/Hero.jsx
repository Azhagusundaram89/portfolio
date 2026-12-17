import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Cpu,
  Database,
  Download,
  Eye,
  Mail,
  MapPin,
  Server,
  Terminal,
  Workflow,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const PIPELINE_STAGES = [
  {
    step: '01',
    label: 'Ingest',
    icon: Database,
    color: 'text-sky-400',
    stack: 'SQL · MySQL · CSV · RapidOCR',
    snippet: 'SELECT price_tier, AVG(rating) FROM smartphones GROUP BY price_tier;',
  },
  {
    step: '02',
    label: 'Transform',
    icon: Cpu,
    color: 'text-teal-400',
    stack: 'Python · Pandas · NumPy',
    snippet: 'df = clean_missing(raw_df).pipe(encode_features).pipe(export_json)',
  },
  {
    step: '03',
    label: 'Serve & AI',
    icon: Server,
    color: 'text-emerald-400',
    stack: 'FastAPI · Scikit-learn · YOLOv8',
    snippet: '@app.post("/extract") -> Whisper + TrOCR -> structured Excel/JSON',
  },
  {
    step: '04',
    label: 'Automate',
    icon: Workflow,
    color: 'text-amber-400',
    stack: 'AWS EventBridge · CI/CD',
    snippet: 'schedule("cron(0 8 * * ? *)") -> automated server start/stop',
  },
];

export default function Hero({ onOpenResume }) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveStageIndex((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeStage = PIPELINE_STAGES[activeStageIndex];

  return (
    <section
      id="home"
      className="relative scroll-mt-0 overflow-hidden bg-[#05070E] text-slate-100 pt-20 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Blueprint Coordinate Grid & Animated Ambient Orbs */}
      <div aria-hidden="true" className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-80" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-36 left-1/3 h-[440px] w-[680px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[130px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.22, 0.42, 0.22], y: [0, -14, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-12 right-0 h-80 w-80 rounded-full bg-teal-500/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Identity & Interactive Pipeline Deck */}
          <div className="min-w-0 lg:col-span-7 space-y-5 sm:space-y-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.05}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {PERSONAL_INFO.availability}
              </span>

              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-400">
                13.08°N · CHENNAI
              </span>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.12}
              className="space-y-3"
            >
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
                {PERSONAL_INFO.name} · {PERSONAL_INFO.role}
              </p>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Building Intelligent Solutions with{' '}
                <span className="bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-300 bg-clip-text text-transparent">
                  Python &amp; AI.
                </span>
              </h1>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="max-w-xl text-justify text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {PERSONAL_INFO.subheadline}
            </motion.p>

            {/* Interactive Auto-Cycling Architecture Deck */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.26}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="rounded-2xl border border-white/10 bg-[#0A0F1C]/90 p-3.5 shadow-xl backdrop-blur-md"
            >
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PIPELINE_STAGES.map((stage, idx) => {
                  const Icon = stage.icon;
                  const active = idx === activeStageIndex;
                  return (
                    <motion.button
                      key={stage.step}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setActiveStageIndex(idx)}
                      className={`relative rounded-xl border px-3 py-2 text-left transition-all duration-200 ${
                        active
                          ? 'border-sky-400/60 bg-sky-500/15 shadow-sm'
                          : 'border-white/[0.06] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon className={`h-3.5 w-3.5 ${stage.color}`} />
                        <span className="font-mono text-[10px] text-slate-500">{stage.step}</span>
                      </div>
                      <p className="mt-1 font-mono text-xs font-semibold text-white">
                        {stage.label}
                      </p>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-3 flex min-w-0 flex-col gap-1.5 overflow-hidden rounded-xl border border-white/[0.07] bg-[#05070E] px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.step}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="flex min-w-0 flex-1 items-start sm:items-center gap-2"
                  >
                    <Terminal className="mt-0.5 sm:mt-0 h-3.5 w-3.5 shrink-0 text-sky-400" />
                    <code className="min-w-0 flex-1 break-all font-mono text-[11px] leading-relaxed text-slate-200 sm:truncate sm:break-normal">
                      {activeStage.snippet}
                    </code>
                  </motion.div>
                </AnimatePresence>
                <span className="shrink-0 font-mono text-[10px] text-sky-300">
                  {activeStage.stack}
                </span>
              </div>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.34}
              className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
            >
              <a
                href="#skills"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 px-3.5 py-3 text-xs sm:px-5 sm:text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/20 transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5"
              >
                <Compass className="h-4 w-4 shrink-0" />
                <span>Start Tour</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-3 text-xs sm:px-4 sm:text-sm font-semibold text-slate-100 transition-all duration-200 hover:border-sky-400/60 hover:bg-white/[0.08] hover:-translate-y-0.5"
              >
                View Projects
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-3 text-xs sm:px-4 sm:text-sm font-semibold text-slate-100 transition-all duration-200 hover:border-sky-400/60 hover:bg-white/[0.08] hover:-translate-y-0.5"
              >
                <Eye className="h-4 w-4 shrink-0 text-sky-400" />
                Preview Resume
              </button>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                aria-label="Download Resume PDF"
                title="Download Resume PDF"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-3 text-xs sm:text-sm font-medium text-slate-300 transition-all duration-200 hover:border-emerald-400/50 hover:text-white hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Download PDF</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3 text-sm text-slate-400"
            >
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 sm:py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                GitHub
              </a>

              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 sm:py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 shrink-0 text-sky-400" />
                LinkedIn
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send Email"
                title={PERSONAL_INFO.email}
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 sm:py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/50 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-teal-400" />
                <span className="sm:hidden">Email</span>
                <span className="hidden sm:inline">{PERSONAL_INFO.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Precision Blueprint Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[290px] sm:max-w-[350px] lg:max-w-[375px]">
              {/* Corner Blueprint Bracket Accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-2.5 -top-2.5 h-6 w-6 rounded-tl-lg border-l-2 border-t-2 border-sky-400/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-6 w-6 rounded-br-lg border-b-2 border-r-2 border-teal-400/70"
              />

              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-sky-500/35 via-transparent to-teal-400/30 blur-lg"
              />

              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0A0F1C] p-2.5 shadow-2xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-900">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt="Portrait of Azhagusundaram A., Data Engineer and Python Developer"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05070E]/90 via-[#05070E]/40 to-transparent"
                  />

                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/15 bg-[#05070E]/75 px-3.5 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="text-xs font-semibold text-white">Python Developer Intern</p>
                      <p className="text-[11px] text-slate-300">Cloud ECS Infotech</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md border border-sky-400/25 bg-sky-500/15 px-2 py-1 font-mono text-[11px] text-sky-300">
                      <MapPin className="h-3 w-3" />
                      Chennai
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Bottom Transition Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-500/45 to-transparent"
      />
    </section>
  );
}
