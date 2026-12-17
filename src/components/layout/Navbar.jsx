import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Eye, Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ onOpenResume }) {
  const { isDark } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      if (window.scrollY < 100) {
        setActiveSection('home');
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection('contact');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, link) => {
    if (link.id === 'home') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
      window.history.replaceState(null, '', '#home');
    }
    setMobileOpen(false);
  };

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const isOverDarkHero = !isScrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isOverDarkHero
        ? 'bg-[#05070E]/75 backdrop-blur-md border-b border-white/[0.06] text-slate-100'
        : isDark
          ? 'bg-[#05070E]/90 backdrop-blur-xl border-b border-white/[0.08] text-slate-100 shadow-lg shadow-black/40'
          : 'bg-[#F7F6F2]/90 backdrop-blur-xl border-b border-slate-200/90 text-slate-900 shadow-sm'
        }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo / Monogram */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, { id: 'home' })}
          className="group flex items-center gap-2.5 font-display text-sm font-bold tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-teal-500 font-mono text-xs font-bold text-slate-950 shadow-sm transition-transform duration-200 group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </span>
          <span className="hidden sm:inline-block md:hidden lg:inline-block tracking-wide">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${isActive
                    ? isOverDarkHero || isDark
                      ? 'text-white'
                      : 'text-sky-700'
                    : isOverDarkHero || isDark
                      ? 'text-slate-400 hover:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900'
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className={`absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full ${isOverDarkHero || isDark ? 'bg-sky-400' : 'bg-sky-600'
                        }`}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className={`hidden lg:inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${isOverDarkHero || isDark
              ? 'border-white/15 bg-white/[0.06] text-slate-100 hover:border-sky-400/60 hover:bg-white/[0.1]'
              : 'border-slate-200 bg-white text-slate-700 hover:border-sky-500/50 hover:text-sky-600'
              }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Resume
          </button>

          <ThemeToggle isOverDarkHero={isOverDarkHero} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border md:hidden transition-colors ${
              isOverDarkHero || isDark
                ? 'border-white/15 bg-white/[0.06] text-slate-100 hover:border-sky-400/50 hover:text-white'
                : 'border-slate-200 bg-white text-slate-700 shadow-sm hover:border-sky-500/50 hover:text-sky-600'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className={`overflow-hidden border-t backdrop-blur-xl md:hidden ${
              isOverDarkHero || isDark
                ? 'border-white/[0.08] bg-[#05070E]/95 text-slate-100'
                : 'border-slate-200/90 bg-[#F7F6F2]/98 text-slate-900'
            }`}
          >
            <div className="mx-auto max-w-6xl space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? isOverDarkHero || isDark
                          ? 'bg-sky-500/15 text-sky-300 font-semibold'
                          : 'bg-sky-500/12 text-sky-700 font-semibold'
                        : isOverDarkHero || isDark
                          ? 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                          : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="grid grid-cols-2 gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    isOverDarkHero || isDark
                      ? 'border-sky-400/35 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20'
                      : 'border-sky-500/35 bg-white text-sky-700 shadow-sm hover:bg-sky-50'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview Resume
                </button>
                <a
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 px-3 py-2.5 text-xs font-bold text-slate-950 shadow-sm hover:brightness-110 transition-all"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
