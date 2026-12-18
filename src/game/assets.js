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

export const TEXT_RESOLUTION =
  typeof window !== 'undefined' ? Math.max(2, Math.min(window.devicePixelRatio || 2, 3)) : 2;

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
