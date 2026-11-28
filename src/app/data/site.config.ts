// =============================================================================
// Centralized Site Content Configuration
// Keep all editable copy, navigation links, media placeholders, and social
// URLs here so sections remain decoupled from hardcoded content.
// =============================================================================

export interface NavLinkItem {
  label: string;
  targetId: string;
}

export interface SocialLinkItem {
  platform: string;
  handle: string;
  url: string;
}

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    platform: 'Instagram',
    handle: '@bunny_sangitha',
    url: 'https://www.instagram.com/bunny_sangitha/',
  },
  {
    platform: 'Twitter',
    handle: '@bunnysangitha',
    url: 'https://x.com/bunnysangitha',
  },
  {
    platform: 'YouTube',
    handle: '@bunnysangitha',
    url: 'https://www.youtube.com/@bunnysangitha',
  },
];

export interface SiteConfig {
  wordmark: string;
  editorName: string;
  /** Reference Hero background portrait photo URL. */
  heroPhotoUrl: string;
  /** Reference Hero tags rendered above the title. */
  heroTags: readonly string[];
  role: string;
  /** TODO: replace with real production house name. */
  productionHouse: string;
  /** Social profile links shared across About and Contact sections. */
  socials: readonly SocialLinkItem[];
  navLinks: readonly NavLinkItem[];
}

export const SITE_CONFIG: SiteConfig = {
  wordmark: 'BunnySangitha',
  editorName: 'BunnySangitha',
  heroPhotoUrl:
    'https://res.cloudinary.com/djha4r2ys/image/upload/v1795581298/3967de23-c3f9-4e74-9ec1-b26f155ca085.png',
  heroTags: ['3D Animations', 'Video Editing'],
  role: 'Video Editor',
  productionHouse: '[Production House]', // TODO: replace with real production house name
  socials: SOCIAL_LINKS,
  navLinks: [
    { label: 'Work', targetId: 'work' },
    { label: 'About', targetId: 'about' },
    { label: 'Contact', targetId: 'contact' },
  ],
};
