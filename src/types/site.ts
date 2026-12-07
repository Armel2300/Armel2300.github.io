export interface LocalizedText {
  fr: string;
  en: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'whatsapp' | 'email' | 'website';
  label: string;
  href: string;
  enabled: boolean;
}

export interface AvailabilityBadgeConfig {
  enabled: boolean;
  label: LocalizedText;
}

export interface DisplayFlags {
  showPhoto: boolean;
  showPhonePublicly: boolean;
  showCvDownload: boolean;
  availabilityBadge: AvailabilityBadgeConfig;
}

export type PaletteName = 'lumiere' | 'nuit' | 'lagon' | 'crepuscule' | 'emeraude';

export interface SiteConfig {
  fullName: string;
  shortName: string;
  palette: PaletteName;
  role: LocalizedText;
  headline: LocalizedText;
  location: {
    city: string;
    country: LocalizedText;
    timezone: string;
  };
  experienceContext: {
    hasRussiaExperience: boolean;
    country: LocalizedText;
  };
  educationContext: {
    isCurrentStudent: boolean;
    field: LocalizedText;
    institution: string;
    city: string;
  };
  contact: {
    email: string;
    whatsappBenin: string;
    whatsappRussia: string;
  };
  githubUsername: string;
  siteUrl: string;
  basePath: string;
  photoPath: string;
  cvPaths: {
    fr: string;
    en: string;
  };
  socials: SocialLink[];
  displayFlags: DisplayFlags;
}
