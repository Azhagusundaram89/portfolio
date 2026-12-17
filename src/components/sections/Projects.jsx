import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS } from '../../data/portfolioData';
import ProjectCard from '../ui/ProjectCard';
import SectionHeading from '../ui/SectionHeading';

export default function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="section-dots-light section-dots-dark border-t border-slate-200/80 bg-[#F7F6F2] py-20 text-slate-900 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#05070E] dark:text-slate-100 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            step="03"
            eyebrow="Project Showcase"
            title="Verified Engineering & AI Work"
            subtitle="Click any project card to launch the sequential tour with full architecture highlights, tech stack, and repository links."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="no-scrollbar flex w-full min-w-0 max-w-full gap-2 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {categories.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    selected
                      ? 'bg-slate-900 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
                      : 'border border-slate-200/90 bg-white text-slate-600 shadow-sm hover:border-sky-400/50 hover:text-sky-600 dark:border-white/[0.08] dark:bg-[#0E1526] dark:text-slate-300 dark:hover:border-sky-400/45 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
