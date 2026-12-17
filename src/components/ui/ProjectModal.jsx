import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Lock, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview';
import { GitHubIcon } from './SocialIcons';
import StatusBadge from './StatusBadge';

export default function ProjectModal({ project, projects = [], onSelect, onClose }) {
  const currentIndex = project
    ? projects.findIndex((item) => item.id === project.id)
    : -1;
  const hasTourNav = projects.length > 1 && currentIndex !== -1 && typeof onSelect === 'function';

  const prevProject = hasTourNav
    ? projects[(currentIndex - 1 + projects.length) % projects.length]
    : null;
  const nextProject = hasTourNav
    ? projects[(currentIndex + 1) % projects.length]
    : null;

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasTourNav && e.key === 'ArrowRight' && nextProject) onSelect(nextProject);
      if (hasTourNav && e.key === 'ArrowLeft' && prevProject) onSelect(prevProject);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, hasTourNav, nextProject, prevProject, onSelect, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0E1526]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-3.5 top-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-black/85"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Preview Image / Architecture Fallback */}
            <ProjectPreview project={project} />

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {hasTourNav && (
                    <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                      {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </span>
                  )}
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {project.category}
                  </span>
                </div>
                <StatusBadge status={project.status} />
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold leading-snug text-slate-900 dark:text-white"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-justify text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {project.description}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Key Implementation Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div className="mt-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Tech Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-white/[0.08] dark:bg-[#171B2A] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer + Tour Controls */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-500 dark:hover:text-white"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      View Source on GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-700 dark:border-white/[0.08] dark:bg-[#171B2A] dark:text-slate-300">
                      <Lock className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                      {project.repoNote || 'Office Project — Source code is private'}
                    </span>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                {hasTourNav && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelect(prevProject)}
                      aria-label="Previous project"
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelect(nextProject)}
                      aria-label="Next project"
                      className="inline-flex items-center gap-1 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-sky-400"
                    >
                      Next Project
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
