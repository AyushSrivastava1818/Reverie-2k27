export const SCENE_BG_MAP = {
  grass: { key: 'bg_starting_master', url: '/assets/backgrounds/bg_starting_master.jpg' },
  tech: { key: 'bg_tech_master', url: '/assets/backgrounds/bg_tech_master.jpg' },
  culture: { key: 'bg_culture_master', url: '/assets/backgrounds/bg_culture_master.jpg' },
  plaza: { key: 'bg_plaza_master', url: '/assets/backgrounds/bg_plaza_master.jpg' },
  flagship: { key: 'bg_tech_master', url: '/assets/backgrounds/bg_tech_master.jpg' }
};

export const SCENE_THEME_MAP = {
  StartingKingdomScene: 'grass',
  TechKingdomScene: 'tech',
  CultureKingdomScene: 'culture',
  FestivalPlazaScene: 'plaza',
  FlagshipScene: 'flagship',
  SecretBonusRoomScene: 'flagship'
};

export const PLAYER_SKINS = [
  'player_mario',
  'player_neon',
  'player_gold',
  'player_synth',
  'player_special'
];

export function getSafeGameDpr(cssWidth, cssHeight) {
  if (typeof window === 'undefined') return 1;
  const isCoarse = window.matchMedia?.('(pointer: coarse)')?.matches || (cssWidth || 0) < 768;
  const maxDpr = isCoarse ? 1.5 : 2;
  const rawDpr = Math.max(1, Math.min(window.devicePixelRatio || 1, maxDpr));
  const area = Math.max(1, (cssWidth || 1) * (cssHeight || 1));
  // Cap backbuffer pixels so mobile GPUs stay locked at 60fps
  const MAX_PIXELS = isCoarse ? 1_400_000 : 2_300_000;
  if (area * rawDpr * rawDpr <= MAX_PIXELS) {
    return rawDpr;
  }
  return Math.max(1, Math.sqrt(MAX_PIXELS / area));
}

let pendingStartZone = null;

export function setPendingStartZone(sceneKey) {
  pendingStartZone = sceneKey || null;
}

export function peekPendingStartZone() {
  return pendingStartZone;
}

export function consumePendingStartZone() {
  const next = pendingStartZone;
  pendingStartZone = null;
  return next;
}
