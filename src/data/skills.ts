import { SkillGroup } from './types';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: { en: 'Programming Languages', ar: 'لغات البرمجة' },
    items: [
      { name: 'Python', usedIn: ['NOVAIR Flask API', 'Computer Vision', 'ML & NLP Lab', 'Calmera'] },
      { name: 'C++ / C++23', usedIn: ['Serpantinum Hyprland Plugins', 'ICPC', 'Algorithms'] },
      { name: 'TypeScript & JavaScript', usedIn: ['NOVAIR', 'Rovi Kitchen', 'Calmera', 'Portfolio'] },
      { name: 'C# & SQL', usedIn: ['Calmera (.NET)', 'PostgreSQL Queries'] },
      { name: 'Bash & HTML5 / CSS3', usedIn: ['Linux Multi-Distro Installer', 'Web Platforms'] },
    ],
  },
  {
    id: 'frontend',
    title: { en: 'Frontend & Desktop UI', ar: 'تطوير الواجهات وسطح المكتب' },
    items: [
      { name: 'React, Vue.js & Vite', usedIn: ['Rovi Kitchen', 'NOVAIR', 'Portfolio'] },
      { name: 'Tailwind CSS & Arabic RTL/LTR', usedIn: ['NOVAIR', 'Rovi Kitchen', 'Calmera'] },
      { name: 'Three.js & Interactive Canvas', usedIn: ['NOVAIR', 'Portfolio'] },
      { name: 'Qt6 / QML (Quickshell)', usedIn: ['Serpantinum Desktop Ecosystem'] },
    ],
  },
  {
    id: 'backend',
    title: { en: 'Backend & APIs', ar: 'الأنظمة الخلفية والواجهات البرمجية' },
    items: [
      { name: 'Flask & FastAPI', usedIn: ['NOVAIR Platform', 'REST APIs'] },
      { name: '.NET (C#)', usedIn: ['Calmera'] },
      { name: 'Firebase & Cloud Functions', usedIn: ['Rovi Kitchen'] },
      { name: 'Auth, RBAC & Rate Limiting', usedIn: ['NOVAIR', 'Rovi Kitchen', 'Calmera'] },
    ],
  },
  {
    id: 'databases',
    title: { en: 'Databases & Cloud', ar: 'قواعد البيانات والسحابة' },
    items: [
      { name: 'PostgreSQL & Redis', usedIn: ['NOVAIR'] },
      { name: 'Firebase Firestore & LocalStorage', usedIn: ['Rovi Kitchen'] },
      { name: 'AWS Athena & AWS Glue', usedIn: ['AWS Data Engineering'] },
      { name: 'Docker, Docker Compose & Nginx', usedIn: ['NOVAIR Infrastructure'] },
    ],
  },
  {
    id: 'ai-data',
    title: { en: 'AI, Computer Vision & Algorithms', ar: 'الذكاء الاصطناعي والرؤية والخوارزميات' },
    items: [
      { name: 'Machine Learning & Model Training', usedIn: ['AIAS Coursework', 'DataCamp 2026'] },
      { name: 'Computer Vision (Body & Hand Tracking)', usedIn: ['Python CV Projects'] },
      { name: 'Bilingual NLP & Text Processing', usedIn: ['NLP Notebook (100 cells)'] },
      { name: 'BFS, DFS, A*, Greedy & Data Structures', usedIn: ['ICPC', 'AIAS Core'] },
    ],
  },
  {
    id: 'tools-eng',
    title: { en: 'QA, Systems & Hardware', ar: 'الجودة والأنظمة والعتاد' },
    items: [
      { name: 'Pytest, Vitest & Playwright E2E', usedIn: ['NOVAIR QA', 'Rovi Kitchen', 'Portfolio'] },
      { name: 'Git, GitHub & Git Worktrees', usedIn: ['All Repositories', 'Automithion'] },
      { name: 'Linux / Ubuntu & Hyprland', usedIn: ['Serpantinum', 'Daily Dev'] },
      { name: 'Arduino & Hardware Integration', usedIn: ['Fire-Alarm Project', 'Robotics'] },
      { name: 'IT Support, OS & Network Diagnostics', usedIn: ['Galala University IT (9 Months)'] },
    ],
  },
];
