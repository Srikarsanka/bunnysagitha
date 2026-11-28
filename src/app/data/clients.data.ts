// =============================================================================
// Clients / Trusted By Data
// Text is the default presentation; supply logoUrl only for monochrome marks.
// Leave array empty to hide the entire Clients section automatically.
// =============================================================================

export interface ClientItem {
  id: string;
  name: string;
  /** Optional small monospace sub-caption (e.g. "Commercial, 2025"). */
  caption?: string;
  /** Optional single-color #111111 SVG/PNG logo path. */
  logoUrl?: string;
}

export const CLIENTS_DATA: readonly ClientItem[] = [
  // TODO: replace with real content.
  { id: 'Andhra Cricket Association', name: 'Andhra Cricket Association' },
  // TODO: replaMyce with real content.
  { id: 'redline-records', name: 'Harika & Hassine Creations' },
  // TODO: replace with real content.
  { id: 'monolith-pictures', name: 'Sithara Entertainments' },
  // TODO: replace with real content.
  { id: 'kairo-mobility', name: 'Mythri Movie Makers' },
  // TODO: replace with real content.
  { id: 'parallel-films', name: 'SundDog India' },
  // TODO: replace with real content.
  { id: 'vellum-studio', name: 'HouseFull Digitals' },
  // TODO: replace with real content.
  { id: 'solstice-audio', name: 'ISCL Premier Leaugue' },
  // TODO: replace with real content.
  { id: 'forma-house', name: 'WAPL Premier Leaugue' },
];
