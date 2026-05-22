export interface Project {
  id: string;
  title: string;
  category: 'Startup Concepts' | 'Creative Designs' | 'Content Creation' | 'Agricultural Tech' | 'AI Integration';
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface Skill {
  name: string;
  percentage: number;
  category: 'Startup & Branding' | 'Content Creation' | 'Design & Creativity' | 'Coding & Tech' | 'AI & Future';
  color: string; // Tailwind class color or hex code
  icon: string;  // Name of Lucide icon to use
  details: string[];
}

export interface CVItem {
  id: string;
  type: 'education' | 'experience';
  period: string;
  title: string;
  institution: string;
  description: string;
  bullets: string[];
}
