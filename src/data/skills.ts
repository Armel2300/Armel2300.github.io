import {
  BarChart3,
  Braces,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Megaphone,
  Network,
  Palette,
  Router,
  Server,
  Share2,
  Smartphone,
  Terminal,
  Workflow,
} from 'lucide-react';
import type { SkillGroup } from '@/types/skills';

/**
 * Compétences groupées par domaine avec icônes, sans pourcentage ni jauge.
 * Toute technologie non confirmée reste volontairement absente.
 */
export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'development',
    label: {
      fr: 'Développement',
      en: 'Development',
    },
    icon: Code2,
    items: [
      { id: 'javascript', name: { fr: 'JavaScript', en: 'JavaScript' }, icon: Braces },
      { id: 'python', name: { fr: 'Python', en: 'Python' }, icon: Terminal },
      { id: 'html', name: { fr: 'HTML', en: 'HTML' }, icon: Globe },
      { id: 'css', name: { fr: 'CSS', en: 'CSS' }, icon: Palette },
      { id: 'react', name: { fr: 'React', en: 'React' }, icon: Layers },
      { id: 'nodejs', name: { fr: 'Node.js', en: 'Node.js' }, icon: Server },
      { id: 'php', name: { fr: 'PHP', en: 'PHP' }, icon: Code2 },
      { id: 'symfony', name: { fr: 'Symfony', en: 'Symfony' }, icon: Layers },
      { id: 'cpp', name: { fr: 'C/C++', en: 'C/C++' }, icon: Cpu },
      { id: 'flutter', name: { fr: 'Flutter', en: 'Flutter' }, icon: Smartphone },
      { id: 'wordpress', name: { fr: 'WordPress', en: 'WordPress' }, icon: Globe },
      { id: 'n8n', name: { fr: 'n8n', en: 'n8n' }, icon: Workflow },
      { id: 'git', name: { fr: 'Git', en: 'Git' }, icon: GitBranch },
    ],
  },
  {
    id: 'databases',
    label: {
      fr: 'Bases de données',
      en: 'Databases',
    },
    icon: Database,
    items: [
      { id: 'sqlite', name: { fr: 'SQLite', en: 'SQLite' }, icon: Database },
      { id: 'postgresql', name: { fr: 'PostgreSQL', en: 'PostgreSQL' }, icon: Database },
      { id: 'mysql', name: { fr: 'MySQL', en: 'MySQL' }, icon: Database },
      { id: 'supabase', name: { fr: 'Supabase', en: 'Supabase' }, icon: Server },
    ],
  },
  {
    id: 'networks',
    label: {
      fr: 'Réseaux',
      en: 'Networks',
    },
    icon: Network,
    items: [
      { id: 'tcp-ip', name: { fr: 'TCP/IP', en: 'TCP/IP' }, icon: Network },
      { id: 'vlan', name: { fr: 'VLAN', en: 'VLAN' }, icon: Layers },
      { id: 'routing', name: { fr: 'Routage', en: 'Routing' }, icon: Router },
      { id: 'dhcp', name: { fr: 'DHCP', en: 'DHCP' }, icon: Server },
      {
        id: 'packet-tracer',
        name: { fr: 'Cisco Packet Tracer', en: 'Cisco Packet Tracer' },
        icon: Network,
      },
    ],
  },
  {
    id: 'digital-marketing',
    label: {
      fr: 'Marketing digital et contenu',
      en: 'Digital marketing & content',
    },
    icon: Megaphone,
    items: [
      {
        id: 'social-media',
        name: { fr: 'Gestion de réseaux sociaux', en: 'Social media management' },
        icon: Share2,
      },
      {
        id: 'online-ads',
        name: {
          fr: 'Publicité en ligne (Facebook Ads, Google Ads)',
          en: 'Online advertising (Facebook Ads, Google Ads)',
        },
        icon: BarChart3,
      },
      {
        id: 'canva',
        name: {
          fr: 'Création de contenu visuel avec Canva',
          en: 'Visual content creation with Canva',
        },
        icon: Palette,
      },
    ],
  },
];
