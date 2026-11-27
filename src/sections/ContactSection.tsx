import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from '../components/SectionHeading';

export const ContactSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL.contact.email}`;
    }
  };

  const handleComposeMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || 'Sent via ENG. ZEYAD Portfolio'}`
    );
    window.location.href = `mailto:${PERSONAL.contact.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === 'ar' ? 'تواصل مباشر' : "LET'S CONNECT"}
          title={
            lang === 'ar'
              ? 'مستعد للفرص الهندسية، التعاون التقني، ومشاريع NOVAIR.'
              : 'Open for engineering roles, collaborations, and building impactful software.'
          }
          subtitle={
            lang === 'ar'
              ? 'سواء كنت مسؤول توظيف، قائد فريق هندسي، أو شريك عمل محتمل — يسعدني التواصل المباشر.'
              : 'Whether you are a recruiter, engineering leader, founder, or potential NOVAIR partner — reach out directly.'
          }
        />

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded-2xl glass-panel p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <a
                  href={`mailto:${PERSONAL.contact.email}`}
                  className="flex items-center gap-3.5 group min-w-0"
                >
                  <div className="w-11 h-11 rounded-xl bg-cyan-ice/10 border border-cyan-ice/25 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-cyan-ice" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-slate-400 uppercase">
                      {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </div>
                    <div className="text-sm sm:text-base font-medium text-white group-hover:text-cyan-ice transition-colors truncate">
                      {PERSONAL.contact.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                  aria-label={lang === 'ar' ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <a
                href={PERSONAL.contact.phoneHref}
                className="flex items-center gap-3.5 pt-4 border-t border-white/10 group"
              >
                <div className="w-11 h-11 rounded-xl bg-gold-eng/10 border border-gold-eng/25 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold-eng" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase">
                    {lang === 'ar' ? 'رقم الهاتف' : 'Phone'}
                  </div>
                  <div className="text-sm sm:text-base font-mono font-medium text-white group-hover:text-gold-eng transition-colors" dir="ltr">
                    {PERSONAL.contact.phoneDisplay}
                  </div>
                </div>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={PERSONAL.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl glass-panel p-5 flex flex-col justify-between gap-3 group"
              >
                <div className="flex items-center justify-between">
                  <Github className="w-5 h-5 text-cyan-ice" />
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="font-display font-semibold text-white text-sm">GitHub</div>
                  <div className="font-mono text-[11px] text-slate-400 truncate">@zeyad-shehata</div>
                </div>
              </a>

              <a
                href={PERSONAL.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl glass-panel p-5 flex flex-col justify-between gap-3 group"
              >
                <div className="flex items-center justify-between">
                  <Linkedin className="w-5 h-5 text-cyan-ice" />
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="font-display font-semibold text-white text-sm">LinkedIn</div>
                  <div className="font-mono text-[11px] text-slate-400 truncate">Zeyad Shehata</div>
                </div>
              </a>
            </div>

            <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-4 text-xs text-slate-400">
              {t(PERSONAL.contact.location)}
            </div>
          </motion.div>

          {/* Safe Client-Side Direct Message Composer */}
          <motion.form
            onSubmit={handleComposeMailto}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl glass-panel p-5 sm:p-7 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono text-slate-400 mb-1.5">
                  {lang === 'ar' ? 'الاسم' : 'Your Name'}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'ar' ? 'اكتب اسمك' : 'Alex Morgan'}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-obsidian/80 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-cyan-ice focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-400 mb-1.5">
                  {lang === 'ar' ? 'الموضوع' : 'Subject'}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={lang === 'ar' ? 'فرصة عمل / مشروع تقني' : 'Engineering Opportunity / NOVAIR'}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-obsidian/80 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-cyan-ice focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono text-slate-400 mb-1.5">
                {lang === 'ar' ? 'الرسالة' : 'Message'}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'شاركني تفاصيل الفرصة أو المشروع الذي تود مناقشته...'
                    : 'Share details about your role, project, or collaboration...'
                }
                className="w-full p-3.5 rounded-xl bg-obsidian/80 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-cyan-ice focus:outline-none resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-slate-400">
                {lang === 'ar'
                  ? 'يفتح تطبيق البريد مباشرة برسالتك دون تخزين أي بيانات على خوادم خارجية.'
                  : 'Opens your email client directly — zero third-party tracking or stored form data.'}
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-xl bg-cyan-ice hover:bg-sky-300 text-obsidian font-semibold text-sm transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>{lang === 'ar' ? 'إرسال عبر البريد' : 'Send via Email'}</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
