import React, { Suspense, lazy, useEffect, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { TechMarquee } from './components/TechMarquee';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { CustomCursor } from './components/CustomCursor';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { NovairSection } from './sections/NovairSection';
import { SkillsSection } from './sections/SkillsSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { EducationJourneySection } from './sections/EducationJourneySection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

const Scene3D = lazy(() =>
  import('./components/Scene3D').then((m) => ({ default: m.Scene3D }))
);

export const App: React.FC = () => {
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useSmoothScroll();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-obsidian text-[#F4F6FA]">
        {/* Full-viewport Scroll-Choreographed Three.js 3D World */}
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>

        <CustomCursor />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-ice focus:text-obsidian focus:font-semibold"
        >
          Skip to main content
        </a>
        <IntroLoader />
        <Navbar
          onOpenCommand={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <main id="main-content" className="relative z-10">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <TechMarquee />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <NovairSection />
          <SkillsSection />
          <AchievementsSection />
          <EducationJourneySection />
          <ContactSection />
        </main>
        <div className="relative z-10">
          <FooterSection />
        </div>
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </LanguageProvider>
  );
};

export default App;
