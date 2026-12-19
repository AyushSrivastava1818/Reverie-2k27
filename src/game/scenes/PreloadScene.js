import Phaser from 'phaser';
import { eventBus } from '../EventBus';
import {
  PLAYER_SKINS,
  SCENE_BG_MAP,
  SCENE_THEME_MAP,
  peekPendingStartZone,
  consumePendingStartZone
} from '../assets';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene');
  }

  preload() {
    // Load the 5 playable character skins (~4 KB total)
    PLAYER_SKINS.forEach((s) => {
      this.load.spritesheet(s, `/assets/sprites/${s}.png`, {
        frameWidth: 48,
        frameHeight: 48
      });
    });

    // Big 24x24 Coin Spritesheet
    this.load.spritesheet('coin', '/assets/sprites/coin.png', {
      frameWidth: 24,
      frameHeight: 24
    });

    // Environmental Props & Kiosks
    this.load.image('qblock', '/assets/sprites/qblock.png');
    this.load.image('arcade_cabinet', '/assets/sprites/arcade_cabinet.png');
    this.load.image('mascot_npc', '/assets/sprites/mascot_npc.png');
    this.load.image('flag', '/assets/sprites/flag.png');
    this.load.image('mushroom_purple', '/assets/sprites/mushroom_purple.png');
    this.load.image('speaker_stack', '/assets/sprites/speaker_stack.png');
    this.load.image('cloud_pixel', '/assets/sprites/cloud_pixel.png');
    this.load.image('iiit_building', '/assets/sprites/iiit_building.png');
    this.load.image('arcade_entrance', '/assets/sprites/arcade_entrance.png');

    // Colored Warp Pipes (76x100)
    ['green', 'pink', 'purple', 'yellow', 'cyan', 'white'].forEach((col) => {
      this.load.image(`pipe_${col}`, `/assets/sprites/pipe_${col}.png`);
    });

    // 48x48 Platform blocks
    this.load.image('block_grass', '/assets/sprites/block_grass.png');
    this.load.image('block_tech', '/assets/sprites/block_tech.png');
    this.load.image('block_stage', '/assets/sprites/block_stage.png');
    this.load.image('mushroom_platform', '/assets/sprites/mushroom_platform.png');
    this.load.image('qblock_empty', '/assets/sprites/qblock_empty.png');
    this.load.image('festival_arch', '/assets/sprites/festival_arch.png');

    // Branding Logos for In-Game Banners & Gateways
    this.load.image('reverie_logo', '/assets/branding/reverie_logo.png');

    // Only load the initial target kingdom background upfront for rapid game boot;
    // other kingdom backdrops are warmed in idle time & verified on scene preload.
    const pendingZone = peekPendingStartZone();
    const initialTheme = (pendingZone && SCENE_THEME_MAP[pendingZone]) || 'grass';
    const initialBg = SCENE_BG_MAP[initialTheme] || SCENE_BG_MAP.grass;
    this.load.image(initialBg.key, initialBg.url);
    this.load.image('bg_stars', '/assets/backgrounds/bg_stars.png');

    this.load.on('progress', (val) => {
      eventBus.emit('game-load-progress', Math.round(val * 100));
    });

    this.load.on('complete', () => {
      eventBus.emit('game-load-complete');
    });
  }

  create() {
    const target = consumePendingStartZone();
    const validTarget = target && SCENE_THEME_MAP[target] ? target : 'StartingKingdomScene';
    this.scene.start(validTarget);
  }
}
