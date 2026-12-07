import type { ParcoursContent } from '../types';

export const parcoursContent = {
  eyebrow: 'Background',
  title: 'My background',
  experienceTitle: 'Professional experience',
  educationTitle: 'Education',
  transferableTitle: 'Transferable skills',
  transferableItems: [
    'Team coordination',
    'Communication',
    'Organization',
    'Problem solving',
    'International collaboration',
    'Performance tracking',
  ],
  experiences: [
    {
      id: 'ebury',
      organization: 'EBURY',
      role: 'Business Development Manager',
      location: 'Saint Petersburg, Russia',
      period: '2023–2025',
      items: [
        'Client portfolio development and retention',
        'Prospecting and acquiring new partners',
        'Presenting financial products',
        'Monitoring commercial performance',
      ],
    },
    {
      id: 'benin-community-russia',
      organization: '[TO FILL IN: official association name]',
      role: 'President of the Beninese community in Russia',
      period: '2023–2025',
      items: ['[TO FILL IN: 2 or 3 actual responsibilities]'],
    },
    {
      id: 'cdek',
      organization: 'CDEK',
      role: 'Logistics Team Leader',
      location: 'Saint Petersburg, Russia',
      period: 'March to August 2023',
      items: [
        'Operational team supervision',
        'Delivery planning and tracking',
        'Quality control',
        'Reporting to management',
      ],
    },
    {
      id: 'nevatravel',
      organization: 'NevaTravel (Нева)',
      role: '[TO FILL IN: job title]',
      location: 'Saint Petersburg, Russia',
      period: '2021–2022',
      items: ['Client acquisition: bringing new clients to the company'],
    },
  ],
  educations: [
    {
      id: 'leti-etu',
      degree: 'Professional Bachelor’s Degree, Software Engineering',
      institution: 'LETI (ETU) University, Saint Petersburg, Russia',
      period: '2021–2026',
      note: 'Degree obtained',
    },
    {
      id: 'eagle-vision',
      degree: 'English language training',
      institution: 'Eagle Vision University, Ghana',
      period: '2020–2021',
      note: '[TO CONFIRM: exact institution name]',
    },
    {
      id: 'pere-aupiais',
      degree: 'Baccalaureate Series D (Science)',
      institution: 'Collège catholique Père Aupiais, Benin',
      period: '2019–2020',
    },
  ],
  ongoing: {
    title: 'Ongoing training',
    items: [
      {
        id: 'ccna-ensa',
        title: 'CCNA: Enterprise Networking, Security, and Automation',
        issuer: 'Cisco Networking Academy',
        status: 'In progress',
      },
      {
        id: 'oracle-db',
        title: 'Oracle Database',
        issuer: '[TO FILL IN: organization]',
        status: 'In progress',
      },
    ],
  },
} satisfies ParcoursContent;
