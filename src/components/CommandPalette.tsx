import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Copy, FileText, Globe, Search, Sparkles, X } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { NOVAIR } from '../data/novair';
import { useLanguage } from '../i18n/LanguageContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, onOpenResume }) => {
  const { lang, toggleLang } = useLanguage();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const actions = useMemo(
    () => [
      {
        id: 'projects',
        label: lang === 'ar' ? 'الانتقال إلى المشاريع ودراسات الحالة' : 'Jump to Featured Projects',
        tag: 'SECTION',
        run: () => {
          onClose();
          document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'novair',
        label: lang === 'ar' ? 'استكشاف شركة NOVAIR' : 'Explore NOVAIR Company Showcase',
        tag: 'COMPANY',
        run: () => {
          onClose();
          document.querySelector('#novair')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'cv',
        label: lang === 'ar' ? 'فتح السيرة الذاتية الموثّقة (CV)' : 'Open Verified Resume / CV',
        tag: 'CV',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'achievements',
        label: lang === 'ar' ? 'الإنجازات والشهادات (الروبوتات، DataCamp، AWS)' : 'Achievements & Certifications',
        tag: 'AWARDS',
        run: () => {
          onClose();
          document.querySelector('#achievements')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'copy-email',
        label: lang === 'ar' ? `نسخ البريد: ${PERSONAL.contact.email}` : `Copy Email: ${PERSONAL.contact.email}`,
        tag: 'COPY',
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(PERSONAL.contact.email);
          onClose();
        },
      },
      {
        id: 'lang',
        label: lang === 'en' ? 'التبديل إلى اللغة العربية (RTL)' : 'Switch to English (LTR)',
        tag: 'LANG',
        icon: Globe,
        run: () => {
          toggleLang();
          onClose();
        },
      },
      {
        id: 'novair-live',
        label: lang === 'ar' ? 'فتح موقع NOVAIR المباشر (novair-agency.com)' : 'Open Live NOVAIR Website',
        tag: 'EXTERNAL',
        icon: Sparkles,
        run: () => {
          window.open(NOVAIR.liveUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [lang, onClose, onOpenResume, toggleLang]
  );

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 sm:pt-28 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#0D1018] border border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-cyan-ice shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'ar' ? 'ابحث للانتقال السريع (مشاريع، CV، NOVAIR)...' : 'Type a command or search sections...'}
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
                aria-label="Close palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.run}
                  className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-start text-sm text-slate-200 hover:bg-cyan-ice/15 hover:text-white transition-colors"
                >
                  <span className="truncate">{item.label}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-cyan-ice shrink-0">
                    <span>{item.tag}</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="py-8 text-center text-xs text-slate-500">
                  {lang === 'ar' ? 'لا توجد نتائج مطابقة' : 'No matching commands'}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
