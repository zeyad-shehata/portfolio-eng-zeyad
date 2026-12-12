import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Award, Briefcase, Code2, GraduationCap, Rocket, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EXPERIENCE } from '../data/experience';
import { PERSONAL } from '../data/personal';
import { SKILL_GROUPS } from '../data/skills';
import { useLanguage } from '../i18n/LanguageContext';
import { PaperAirplaneSvg } from '../components/CharacterArt';

interface CurveMilestone {
  id: string;
  period: string;
  role: string;
  org: string;
  description: string;
  badges: string[];
  align: 'left' | 'right';
  icon: React.FC<{ className?: string }>;
  accent: string;
}

export const ExperienceSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [activeSkillTab, setActiveSkillTab] = useState(SKILL_GROUPS[0].id);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  // Paper airplane glides smoothly along the S-curve path
  const planeTop = useTransform(smoothProgress, [0, 1], ['4%', '92%']);
  const planeLeft = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ['50%', '34%', '52%', '66%', '48%']
  );
  const planeRotate = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [135, 118, 72, 112, 132]
  );

  const milestones: CurveMilestone[] = [
    {
      id: 'novair-founder',
      period: lang === 'ar' ? 'الآن · مستمر' : 'PRESENT',
      role: lang === 'ar' ? 'المؤسس ومهندس البرمجيات الرئيسي' : 'Founder & Lead Software Engineer',
      org: 'NOVAIR (novair-agency.com)',
      description:
        lang === 'ar'
          ? 'تطوير شركة NOVAIR للمنتجات الرقمية وتطبيقات الذكاء الاصطناعي ثنائية اللغة (TypeScript/React، Flask، PostgreSQL، Docker، حاسبة مشاريع تفاعلية، و21 مساراً).'
          : 'Building NOVAIR — a Cairo-based bilingual software & AI product studio engineered with TypeScript/React, Flask, PostgreSQL, Redis, Docker, and an interactive scope estimator.',
      badges: ['TypeScript', 'React', 'Flask', 'Docker'],
      align: 'left',
      icon: Rocket,
      accent: '#FACC15',
    },
    {
      id: 'galala-it',
      period: t(EXPERIENCE.duration),
      role:
        lang === 'ar'
          ? 'أخصائي دعم فني لتكنولوجيا المعلومات'
          : 'Information Technology Support Specialist',
      org: t(EXPERIENCE.organization),
      description: t(EXPERIENCE.summary),
      badges: ['Hardware', 'Networks', 'Linux / OS', 'Campus IT'],
      align: 'right',
      icon: Briefcase,
      accent: '#93C5FD',
    },
    {
      id: 'robotics-award',
      period: lang === 'ar' ? 'بطولة جامعية · المركز الثاني' : '2ND PLACE CHAMPIONSHIP',
      role:
        lang === 'ar'
          ? 'مطور برمجيات — فريق الروبوتات (المركز الثاني)'
          : 'Robotics Software Developer — 2nd Place',
      org:
        lang === 'ar'
          ? 'بطولة جامعة بنها للروبوتات (~30 فريقاً · +10 جامعات)'
          : 'Banha University Robotics (~30 Teams · 10+ Universities)',
      description:
        lang === 'ar'
          ? 'المساهمة كمطور برمجيات لفريق جامعة الجلالة للروبوتات وتحقيق المركز الثاني على مستوى الجامعات المصرية.'
          : 'Engineered competitive robotics software and live calibration logic for Galala University, securing 2nd Place against ~30 university teams across Egypt.',
      badges: ['Robotics', 'C++', 'Arduino', '2nd Place'],
      align: 'left',
      icon: Trophy,
      accent: '#FDE68A',
    },
    {
      id: 'galala-bsc',
      period: lang === 'ar' ? '2023 – 2027 (الفرقة الثالثة)' : '2023 – 2027 · LEVEL 3',
      role: t(PERSONAL.education.degree),
      org: t(PERSONAL.education.university),
      description:
        lang === 'ar'
          ? 'تخصص علوم الذكاء الاصطناعي (AIAS): تعلم الآلة، الرؤية الحاسوبية، معالجة اللغات الطبيعية NLP، وهندسة بيانات AWS، إلى جانب منحة DataCamp 2026 وشهادتي Debugging Race و ICPC.'
          : 'Artificial Intelligence Science (AIAS) track covering ML, Computer Vision, NLP, Algorithms (BFS/DFS/A*), AWS Data Engineering, DataCamp Donates 2026, ICPC, and Debugging Race 2024.',
      badges: ['Python / AI', 'DataCamp 2026', 'AWS Data Eng', 'ICPC'],
      align: 'right',
      icon: GraduationCap,
      accent: '#A7F3D0',
    },
  ];

  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeSkillTab) ?? SKILL_GROUPS[0];

  return (
    <section id="experience" className="relative py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto md:pe-20 lg:pe-28">
        {/* Heading */}
        <div className="mb-14 sm:mb-20">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5E6875] mb-3">
            <Code2 className="w-3.5 h-3.5 text-[#111318]" />
            <span>{lang === 'ar' ? 'المسار والخبرات' : 'FLIGHT PATH'}</span>
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] text-[#111318] leading-none">
            {lang === 'ar' ? (
              <>
                الخبرات <span className="text-[#6E7785]">والمسار.</span>
              </>
            ) : (
              <>
                Experience<span className="text-[#6E7785]">.</span>
              </>
            )}
          </h2>
        </div>

        {/* S-Shaped Winding Dashed Timeline with Scroll-Driven Paper Airplane */}
        <div ref={timelineRef} className="relative py-6">
          {/* Desktop Curved Dashed SVG Spine */}
          <div
            className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-[360px] pointer-events-none"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 360 1000"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              {/* Faint guide curve */}
              <path
                d="M180 20 C 80 180, 60 320, 180 490 C 300 660, 280 820, 175 980"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="2.5"
                strokeDasharray="8 10"
                strokeLinecap="round"
                opacity="0.35"
              />
              {/* Scroll-drawn active ink dashed curve */}
              <motion.path
                d="M180 20 C 80 180, 60 320, 180 490 C 300 660, 280 820, 175 980"
                fill="none"
                stroke="#111318"
                strokeWidth="2.8"
                strokeDasharray="8 10"
                strokeLinecap="round"
                style={{ pathLength: smoothProgress }}
              />
            </svg>

            {/* Flying Paper Airplane tracking the S-curve */}
            <motion.div
              style={{
                top: planeTop,
                left: planeLeft,
                rotate: planeRotate,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 drop-shadow-md"
            >
              <PaperAirplaneSvg className="w-full h-full" />
            </motion.div>
          </div>

          {/* Alternating Milestones */}
          <div className="space-y-10 md:space-y-16 relative z-10">
            {milestones.map((item, idx) => {
              const Icon = item.icon;
              const isLeft = item.align === 'left';
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className={`flex flex-col md:flex-row items-stretch ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  <div className="w-full md:w-[46%] cloud-card rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5E6875]">
                        {item.period}
                      </span>
                      <span
                        style={{ backgroundColor: item.accent }}
                        className="w-9 h-9 rounded-full flex items-center justify-center text-[#111318] shrink-0 shadow-sm"
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-xl text-[#111318] tracking-[-0.02em] leading-snug">
                      {item.role}
                    </h3>
                    <p className="text-sm font-semibold text-[#475569] mt-1">{item.org}</p>
                    <p className="text-sm text-[#4A5565] leading-relaxed mt-3">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.badges.map((badge) => (
                        <span
                          key={badge}
                          className="px-2.5 py-1 rounded-full bg-[#111318]/[0.06] text-[11px] font-mono font-medium text-[#111318]"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Compact Interactive Technical Arsenal & Awards Shelf */}
        <div id="skills" className="mt-20 grid lg:grid-cols-12 gap-6">
          {/* Technical Stack */}
          <div className="lg:col-span-7 cloud-card rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3 mb-5">
              <h3 className="font-display font-extrabold text-xl text-[#111318]">
                {lang === 'ar' ? 'الأدوات والتقنيات' : 'Technical Stack'}
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#64748B]">
                VERIFIED IN CODE
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {SKILL_GROUPS.map((group) => {
                const active = group.id === activeSkillTab;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveSkillTab(group.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#111318] text-white'
                        : 'bg-white/80 text-[#475569] hover:bg-white hover:text-[#111318]'
                    }`}
                  >
                    {t(group.title)}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              {activeGroup.items.map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 px-4 py-3 rounded-2xl bg-white/85 border border-slate-200/70"
                >
                  <span className="font-display font-bold text-sm text-[#111318]">
                    {skill.name}
                  </span>
                  <span className="font-mono text-[11px] text-[#5E6875]">
                    {skill.usedIn.join(' · ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Awards & Certifications */}
          <div id="achievements" className="lg:col-span-5 cloud-card rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3 mb-5">
              <h3 className="font-display font-extrabold text-xl text-[#111318]">
                {lang === 'ar' ? 'الإنجازات والشهادات' : 'Awards & Certs'}
              </h3>
              <Award className="w-5 h-5 text-[#111318]" />
            </div>

            <div className="space-y-2.5">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  className={`px-4 py-3 rounded-2xl border transition-colors ${
                    ach.highlight
                      ? 'bg-[#111318] text-white border-[#111318]'
                      : 'bg-white/85 text-[#111318] border-slate-200/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm leading-snug">
                      {t(ach.title)}
                    </span>
                    <span
                      className={`shrink-0 font-mono text-[10px] px-2 py-0.5 rounded-full ${
                        ach.highlight
                          ? 'bg-[#FACC15] text-[#111318] font-bold'
                          : 'bg-slate-100 text-[#475569]'
                      }`}
                    >
                      {ach.number}
                    </span>
                  </div>
                  <p
                    className={`text-xs mt-1 ${
                      ach.highlight ? 'text-slate-300' : 'text-[#5E6875]'
                    }`}
                  >
                    {t(ach.organization)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
