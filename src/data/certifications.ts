import type { CertificationItem } from '@/types/certifications';

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: 'ccna-srwe',
    category: {
      fr: 'Réseaux',
      en: 'Networks',
    },
    title: {
      fr: 'CCNA : Switching, Routing, and Wireless Essentials',
      en: 'CCNA: Switching, Routing, and Wireless Essentials',
    },
    issuer: {
      fr: 'Cisco Networking Academy',
      en: 'Cisco Networking Academy',
    },
    issueDate: {
      fr: '[À COMPLÉTER : date d’obtention]',
      en: '[TO FILL IN: issue date]',
    },
    badgePlaceholder: {
      fr: '[À COMPLÉTER : capture du badge Credly]',
      en: '[TO FILL IN: Credly badge image]',
    },
    credlyUrl: 'https://www.credly.com/badges/2c068fdb-341f-44b6-98df-a1a12dbe73f1',
  },
  {
    id: 'russian-language',
    category: {
      fr: 'Langues',
      en: 'Languages',
    },
    title: {
      fr: 'Langue russe — niveau courant',
      en: 'Russian language — fluent',
    },
    issuer: {
      fr: '[À COMPLÉTER : organisme]',
      en: '[TO FILL IN: organization]',
    },
    issueDate: {
      fr: '[À COMPLÉTER : date de l’attestation]',
      en: '[TO FILL IN: certificate date]',
    },
    badgePlaceholder: {
      fr: '[À COMPLÉTER : attestation]',
      en: '[TO FILL IN: certificate image]',
    },
  },
] as const;
