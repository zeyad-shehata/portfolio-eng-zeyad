import { LocalizedText } from './types';

export const NOVAIR = {
  name: 'NOVAIR',
  previousIdentity: 'Nexus Agency',
  founderRole: { en: 'Founder & Builder', ar: 'المؤسس والمطور' },
  liveUrl: 'https://novair-agency.com',
  email: 'info@novair-agency.com',
  markPath: '/assets/novair/novair-mark.svg',
  headline: {
    en: 'Digital platforms and software systems built for the work that matters.',
    ar: 'منصات رقمية وأنظمة برمجية مبنية للأعمال المؤثرة.',
  },
  subheadline: {
    en: 'NOVAIR is the technology and digital product company I am building — evolving from the earlier Nexus engineering foundation into a bilingual, security-hardened software studio.',
    ar: 'NOVAIR هي الشركة التقنية والرقمية التي أقوم ببنائها — تطوّرت من أساس مشروع Nexus السابق إلى استوديو هندسة برمجيات ومنتجات رقمية ثنائي اللغة بمعايير أمان وهندسة عالية.',
  },
  brandStory: {
    en: 'What began as Nexus Agency became an intensive full-stack engineering laboratory. Rather than stopping at a static brochure, the platform was architected end-to-end with a bilingual TypeScript/Vite frontend, Flask API backend, PostgreSQL and Redis infrastructure, RBAC client portal, interactive project cost estimator, and automated release gates — reborn publicly under the NOVAIR identity.',
    ar: 'ما بدأ كمشروع Nexus Agency تحول إلى مختبر هندسي متكامل. بدلاً من الاكتفاء بموقع تعريفي بسيط، تم بناء المنصة بالكامل بواجهة TypeScript و Vite ثنائية اللغة، وخادم Flask، وقواعد بيانات PostgreSQL و Redis، وبوابة عملاء بصلاحيات RBAC، وحاسبة تفاعلية لتقدير تكلفة المشاريع، واختبارات آلية — لتنطلق اليوم بهويتها الحالية NOVAIR.',
  },
  vision: {
    en: 'Build dependable, bilingual-first digital products and custom software systems with transparent milestones, clean code ownership, and international engineering discipline.',
    ar: 'بناء منتجات رقمية وأنظمة برمجية مخصصة يعتمد عليها، تدعم العربية والإنجليزية بأصالة، عبر مراحل عمل واضحة ونقل كامل لملكية الشيفرة المصدرية.',
  },
  verifiedCapabilities: [
    {
      title: { en: 'Web Platforms & Custom Software', ar: 'منصات الويب والبرمجيات المخصصة' },
      desc: {
        en: 'Full-stack TypeScript/React & Python/Flask web applications engineered for speed, SEO, and maintainable architecture.',
        ar: 'تطبيقات ويب متكاملة بـ TypeScript و React و Python/Flask مصممة للأداء العالي وتوافق محركات البحث وقابلية التوسع.',
      },
    },
    {
      title: { en: 'Bilingual Digital Experiences (EN/AR)', ar: 'تجارب رقمية ثنائية اللغة (عربي/إنجليزي)' },
      desc: {
        en: 'Native LTR and RTL design systems with prerendered routes, localized metadata, and responsive layouts across all devices.',
        ar: 'أنظمة تصميم أصلية تدعم LTR و RTL مع صفحات مهيأة لمحركات البحث وتجربة متجاوبة على جميع الشاشات.',
      },
    },
    {
      title: { en: 'UI/UX & Digital Product Design', ar: 'تصميم واجهات وتجربة المستخدم UI/UX' },
      desc: {
        en: 'Interactive prototypes, structured scope estimation, and conversion-focused dark & editorial visual identities.',
        ar: 'نماذج تفاعلية، وأنظمة تصميم متسقة، وتجارب بصرية فاخرة تركز على وضوح المنتج وسهولة الاستخدام.',
      },
    },
    {
      title: { en: 'Backend, RBAC & Deployment Engineering', ar: 'الأنظمة الخلفية والصلاحيات والنشر' },
      desc: {
        en: 'Dockerized Flask + PostgreSQL + Redis stacks, authentication & RBAC, upload handling, CSP headers, and automated verification.',
        ar: 'بنية Docker و Flask و PostgreSQL و Redis، مع أنظمة مصادقة وصلاحيات RBAC وإعدادات أمان ونشر منظمة.',
      },
    },
  ],
  deliveryStages: [
    { num: '01', title: { en: 'Discover', ar: 'الاستكشاف' }, duration: { en: '3–5 days', ar: '3–5 أيام' } },
    { num: '02', title: { en: 'Define', ar: 'المعمارية' }, duration: { en: '3–5 days', ar: '3–5 أيام' } },
    { num: '03', title: { en: 'Design', ar: 'التصميم' }, duration: { en: '1–3 weeks', ar: '1–3 أسابيع' } },
    { num: '04', title: { en: 'Build', ar: 'الهندسة' }, duration: { en: '3–10 weeks', ar: '3–10 أسابيع' } },
    { num: '05', title: { en: 'Launch', ar: 'الإطلاق' }, duration: { en: '3–5 days', ar: '3–5 أيام' } },
  ],
  architectureHighlights: [
    'Vite + TypeScript SPA',
    '21 Prerendered EN/AR Routes',
    'Flask REST API Backend',
    'PostgreSQL + Redis',
    'Docker & Caddy / Nginx',
    'Auth & RBAC Client Portal',
    'Interactive Project Estimator',
    'MCP Inquiry Integration',
    'Vitest & Playwright E2E',
    '3-Lock DB Cutover Scripts',
  ],
  engineeringNote: {
    en: 'Honest engineering status: The public website is live at novair-agency.com with 21 prerendered EN/AR routes and interactive scope estimator; backend portal, database backup/cutover locks, and staging infrastructure are actively engineered and documented in the repository.',
    ar: 'توثيق هندسي شفاف: الموقع العام يعمل مباشرة على novair-agency.com بـ 21 مساراً مهيأً بالعربية والإنجليزية وحاسبة مشاريع تفاعلية، بينما يتم تطوير وتوثيق بوابة العملاء وبنية النسخ الاحتياطي والنشر بشكل مستمر داخل المستودع البرمجي.',
  },
  screenshots: [
    {
      id: 'en-home',
      label: { en: 'English Home', ar: 'الرئيسية (إنجليزي)' },
      src: '/assets/novair/novair-en-home.png',
      alt: {
        en: 'NOVAIR live English homepage featuring dark editorial typography and N monogram',
        ar: 'لقطة حقيقية من الصفحة الرئيسية لموقع NOVAIR باللغة الإنجليزية',
      },
    },
    {
      id: 'ar-home',
      label: { en: 'Arabic RTL', ar: 'الواجهة العربية RTL' },
      src: '/assets/novair/novair-ar-home.png',
      alt: {
        en: 'NOVAIR live Arabic RTL homepage with Cairo typography and mirrored navigation',
        ar: 'لقطة حقيقية من الصفحة الرئيسية لموقع NOVAIR باللغة العربية RTL',
      },
    },
    {
      id: 'services',
      label: { en: 'Services Architecture', ar: 'بنية الخدمات' },
      src: '/assets/novair/novair-en-services.png',
      alt: {
        en: 'NOVAIR Services page detailing Web Development and Mobile Applications architecture',
        ar: 'لقطة حقيقية لصفحة الخدمات في موقع NOVAIR',
      },
    },
    {
      id: 'estimator',
      label: { en: 'Cost Estimator', ar: 'حاسبة المشاريع' },
      src: '/assets/novair/novair-en-estimator.png',
      alt: {
        en: 'NOVAIR interactive Project Cost Estimator with live discipline filtering and currency selection',
        ar: 'لقطة حقيقية لحاسبة تقدير تكلفة المشاريع التفاعلية في NOVAIR',
      },
    },
  ],
  socials: [
    { label: 'Instagram (@getnovair)', href: 'https://www.instagram.com/getnovair/' },
    { label: 'TikTok (@getnovair)', href: 'https://www.tiktok.com/@getnovair' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596496637787' },
    { label: 'info@novair-agency.com', href: 'mailto:info@novair-agency.com' },
  ] as { label: string; href: string }[],
  evolutionNote: {
    en: 'Evolution Note: Nexus Agency was the earlier project identity and codebase that evolved directly into NOVAIR — they represent one continuous company journey, not two separate companies.',
    ar: 'ملاحظة التطور: مشروع Nexus Agency هو الهوية التطويرية السابقة التي تطوّرت مباشرة إلى NOVAIR — وهما يمثلان مسيرة شركة واحدة متصلة وليستا شركتين منفصلتين.',
  } as LocalizedText,
};
