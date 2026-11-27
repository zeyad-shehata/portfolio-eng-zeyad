import React from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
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

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-obsidian text-[#F4F6FA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-ice focus:text-obsidian focus:font-semibold"
        >
          Skip to main content
        </a>
        <IntroLoader />
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <NovairSection />
          <SkillsSection />
          <AchievementsSection />
          <EducationJourneySection />
          <ContactSection />
        </main>
        <FooterSection />
      </div>
    </LanguageProvider>
  );
};

export default App;
