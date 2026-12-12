import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FileCode2, Github } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectCategory, ProjectItem } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from '../components/SectionHeading';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { SpotlightCard } from '../components/SpotlightCard';

type FilterId = 'all' | ProjectCategory;

const FILTERS: { id: FilterId; label: { en: string; ar: string } }[] = [
  { id: 'all', label: { en: 'All Projects', ar: 'جميع المشاريع' } },
  { id: 'featured', label: { en: 'Featured Products', ar: 'المنتجات المميزة' } },
  { id: 'fullstack', label: { en: 'Full-Stack', ar: 'تطوير Full-Stack' } },
  { id: 'ai-ml', label: { en: 'AI & ML', ar: 'الذكاء الاصطناعي' } },
  { id: 'academic', label: { en: 'Robotics & Academic', ar: 'الروبوتات والأكاديمي' } },
  { id: 'concepts', label: { en: 'Product Concepts', ar: 'تصورات المنتجات' } },
];

export const ProjectsSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<FilterId>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    if (filter === 'featured') return PROJECTS.filter((p) => p.featured);
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const statusBadgeStyle = (tone: ProjectItem['statusTone']) => {
    switch (tone) {
      case 'live':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30';
      case 'verified':
        return 'bg-cyan-ice/15 text-cyan-ice border-cyan-ice/30';
      case 'academic':
        return 'bg-gold-eng/15 text-gold-eng border-gold-eng/30';
      case 'concept':
        return 'bg-slate-500/15 text-slate-300 border-slate-400/25';
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-28 relative border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === 'ar' ? 'معرض المشاريع ودراسات الحالة' : 'FEATURED PROJECTS & CASE STUDIES'}
          title={
            lang === 'ar'
              ? 'أنظمة ومنتجات مبنية بأدلة برمجية حقيقية.'
              : 'Systems, products, and engineering concepts built with real evidence.'
          }
          subtitle={
            lang === 'ar'
              ? 'اضغط على أي مشروع لاستعراض دراسة الحالة الكاملة: التحدي، الحل، المعمارية، التقنيات، والحالة الموثّقة.'
              : 'Select any project to inspect its full case study: challenge, engineering architecture, personal contribution, and verified status.'
          }
        />

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label={lang === 'ar' ? 'تصفية المشاريع' : 'Filter projects by category'}
        >
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={`min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                  active
                    ? 'bg-cyan-ice text-obsidian border-cyan-ice font-semibold'
                    : 'bg-white/[0.03] text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {t(item.label)}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              className={project.id === 'rovi-kitchen' ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <SpotlightCard
                className={`h-full group rounded-2xl glass-panel p-5 sm:p-6 ${
                  project.id === 'rovi-kitchen' ? 'border-cyan-ice/30' : ''
                }`}
              >
                <article className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs text-slate-400">{project.code}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${statusBadgeStyle(
                          project.statusTone
                        )}`}
                      >
                        {t(project.status)}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-ice transition-colors">
                      {t(project.title)}
                    </h3>

                    {project.tagline && (
                      <p className="text-xs sm:text-sm text-gold-eng font-medium mt-1">
                        {t(project.tagline)}
                      </p>
                    )}

                    <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
                      {t(project.shortDescription)}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-5">
                      {project.techStack.slice(0, project.id === 'rovi-kitchen' ? 7 : 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-cyan-ice/10 hover:bg-cyan-ice hover:text-obsidian text-cyan-ice text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <FileCode2 className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'دراسة الحالة' : 'Read Case Study'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                          aria-label={`${project.title.en} GitHub`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                          aria-label={`${project.title.en} Live Link`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};
