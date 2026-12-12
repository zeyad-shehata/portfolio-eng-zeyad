import React, { useEffect, useState } from 'react';
import { Code2, FileText, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommand, onOpenResume }) => {
  const { lang, toggleLang } = useLanguage();
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact');
      if (!contact) return;
      const rect = contact.getBoundingClientRect();
      setOverDark(rect.top < 110);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: lang === 'ar' ? 'عنّي' : 'About' },
    { href: '#projects', label: lang === 'ar' ? 'الأعمال' : 'Work' },
    { href: '#experience', label: lang === 'ar' ? 'الخبرات' : 'Exp', fullLabel: lang === 'ar' ? 'الخبرات' : 'Experience' },
    { href: '#contact', label: lang === 'ar' ? 'تواصل' : 'Contact' },
  ];

  return (
    <header className="fixed top-3 sm:top-5 inset-x-0 z-50 flex justify-center px-2 sm:px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto max-w-[calc(100vw-16px)] inline-flex items-center gap-0.5 sm:gap-1.5 px-1.5 sm:px-2.5 py-1.5 rounded-full transition-all duration-300 ${
          overDark ? 'sky-pill-dark text-slate-100' : 'sky-pill-light text-[#111318]'
        }`}
      >
        {/* Home </> icon button */}
        <a
          href="#hero"
          aria-label={lang === 'ar' ? 'العودة للأعلى' : 'Back to top'}
          className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
            overDark
              ? 'hover:bg-white/15 text-white'
              : 'hover:bg-black/5 text-[#111318]'
          }`}
        >
          <Code2 className="w-4 h-4 stroke-[2.4]" />
        </a>

        {/* Main section links */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-2 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-[13px] font-medium whitespace-nowrap transition-colors ${
                overDark
                  ? 'text-slate-200 hover:text-white hover:bg-white/10'
                  : 'text-[#2D3440] hover:text-[#111318] hover:bg-black/[0.05]'
              }`}
            >
              <span className="sm:hidden">{item.label}</span>
              <span className="hidden sm:inline">{item.fullLabel ?? item.label}</span>
            </a>
          ))}
        </div>

        {/* Subtle divider */}
        <span
          className={`inline-block w-px h-4 mx-0.5 sm:mx-1 shrink-0 ${
            overDark ? 'bg-white/15' : 'bg-black/10'
          }`}
          aria-hidden="true"
        />

        {/* Quick CV button (accessible on mobile AND desktop!) */}
        <button
          type="button"
          onClick={onOpenResume}
          className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold shrink-0 transition-colors ${
            overDark
              ? 'text-slate-200 hover:bg-white/10 hover:text-white'
              : 'text-[#2D3440] hover:bg-black/[0.05] hover:text-[#111318]'
          }`}
          title={lang === 'ar' ? 'السيرة الذاتية' : 'Open Resume / CV'}
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="hidden xs:inline sm:inline">CV</span>
        </button>

        {/* Language Toggle */}
        <button
          type="button"
          onClick={toggleLang}
          className={`px-2 sm:px-2.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-mono font-semibold shrink-0 transition-colors ${
            overDark
              ? 'bg-white/10 text-white hover:bg-white/20'
              : 'bg-[#111318]/[0.07] text-[#111318] hover:bg-[#111318]/14'
          }`}
          aria-label="Toggle language"
        >
          {lang === 'en' ? 'AR' : 'EN'}
        </button>

        {/* Command Palette trigger */}
        <button
          type="button"
          onClick={onOpenCommand}
          aria-label="Open command palette"
          className={`hidden md:inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-colors ${
            overDark
              ? 'text-slate-300 hover:text-white hover:bg-white/10'
              : 'text-[#5E6875] hover:text-[#111318] hover:bg-black/[0.05]'
          }`}
          title="⌘K"
        >
          <Search className="w-3.5 h-3.5" />
        </button>
      </nav>
    </header>
  );
};
