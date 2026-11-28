// =============================================================================
// Centralized SEO & Structured Data Configuration
// Update values marked with TODO before production launch, and mirror static
// head values in src/index.html (noted with comments) for social crawlers.
// =============================================================================

export interface SeoConfig {
  name: string;
  initials: string;
  role: string;
  /** TODO: replace with real content. */
  productionHouse: string;
  /** TODO: replace with real content. */
  city: string;
  /** TODO: replace with real content. */
  country: string;
  specialty: string;
  /** TODO: replace with real content (final production domain). */
  siteUrl: string;
  title: string;
  description: string;
  instagramUrl: string;
  twitterHandle: string;
  twitterUrl: string;
  youtubeHandle: string;
  youtubeUrl: string;
  sameAs: readonly string[];
  /** TODO: replace with real content. */
  email: string;
  /** TODO: replace with exported PNG at src/assets/og-image.png. */
  ogImagePath: string;
  ogImageUrl: string;
  ogImageAlt: string;
  ogLocale: string;
}

const SITE_URL = 'https://bunnysangitha.vercel.app'; // TODO: replace with final domain.
const OG_IMAGE_PATH = '/assets/og-image.png'; // TODO: replace with exported file at src/assets/og-image.png.

export const SEO_CONFIG: SeoConfig = {
  name: 'BunnySangitha',
  initials: 'BS',
  role: 'Video Editor',
  productionHouse: '[Production House]', // TODO: replace with real content.
  city: 'Hyderabad',
  country: 'IN',
  specialty: 'video editing, animation, color grading, and 3D modeling',
  siteUrl: `${SITE_URL}/`,
  title: 'BunnySangitha | Video Editor',
  description:
    'BunnySangitha is a video editor in Hyderabad, IN, specializing in video editing, animation, color grading, and 3D modeling for brands and creators.',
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
  email: 'hello@bunnysangitha.com', // TODO: replace with real content.
  ogImagePath: OG_IMAGE_PATH,
  ogImageUrl: `${SITE_URL}${OG_IMAGE_PATH}`,
  ogImageAlt: 'BunnySangitha — Video Editor portfolio preview card',
  ogLocale: 'en_US',
};
