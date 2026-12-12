import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { NOVAIR } from '../data/novair';
import { useLanguage } from '../i18n/LanguageContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

/**
 * Frosted Sky-Glass Quick Command Pill — matches the floating Navbar aesthetic seamlessly.
 */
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
        label: lang === 'ar' ? 'الانتقال إلى الأعمال المختارة' : 'Jump to Selected Work',
        tag: 'WORK',
        run: () => {
          onClose();
          document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'novair',
        label: lang === 'ar' ? 'استكشاف شركة NOVAIR' : 'Explore NOVAIR Venture',
        tag: 'STUDIO',
        run: () => {
          onClose();
          document.querySelector('#novair')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'cv',
        label: lang === 'ar' ? 'فتح السيرة الذاتية (CV)' : 'Open Curriculum Vitae (CV)',
        tag: 'CV',
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'whatsapp',
        label:
          lang === 'ar'
            ? `تواصل واتساب: ${PERSONAL.contact.whatsappDisplay}`
            : `Chat on WhatsApp: ${PERSONAL.contact.whatsappDisplay}`,
        tag: 'WHATSAPP',
        run: () => {
          window.open(PERSONAL.contact.whatsappHref, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'copy-email',
        label: lang === 'ar' ? `نسخ الإيميل: ${PERSONAL.contact.email}` : `Copy Email: ${PERSONAL.contact.email}`,
        tag: 'EMAIL',
        run: () => {
          navigator.clipboard?.writeText(PERSONAL.contact.email);
          onClose();
        },
      },
      {
        id: 'lang',
        label: lang === 'en' ? 'التبديل إلى اللغة العربية (RTL)' : 'Switch to English (LTR)',
        tag: 'LANG',
        run: () => {
          toggleLang();
          onClose();
        },
      },
      {
        id: 'novair-live',
        label: lang === 'ar' ? 'فتح موقع novair-agency.com' : 'Open Live novair-agency.com',
        tag: 'LIVE',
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

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-[#102036]/45 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[24px] bg-white/95 backdrop-blur-xl border border-white text-[#111318] shadow-[0_28px_70px_-18px_rgba(10,21,38,0.35)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#111318]/10">
              <Search className="w-4 h-4 text-[#5E6875] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'ابحث للانتقال السريع (الأعمال، CV، واتساب)...'
                    : 'Jump anywhere (work, CV, WhatsApp)...'
                }
                className="w-full bg-transparent text-sm text-[#111318] placeholder:text-[#8A95A5] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="w-7 h-7 rounded-full hover:bg-black/5 flex items-center justify-center text-[#5E6875] hover:text-[#111318]"
                aria-label="Close palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.run}
                  className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-start text-sm font-medium text-[#1E293B] hover:bg-[#E5F2FE] hover:text-[#111318] transition-colors"
                >
                  <span className="truncate">{item.label}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#111318]/[0.06] text-[#111318] shrink-0">
                    <span>{item.tag}</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="py-8 text-center text-xs text-[#8A95A5]">
                  {lang === 'ar' ? 'لا توجد نتائج مطابقة' : 'No matching commands'}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
