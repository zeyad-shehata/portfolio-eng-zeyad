import { AchievementItem, TimelineItem } from './types';

export const EXPERIENCE = {
  role: { en: 'Information Technology Support Specialist', ar: 'أخصائي دعم فني لتكنولوجيا المعلومات (IT Support Specialist)' },
  organization: { en: 'Galala University — IT Department (Part-Time · On-site)', ar: 'جامعة الجلالة — إدارة تكنولوجيا المعلومات (دوام جزئي · حضوري)' },
  duration: { en: 'Apr 2026 – Present · 9 Months', ar: 'أبريل 2026 – الآن · 9 أشهر' },
  type: { en: 'Hands-On Practical IT Experience • Ataka-El Sokhna, Egypt', ar: 'خبرة تقنية وميدانية • عتاقة - العين السخنة، مصر' },
  summary: {
    en: 'Assisted the Galala University IT team in providing technical support for hardware, software, and network-related issues — setting up and maintaining computer systems, resolving live user technical problems, and supporting daily campus IT operations.',
    ar: 'العمل مع فريق تكنولوجيا المعلومات بجامعة الجلالة لتقديم الدعم الفني للعتاد والبرمجيات والشبكات — وتهيئة وصيانة أجهزة الحاسب وحل المشكلات التقنية اليومية للمستخدمين في بيئة جامعية عالية الوتيرة.',
  },
  responsibilities: [
    { en: 'Day-to-day hardware, software, and network technical support for university workstations', ar: 'الدعم الفني اليومي للعتاد والبرمجيات والشبكات في محطات العمل الجامعية' },
    { en: 'Setting up, configuring, and maintaining computer systems and operating systems', ar: 'إعداد وتهيئة وصيانة أجهزة الحاسب وأنظمة التشغيل' },
    { en: 'Diagnosing and troubleshooting desktop, OS, and application issues under live deadlines', ar: 'تشخيص وإصلاح أعطال سطح المكتب وأنظمة التشغيل والتطبيقات' },
    { en: 'Supporting daily university IT operations and delivering clear user technical assistance', ar: 'دعم عمليات تقنية المعلومات اليومية وتقديم مساعدة تقنية فعالة للمستخدمين' },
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
      en: 'Earned Second Place competing against ~30 teams representing more than 10 Egyptian universities, serving as a Software Developer on Galala University’s robotics team.',
      ar: 'تحقيق المركز الثاني في منافسة ضمت قرابة 30 فريقاً من أكثر من 10 جامعات مصرية، كمطور برمجيات ضمن فريق جامعة الجلالة للروبوتات.',
    },
    details: [
      { en: 'Placement: Second Place (2nd)', ar: 'الترتيب: المركز الثاني' },
      { en: 'Scale: ~30 teams from 10+ Egyptian universities', ar: 'حجم المنافسة: ~30 فريقاً من أكثر من 10 جامعات مصرية' },
      { en: 'Role: Software Developer (Galala University)', ar: 'الدور: مطور برمجيات (جامعة الجلالة)' },
    ],
  },
  {
    id: 'datacamp-scholarship',
    number: '02',
    badge: { en: 'SCHOLARSHIP 2026', ar: 'منحة 2026' },
    title: { en: 'DataCamp Donates Scholarship 2026', ar: 'منحة DataCamp Donates 2026' },
    organization: { en: 'DataCamp × Flashat — Data Science, ML & AI', ar: 'DataCamp بالتعاون مع Flashat — علوم البيانات والذكاء الاصطناعي' },
    summary: {
      en: 'Accepted into the DataCamp Donates Scholarship 2026 in partnership with Flashat, advancing practical proficiency in Data Science, Machine Learning, and AI.',
      ar: 'القبول في منحة DataCamp Donates 2026 بالشراكة مع Flashat لتعميق المهارات العملية في علوم البيانات وتعلم الآلة والذكاء الاصطناعي.',
    },
    details: [
      { en: 'Track: Data Science, Machine Learning & Applied AI', ar: 'المسار: علوم البيانات وتعلم الآلة والذكاء الاصطناعي' },
    ],
  },
  {
    id: 'debugging-race',
    number: '03',
    badge: { en: 'GALALA UNIVERSITY • DEC 2024', ar: 'جامعة الجلالة • ديسمبر 2024' },
    title: { en: 'Certificate of Achievement — Debugging Race 2024', ar: 'شهادة إنجاز — مسابقة Debugging Race 2024' },
    organization: { en: 'Galala University • Problem Solving & Debugging', ar: 'جامعة الجلالة • حل المشكلات وتصحيح الأخطاء' },
    summary: {
      en: 'Awarded for exceptional skill and speed in identifying, diagnosing, and fixing code issues under competitive time pressure.',
      ar: 'شهادة تقدير للمهارة والسرعة الاستثنائية في اكتشاف وتشخيص وإصلاح الأخطاء البرمجية تحت ضغط المنافسة.',
    },
    details: [
      { en: 'Verified Skills: Rapid Debugging & Problem Solving', ar: 'المهارات الموثّقة: تصحيح الأخطاء السريع وحل المشكلات' },
    ],
  },
  {
    id: 'aws-data-eng',
    number: '04',
    badge: { en: 'CLOUD & DATA', ar: 'السحابة وهندسة البيانات' },
    title: { en: 'AWS Data Engineering', ar: 'شهادة AWS لهندسة البيانات' },
    organization: { en: 'AWS Data Engineering Certificate • Athena & Glue', ar: 'شهادة AWS Data Engineering • Athena و Glue' },
    summary: {
      en: 'Completed AWS Data Engineering training with hands-on labs in Amazon Athena, AWS Glue, cloud data pipelines, and storage architectures.',
      ar: 'إتمام شهادة AWS Data Engineering مع تطبيقات عملية على Amazon Athena و AWS Glue وخطوط البيانات السحابية.',
    },
    details: [
      { en: 'Cloud Stack: Amazon Athena, AWS Glue & Data Pipelines', ar: 'التقنيات: Amazon Athena و AWS Glue وخطوط البيانات' },
    ],
  },
  {
    id: 'icpc-problem-solving',
    number: '05',
    badge: { en: 'ALGORITHMS', ar: 'الخوارزميات وحل المشكلات' },
    title: { en: 'ICPC Problem Solving', ar: 'شهادة ICPC لحل المشكلات البرمجية' },
    organization: { en: 'C++ Algorithms & Data Structures', ar: 'خوارزميات C++ وهياكل البيانات' },
    summary: {
      en: 'Earned the ICPC Problem Solving certificate, demonstrating disciplined fluency in C++, BFS/DFS/A*, Greedy algorithms, sorting, linked lists, and pointers.',
      ar: 'الحصول على شهادة ICPC Problem Solving التي تعكس إتقان خوارزميات C++ و BFS و DFS و A* و Greedy وهياكل البيانات.',
    },
    details: [
      { en: 'Core Stack: C++, Graph Search, Sorting & Pointers', ar: 'الأساس: C++ وخوارزميات البحث والترتيب والمؤشرات' },
    ],
  },
];

export const JOURNEY_TIMELINE: TimelineItem[] = [
  {
    id: 'foundations',
    phase: { en: 'STAGE 01', ar: 'المرحلة 01' },
    title: { en: 'AI Science, ICPC & Debugging Race 2024', ar: 'علوم الذكاء الاصطناعي و ICPC و Debugging Race' },
    subtitle: { en: 'Galala University (AIAS) • Dec 2024 Award', ar: 'جامعة الجلالة (AIAS) • جائزة ديسمبر 2024' },
    description: {
      en: 'Entered Galala University’s AI & Computer Science program, earning the Debugging Race 2024 Certificate of Achievement and ICPC Problem Solving credential.',
      ar: 'بدء دراسة علوم الذكاء الاصطناعي بجامعة الجلالة، والحصول على شهادة Debugging Race 2024 وشهادة ICPC لحل المشكلات.',
    },
    tags: ['C++', 'Debugging Race', 'ICPC'],
  },
  {
    id: 'university-it',
    phase: { en: 'STAGE 02', ar: 'المرحلة 02' },
    title: { en: 'IT Support Specialist at Galala University', ar: 'أخصائي دعم فني IT بجامعة الجلالة' },
    subtitle: { en: 'Apr 2026 – Present • 9 Months On-Site', ar: 'أبريل 2026 – الآن • 9 أشهر حضورياً' },
    description: {
      en: 'Joined Galala University’s IT Department part-time — supporting campus workstations, hardware, software, and networks in a fast-paced operational environment.',
      ar: 'الانضمام لقسم تكنولوجيا المعلومات بجامعة الجلالة بدوام جزئي لدعم محطات العمل والعتاد والبرمجيات والشبكات.',
    },
    tags: ['Hardware', 'Networks', 'IT Support'],
  },
  {
    id: 'robotics-award',
    phase: { en: 'STAGE 03', ar: 'المرحلة 03' },
    title: { en: '2nd Place Robotics & DataCamp Scholarship 2026', ar: 'المركز الثاني للروبوتات ومنحة DataCamp 2026' },
    subtitle: { en: 'Banha Robotics Championship • DataCamp × Flashat', ar: 'بطولة جامعة بنها للروبوتات • منحة DataCamp' },
    description: {
      en: 'Earned 2nd Place among ~30 teams from 10+ Egyptian universities as a Software Developer on Galala’s robotics team, and received the DataCamp Donates Scholarship 2026.',
      ar: 'تحقيق المركز الثاني بين نحو 30 فريقاً من أكثر من 10 جامعات مصرية كمطور برمجيات، والقبول في منحة DataCamp Donates 2026.',
    },
    tags: ['Robotics Software', '2nd Place', 'DataCamp 2026'],
  },
  {
    id: 'fullstack-products',
    phase: { en: 'STAGE 04', ar: 'المرحلة 04' },
    title: { en: 'Full-Stack Products, Computer Vision & Linux C++23', ar: 'المنتجات المتكاملة والرؤية الحاسوبية وإضافات لينكس' },
    subtitle: { en: 'Rovi Kitchen • Calmera • Serpantinum • CV & Arduino', ar: 'Rovi Kitchen • Calmera • Serpantinum • CV' },
    description: {
      en: 'Built Rovi Kitchen (React + Firebase), Calmera (.NET/TS), Python Computer Vision & Arduino systems, and released Serpantinum (C++23 Hyprland + Qt6/QML desktop ecosystem).',
      ar: 'تطوير Rovi Kitchen و Calmera ومشاريع الرؤية الحاسوبية و Arduino، وإطلاق بيئة Serpantinum بإضافات C++23 و Qt6/QML.',
    },
    tags: ['C++23', 'React', 'Firebase', 'Computer Vision'],
  },
  {
    id: 'novair-founder',
    phase: { en: 'STAGE 05 • NOW', ar: 'المرحلة 05 • الآن' },
    title: { en: 'Founder of NOVAIR & Class of 2027 Horizon', ar: 'مؤسس NOVAIR والتطلع نحو دفعة 2027' },
    subtitle: { en: 'novair-agency.com • Level 3 AIAS Student', ar: 'novair-agency.com • الفرقة الثالثة ذكاء اصطناعي' },
    description: {
      en: 'Evolved the Nexus engineering foundation into NOVAIR — a Cairo-based bilingual software & AI studio with live cost estimator, client portal, and 21 prerendered EN/AR routes.',
      ar: 'تطوير أساس Nexus الهندسي ليصبح شركة NOVAIR لبناء المنصات الرقمية وتطبيقات الذكاء الاصطناعي ثنائية اللغة.',
    },
    tags: ['NOVAIR', 'TypeScript', 'Flask', 'Docker'],
  },
];
