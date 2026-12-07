/// <reference types="vite/client" />

declare module 'virtual:cv-availability' {
  export interface CvAvailability {
    readonly fr: boolean;
    readonly en: boolean;
  }

  export const cvAvailability: CvAvailability;
}
