import type { SiteConfig } from '@/types/site';

/**
 * Source unique de vérité pour toutes les données personnelles,
 * liens externes et drapeaux d'affichage du portfolio.
 */
export const siteConfig: SiteConfig = {
  fullName: 'ARMEL BOSSOUKPO',
  shortName: 'Armel Bossoukpo',
  palette: 'lumiere',
  role: {
    fr: 'Développeur full stack · Génie logiciel & réseaux · Fondateur de LN CURA',
    en: 'Software Engineer · Full Stack Developer · Founder of LN CURA',
  },
  headline: {
    fr: 'Ingénierie logicielle, systèmes et architectures réseaux',
    en: 'Software Engineering, Systems & Network Architectures',
  },
  location: {
    city: 'Abomey-Calavi',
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
    isCurrentStudent: false,
    field: {
      fr: 'Génie logiciel et réseaux',
      en: 'Software and Network Engineering',
    },
    institution: 'Université LETI (ETU)',
    city: 'Saint-Pétersbourg',
  },
  contact: {
    email: 'armelludese015@gmail.com',
    whatsappBenin: 'https://wa.me/2290162369579',
    whatsappRussia: 'https://wa.me/79915976143',
  },
  githubUsername: 'Armel2300',
  siteUrl: 'https://Armel2300.github.io/',
  basePath: '/',
  photoPath: '/images/[À COMPLÉTER : nom-fichier-photo.jpg]',
  cvPaths: {
    fr: '/documents/cv-armel-bossoukpo-fr.pdf',
    en: '/documents/cv-armel-bossoukpo-en.pdf',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Armel2300',
      enabled: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/armel-ludese-bossoukpo-646196454',
      enabled: true,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: 'https://wa.me/2290162369579',
      enabled: true,
    },
    {
      id: 'email',
      label: 'E-mail',
      href: 'mailto:armelludese015@gmail.com',
      enabled: true,
    },
  ],
  displayFlags: {
    showPhoto: false,
    showPhonePublicly: false,
    // Détection automatique au build : les boutons restent désactivés tant que les PDF sont absents.
    showCvDownload: true,
    availabilityBadge: {
      enabled: true,
      label: {
        fr: 'Disponible pour de nouvelles opportunités',
        en: 'Available for new opportunities',
      },
    },
  },
};
