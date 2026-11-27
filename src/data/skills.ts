import { SkillGroup } from './types';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: { en: 'Programming Languages', ar: 'لغات البرمجة' },
    items: [
      { name: 'TypeScript', usedIn: ['NOVAIR', 'Calmera', 'Portfolio'] },
      { name: 'JavaScript', usedIn: ['Rovi Kitchen', 'Automithion'] },
      { name: 'C++', usedIn: ['ICPC Problem Solving', 'AIAS Coursework'] },
      { name: 'Python', usedIn: ['NOVAIR Flask API', 'ML & NLP Lab', 'Calmera'] },
      { name: 'HTML & CSS', usedIn: ['NOVAIR', 'Rovi Kitchen', 'Calmera'] },
    ],
  },
  {
    id: 'frontend',
    title: { en: 'Frontend & Product UI', ar: 'تطوير الواجهات وتجربة المستخدم' },
    items: [
      { name: 'React', usedIn: ['Rovi Kitchen', 'Portfolio'] },
      { name: 'Vite', usedIn: ['NOVAIR', 'Rovi Kitchen', 'Portfolio'] },
      { name: 'Tailwind CSS', usedIn: ['Rovi Kitchen', 'Portfolio'] },
      { name: 'Responsive & RTL/LTR Design', usedIn: ['NOVAIR', 'Rovi Kitchen'] },
      { name: 'UI/UX & Lucide Icons', usedIn: ['NOVAIR', 'Rovi Kitchen', 'Calmera'] },
    ],
  },
  {
    id: 'backend',
    title: { en: 'Backend & APIs', ar: 'الأنظمة الخلفية والواجهات البرمجية' },
    items: [
      { name: 'Flask', usedIn: ['NOVAIR Platform'] },
      { name: '.NET', usedIn: ['Calmera'] },
      { name: 'Firebase & Cloud Functions', usedIn: ['Rovi Kitchen'] },
      { name: 'REST APIs & Auth / RBAC', usedIn: ['NOVAIR', 'Rovi Kitchen', 'Calmera'] },
    ],
  },
  {
    id: 'databases',
    title: { en: 'Databases & Persistence', ar: 'قواعد البيانات والتخزين' },
    items: [
      { name: 'PostgreSQL', usedIn: ['NOVAIR'] },
      { name: 'Redis', usedIn: ['NOVAIR'] },
      { name: 'Firebase Firestore', usedIn: ['Rovi Kitchen'] },
      { name: 'LocalStorage Fallback', usedIn: ['Rovi Kitchen'] },
    ],
  },
  {
    id: 'ai-data',
    title: { en: 'AI, ML & Data', ar: 'الذكاء الاصطناعي والبيانات' },
    items: [
      { name: 'Machine Learning Fundamentals', usedIn: ['AIAS Coursework'] },
      { name: 'Model Training', usedIn: ['ML Labs'] },
      { name: 'Bilingual NLP & Text Processing', usedIn: ['NLP Notebook'] },
      { name: 'AWS Data Engineering', usedIn: ['AWS Certificate'] },
    ],
  },
  {
    id: 'tools-eng',
    title: { en: 'Dev Tools & Engineering', ar: 'أدوات التطوير والهندسة' },
    items: [
      { name: 'Git & GitHub', usedIn: ['All Repositories'] },
      { name: 'Linux / Ubuntu & Terminal', usedIn: ['Daily Dev & Servers'] },
      { name: 'Docker', usedIn: ['NOVAIR'] },
      { name: 'Vercel & Firebase Hosting', usedIn: ['Calmera', 'Rovi Kitchen', 'Portfolio'] },
      { name: 'Security Auditing & Docs', usedIn: ['NOVAIR', 'Rovi Kitchen', 'Calmera'] },
      { name: 'Hardware & OS Troubleshooting', usedIn: ['University IT (9 Months)'] },
      { name: 'Antigravity IDE & AI Tools', usedIn: ['Modern Engineering Workflow'] },
    ],
  },
];
