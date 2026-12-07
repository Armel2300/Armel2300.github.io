import { siteConfig } from '@/config/site';
import type { AboutContent } from '../types';

export const aboutContent = {
  eyebrow: 'Présentation',
  title: 'À propos de moi',
  paragraphs: [
    'Armel BOSSOUKPO, développeur logiciel. Mon parcours associe le génie logiciel, les réseaux et les systèmes, avec une expérience professionnelle internationale en Russie. Je m’appuie sur la curiosité technique, l’esprit d’analyse, l’adaptabilité et la communication, développés dans des environnements multiculturels.',
    'Développeur full stack et fondateur de LN CURA, une plateforme de santé numérique qui vise à améliorer l’accès aux services de santé. Passionné par la technologie, le développement logiciel, l’entrepreneuriat et l’innovation numérique, mon objectif est de construire des solutions innovantes pour répondre à des problèmes concrets.',
  ],
  focus: {
    title: 'En ce moment, je me concentre sur',
    items: [
      'Intelligence artificielle et Machine Learning',
      'Cybersécurité et génie logiciel sécurisé',
      'Réseaux informatiques et administration réseau (CCNA)',
      'Gestion de bases de données Oracle et SQL',
    ],
  },
  qualities: {
    title: 'Qualités',
    items: [
      'Rigoureux et méthodique',
      'Esprit analytique',
      'Curiosité technologique',
      'Autonome et adaptable',
    ],
  },
  interests: {
    title: 'Centres d’intérêt',
    items: [
      'Intelligence artificielle',
      'Cybersécurité',
      'Génie logiciel',
      'Entrepreneuriat',
      'Santé numérique',
      'Football',
      'Lecture et développement personnel',
    ],
  },
  closing:
    'Toujours ambitieux, curieux d’apprendre, de collaborer et de construire des projets à impact, partout dans le monde.',
  infoColumns: [
    {
      id: 'location',
      label: 'Localisation',
      value: `${siteConfig.location.city}, ${siteConfig.location.country.fr}`,
    },
    {
      id: 'languages',
      label: 'Langues',
      value: 'Français (courant) · Anglais (courant) · Russe (courant)',
    },
    {
      id: 'availability',
      label: 'Disponibilité',
      value: 'Ouvert aux opportunités professionnelles, au Bénin comme à l’international',
    },
  ],
} satisfies AboutContent;
