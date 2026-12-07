export interface AboutInfoColumn {
  id: 'location' | 'languages' | 'availability';
  label: string;
  value: string;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
  focus: {
    title: string;
    items: readonly string[];
  };
  qualities: {
    title: string;
    items: readonly string[];
  };
  interests: {
    title: string;
    items: readonly string[];
  };
  closing: string;
  infoColumns: readonly AboutInfoColumn[];
}

export type ProjectCategoryId = 'software' | 'networks' | 'web' | 'unspecified';

export type ProjectStatus = 'live' | 'prototype' | 'in_development' | 'academic' | 'unspecified';

export interface ProjectCategoryFilter {
  id: ProjectCategoryId;
  label: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectDetailSections {
  context?: readonly string[];
  problem?: readonly string[];
  objectives?: readonly string[];
  proposedSolution?: readonly string[];
  keyFeatures?: readonly string[];
  architectureOverview?: readonly string[];
  personalContribution?: readonly string[];
  challenges?: readonly string[];
  results?: readonly string[];
  lessonsLearned?: readonly string[];
  screenshots?: readonly ProjectImage[];
  relatedSlugs?: readonly string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategoryId;
  categoryLabel: string;
  summary: string;
  note?: string;
  technologies: readonly string[];
  status: ProjectStatus;
  statusLabel?: string;
  image?: ProjectImage;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  details?: ProjectDetailSections;
}

export interface ProjectsContent {
  eyebrow: string;
  title: string;
  description: string;
  filterLabel: string;
  allFilterLabel: string;
  statuses: Record<ProjectStatus, string>;
  labels: {
    featured: string;
    details: string;
    github: string;
    demo: string;
    imagePlaceholder: string;
    technologiesPlaceholder: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilter: string;
  };
  detailPage: {
    breadcrumbLabel: string;
    breadcrumbHome: string;
    breadcrumbProjects: string;
    metaDescriptionFallback: string;
    pendingDetailsNotice: string;
    previousProject: string;
    nextProject: string;
    backToProjects: string;
    sections: {
      context: string;
      problem: string;
      objectives: string;
      proposedSolution: string;
      keyFeatures: string;
      architectureOverview: string;
      stack: string;
      personalContribution: string;
      challenges: string;
      results: string;
      lessonsLearned: string;
      screenshots: string;
      relatedProjects: string;
    };
    lightbox: {
      dialogLabel: string;
      openImage: string;
      close: string;
      previous: string;
      next: string;
    };
  };
  categories: readonly ProjectCategoryFilter[];
  items: readonly ProjectItem[];
  upcoming: {
    eyebrow: string;
    title: string;
    description: string;
    placeholder: string;
  };
}

export interface PrivacySectionBlock {
  id: string;
  title: string;
  paragraphs: readonly string[];
  items?: readonly string[];
}

export interface PrivacyContent {
  eyebrow: string;
  title: string;
  description: string;
  backLink: string;
  sections: readonly PrivacySectionBlock[];
}

export interface ParcoursExperienceItem {
  id: string;
  organization: string;
  role: string;
  location?: string;
  period: string;
  items: readonly string[];
}

export interface ParcoursEducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export interface ParcoursOngoingItem {
  id: string;
  title: string;
  issuer: string;
  status: string;
}

export interface ParcoursContent {
  eyebrow: string;
  title: string;
  experienceTitle: string;
  educationTitle: string;
  transferableTitle: string;
  transferableItems: readonly string[];
  experiences: readonly ParcoursExperienceItem[];
  educations: readonly ParcoursEducationItem[];
  ongoing: {
    title: string;
    items: readonly ParcoursOngoingItem[];
  };
}

export interface ServiceItem {
  id: 'websites' | 'web-apps' | 'mobile' | 'automation' | 'networks' | 'marketing';
  title: string;
  bullets: readonly string[];
}

export interface ServicesContent {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly ServiceItem[];
}
