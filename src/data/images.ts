export interface SiteImage {
  /** File name (without extension) in /image-src → /public/images */
  name: string;
  width: number;
  height: number;
  alt: string;
}

export const HERO_IMAGE: SiteImage = {
  name: 'homemade-vegetarian-tiramisu-hero',
  width: 1280,
  height: 720,
  alt: 'Slice of homemade vegetarian tiramisu dusted with cocoa on a white plate beside an espresso cup',
};

export const STORY_IMAGE: SiteImage = {
  name: 'homemade-tiramisu-cocoa-dusting',
  width: 864,
  height: 1152,
  alt: 'Cocoa powder being dusted over a homemade tiramisu served in a ceramic cup',
};
