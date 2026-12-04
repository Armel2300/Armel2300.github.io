import { siteConfig } from '@/config/site';
import type { SeoConfig } from '@/types/seo';

export const seoConfig: SeoConfig = {
  defaultTitle: {
    fr: `${siteConfig.shortName} — ${siteConfig.role.fr}`,
    en: `${siteConfig.shortName} — ${siteConfig.role.en}`,
  },
  titleTemplate: `%s | ${siteConfig.shortName}`,
  defaultDescription: {
    fr: `Portfolio de ${siteConfig.fullName}, étudiant en génie logiciel et réseaux à ${siteConfig.location.city} (${siteConfig.location.country.fr}), avec expérience professionnelle en ${siteConfig.experienceContext.country.fr}.`,
    en: `Portfolio of ${siteConfig.fullName}, software and network engineering student in ${siteConfig.location.city} (${siteConfig.location.country.en}), with professional experience in ${siteConfig.experienceContext.country.en}.`,
  },
  ogImagePath: '/og/[À COMPLÉTER : og-image.png]',
  locales: {
    fr: 'fr_FR',
    en: 'en_US',
  },
  keywords: {
    fr: [
      siteConfig.fullName,
      'génie logiciel',
      'réseaux',
      'Cotonou',
      'Bénin',
      'portfolio ingénieur',
    ],
    en: [
      siteConfig.fullName,
      'software engineering',
      'network engineering',
      'Cotonou',
      'Benin',
      'engineering portfolio',
    ],
  },
};
