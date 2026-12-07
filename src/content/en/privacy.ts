import { siteConfig } from '@/config/site';
import type { PrivacyContent } from '../types';

export const privacyContent = {
  eyebrow: 'Personal data',
  title: 'Privacy policy',
  description:
    'Clear and transparent information about how the contact form works and how data is handled on this portfolio.',
  backLink: 'Back to Contact section',
  sections: [
    {
      id: 'collected-data',
      title: 'Data submitted through the contact form',
      paragraphs: [
        'When you submit a message through the contact form, only the details you explicitly enter are transmitted:',
      ],
      items: [
        'Full name',
        'Email address (used solely to reply to your inquiry)',
        'Subject of your inquiry',
        'Message content',
      ],
    },
    {
      id: 'service-provider',
      title: 'Delivery service provider',
      paragraphs: [
        `The form relies on the third-party service EmailJS to deliver your message directly to the site owner’s email address (${siteConfig.contact.email}), without an intermediate application server or portfolio database.`,
        'When EmailJS environment variables are not configured, no form data is collected or sent and a direct email link is shown instead.',
      ],
    },
    {
      id: 'purpose-and-retention',
      title: 'Purpose and deletion requests',
      paragraphs: [
        'Submitted details are used exclusively to read and respond to your professional or academic inquiry. They are never sold or shared for advertising purposes.',
        `You may request deletion of your email correspondence at any time by writing to ${siteConfig.contact.email}.`,
      ],
    },
    {
      id: 'local-storage',
      title: 'Browser local storage',
      paragraphs: [
        'This website does not use advertising trackers. Only strictly functional technical entries may be saved in your browser’s localStorage:',
      ],
      items: [
        'Theme preference (dark, light or system)',
        'Language preference (French or English)',
        'Timestamp of the last form submission (30-second anti-spam cooldown)',
      ],
    },
  ],
} satisfies PrivacyContent;
