import type { LocalizedText } from './site';

export interface CertificationBadgeImage {
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
}

export interface CertificationItem {
  id: string;
  category: LocalizedText;
  title: LocalizedText;
  issuer: LocalizedText;
  issueDate: LocalizedText;
  badgeImage?: CertificationBadgeImage;
  badgePlaceholder: LocalizedText;
  credlyUrl?: string;
}
