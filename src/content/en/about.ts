import { siteConfig } from '@/config/site';
import type { AboutContent } from '../types';

export const aboutContent = {
  eyebrow: 'Introduction',
  title: 'About me',
  paragraphs: [
    'Software Engineer, passionate about technology, software development, entrepreneurship and digital innovation. Full Stack Developer and founder of LN CURA, a digital healthcare platform focused on improving access to healthcare services. My goal is to build innovative solutions to real-world problems.',
  ],
  focus: {
    title: 'What I’m currently focusing on',
    items: [
      'Artificial intelligence and Machine Learning',
      'Cybersecurity and secure software engineering',
      'Computer networking and network administration (CCNA)',
      'Oracle Database and SQL management',
    ],
  },
  qualities: {
    title: 'Strengths',
    items: [
      'Rigorous and methodical',
      'Analytical mindset',
      'Technological curiosity',
      'Autonomous and adaptable',
    ],
  },
  interests: {
    title: 'Interests',
    items: [
      'Artificial intelligence',
      'Cybersecurity',
      'Software engineering',
      'Entrepreneurship',
      'Digital health',
      'Football',
      'Reading and personal development',
    ],
  },
  closing:
    'Always ambitious, eager to learn, collaborate, build impactful projects and explore new opportunities worldwide.',
  infoColumns: [
    {
      id: 'location',
      label: 'Location',
      value: `${siteConfig.location.city}, ${siteConfig.location.country.en}`,
    },
    {
      id: 'languages',
      label: 'Languages',
      value: 'French (fluent) · English (fluent) · Russian (fluent)',
    },
    {
      id: 'availability',
      label: 'Availability',
      value: 'Open to professional opportunities, in Benin and internationally',
    },
  ],
} satisfies AboutContent;
