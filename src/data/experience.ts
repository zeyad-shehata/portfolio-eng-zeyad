import { AchievementItem, TimelineItem } from './types';

export const EXPERIENCE = {
  role: { en: 'University IT — Part-Time', ar: 'قسم تكنولوجيا المعلومات بالجامعة — دوام جزئي' },
  organization: { en: 'University IT Department', ar: 'إدارة تكنولوجيا المعلومات الجامعية (University IT)' },
  duration: { en: '9 Months', ar: '9 أشهر' },
  type: { en: 'Hands-On Practical IT Experience', ar: 'خبرة تقنية وعملية ميدانية' },
  summary: {
    en: 'Nine months of practical, hands-on IT operations — bridging academic computer science with real-world hardware diagnostics, software maintenance, operating systems, and live technical support.',
    ar: 'تسعة أشهر من العمل التقني الميداني في عمليات تكنولوجيا المعلومات — للجمع بين الدراسة الأكاديمية وتشخيص أعطال العتاد وصيانة البرمجيات وأنظمة التشغيل والدعم الفني المباشر.',
  },
  responsibilities: [
    { en: 'Hardware maintenance, component inspection, and fault diagnosis', ar: 'صيانة العتاد وفحص المكونات وتشخيص الأعطال بدقة' },
    { en: 'Software maintenance, installation, and environment configuration', ar: 'صيانة البرمجيات وتثبيتها وتهيئة بيئات التشغيل' },
    { en: 'Systematic troubleshooting of computer and workstation issues', ar: 'استكشاف وإصلاح مشكلات الحواسيب ومحطات العمل بشكل منهجي' },
    { en: 'Working directly with operating systems and general IT operations', ar: 'التعامل المباشر مع أنظمة التشغيل وعمليات تقنية المعلومات اليومية' },
    { en: 'Delivering responsive technical support under live operational needs', ar: 'تقديم الدعم الفني السريع وفق متطلبات التشغيل الفعلية' },
  ],
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'robotics-banha',
    number: '01',
    highlight: true,
    badge: { en: '2ND PLACE CHAMPIONSHIP', ar: 'المركز الثاني — بطولة جامعية' },
    title: {
      en: 'Banha University Second Robotics Championship',
      ar: 'بطولة جامعة بنها الثانية للروبوتات',
    },
    organization: {
      en: 'Galala University Robotics Team • ~30 Teams • 10+ Egyptian Universities',
      ar: 'فريق جامعة الجلالة للروبوتات • ~30 فريقاً • أكثر من 10 جامعات مصرية',
    },
    summary: {
      en: 'Earned Second Place competing against approximately 30 teams representing more than 10 Egyptian universities, contributing to the software side of Galala University’s robotics project.',
      ar: 'تحقيق المركز الثاني في منافسة ضمت قرابة 30 فريقاً من أكثر من 10 جامعات مصرية، من خلال المساهمة في الجانب البرمجي لمشروع الروبوتات بجامعة الجلالة.',
    },
    details: [
      { en: 'Placement: Second Place (2nd)', ar: 'الترتيب: المركز الثاني' },
      { en: 'Scale: ~30 teams from 10+ Egyptian universities', ar: 'حجم المنافسة: ~30 فريقاً من أكثر من 10 جامعات مصرية' },
      { en: 'Role: Software-side contributor (Galala University)', ar: 'الدور: المساهمة في الجانب البرمجي (جامعة الجلالة)' },
    ],
  },
  {
    id: 'aws-data-eng',
    number: '02',
    badge: { en: 'CLOUD & DATA', ar: 'السحابة وهندسة البيانات' },
    title: { en: 'AWS Data Engineering', ar: 'شهادة AWS لهندسة البيانات' },
    organization: { en: 'AWS Data Engineering Certificate', ar: 'برنامج وشهادة AWS Data Engineering' },
    summary: {
      en: 'Completed AWS Data Engineering training, building foundational knowledge in cloud data pipelines, storage architectures, and modern data engineering workflows.',
      ar: 'إتمام شهادة AWS Data Engineering لاكتساب أساسيات خطوط معالجة البيانات السحابية وبنى التخزين وهندسة البيانات الحديثة.',
    },
    details: [
      { en: 'Domain: Cloud Data Pipelines & Storage Fundamentals', ar: 'المجال: خطوط البيانات السحابية وأساسيات التخزين' },
      { en: 'Focus: Applying data engineering principles alongside AI Science studies', ar: 'التركيز: ربط هندسة البيانات بدراسة علوم الذكاء الاصطناعي' },
    ],
  },
  {
    id: 'icpc-problem-solving',
    number: '03',
    badge: { en: 'ALGORITHMS', ar: 'الخوارزميات وحل المشكلات' },
    title: { en: 'ICPC Problem Solving', ar: 'شهادة ICPC لحل المشكلات البرمجية' },
    organization: { en: 'Algorithmic & Competitive Problem Solving', ar: 'التفكير الخوارزمي وحل المشكلات' },
    summary: {
      en: 'Earned the ICPC Problem Solving certificate, reflecting structured practice in C++ algorithms, data structures, complexity reasoning, and disciplined debugging.',
      ar: 'الحصول على شهادة ICPC Problem Solving، مما يعكس الممارسة المنظمة لخوارزميات C++ وهياكل البيانات وتحليل التعقيد وحل المشكلات.',
    },
    details: [
      { en: 'Core Stack: C++, Data Structures, Algorithmic Logic', ar: 'الأساس: لغة C++ وهياكل البيانات والمنطق الخوارزمي' },
    ],
  },
  {
    id: 'academic-engineering',
    number: '04',
    badge: { en: 'ACADEMIC TRACK', ar: 'المسار الأكاديمي' },
    title: { en: 'AI & Core Computer Science Foundations', ar: 'أسس الذكاء الاصطناعي وعلوم الحاسب' },
    organization: { en: 'Galala University — AIAS Level 3', ar: 'جامعة الجلالة — علوم الذكاء الاصطناعي' },
    summary: {
      en: 'Applied academic foundation across Machine Learning model training, Natural Language Processing, Computer Architecture, and Software Engineering.',
      ar: 'تأسيس أكاديمي وتطبيقي يشمل تدريب نماذج تعلم الآلة، ومعالجة اللغات الطبيعية، ومعمارية الحاسب، وهندسة البرمجيات.',
    },
    details: [
      { en: 'Machine Learning & Model Training', ar: 'تعلم الآلة وتدريب النماذج' },
      { en: 'Computer Architecture & Software Engineering', ar: 'معمارية الحاسب وهندسة البرمجيات' },
    ],
  },
];

export const JOURNEY_TIMELINE: TimelineItem[] = [
  {
    id: 'foundations',
    phase: { en: 'STAGE 01', ar: 'المرحلة 01' },
    title: { en: 'AI Science & Core Problem Solving', ar: 'علوم الذكاء الاصطناعي وحل المشكلات' },
    subtitle: { en: 'Galala University (AIAS) • C++ & ICPC', ar: 'جامعة الجلالة (AIAS) • C++ و ICPC' },
    description: {
      en: 'Entered Galala University’s Artificial Intelligence Science program, sharpening algorithmic fundamentals with C++, ICPC problem solving, and Computer Architecture.',
      ar: 'بدء دراسة علوم الذكاء الاصطناعي بجامعة الجلالة، مع صقل الأساس الخوارزمي عبر لغة C++ وشهادة ICPC ومعمارية الحاسب.',
    },
    tags: ['C++', 'Algorithms', 'AIAS'],
  },
  {
    id: 'university-it',
    phase: { en: 'STAGE 02', ar: 'المرحلة 02' },
    title: { en: 'Hands-On University IT Operations', ar: 'الخبرة العملية في University IT' },
    subtitle: { en: '9 Months • Part-Time Technical Support & Diagnostics', ar: '9 أشهر • الدعم الفني وصيانة الأنظمة' },
    description: {
      en: 'Worked 9 months part-time in University IT — diagnosing real hardware and software faults, maintaining operating systems, and developing practical troubleshooting discipline.',
      ar: 'تسعة أشهر من العمل الجزئي في قسم تكنولوجيا المعلومات بالجامعة لتشخيص أعطال العتاد والبرمجيات والتعامل العملي مع أنظمة التشغيل.',
    },
    tags: ['Hardware', 'OS Diagnostics', 'IT Support'],
  },
  {
    id: 'robotics-award',
    phase: { en: 'STAGE 03', ar: 'المرحلة 03' },
    title: { en: 'Second Place at Robotics Championship', ar: 'المركز الثاني في بطولة الروبوتات' },
    subtitle: { en: 'Banha University 2nd Robotics Championship', ar: 'بطولة جامعة بنها الثانية للروبوتات' },
    description: {
      en: 'Contributed to the software side of Galala University’s robotics team, finishing 2nd out of ~30 teams from more than 10 Egyptian universities.',
      ar: 'المساهمة البرمجية مع فريق جامعة الجلالة للروبوتات والفوز بالمركز الثاني من بين نحو 30 فريقاً من أكثر من 10 جامعات مصرية.',
    },
    tags: ['Robotics Software', '2nd Place', 'Teamwork'],
  },
  {
    id: 'fullstack-products',
    phase: { en: 'STAGE 04', ar: 'المرحلة 04' },
    title: { en: 'Full-Stack Products & AI Labs', ar: 'بناء المنتجات المتكاملة ومختبرات الذكاء الاصطناعي' },
    subtitle: { en: 'Rovi Kitchen • Calmera • ML & AWS Data Engineering', ar: 'Rovi Kitchen • Calmera • تعلم الآلة و AWS' },
    description: {
      en: 'Shipped real full-stack systems including Rovi Kitchen (React + Firebase real-time ordering) and Calmera, while expanding into ML model training, bilingual NLP, and AWS Data Engineering.',
      ar: 'تطوير أنظمة متكاملة مثل Rovi Kitchen و Calmera، بالتوازي مع تدريب نماذج تعلم الآلة ومعالجة اللغات الطبيعية وشهادة AWS Data Engineering.',
    },
    tags: ['React', 'Firebase', '.NET', 'ML & NLP'],
  },
  {
    id: 'novair-founder',
    phase: { en: 'STAGE 05 • NOW', ar: 'المرحلة 05 • الآن' },
    title: { en: 'Building NOVAIR & Looking Ahead to 2027', ar: 'بناء شركة NOVAIR والتطلع نحو 2027' },
    subtitle: { en: 'Founder of NOVAIR • Level 3 AIAS Student', ar: 'مؤسس NOVAIR • الفرقة الثالثة ذكاء اصطناعي' },
    description: {
      en: 'Evolved the Nexus engineering foundation into NOVAIR (novair-agency.com) — building a bilingual digital product and software engineering company while preparing for graduation in 2027.',
      ar: 'تطوير أساس Nexus الهندسي ليصبح شركة NOVAIR (novair-agency.com) المتخصصة في المنتجات الرقمية والبرمجيات، بالتوازي مع الاستعداد للتخرج عام 2027.',
    },
    tags: ['NOVAIR', 'TypeScript', 'Flask', 'Docker'],
  },
];
