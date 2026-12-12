import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectCategory, ProjectItem } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import { CaseStudyModal } from '../components/CaseStudyModal';

type FilterTab = 'featured' | 'all' | ProjectCategory;

const POLAROID_MEDIA: Record<
  string,
  {
    image?: string;
    shortTitle?: { en: string; ar: string };
    badgeBg: string;
    badgeText: string;
    tilt: number;
    gradient: string;
  }
> = {
  'rovi-kitchen': {
    image: '/assets/projects/rovi-kitchen.jpg',
    shortTitle: { en: 'Rovi Kitchen', ar: 'روفي كيتشن' },
    badgeBg: '#FACC15',
    badgeText: '#111318',
    tilt: -3,
    gradient: 'from-amber-900 to-stone-900',
  },
  'serpantinum-linux': {
    image: '/assets/projects/serpantinum-linux.jpg',
    shortTitle: { en: 'Serpantinum Linux', ar: 'سيربانتينوم لينكس' },
    badgeBg: '#93C5FD',
    badgeText: '#111318',
    tilt: 1.8,
    gradient: 'from-slate-900 to-sky-950',
  },
  calmera: {
    image: '/assets/projects/calmera-commerce.jpg',
    shortTitle: { en: 'Calmera Commerce', ar: 'منصة كالميرا' },
    badgeBg: '#E5E7EB',
    badgeText: '#111318',
    tilt: -2.2,
    gradient: 'from-slate-800 to-slate-900',
  },
  'cv-embedded': {
    image: '/assets/projects/cv-robotics.jpg',
    shortTitle: { en: 'CV & Arduino Lab', ar: 'الرؤية الحاسوبية و Arduino' },
    badgeBg: '#A7F3D0',
    badgeText: '#111318',
    tilt: 2.4,
    gradient: 'from-cyan-900 to-slate-900',
  },
  'robotics-championship': {
    image: '/assets/projects/cv-robotics.jpg',
    shortTitle: { en: 'Robotics 2nd Place', ar: 'فريق الروبوتات (المركز 2)' },
    badgeBg: '#FDE68A',
    badgeText: '#111318',
    tilt: -1.8,
    gradient: 'from-amber-700 to-slate-900',
  },
  'ml-nlp-lab': {
    badgeBg: '#DDD6FE',
    badgeText: '#111318',
    tilt: 2.1,
    gradient: 'from-indigo-950 via-slate-900 to-sky-950',
  },
  'automithion-pipeline': {
    badgeBg: '#BAE6FD',
    badgeText: '#111318',
    tilt: -2.5,
    gradient: 'from-slate-900 via-zinc-900 to-slate-800',
  },
  'medical-coordination': {
    badgeBg: '#FECACA',
    badgeText: '#111318',
    tilt: 1.6,
    gradient: 'from-rose-950 via-slate-900 to-slate-950',
  },
  'tv-launcher-controller': {
    badgeBg: '#E2E8F0',
    badgeText: '#111318',
    tilt: -2,
    gradient: 'from-slate-900 via-indigo-950 to-slate-950',
  },
  'offline-nursery-app': {
    badgeBg: '#FEF08A',
    badgeText: '#111318',
    tilt: 2,
    gradient: 'from-emerald-950 via-slate-900 to-slate-950',
  },
};

export const ProjectsSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('featured');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const tabs: { id: FilterTab; label: string }[] = [
    { id: 'featured', label: lang === 'ar' ? 'المميزة' : 'Featured' },
    { id: 'all', label: lang === 'ar' ? `الكل (${PROJECTS.length})` : `All (${PROJECTS.length})` },
    { id: 'fullstack', label: lang === 'ar' ? 'Full-Stack' : 'Full-Stack' },
    { id: 'ai-ml', label: lang === 'ar' ? 'AI & رؤية' : 'AI & Vision' },
    { id: 'concepts', label: lang === 'ar' ? 'تصورات منتجات' : 'Concepts' },
  ];

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'featured') {
      return PROJECTS.filter((p) => p.featured).slice(0, 4);
    }
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="relative py-24 sm:py-32 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto md:pe-20 lg:pe-28">
        {/* Header Row matching reel composition */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5E6875] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#111318]" />
              <span>{lang === 'ar' ? 'معرض الأعمال' : 'PORTFOLIO POLAROIDS'}</span>
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] text-[#111318] leading-none">
              {lang === 'ar' ? (
                <>
                  أعمال <span className="text-[#6E7785]">مختارة.</span>
                </>
              ) : (
                <>
                  Selected work<span className="text-[#6E7785]">.</span>
                </>
              )}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4A5565] max-w-sm leading-relaxed">
            {lang === 'ar'
              ? 'مشاريع حقيقية من منصات الطلبات الحية وإضافات لينكس بـ C++23 إلى الرؤية الحاسوبية والروبوتات. اضغط على أي بطاقة لقراءة دراسة الحالة.'
              : 'Real systems shipped across full-stack commerce, C++23 Linux plugins, computer vision, and championship robotics. Click any Polaroid to inspect the case study.'}
          </p>
        </div>

        {/* Clean Frosted Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {tabs.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all ${
                  active
                    ? 'bg-[#111318] text-white shadow-pill'
                    : 'bg-white/75 text-[#3B4454] border border-white/90 hover:bg-white hover:text-[#111318]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tilted Polaroid Cards Floating Over Clouds */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9">
          {visibleProjects.map((project, index) => {
            const meta = POLAROID_MEDIA[project.id] || {
              badgeBg: '#E5E7EB',
              badgeText: '#111318',
              tilt: index % 2 === 0 ? -2.2 : 2,
              gradient: 'from-slate-800 to-slate-950',
            };

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 36, rotate: meta.tilt }}
                whileInView={{ opacity: 1, y: 0, rotate: meta.tilt }}
                whileHover={{
                  y: -10,
                  rotate: 0,
                  scale: 1.02,
                  transition: { type: 'spring', stiffness: 260, damping: 20 },
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group cursor-pointer bg-white rounded-2xl p-3 pb-4 shadow-polaroid hover:shadow-polaroid-hover border border-white/95 transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111318]"
              >
                {/* Polaroid 4:3 Image Window */}
                <div
                  className={`relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-gradient-to-br ${meta.gradient}`}
                >
                  {meta.image ? (
                    <img
                      src={meta.image}
                      alt={t(project.title)}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    /* Clean Architectural Blueprint Preview for non-photo projects */
                    <div className="w-full h-full p-5 flex flex-col justify-between text-white relative overflow-hidden">
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
                          backgroundSize: '24px 24px',
                        }}
                      />
                      <div className="relative flex items-center justify-between">
                        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm">
                          {project.code}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-white/75">
                          {t(project.status)}
                        </span>
                      </div>
                      <div className="relative">
                        <div className="font-display font-bold text-xl leading-tight">
                          {t(project.title)}
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/15 text-white/90"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Top status tag overlay */}
                  <div className="absolute top-2.5 start-2.5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-mono font-semibold text-[#111318] shadow-sm">
                      {t(project.status)}
                    </span>
                  </div>
                </div>

                {/* Polaroid White Bottom Strip */}
                <div className="pt-4 px-1.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display font-extrabold text-lg text-[#111318] truncate tracking-[-0.02em]">
                      {meta.shortTitle ? t(meta.shortTitle) : t(project.title)}
                    </h3>
                    <p className="text-xs text-[#64748B] truncate mt-0.5">
                      {project.techStack.slice(0, 3).join(' · ')}
                    </p>
                  </div>

                  {/* Signature Colored Circular Action Badge */}
                  <span
                    style={{
                      backgroundColor: meta.badgeBg,
                      color: meta.badgeText,
                    }}
                    className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
