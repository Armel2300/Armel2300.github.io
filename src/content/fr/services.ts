import type { ServicesContent } from '../types';

export const servicesContent = {
  eyebrow: 'Ce que je peux construire',
  title: 'Ce que je peux réaliser',
  description:
    'Mes réalisations illustrent les domaines dans lesquels je peux intervenir, avec un périmètre adapté au besoin.',
  items: [
    {
      id: 'websites',
      title: 'Sites et interfaces web',
      bullets: [
        'Créer un site vitrine adapté au mobile (React ou WordPress)',
        'Concevoir des formulaires et une navigation claire',
        'Améliorer un site existant',
      ],
    },
    {
      id: 'web-apps',
      title: 'Applications web et logiciels métier',
      bullets: [
        'Développer l’interface, le serveur et la base de données d’une application web',
        'Gérer les comptes utilisateurs et les droits d’accès',
        'Créer des outils de gestion et des tableaux de bord',
      ],
    },
    {
      id: 'mobile',
      title: 'Applications mobiles',
      bullets: [
        'Développer une application mobile avec Flutter',
        'Connecter l’application à une base de données (SQLite, Supabase)',
      ],
    },
    {
      id: 'automation',
      title: 'Automatisation',
      bullets: [
        'Automatiser des tâches répétitives avec n8n et Python',
        'Relier des outils entre eux et traiter des données',
      ],
    },
    {
      id: 'networks',
      title: 'Réseaux',
      bullets: [
        'Configurer et dépanner un réseau local (VLAN, routage, DHCP)',
        'Simuler une topologie avec Cisco Packet Tracer',
      ],
    },
    {
      id: 'marketing',
      title: 'Marketing digital et contenu',
      bullets: [
        'Gérer des réseaux sociaux',
        'Lancer des campagnes Facebook Ads et Google Ads',
        'Créer des visuels avec Canva',
      ],
    },
  ],
} satisfies ServicesContent;
