import { siteConfig } from '@/config/site';
import type { PrivacyContent } from '../types';

export const privacyContent = {
  eyebrow: 'Données personnelles',
  title: 'Politique de confidentialité',
  description:
    'Information simple et transparente sur le fonctionnement du formulaire de contact et le traitement des données sur ce portfolio.',
  backLink: 'Retour à la section Contact',
  sections: [
    {
      id: 'collected-data',
      title: 'Données transmises via le formulaire',
      paragraphs: [
        'Lorsque vous envoyez un message depuis le formulaire de contact, seules les informations que vous saisissez volontairement sont transmises :',
      ],
      items: [
        'Nom complet',
        'Adresse e-mail (utilisée uniquement pour vous répondre)',
        'Sujet de votre demande',
        'Contenu de votre message',
      ],
    },
    {
      id: 'service-provider',
      title: 'Service utilisé pour l’acheminement',
      paragraphs: [
        `Le formulaire utilise le service tiers EmailJS afin de transmettre votre message directement vers l’adresse de contact du propriétaire du site (${siteConfig.contact.email}), sans serveur applicatif intermédiaire ni base de données dédiée sur ce portfolio.`,
        'Si les identifiants EmailJS ne sont pas configurés, aucune donnée n’est collectée ni envoyée depuis le formulaire et le lien e-mail direct est proposé à la place.',
      ],
    },
    {
      id: 'purpose-and-retention',
      title: 'Finalité et conservation',
      paragraphs: [
        'Les informations reçues servent exclusivement à lire votre message et à vous répondre dans un cadre professionnel ou académique. Elles ne sont ni revendues, ni cédées à des fins publicitaires.',
        `Vous pouvez demander à tout moment la suppression des échanges vous concernant en écrivant à ${siteConfig.contact.email}.`,
      ],
    },
    {
      id: 'local-storage',
      title: 'Stockage local dans votre navigateur',
      paragraphs: [
        'Ce site n’utilise pas de traceurs publicitaires. Seules des clés techniques strictement fonctionnelles peuvent être enregistrées dans le localStorage de votre navigateur :',
      ],
      items: [
        'Préférence de thème visuel (sombre, clair ou système)',
        'Préférence de langue (français ou anglais)',
        'Horodatage du dernier envoi du formulaire (limitation anti-spam de 30 secondes)',
      ],
    },
  ],
} satisfies PrivacyContent;
