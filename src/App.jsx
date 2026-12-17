import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import Education from './components/sections/Education';
import Experience from './components/sections/Experience';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import ProjectModal from './components/ui/ProjectModal';
import ResumeModal from './components/ui/ResumeModal';
import TechTourHUD from './components/ui/TechTourHUD';
import { PROJECTS } from './data/portfolioData';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#F7F6F2] text-slate-900 transition-colors duration-300 dark:bg-[#05070E] dark:text-slate-100">
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />
        <main>
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <About />
          <Skills onSelectProject={setSelectedProject} />
          <Projects onSelectProject={setSelectedProject} />
          <Experience />
          <Education />
          <Contact onOpenResume={() => setIsResumeOpen(true)} />
        </main>
        <Footer />
        <TechTourHUD />
        <ProjectModal
          project={selectedProject}
          projects={PROJECTS}
          onSelect={setSelectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
