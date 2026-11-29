// =============================================================================
// Contact & Footer Content Configuration
// Replace placeholder values marked with TODO when final copy is ready.
// =============================================================================

import { SOCIAL_LINKS, SocialLinkItem } from './site.config';

export type ContactVariant = 'light' | 'red';

export interface ContactData {
  eyebrow: string;
  /** 'light' uses white canvas with red highlights; 'red' switches the band to #C81E1E. */
  variant: ContactVariant;
  /** Split into short editorial lines for masked reveal and zero 360px overflow. */
  statementLines: readonly string[];
  /** Zero-based line index highlighted in accent red (light variant). */
  highlightLineIndex?: number;
  email: string;
  socialLinks: readonly SocialLinkItem[];
  location: string;
  availability: string;
  /** Optional CV/resume URL; link renders only when non-empty. */
  resumeUrl?: string;
  copyrightName: string;
  creatorEmail: string;
}

export const CONTACT_DATA: ContactData = {
  eyebrow: '(04) Contact',
  variant: 'light',
  statementLines: ["Let's make", 'something worth', 'watching.'],
  highlightLineIndex: 2,
  // TODO: replace with real content.
  email: 'bunnysangitha2424@gmail.com',
  socialLinks: SOCIAL_LINKS,
  location: 'Hyderabad, IN',
  // TODO: replace with real content.
  availability: 'Open for freelance and collaborations',
  // TODO: replace with real content (add CV URL to render Download CV link).
  resumeUrl: '',
  copyrightName: 'BunnySangitha',
  creatorEmail: 'sankasrikar@gmail.com',
};
