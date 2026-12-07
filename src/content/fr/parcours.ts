import type { ParcoursContent } from '../types';

export const parcoursContent = {
  eyebrow: 'Parcours',
  title: 'Mon parcours',
  experienceTitle: 'Expérience professionnelle',
  educationTitle: 'Formation',
  transferableTitle: 'Compétences transférables',
  transferableItems: [
    'Coordination d’équipe',
    'Communication',
    'Organisation',
    'Résolution de problèmes',
    'Collaboration internationale',
    'Suivi de performance',
  ],
  experiences: [
    {
      id: 'ebury',
      organization: 'EBURY',
      role: 'Business Development Manager',
      location: 'Saint-Pétersbourg, Russie',
      period: '2023–2025',
      items: [
        'Développement et fidélisation du portefeuille clients',
        'Prospection et acquisition de nouveaux partenaires',
        'Présentation de produits financiers',
        'Suivi de la performance commerciale',
      ],
    },
    {
      id: 'benin-community-russia',
      organization: '[À COMPLÉTER : nom officiel de l’association]',
      role: 'Président de la communauté béninoise en Russie',
      period: '2023–2025',
      items: ['[À COMPLÉTER : 2 ou 3 missions réelles]'],
    },
    {
      id: 'cdek',
      organization: 'CDEK',
      role: 'Logistics Team Leader',
      location: 'Saint-Pétersbourg, Russie',
      period: 'Mars à août 2023',
      items: [
        'Supervision d’équipe opérationnelle',
        'Planification et suivi des livraisons',
        'Contrôle qualité',
        'Reporting à la direction',
      ],
    },
    {
      id: 'nevatravel',
      organization: 'NevaTravel (Нева)',
      role: '[À COMPLÉTER : intitulé du poste]',
      location: 'Saint-Pétersbourg, Russie',
      period: '2021–2022',
      items: ['Acquisition de clientèle : apport de nouveaux clients à l’entreprise'],
    },
  ],
  educations: [
    {
      id: 'leti-etu',
      degree: 'Licence professionnelle, Génie logiciel',
      institution: 'Université LETI (ETU), Saint-Pétersbourg, Russie',
      period: '2021–2026',
      note: 'Licence obtenue',
    },
    {
      id: 'eagle-vision',
      degree: 'Formation en anglais',
      institution: 'Eagle Vision University, Ghana',
      period: '2020–2021',
      note: '[À CONFIRMER : nom exact de l’établissement]',
    },
    {
      id: 'pere-aupiais',
      degree: 'Baccalauréat série D (scientifique)',
      institution: 'Collège catholique Père Aupiais, Bénin',
      period: '2019–2020',
    },
  ],
  ongoing: {
    title: 'Formation en cours',
    items: [
      {
        id: 'ccna-ensa',
        title: 'CCNA : Enterprise Networking, Security, and Automation',
        issuer: 'Cisco Networking Academy',
        status: 'En cours',
      },
      {
        id: 'oracle-db',
        title: 'Oracle Database',
        issuer: '[À COMPLÉTER : organisme]',
        status: 'En cours',
      },
    ],
  },
} satisfies ParcoursContent;
