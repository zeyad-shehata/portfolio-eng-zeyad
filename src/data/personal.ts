import { LocalizedText } from './types';

export const PERSONAL = {
  brand: 'ENG. ZEYAD',
  fullName: {
    en: 'Zeyad Esmat Shehata',
    ar: 'زياد عصمت شحاتة',
  },
  monogram: 'ZS',
  tagline: {
    en: 'Building beyond boundaries.',
    ar: 'نبني بلا حدود.',
  },
  heroHeadline: {
    en: "I don't just study technology. I build what comes next.",
    ar: 'مش بس بدرس التكنولوجيا، أنا بستخدمها لبناء منتجات حقيقية وحلول ليها تأثير.',
  },
  heroSubheadline: {
    en: 'Artificial Intelligence Science student at Galala University, full-stack software developer, robotics award recipient, and founder building NOVAIR.',
    ar: 'طالب علوم الذكاء الاصطناعي بجامعة الجلالة، مطور برمجيات متكامل (Full-Stack)، حاصل على المركز الثاني في بطولة الروبوتات، ومؤسس شركة NOVAIR.',
  },
  centralMessage: {
    en: "I don't just learn technology. I use it to build products, solve problems, and create businesses.",
    ar: 'أنا لا أكتفي بتعلّم التكنولوجيا؛ بل أستخدمها لبناء منتجات، وحل مشكلات حقيقية، وتأسيس مشاريع تقنية.',
  },
  positioningTags: [
    { en: 'AI Science Student (AIAS)', ar: 'طالب علوم الذكاء الاصطناعي' },
    { en: 'Full-Stack Software Developer', ar: 'مطور برمجيات Full-Stack' },
    { en: 'Founder of NOVAIR', ar: 'مؤسس NOVAIR' },
    { en: 'Robotics 2nd Place Winner', ar: 'المركز الثاني — بطولة الروبوتات' },
  ] as LocalizedText[],
  about: {
    eyebrow: { en: 'ENGINEERING IDENTITY', ar: 'الهوية الهندسية' },
    title: {
      en: 'Learning through execution. Engineering for real-world impact.',
      ar: 'التعلّم بالتنفيذ. والهندسة لأثر حقيقي.',
    },
    paragraphs: [
      {
        en: 'I am Zeyad Esmat Shehata — a Level 3 Artificial Intelligence Science (AIAS) student at Galala University (Class of 2027). My approach to computer science has never been purely theoretical: every concept I study in AI, software architecture, or systems engineering becomes fuel for real software.',
        ar: 'أنا زياد عصمت شحاتة — طالب بالفرقة الثالثة في كلية علوم الذكاء الاصطناعي (AIAS) بجامعة الجلالة (دفعة 2027). علاقتي بعلوم الحاسب لم تكن نظرية أبداً؛ كل مفهوم أدرسه في الذكاء الاصطناعي أو معمارية البرمجيات يتحول مباشرة إلى أنظمة ومنتجات فعلية.',
      },
      {
        en: 'Before writing production web platforms, I spent 9 months hands-on in University IT — diagnosing hardware faults, maintaining operating systems, and solving live technical issues under pressure. That operational discipline carried directly into software development: from contributing to the software side of Galala University’s second-place robotics championship team, to building real-time ordering systems like Rovi Kitchen, auditing full-stack platforms like Calmera, and training models in university ML and NLP labs.',
        ar: 'قبل بناء المنصات الإنتاجية، اكتسبت خبرة عملية لمدة 9 أشهر في قسم تكنولوجيا المعلومات بالجامعة (University IT) — في صيانة العتاد والبرمجيات وتشخيص الأعطال ودعم المستخدمين. هذا الانضباط العملي انتقل معي إلى تطوير البرمجيات: من المساهمة البرمجية مع فريق جامعة الجلالة الفائز بالمركز الثاني في بطولة الروبوتات، إلى تطوير منظومة الطلبات الحية Rovi Kitchen، والمشاركة في تطوير وتدقيق منصة Calmera، وتدريب النماذج في مقررات تعلم الآلة ومعالجة اللغات الطبيعية.',
      },
      {
        en: 'Today, I am channeling that technical foundation into entrepreneurship by building NOVAIR — a digital product and software engineering company engineered with bilingual precision, modern full-stack architecture, and an international standard of craft.',
        ar: 'اليوم، أوظّف هذه الخلفية الهندسية في ريادة الأعمال عبر بناء NOVAIR — شركة متخصصة في المنتجات الرقمية وهندسة البرمجيات بمعايير دولية، وبنية تقنية متكاملة تدعم اللغتين العربية والإنجليزية.',
      },
    ] as LocalizedText[],
  },
  education: {
    university: { en: 'Galala University', ar: 'جامعة الجلالة' },
    degree: {
      en: 'B.Sc. in Artificial Intelligence Science (AIAS)',
      ar: 'بكالوريوس علوم الذكاء الاصطناعي (AIAS)',
    },
    level: { en: 'Third Year — Level 3', ar: 'الفرقة الثالثة — المستوى الثالث' },
    expectedGraduation: { en: 'Expected Graduation: 2027', ar: 'التخرج المتوقع: 2027' },
    coursework: [
      { en: 'Machine Learning & Model Training', ar: 'تعلم الآلة وتدريب النماذج' },
      { en: 'Natural Language Processing (NLP)', ar: 'معالجة اللغات الطبيعية (NLP)' },
      { en: 'Computer Architecture', ar: 'معمارية الحاسب' },
      { en: 'Software Engineering', ar: 'هندسة البرمجيات' },
      { en: 'Data Structures & Algorithms', ar: 'هياكل البيانات والخوارزميات' },
      { en: 'Computer Networks & Systems', ar: 'شبكات وأنظمة الحاسب' },
    ] as LocalizedText[],
  },
  languages: [
    { name: { en: 'Arabic', ar: 'العربية' }, level: { en: 'Native', ar: 'اللغة الأم' }, code: 'AR' },
    { name: { en: 'English', ar: 'الإنجليزية' }, level: { en: 'B1 — Intermediate', ar: 'B1 — متوسط' }, code: 'EN' },
    { name: { en: 'German', ar: 'الألمانية' }, level: { en: 'A2 — Elementary', ar: 'A2 — أساسي' }, code: 'DE' },
  ],
  contact: {
    email: 'zeyadshehata2507@gmail.com',
    phoneDisplay: '01094358434',
    phoneHref: 'tel:+201094358434',
    github: 'https://github.com/zeyad-shehata',
    linkedin: 'https://www.linkedin.com/in/zeyad-shehata-5aa22133a',
    location: { en: 'Egypt — Galala University', ar: 'مصر — جامعة الجلالة' },
  },
};
