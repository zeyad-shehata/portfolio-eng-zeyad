import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { NOVAIR } from '../data/novair';
import { useLanguage } from '../i18n/LanguageContext';
import { ZSMonogram } from '../components/Monograms';

export const FooterSection: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-[#05060A] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <ZSMonogram className="w-8 h-8" />
          <div>
            <div className="font-display font-bold text-sm text-white">
              ENG. ZEYAD — {t(PERSONAL.fullName)}
            </div>
            <div className="text-xs text-slate-400">{t(PERSONAL.tagline)}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
          <a href="#projects" className="hover:text-white transition-colors">
            {lang === 'ar' ? 'المشاريع' : 'Projects'}
          </a>
          <a
            href={NOVAIR.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-novair-lime hover:underline"
          >
            NOVAIR
          </a>
          <a href={PERSONAL.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            GitHub
          </a>
          <a href={PERSONAL.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            LinkedIn
          </a>
          <button
            type="button"
            onClick={toggleLang}
            className="font-mono text-cyan-ice hover:underline"
          >
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
          <a
            href="#hero"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition-colors"
            aria-label={lang === 'ar' ? 'العودة للأعلى' : 'Back to top'}
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
