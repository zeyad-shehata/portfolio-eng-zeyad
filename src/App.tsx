import React, { useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { SkyBackdrop } from './components/SkyBackdrop';
import { SkyfallCharacter } from './components/SkyfallCharacter';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { WhatsAppIcon } from './components/CharacterArt';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { PERSONAL } from './data/personal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { NovairSection } from './sections/NovairSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ContactSection } from './sections/ContactSection';

const FloatingWhatsAppButton: React.FC = () => {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact');
      const pastHero = window.scrollY > 320;
      const beforeContact = !contact || contact.getBoundingClientRect().top > window.innerHeight * 0.72;
      setVisible(pastHero && beforeContact);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={PERSONAL.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
      className={`fixed bottom-5 end-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-[#071422] font-bold text-xs sm:text-[13px] shadow-[0_12px_30px_-6px_rgba(37,211,102,0.55)] transition-all duration-300 hover:scale-105 ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span className="hidden sm:inline">{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
    </a>
  );
};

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
      <div className="relative min-h-screen text-[#111318]">
        {/* Multi-layer volumetric daytime sky + live altitude HUD */}
        <SkyBackdrop />

        {/* Scroll-choreographed falling developer character */}
        <SkyfallCharacter />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#111318] focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        {/* Signature floating top-center frosted pill navbar */}
        <Navbar
          onOpenCommand={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content" className="relative z-10">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <ProjectsSection />
          <NovairSection />
          <ExperienceSection />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>

        {/* Always-reachable quick WhatsApp button */}
        <FloatingWhatsAppButton />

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
