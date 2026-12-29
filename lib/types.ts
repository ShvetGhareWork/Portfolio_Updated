export interface ProjectIdea {
  pitch: string;
  whyItWasMade: string;
  problemSolved: string;
}

export interface ProjectImplementation {
  architecture: string;
  systemDesignHighlights: string[];
  reliabilityScalability: string;
}

export interface Project {
  section: "IMPLEMENTATION" | "IDEA" | "DESIGN";
  slug?: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  year: string;
  image?: string;
  previewVideo?: string;
  archImage?: string;
  gallery?: string[];
  href?: string;
  liveUrl?: string;
  theme?: "lime" | "cyan";
  idea: ProjectIdea;
  implementation: ProjectImplementation;
}

export interface Experience {
  dates: string;
  role: string;
  company: string;
  bullets: string[];
}

export interface Education {
  institution: string;
  degree: string;
  years: string;
  award: string;
}

export interface Article {
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  href?: string;
}

export interface SkillCategory {
  label: string;
  skills: string[];
}
