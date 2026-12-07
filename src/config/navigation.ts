/**
 * Source unique des sections de la page d'accueil et de la navigation.
 * Ordre exact : À propos · Projets · Compétences · Certifications · Parcours · Prestations · Contact.
 */
export const SECTION_IDS = [
  'accueil',
  'a-propos',
  'projets',
  'competences',
  'certifications',
  'parcours',
  'prestations',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export interface NavItem {
  id: SectionId;
  labelKey: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'a-propos', labelKey: 'navigation.about' },
  { id: 'projets', labelKey: 'navigation.projects' },
  { id: 'competences', labelKey: 'navigation.skills' },
  { id: 'certifications', labelKey: 'navigation.certifications' },
  { id: 'parcours', labelKey: 'navigation.background' },
  { id: 'prestations', labelKey: 'navigation.services' },
  { id: 'contact', labelKey: 'navigation.contact' },
];
