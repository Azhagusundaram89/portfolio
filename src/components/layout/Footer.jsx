import { Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#05070E] py-12 pb-24 sm:pb-20 text-slate-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-teal-500 font-mono text-xs font-bold text-slate-950">
                {PERSONAL_INFO.initials}
              </span>
              <span className="font-display text-sm font-bold tracking-wide text-white">
                {PERSONAL_INFO.name}
              </span>
            </a>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-zinc-400">
              Data Engineer &amp; Python Developer · SQL, ETL, FastAPI, AI/ML &amp; Cloud CI/CD · Chennai, India.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-300 transition-colors hover:border-indigo-500/50 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-300 transition-colors hover:border-indigo-500/50 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-300 transition-colors hover:border-indigo-500/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} {PERSONAL_INFO.name} All rights reserved.</p>
          <p className="font-mono text-[11px]">Built with React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
