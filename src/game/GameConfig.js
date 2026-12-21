import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { PreloadScene } from './scenes/PreloadScene';
import { StartingKingdomScene } from './scenes/StartingKingdomScene';
import { TechKingdomScene } from './scenes/TechKingdomScene';
import { CultureKingdomScene } from './scenes/CultureKingdomScene';
import { FlagshipScene } from './scenes/FlagshipScene';
import { FestivalPlazaScene } from './scenes/FestivalPlazaScene';
import { SecretBonusRoomScene } from './scenes/SecretBonusRoomScene';
import { getSafeGameDpr } from './assets';

export function createGameConfig(parentContainer, initialDpr) {
  const cssWidth = parentContainer?.clientWidth || window.innerWidth;
  const cssHeight = parentContainer?.clientHeight || window.innerHeight;
  const dpr = initialDpr || getSafeGameDpr(cssWidth, cssHeight);

  return {
    type: Phaser.AUTO,
    parent: parentContainer,
    width: Math.max(1, Math.round(cssWidth * dpr)),
    height: Math.max(1, Math.round(cssHeight * dpr)),
    backgroundColor: '#0a0614',
    pixelArt: true,
    roundPixels: true,
    render: {
      pixelArt: true,
      roundPixels: true,
      antialias: false,
      powerPreference: 'high-performance'
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 1200 },
        debug: false
      }
    },
    scale: {
      mode: Phaser.Scale.NONE,
      zoom: 1 / dpr
    },
    scene: [
      BootScene,
      PreloadScene,
      StartingKingdomScene,
      TechKingdomScene,
      CultureKingdomScene,
      FlagshipScene,
      FestivalPlazaScene,
      SecretBonusRoomScene
    ]
  };
}
