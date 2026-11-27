export type Language = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export type ProjectCategory =
  | 'featured'
  | 'fullstack'
  | 'ai-ml'
  | 'academic'
  | 'concepts';

export interface ProjectCaseStudy {
  challenge: LocalizedText;
  solution: LocalizedText;
  architecture: LocalizedText[];
  contribution: LocalizedText;
  verifiedResults: LocalizedText;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: LocalizedText;
  tagline?: LocalizedText;
  category: ProjectCategory;
  featured?: boolean;
  status: LocalizedText;
  statusTone: 'live' | 'verified' | 'academic' | 'concept';
  shortDescription: LocalizedText;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveNote?: LocalizedText;
  screenshot?: string;
  commitRef?: string;
  caseStudy: ProjectCaseStudy;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: {
    name: string;
    usedIn: string[];
  }[];
}

export interface AchievementItem {
  id: string;
  number: string;
  badge: LocalizedText;
  title: LocalizedText;
  organization: LocalizedText;
  highlight?: boolean;
  summary: LocalizedText;
  details: LocalizedText[];
}

export interface TimelineItem {
  id: string;
  phase: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  tags: string[];
}
