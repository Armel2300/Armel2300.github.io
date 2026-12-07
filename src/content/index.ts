import type { Language } from '@/i18n';
import { aboutContent as enAboutContent } from './en/about';
import { parcoursContent as enParcoursContent } from './en/parcours';
import { privacyContent as enPrivacyContent } from './en/privacy';
import { projectsContent as enProjectsContent } from './en/projects';
import { servicesContent as enServicesContent } from './en/services';
import { aboutContent as frAboutContent } from './fr/about';
import { parcoursContent as frParcoursContent } from './fr/parcours';
import { privacyContent as frPrivacyContent } from './fr/privacy';
import { projectsContent as frProjectsContent } from './fr/projects';
import { servicesContent as frServicesContent } from './fr/services';
import type {
  AboutContent,
  ParcoursContent,
  PrivacyContent,
  ProjectsContent,
  ServicesContent,
} from './types';

const ABOUT_CONTENT_BY_LANGUAGE: Record<Language, AboutContent> = {
  fr: frAboutContent,
  en: enAboutContent,
};

const PRIVACY_CONTENT_BY_LANGUAGE: Record<Language, PrivacyContent> = {
  fr: frPrivacyContent,
  en: enPrivacyContent,
};

const PROJECTS_CONTENT_BY_LANGUAGE: Record<Language, ProjectsContent> = {
  fr: frProjectsContent,
  en: enProjectsContent,
};

const PARCOURS_CONTENT_BY_LANGUAGE: Record<Language, ParcoursContent> = {
  fr: frParcoursContent,
  en: enParcoursContent,
};

const SERVICES_CONTENT_BY_LANGUAGE: Record<Language, ServicesContent> = {
  fr: frServicesContent,
  en: enServicesContent,
};

export function getAboutContent(language: Language): AboutContent {
  return ABOUT_CONTENT_BY_LANGUAGE[language];
}

export function getPrivacyContent(language: Language): PrivacyContent {
  return PRIVACY_CONTENT_BY_LANGUAGE[language];
}

export function getProjectsContent(language: Language): ProjectsContent {
  return PROJECTS_CONTENT_BY_LANGUAGE[language];
}

export function getParcoursContent(language: Language): ParcoursContent {
  return PARCOURS_CONTENT_BY_LANGUAGE[language];
}

export function getServicesContent(language: Language): ServicesContent {
  return SERVICES_CONTENT_BY_LANGUAGE[language];
}
