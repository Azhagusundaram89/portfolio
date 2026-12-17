import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Eye, Lock, Sparkles } from 'lucide-react';
import ProjectPreview from './ProjectPreview';
import { GitHubIcon } from './SocialIcons';
import StatusBadge from './StatusBadge';

const handleSpotlightMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
};

export default function ProjectCard({
  project,
  index,
  onSelect,
  featured = false,
}) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(project);
    }
  };

  return (
    <motion.article
      layout
      role="button"
      tabIndex={0}
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
      onMouseMove={handleSpotlightMove}
      aria-label={`Open details for ${project.title}`}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`spotlight-card group flex cursor-pointer overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-card-light transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/60 hover:shadow-card-light-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/[0.08] dark:bg-[#0E1526] dark:shadow-card-dark dark:hover:border-sky-400/50 dark:hover:shadow-card-dark-hover ${featured
        ? 'lg:col-span-2 flex-col lg:grid lg:grid-cols-12'
        : 'flex-col'
        }`}
    >
      {/* Preview Frame */}
      <div className={featured ? 'lg:col-span-6 flex' : ''}>
        <ProjectPreview project={project} featured={featured} />
      </div>

      {/* Content */}
      <div className={`flex flex-1 flex-col p-6 ${featured ? 'lg:col-span-6 lg:p-8' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-700 dark:text-sky-300">
                <Sparkles className="h-3 w-3" />
                Featured Spotlight
              </span>
            )}
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-sky-700 dark:text-sky-400">
              {project.category}
            </span>
          </div>
          <StatusBadge status={project.status} />
        </div>

        <h3
          className={`mt-3 font-display font-bold leading-snug text-slate-900 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-300 ${featured ? 'text-xl sm:text-2xl' : 'text-lg'
            }`}
        >
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-3.5 flex-1 space-y-1.5 border-t border-slate-100 pt-3.5 dark:border-white/[0.06]">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Tech Stack Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200/90 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/[0.08] dark:bg-[#141D33] dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/[0.06]">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 transition-colors hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-300"
            >
              <GitHubIcon className="h-4 w-4" />
              Source Code
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Lock className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
              {project.repoNote || 'Office Project · Private Repo'}
            </span>
          )}

          <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 transition-transform duration-200 group-hover:translate-x-0.5 dark:text-sky-400">
            <Eye className="h-3.5 w-3.5" />
            Inspect
          </span>
        </div>
      </div>
    </motion.article>
  );
}
