
export interface Skill {
  title: string;
  description: string;
  icon: string;
  tags?: string[];
  progress?: number;
  span?: string;
}

export interface Project {
  title: string;
  englishTitle: string;
  description: string;
  detailedDescription: string;
  year: string;
  tags: string[];
  githubUrl?: string;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
  isCurrent?: boolean;
}
