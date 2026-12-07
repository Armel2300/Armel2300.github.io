import type { ServicesContent } from '../types';

export const servicesContent = {
  eyebrow: 'What I can build',
  title: 'What I can deliver',
  description:
    'My work illustrates the areas where I can contribute, with a scope tailored to each need.',
  items: [
    {
      id: 'websites',
      title: 'Websites and web interfaces',
      bullets: [
        'Build a mobile-friendly showcase website (React or WordPress)',
        'Design clear navigation and accessible forms',
        'Improve an existing website',
      ],
    },
    {
      id: 'web-apps',
      title: 'Web applications and business software',
      bullets: [
        'Develop the interface, server and database of a web application',
        'Manage user accounts and access permissions',
        'Build management tools and dashboards',
      ],
    },
    {
      id: 'mobile',
      title: 'Mobile applications',
      bullets: [
        'Build a mobile application with Flutter',
        'Connect the application to a database (SQLite, Supabase)',
      ],
    },
    {
      id: 'automation',
      title: 'Automation',
      bullets: [
        'Automate repetitive tasks with n8n and Python',
        'Connect tools together and process data',
      ],
    },
    {
      id: 'networks',
      title: 'Networks',
      bullets: [
        'Configure and troubleshoot a local network (VLAN, routing, DHCP)',
        'Simulate a topology with Cisco Packet Tracer',
      ],
    },
    {
      id: 'marketing',
      title: 'Digital marketing and content',
      bullets: [
        'Manage social media accounts',
        'Run Facebook Ads and Google Ads campaigns',
        'Create visual assets with Canva',
      ],
    },
  ],
} satisfies ServicesContent;
