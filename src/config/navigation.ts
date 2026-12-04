/**
 * Source unique des sections de la page d'accueil et de la navigation.
 * Les identifiants servent d'ancres, de cibles au scroll-spy et de clés i18n.
 */
export const SECTION_IDS = [
  'accueil',
  'a-propos',
  'competences',
  'projets',
  'experience',
  'formation',
  'certifications',
  'recherche',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export interface NavItem {
  id: SectionId;
  labelKey: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'accueil', labelKey: 'navigation.home' },
  { id: 'a-propos', labelKey: 'navigation.about' },
  { id: 'competences', labelKey: 'navigation.skills' },
  { id: 'projets', labelKey: 'navigation.projects' },
  { id: 'experience', labelKey: 'navigation.experience' },
  { id: 'formation', labelKey: 'navigation.education' },
  { id: 'certifications', labelKey: 'navigation.certifications' },
  { id: 'recherche', labelKey: 'navigation.research' },
  { id: 'contact', labelKey: 'navigation.contact' },
];
