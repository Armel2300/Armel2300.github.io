import { siteConfig } from '@/config/site';
import type { SeoConfig } from '@/types/seo';

export const seoConfig: SeoConfig = {
  defaultTitle: {
    fr: `${siteConfig.shortName} — ${siteConfig.role.fr}`,
    en: `${siteConfig.shortName} — ${siteConfig.role.en}`,
  },
  titleTemplate: `%s | ${siteConfig.shortName}`,
  defaultDescription: {
    fr: `Portfolio de ${siteConfig.fullName}, développeur logiciel et réseaux à ${siteConfig.location.city} (${siteConfig.location.country.fr}), avec expérience professionnelle en ${siteConfig.experienceContext.country.fr}.`,
    en: `Portfolio of ${siteConfig.fullName}, software and network engineer in ${siteConfig.location.city} (${siteConfig.location.country.en}), with professional experience in ${siteConfig.experienceContext.country.en}.`,
  },
  ogImages: {
    fr: '/og/og-image-fr.png',
    en: '/og/og-image-en.png',
  },
  ogImageDimensions: {
    width: 1200,
    height: 630,
  },
  locales: {
    fr: 'fr_FR',
    en: 'en_US',
  },
  keywords: {
    fr: [
      siteConfig.fullName,
      'génie logiciel',
      'réseaux',
      'administration systèmes',
      'Cotonou',
      'Bénin',
      'portfolio ingénieur',
    ],
    en: [
      siteConfig.fullName,
      'software engineering',
      'network engineering',
      'systems administration',
      'Cotonou',
      'Benin',
      'engineering portfolio',
    ],
  },
};
