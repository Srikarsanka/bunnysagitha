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
  { id: 'Andhra Cricket Association', name: 'Andhra Cricket Association' },
  { id: 'redline-records', name: 'Haarika & Hassine Creations' },
  { id: 'monolith-pictures', name: 'Sithara Entertainments' },
  { id: 'kairo-mobility', name: 'Mythri Movie Makers' },
  { id: 'parallel-films', name: 'SundDog India' },
  { id: 'vellum-studio', name: 'HouseFull Digitals' },
  { id: 'solstice-audio', name: 'ISCL Premier League' },
  { id: 'forma-house', name: 'WAPL Premier League' },
];
