export type TemplateVariant =
  | 'depth-dive'
  | 'mystery-reveal'
  | 'global-passport'
  | 'mood-showcase';

export type MoodType = 'mix' | 'chill' | 'party' | 'indie' | 'lofi';

export type EpisodeProps = {
  id: string;
  day: number;
  variant: TemplateVariant;
  durationSec: number;

  // Hook & Narrative copy (English global)
  eyebrow: string;
  hookTop: string;
  hookAccent: string;
  subHook?: string;
  midPrompt: string;
  ctaHeadline: string;
  ctaUrl: string;

  // Track metadata (populated manually or via scripts/fetch-track.mjs)
  trackName: string;
  artistName: string;
  genre: string;
  countryCode: string;
  countryLabel: string;
  depth: 1 | 2 | 3 | 4 | 5;
  mood: MoodType;
  artworkUrl: string; // URL or relative path in public/ (e.g. "tracks/day-01.jpg")
  audioSrc?: string;  // URL or relative path in public/ (e.g. "tracks/day-01.m4a")
  audioStartSec?: number;

  // Optional template extras
  showStatsBanner?: boolean; // Day 3: 30s / ∞ / 0 Algorithms
  pollLeft?: string;         // Day 6: ✅ PASS THE AUX
  pollRight?: string;        // Day 6: ❌ WALK HOME
  showSafeZones?: boolean;   // Debug overlay for TikTok/Reels/Shorts UI margins
}
