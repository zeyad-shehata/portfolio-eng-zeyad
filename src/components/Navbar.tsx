import React, { useEffect, useState } from 'react';
import { Command, FileText, Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { ZSMonogram } from './Monograms';

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: { en: 'About', ar: 'نبذة عني' } },
  { href: '#experience', label: { en: 'Experience', ar: 'الخبرة' } },
  { href: '#projects', label: { en: 'Projects', ar: 'المشاريع' } },
  { href: '#novair', label: { en: 'NOVAIR', ar: 'NOVAIR' }, highlight: true },
  { href: '#skills', label: { en: 'Skills', ar: 'المهارات' } },
  { href: '#achievements', label: { en: 'Achievements', ar: 'الإنجازات' } },
  { href: '#contact', label: { en: 'Contact', ar: 'تواصل' } },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommand, onOpenResume }) => {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian/85 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
          : 'bg-transparent'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-gradient-to-r from-cyan-ice via-gold-eng to-novair-lime origin-left"
        aria-hidden="true"
      />

      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-3"
        aria-label="Primary Navigation"
      >
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 shrink-0 group"
          aria-label="ENG. ZEYAD Home"
        >
          <ZSMonogram className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-sm sm:text-base tracking-wider text-white">
              ENG. ZEYAD
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-cyan-ice/90 uppercase mt-0.5 hidden sm:inline">
              {lang === 'ar' ? 'ذكاء اصطناعي وبرمجيات' : 'AI & SOFTWARE'}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={
                item.highlight
                  ? 'px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wider bg-novair-lime/15 text-novair-lime border border-novair-lime/40 hover:bg-novair-lime hover:text-obsidian transition-colors'
                  : 'px-2.5 xl:px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors'
              }
            >
              {t(item.label)}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden md:inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/10 text-xs font-mono text-slate-300 hover:text-white transition-colors"
            aria-label="Open quick command palette"
            title="⌘K / Ctrl+K"
          >
            <Command className="w-3.5 h-3.5 text-cyan-ice" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-full border border-cyan-ice/35 bg-cyan-ice/10 hover:bg-cyan-ice hover:text-obsidian text-xs font-mono font-semibold text-cyan-ice transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-mono font-medium text-slate-100 transition-colors"
            aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
          >
            <Globe className="w-3.5 h-3.5 text-cyan-ice" />
            <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10 transition-colors"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Foldable Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-obsidian/95 backdrop-blur-2xl border-b border-white/10 px-4 pt-3 pb-6"
          >
            <div className="flex flex-col gap-1.5 max-w-md mx-auto">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={
                    item.highlight
                      ? 'min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-xl bg-novair-lime/15 text-novair-lime border border-novair-lime/35 font-mono text-sm font-semibold'
                      : 'min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-slate-200 hover:bg-white/5 text-sm font-medium'
                  }
                >
                  <span>{t(item.label)}</span>
                  {item.highlight && <span className="text-[11px] opacity-80">COMPANY</span>}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenResume();
                }}
                className="min-h-[44px] flex items-center justify-center gap-2 mt-2 px-4 py-2.5 rounded-xl bg-cyan-ice/15 text-cyan-ice border border-cyan-ice/30 font-mono text-sm font-semibold"
              >
                <FileText className="w-4 h-4" />
                <span>{lang === 'ar' ? 'عرض السيرة الذاتية (CV)' : 'View Verified CV'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
