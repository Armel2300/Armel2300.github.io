import type { SiteConfig } from '@/types/site';

/**
 * Source unique de vérité pour toutes les données personnelles,
 * liens externes et drapeaux d'affichage du portfolio.
 */
export const siteConfig: SiteConfig = {
  fullName: 'ARMEL BOSSOUKPO',
  shortName: 'Armel Bossoukpo',
  role: {
    fr: 'Étudiant en génie logiciel et réseaux',
    en: 'Software & Network Engineering Student',
  },
  headline: {
    fr: 'Ingénierie logicielle, systèmes et architectures réseaux',
    en: 'Software Engineering, Systems & Network Architectures',
  },
  location: {
    city: 'Cotonou',
    country: {
      fr: 'Bénin',
      en: 'Benin',
    },
    timezone: 'Africa/Porto-Novo',
  },
  experienceContext: {
    hasRussiaExperience: true,
    country: {
      fr: 'Russie',
      en: 'Russia',
    },
  },
  educationContext: {
    isCurrentStudent: true,
    field: {
      fr: 'Génie logiciel et réseaux',
      en: 'Software and Network Engineering',
    },
    institution: '[À COMPLÉTER : Nom de l’établissement à Cotonou]',
    city: 'Cotonou',
  },
  contact: {
    email: 'armelludese015@gmail.com',
    phone: '[À COMPLÉTER : Numéro de téléphone]',
  },
  githubUsername: 'TON_USERNAME_GITHUB',
  siteUrl: 'https://TON_USERNAME_GITHUB.github.io/',
  basePath: '/',
  photoPath: '/images/[À COMPLÉTER : nom-fichier-photo.jpg]',
  cvPaths: {
    fr: '/documents/[À COMPLÉTER : cv-armel-bossoukpo-fr.pdf]',
    en: '/documents/[À COMPLÉTER : cv-armel-bossoukpo-en.pdf]',
  },
  socials: [],
  displayFlags: {
    showPhoto: false,
    showPhonePublicly: false,
    showCvDownload: false,
    availabilityBadge: {
      enabled: false,
      label: {
        fr: '[À COMPLÉTER : Statut de disponibilité]',
        en: '[TO FILL IN: Availability status]',
      },
    },
  },
};
