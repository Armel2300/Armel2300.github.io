import type { LocalizedText } from './site';

export interface SeoRouteMeta {
  title: LocalizedText;
  description: LocalizedText;
  path: string;
}

export interface SeoConfig {
  defaultTitle: LocalizedText;
  titleTemplate: string;
  defaultDescription: LocalizedText;
  ogImagePath: string;
  locales: {
    fr: string;
    en: string;
  };
  keywords: {
    fr: string[];
    en: string[];
  };
}
