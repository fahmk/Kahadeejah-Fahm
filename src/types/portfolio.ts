export type SkillStage = 'practised' | 'learning';

export type TechLogoKey =
  | 'python'
  | 'numpy'
  | 'pandas'
  | 'colab'
  | 'ml'
  | 'ai'
  | 'github'
  | 'cryptography'
  | 'analytics'
  | 'dataviz'
  | 'automation'
  | 'computing';

export interface SkillItem {
  id: string;
  name: string;
  stage: SkillStage;
  focus: string;
  logoKey: TechLogoKey;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export type ProjectCategory =
  | 'Data Science / Machine Learning'
  | 'AI / Blockchain / Technology Concept'
  | 'Computing / Cybersecurity';

export type ProjectVisualType = 'concept' | 'screenshot';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  image: string;
  secondaryImage?: string;
  visualType: ProjectVisualType;
  contribution: string;
  githubUrl: string;
  status: string;
  highlights: string[];
}

export type IssuerKey = 'threshold' | 'awibi' | 'hashgraph' | 'custom';

export interface CertificationItem {
  id: string;
  courseName: string;
  provider: string;
  issuerKey: IssuerKey;
  completionDate: string;
  credentialId?: string;
  credentialUrl?: string;
  image: string; // Empty string when awaiting user upload of actual certificate
  skillsAcquired: string[];
}

export type LearningArea =
  | 'Python Programming'
  | 'Data Analysis'
  | 'Machine Learning'
  | 'Applied Cryptography'
  | 'AI Tools & Automation'
  | 'Practical Experiments';

export interface LearningEntry {
  id: string;
  date: string;
  area: LearningArea;
  title: string;
  notes: string;
  exercise: string;
}

export interface ProfileSettings {
  aboutImage: string;
  aboutSecondaryImage: string;
  githubUrl: string;
  email: string;
  linkedinUrl: string;
}

export interface PortfolioData {
  profile: ProfileSettings;
  projects: ProjectItem[];
  certifications: CertificationItem[];
  learningJourney: LearningEntry[];
}
