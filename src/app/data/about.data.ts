// =============================================================================
// About Section Content Configuration
// Replace placeholder values marked with TODO when final copy and assets arrive.
// =============================================================================

import { SOCIAL_LINKS, SocialLinkItem } from './site.config';

export interface AboutStatItem {
  value: number;
  suffix?: string;
  label: string;
}

export interface AboutData {
  eyebrow: string;
  statement: string;
  /** Exact substring inside `statement` to highlight in accent red. */
  statementHighlight?: string;
  bio: string;
  portraitUrl: string;
  portraitAlt: string;
  portraitCaption: string;
  role: string;
  services: readonly string[];
  tools: readonly string[];
  experience: string;
  location: string;
  socialLinks: readonly SocialLinkItem[];
  emailLabel: string;
  emailAddress: string;
  /** Optional CV/resume URL; link renders only when defined and non-empty. */
  resumeUrl?: string;
  /** Leave empty to hide the numbers strip automatically. */
  stats: readonly AboutStatItem[];
}

export const ABOUT_DATA: AboutData = {
  eyebrow: '(02) About',
  // TODO: replace with real content.
  statement:
    'I shape raw footage into deliberate stories that hold attention from the first frame to the final cut.',
  statementHighlight: 'first frame to the final cut',
  // TODO: replace with real content.
  bio: 'Working inside a fast-paced production house environment, I collaborate closely with directors and creative teams from assembly through final delivery. Every edit balances rhythm, emotional restraint, and sonic precision so brands and films leave a lasting impression.',
  // TODO: replace with real content.
  portraitUrl: 'https://res.cloudinary.com/djha4r2ys/image/upload/v1795718968/IMG_20261127_001730_r2jv7e.png',
  portraitAlt: 'Editorial portrait placeholder of video editor BunnySangitha',
  portraitCaption: 'Based in Hyderabad, working worldwide',
  role: 'Video Editor',
  services: [
    'Video Editing',
    'Animation',
    'Color Grading',
    '3D Modeling',
  ],
  tools: [
    'Premiere Pro',
    'After Effects',
    'Blender',
  ],
  experience: '1 year',
  location: 'Hyderabad, IN',
  socialLinks: SOCIAL_LINKS,
  emailLabel: 'Email',
  // TODO: replace with real content.
  emailAddress: 'hello@bunnysangitha.com',
  // TODO: replace with real content (add URL string to show Download CV link).
  resumeUrl: '',
  // TODO: replace with real content.
  stats: [
    { value: 120, suffix: '+', label: 'Projects' },
    { value: 1, label: 'Year' },
    { value: 15, label: 'Brands' },
  ],
};
