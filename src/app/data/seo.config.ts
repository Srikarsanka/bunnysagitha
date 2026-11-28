// =============================================================================
// Centralized SEO & Structured Data Configuration
// Update values marked with TODO before production launch, and mirror static
// head values in src/index.html (noted with comments) for social crawlers.
// =============================================================================

export interface SeoConfig {
  name: string;
  alternateNames: readonly string[];
  initials: string;
  role: string;
  city: string;
  country: string;
  specialty: string;
  knowsAbout: readonly string[];
  siteUrl: string;
  title: string;
  description: string;
  instagramUrl: string;
  twitterHandle: string;
  twitterUrl: string;
  youtubeHandle: string;
  youtubeUrl: string;
  sameAs: readonly string[];
  email: string;
  /** TODO: replace with exported PNG at src/assets/og-image.png. */
  ogImagePath: string;
  ogImageUrl: string;
  ogImageAlt: string;
  ogLocale: string;
}

const SITE_URL = 'https://www.bunnysangitha.in';
const OG_IMAGE_PATH = '/assets/og-image.png';

export const SEO_CONFIG: SeoConfig = {
  name: 'Bunny Sangitha',
  alternateNames: ['BunnySangitha', 'BunnyS', 'Bunny Sangeetha', 'Bunny Sangeeta'],
  initials: 'BS',
  role: 'Video Editor & 3D Animator',
  city: 'Hyderabad',
  country: 'IN',
  specialty: 'video editing, 3D animation, trailer cuts, promo cuts, color grading, and 3D modeling',
  knowsAbout: [
    'Video Editing',
    '3D Animation',
    '3D Modeling',
    'Color Grading',
    'Trailer Cuts',
    'Promo Cuts',
  ],
  siteUrl: `${SITE_URL}/`,
  title: 'Bunny Sangitha | Official Video Editor Portfolio',
  description:
    'Explore the official portfolio of Bunny Sangitha (BunnySangitha), a professional video editor and 3D animator showcasing trailer cuts, promos, and edits.',
  instagramUrl: 'https://www.instagram.com/bunny_sangitha/',
  twitterHandle: '@bunnysangitha',
  twitterUrl: 'https://x.com/bunnysangitha',
  youtubeHandle: '@bunnysangitha',
  youtubeUrl: 'https://www.youtube.com/@bunnysangitha',
  sameAs: [
    'https://www.instagram.com/bunny_sangitha/',
    'https://x.com/bunnysangitha',
    'https://www.youtube.com/@bunnysangitha',
  ],
  email: 'bunnysangitha2424@gmail.com',
  ogImagePath: OG_IMAGE_PATH,
  ogImageUrl: `${SITE_URL}${OG_IMAGE_PATH}`,
  ogImageAlt: 'Bunny Sangitha (BunnySangitha) — Official Video Editor Portfolio',
  ogLocale: 'en_US',
};
