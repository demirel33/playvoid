import { MoodType } from './types';

export const COLORS = {
  bg: '#080810',
  bg2: '#0e0e1a',
  bg3: '#14141f',
  cardBg: 'rgba(18, 18, 32, 0.88)',
  border: 'rgba(255, 255, 255, 0.09)',
  accent: '#7c6cfc',
  accent2: '#a78bfa',
  accent3: '#06d6a0',
  text: '#f0eeff',
  text2: '#9d99bb',
  text3: '#686387',
  partyPink: '#E91E8C',
  partyAmber: '#F59E0B',
  chillBlue: '#60a5fa',
} as const;

export const DEPTH_META: Record<
  1 | 2 | 3 | 4 | 5,
  { name: string; badge: string; color: string; bg: string }
> = {
  1: {
    name: 'Surface',
    badge: '✨ Familiar Pick',
    color: '#c4b5fd',
    bg: 'rgba(124, 108, 252, 0.24)',
  },
  2: {
    name: 'Twilight',
    badge: '🌒 Twilight Find',
    color: '#a78bfa',
    bg: 'rgba(167, 139, 250, 0.24)',
  },
  3: {
    name: 'Rare Zone',
    badge: '💜 Rare Find',
    color: '#c084fc',
    bg: 'rgba(192, 132, 252, 0.24)',
  },
  4: {
    name: 'Deep Void',
    badge: '🌑 Deep Void',
    color: '#34f5c5',
    bg: 'rgba(6, 214, 160, 0.22)',
  },
  5: {
    name: 'The Abyss',
    badge: '🕳️ The Abyss',
    color: '#06d6a0',
    bg: 'rgba(6, 214, 160, 0.28)',
  },
};

export const MOOD_META: Record<
  MoodType,
  { label: string; primaryGlow: string; secondaryGlow: string; pillColor: string }
> = {
  mix: {
    label: '✨ Mix Mode',
    primaryGlow: 'rgba(124, 108, 252, 0.34)',
    secondaryGlow: 'rgba(6, 214, 160, 0.22)',
    pillColor: '#a78bfa',
  },
  chill: {
    label: '🌙 Slow Mode',
    primaryGlow: 'rgba(59, 139, 212, 0.36)',
    secondaryGlow: 'rgba(124, 108, 252, 0.26)',
    pillColor: '#60a5fa',
  },
  party: {
    label: '🔥 Party Mode',
    primaryGlow: 'rgba(233, 30, 140, 0.38)',
    secondaryGlow: 'rgba(245, 158, 11, 0.30)',
    pillColor: '#ff5eb8',
  },
  indie: {
    label: '🎸 Indie Mode',
    primaryGlow: 'rgba(6, 214, 160, 0.30)',
    secondaryGlow: 'rgba(124, 108, 252, 0.28)',
    pillColor: '#06d6a0',
  },
  lofi: {
    label: '🎧 Lo-Fi Mode',
    primaryGlow: 'rgba(167, 139, 250, 0.34)',
    secondaryGlow: 'rgba(96, 165, 250, 0.22)',
    pillColor: '#c4b5fd',
  },
};

export const COUNTRY_ROULETTE = [
  '🇺🇸 USA',
  '🇹🇷 Türkiye',
  '🇰🇷 South Korea',
  '🇫🇷 France',
  '🇧🇷 Brazil',
  '🇩🇪 Germany',
  '🇪🇸 Spain',
  '🇮🇹 Italy',
  '🇲🇽 Mexico',
  '🇮🇳 India',
  '🇯🇵 Japan',
];
