import type { LocalizedText } from './site';

export interface SeoConfig {
  defaultTitle: LocalizedText;
  titleTemplate: string;
  defaultDescription: LocalizedText;
  ogImages: LocalizedText;
  ogImageDimensions: {
    width: number;
    height: number;
  };
  locales: {
    fr: string;
    en: string;
  };
  keywords: {
    fr: string[];
    en: string[];
  };
}
