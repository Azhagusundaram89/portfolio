import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  CloudCog,
  Cpu,
  Database,
  Eye,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { EXPERIENCE, PROJECTS, SKILL_GROUPS } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';

const CATEGORY_ICONS = {
  'Data Engineering & Analytics': Database,
  'Backend & Databases': Server,
  'Cloud & CI/CD Automation': CloudCog,
  'AI & Machine Learning': Cpu,
  'Computer Vision & Speech AI': Eye,
  'Developer Tools & Testing': Wrench,
};

function findSkillUsage(skillName) {
  const query = skillName.toLowerCase();

  const keywordAliases = {
    'etl pipelines': ['pipeline', 'extraction', 'cleaning', 'etl'],
    'data cleaning': ['clean', 'preprocess', 'imbalance'],
    'csv & excel processing': ['excel', 'csv', 'structured'],
    'ci/cd concepts': ['ci/cd'],
    'scheduled automation': ['schedule', 'start/stop', 'eventbridge'],
    'api integration': ['rest api', 'fastapi', 'requests'],
  };

  const needles = keywordAliases[query] || [query];

  const matchedProjects = PROJECTS.filter((proj) => {
    const haystack = [
      proj.title,
      proj.description,
      ...(proj.highlights || []),
      ...proj.technologies,
    ]
      .join(' ')
      .toLowerCase();
    return needles.some((needle) => haystack.includes(needle));
  });

  const matchedExperience = EXPERIENCE.filter((exp) => {
    const haystack = [exp.role, exp.company, ...exp.responsibilities]
      .join(' ')
      .toLowerCase();
    return needles.some((needle) => haystack.includes(needle));
  });

  return { matchedProjects, matchedExperience };
}

const handleSpotlightMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
};

export default function Skills({ onSelectProject }) {
  const [selectedSkill, setSelectedSkill] = useState('SQL');

  const { matchedProjects, matchedExperience } = useMemo(
    () => findSkillUsage(selectedSkill),
    [selectedSkill]
  );

  return (
    <section
      id="skills"
      className="border-t border-slate-200/80 bg-white py-20 text-slate-900 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#0A0F1C] dark:text-slate-100 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            step="02"
            eyebrow="Interactive Tech Tour"
            title="Data Engineering, Backend & AI Stack"
            subtitle="Click any technology badge to inspect the verified projects and production internship modules powered by it."
          />

          <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-sky-500/25 bg-sky-500/[0.08] px-3.5 py-2 font-mono text-xs text-sky-700 dark:border-sky-400/25 dark:bg-sky-500/10 dark:text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive Stack Explorer</span>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.category] || Database;
            const isPrimaryFocus = group.category === 'Data Engineering & Analytics';

            return (
              <motion.div
                key={group.category}
                onMouseMove={handleSpotlightMove}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`spotlight-card flex flex-col rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                  isPrimaryFocus
                    ? 'border-sky-400/50 bg-gradient-to-b from-sky-50/70 to-[#F7F6F2] shadow-card-light hover:shadow-card-light-hover dark:border-sky-400/40 dark:bg-gradient-to-b dark:from-sky-500/[0.1] dark:to-[#0E1526] dark:shadow-card-dark dark:hover:shadow-card-dark-hover'
                    : 'border-slate-200/90 bg-[#F7F6F2] shadow-card-light hover:border-sky-400/50 hover:shadow-card-light-hover dark:border-white/[0.08] dark:bg-[#0E1526] dark:shadow-card-dark dark:hover:border-sky-400/45 dark:hover:shadow-card-dark-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 ring-1 ring-sky-500/20 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/20">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>

                  {isPrimaryFocus && (
                    <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-700 dark:text-sky-300">
                      Primary
                    </span>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <motion.button
                        key={skill}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setSelectedSkill(skill)}
                        aria-pressed={isSelected}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-all duration-150 ${
                          isSelected
                            ? 'border-sky-500 bg-slate-900 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950 dark:font-semibold'
                            : 'border-slate-200/90 bg-white text-slate-800 shadow-sm hover:border-sky-400 hover:text-sky-600 dark:border-white/[0.08] dark:bg-[#141D33] dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:text-sky-300'
                        }`}
                      >
                        {skill}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Live Skill-to-Project Trace Panel with Mini Previews */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSkill}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-8 rounded-2xl border border-sky-500/30 bg-gradient-to-r from-sky-50/80 via-[#F7F6F2] to-teal-50/70 p-5 shadow-card-light sm:p-6 dark:border-sky-400/30 dark:bg-gradient-to-r dark:from-sky-500/[0.08] dark:via-[#0E1526] dark:to-teal-500/[0.07] dark:shadow-card-dark"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  Tech Tour Spotlight · Active Filter
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                  Where I&apos;ve Applied{' '}
                  <span className="text-sky-600 dark:text-sky-300">{selectedSkill}</span>
                </h3>
              </div>

              <span className="w-fit rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-[#141D33] dark:text-slate-200">
                {matchedProjects.length} Project{matchedProjects.length === 1 ? '' : 's'}
                {matchedExperience.length > 0 ? ` · ${matchedExperience.length} Internship` : ''}
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {matchedProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject && onSelectProject(project)}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-500 dark:border-white/10 dark:bg-[#141D33] dark:hover:border-sky-400"
                >
                  {project.screenshot && (
                    <img
                      src={project.screenshot}
                      alt=""
                      className="h-12 w-16 shrink-0 rounded-lg object-cover border border-slate-200 dark:border-white/10"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-slate-900 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-300">
                      {project.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      {project.category} · Click to inspect
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-sky-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              ))}

              {matchedExperience.map((exp) => (
                <a
                  key={exp.company}
                  href="#experience"
                  className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-left text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-500/15 dark:text-emerald-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-bold">{exp.role}</p>
                    <p className="font-mono text-[11px] opacity-85">{exp.company}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
