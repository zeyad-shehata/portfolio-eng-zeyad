import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, FileText, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { NOVAIR } from '../data/novair';
import { useLanguage } from '../i18n/LanguageContext';
import { PigeonSvg, WhatsAppIcon } from '../components/CharacterArt';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const { lang } = useLanguage();
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [hopCount, setHopCount] = useState(0);
  const [birdChirp, setBirdChirp] = useState(false);

  const handleCopy = (value: string, field: 'email' | 'whatsapp') => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  const buildWhatsAppUrl = () => {
    const greeting =
      lang === 'ar'
        ? `أهلاً زياد، أنا ${name.trim() || 'زائر من البورتفوليو'}. ${message.trim() || 'حابب أتواصل معاك بخصوص مشروع أو فرصة تعاون.'}`
        : `Hi Zeyad, I'm ${name.trim() || 'reaching out from your portfolio'}. ${message.trim() || "I'd love to discuss a project or collaboration with you!"}`;
    return `https://wa.me/201281889356?text=${encodeURIComponent(greeting)}`;
  };

  const buildMailtoUrl = () => {
    const subject =
      lang === 'ar'
        ? `تواصل من البورتفوليو — ${name.trim() || 'مشروع جديد'}`
        : `Portfolio Inquiry — ${name.trim() || 'New Collaboration'}`;
    const body =
      lang === 'ar'
        ? `أهلاً زياد،\n\nاسمي: ${name.trim() || '—'}\n\n${message.trim() || 'حابب أتواصل معاك بخصوص مشروع أو فرصة تعاون.'}`
        : `Hi Zeyad,\n\nName: ${name.trim() || '—'}\n\n${message.trim() || "I saw your portfolio and would love to connect!"}`;
    return `mailto:${PERSONAL.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="relative z-20 mt-14 text-white overflow-hidden"
    >
      {/* Dramatic Soft Atmospheric Horizon Seam transitioning Day Sky -> Photorealistic Night Sky */}
      <div className="relative w-full h-24 sm:h-32 overflow-hidden pointer-events-none select-none -mb-1">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full h-full"
          aria-hidden="true"
        >
          <path
            d="M0 95 C 120 45, 240 50, 350 85 C 460 30, 620 25, 760 72 C 900 18, 1080 28, 1210 74 C 1310 42, 1390 48, 1440 72 L 1440 160 L 0 160 Z"
            fill="#1D314B"
            opacity="0.72"
          />
          <path
            d="M0 112 C 160 66, 310 78, 440 108 C 580 56, 750 64, 890 104 C 1030 56, 1210 62, 1340 96 C 1390 82, 1420 84, 1440 92 L 1440 160 L 0 160 Z"
            fill="#102036"
          />
        </svg>
      </div>

      {/* Photorealistic Deep Navy Night-Sky Cloudscape Finale */}
      <div className="relative pt-14 sm:pt-20 pb-10 px-4 sm:px-8 bg-[#0B1729]">
        {/* Real Photographic Moody Night Clouds Background (matching the Instagram reel!) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <img
            src="/assets/sky/sky-night.jpg"
            alt=""
            loading="lazy"
            className="w-full h-full object-cover object-center opacity-80 select-none"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,32,54,0.88) 0%, rgba(12,24,42,0.52) 45%, rgba(8,16,30,0.86) 100%)',
            }}
          />
        </div>

        {/* Main Two-Column Finale */}
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            {/* Left Side: "Let's build something." + Direct WhatsApp & Personal Email */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.24em] text-slate-300/80 mb-4">
                  {lang === 'ar' ? 'تواصل مباشر' : 'GET IN TOUCH'}
                </span>

                <h2
                  className={`font-display font-extrabold text-white drop-shadow-sm ${
                    lang === 'ar'
                      ? 'text-4xl sm:text-6xl leading-[1.22] tracking-normal'
                      : 'text-5xl sm:text-7xl leading-[0.98] tracking-[-0.045em]'
                  }`}
                >
                  {lang === 'ar' ? (
                    <>
                      <span className="block">يلا نبني</span>
                      <span className="block">
                        حاجة مميزة
                        <span className="inline-block w-3 h-3 sm:w-4 sm:h-4 bg-[#64748B] ms-1.5 align-baseline" />
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="block">Let&apos;s build</span>
                      <span className="block">
                        something
                        <span className="inline-block w-3 h-3 sm:w-4 sm:h-4 bg-[#64748B] ms-1.5 align-baseline" />
                      </span>
                    </>
                  )}
                </h2>

                <p className="mt-5 text-sm sm:text-base text-slate-200/90 max-w-xl leading-relaxed">
                  {lang === 'ar'
                    ? 'سواء عندك فكرة مشروع، محتاج مطور Full-Stack أو ذكاء اصطناعي، أو عايز تتعاون مع NOVAIR — كلمني مباشرة على واتساب أو ابعتلي على إيميلي الشخصي.'
                    : 'Whether you have a product to ship, need a Full-Stack / AI engineer, or want to collaborate with NOVAIR — reach me directly on WhatsApp or via my personal email.'}
                </p>
              </div>

              {/* Direct Contact Cards: WhatsApp (+20 128 188 9356) & Personal Email */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                {/* WhatsApp Card */}
                <div className="group rounded-2xl bg-[#0D1C31]/75 hover:bg-[#132743]/85 border border-white/15 backdrop-blur-md p-4 transition-all">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#25D366]">
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'واتساب مباشر' : 'WhatsApp'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL.contact.whatsappDisplay, 'whatsapp')}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                      aria-label={lang === 'ar' ? 'نسخ رقم الواتساب' : 'Copy WhatsApp number'}
                    >
                      {copiedField === 'whatsapp' ? (
                        <Check className="w-3.5 h-3.5 text-[#25D366]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <a
                    href={PERSONAL.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-mono text-base sm:text-lg font-semibold text-white hover:text-[#25D366] transition-colors"
                    dir="ltr"
                  >
                    {PERSONAL.contact.whatsappDisplay}
                  </a>

                  <a
                    href={PERSONAL.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#25D366] hover:underline"
                  >
                    <span>{lang === 'ar' ? 'افتح محادثة واتساب الآن' : 'Chat on WhatsApp now'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Personal Email Card */}
                <div className="group rounded-2xl bg-[#0D1C31]/75 hover:bg-[#132743]/85 border border-white/15 backdrop-blur-md p-4 transition-all">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FACC15]">
                      <Mail className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'الإيميل الشخصي' : 'Personal Email'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL.contact.email, 'email')}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                      aria-label={lang === 'ar' ? 'نسخ البريد الإلكتروني' : 'Copy email'}
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-3.5 h-3.5 text-[#25D366]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <a
                    href={`mailto:${PERSONAL.contact.email}`}
                    className="block font-mono text-sm sm:text-[15px] font-semibold text-white hover:text-[#FACC15] transition-colors break-all"
                    dir="ltr"
                  >
                    {PERSONAL.contact.email}
                  </a>

                  <a
                    href={`mailto:${PERSONAL.contact.email}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:underline"
                  >
                    <span>{lang === 'ar' ? 'ابعت إيميل مباشر' : 'Send an email'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Dual-Channel Quick Message Composer */}
              <div className="rounded-2xl bg-[#0B172A]/82 border border-white/12 backdrop-blur-md p-4 sm:p-5 space-y-3">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {lang === 'ar'
                    ? 'رسالة سريعة — اختر واتساب أو إيميل'
                    : 'QUICK MESSAGE — SEND VIA WHATSAPP OR EMAIL'}
                </span>

                <div className="grid sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'ar' ? 'اسمك' : 'Your name'}
                    className="sm:col-span-1 w-full rounded-xl bg-white/[0.06] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FACC15]"
                  />
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'اكتب فكرة مشروعك أو رسالتك هنا...'
                        : 'Tell me about your project or idea...'
                    }
                    className="sm:col-span-2 w-full rounded-xl bg-white/[0.06] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FACC15]"
                  />
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-[#071422] font-bold text-xs sm:text-sm transition-transform hover:-translate-y-0.5 shadow-lg"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}</span>
                  </a>

                  <a
                    href={buildMailtoUrl()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#FACC15] text-[#111318] font-bold text-xs sm:text-sm transition-all hover:-translate-y-0.5 shadow-lg"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'إرسال عبر الإيميل' : 'Send via Email'}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side: Pro Manga-Ink Superhero 3-Point Crouch on Crimson Red Landing Board! */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end relative pt-6 lg:pt-0">
              <div
                data-landing-pad
                className="relative flex flex-col items-center cursor-pointer group select-none"
                onClick={() => setHopCount((c) => c + 1)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setHopCount((c) => c + 1);
                  }
                }}
                aria-label={lang === 'ar' ? 'اضغط لتحريك الشخصية' : 'Click landed character for a parkour hop'}
              >
                {/* Playful speech bubble on click */}
                {hopCount > 0 && (
                  <motion.div
                    key={hopCount}
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: -6, scale: 1 }}
                    className="mb-2 px-3.5 py-1 rounded-full bg-white text-[#111318] font-mono text-[11px] font-semibold shadow-lg"
                  >
                    {lang === 'ar'
                      ? hopCount % 2 === 1
                        ? 'الكرسي عدّى QA... الجاذبية لأ ☁️'
                        : 'هبوط مثالي! يلا نشتغل 🚀'
                      : hopCount % 2 === 1
                        ? 'Chair passed QA. Gravity didn’t. ☁️'
                        : 'Soft landing! Ready to build 🚀'}
                  </motion.div>
                )}

                {/* Expanding Crimson Impact Shockwave Ring */}
                <motion.div
                  initial={{ scale: 0.4, opacity: 0 }}
                  whileInView={{ scale: [0.6, 1.45], opacity: [0.75, 0] }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="absolute bottom-7 w-64 h-12 rounded-full border-2 border-[#DC2626] pointer-events-none"
                />

                {/* Manga-Ink Superhero Crouch Sprite + Vivid Crimson Landing Pad */}
                <div className="relative flex flex-col items-center">
                  <motion.div
                    key={`land-${hopCount}`}
                    initial={{ y: -36, scaleY: 1.07, opacity: 0 }}
                    whileInView={{ y: 0, scaleY: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                    className="relative z-10 w-[235px] sm:w-[275px] -mb-5"
                  >
                    <img
                      src="/assets/character/landed.png"
                      alt="Developer crouched in superhero landing pose"
                      className="w-full h-auto object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.65)]"
                    />
                  </motion.div>

                  {/* Vivid Crimson Red Landing Pad / Board (exact signature detail from reel!) */}
                  <div className="relative z-0 w-[240px] sm:w-[285px] h-3.5 rounded-full bg-gradient-to-r from-[#991B1B] via-[#DC2626] to-[#B91C1C] shadow-[0_6px_28px_rgba(220,38,38,0.6)] border-t border-[#FCA5A5]/50" />
                  <div className="w-[210px] sm:w-[250px] h-2 rounded-full bg-black/50 blur-md -mt-0.5" />
                </div>

                <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300/75 group-hover:text-white transition-colors">
                  {lang === 'ar' ? 'هبوط آمن · اضغط للتفاعل' : 'TOUCHDOWN · CLICK TO HOP'}
                </span>
              </div>
            </div>
          </div>

          {/* Signature Footer Divider Line with Perched White Pigeon */}
          <div className="relative mt-16 sm:mt-20 pt-7 border-t border-white/15">
            <button
              type="button"
              onClick={() => {
                setBirdChirp(true);
                window.setTimeout(() => setBirdChirp(false), 1800);
              }}
              className="absolute -top-[42px] start-4 sm:start-8 group focus:outline-none"
              aria-label="Perched sky pigeon"
            >
              {birdChirp && (
                <span className="absolute -top-7 start-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-white text-[#111318] font-mono text-[10px] font-bold shadow">
                  {lang === 'ar' ? 'أهلاً! 🕊️' : 'chirp! 🕊️'}
                </span>
              )}
              <motion.div
                whileHover={{ y: -4, rotate: -6 }}
                transition={{ type: 'spring', stiffness: 320, damping: 14 }}
                className="w-12 h-11"
              >
                <PigeonSvg className="w-full h-full drop-shadow-md" />
              </motion.div>
            </button>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-[13px] text-slate-300/80">
              <div className="font-mono text-[11px] text-slate-400">
                © {new Date().getFullYear()} {PERSONAL.brand} ·{' '}
                {lang === 'ar' ? 'زياد عصمت شحاتة' : 'Zeyad Esmat Shehata'}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-medium">
                <a
                  href={PERSONAL.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#25D366] transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${PERSONAL.contact.email}`}
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#FACC15] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
                <a
                  href={PERSONAL.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={NOVAIR.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
                >
                  <span>NOVAIR</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>CV</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
