import { BaseKingdomScene } from './BaseKingdomScene';
import { achievementSystem } from '../systems/AchievementSystem';

export class SecretBonusRoomScene extends BaseKingdomScene {
  constructor() {
    super('SecretBonusRoomScene');
    this.worldWidth = 1600;
  }

  preload() {
    this.ensureBackgroundLoaded('flagship');
  }

  create() {
    // Secret Vault uses 'flagship' arcade theme with golden ambient lighting
    this.createBaseWorld('flagship', 'SECRET BONUS VAULT');

    // Unlock secret finder quest!
    achievementSystem.recordSecret();

    // Grand banner
    const bannerX = 500;
    const bannerY = 110;
    const bannerBg = this.add.rectangle(bannerX, bannerY, 520, 64, 0x1e1035, 0.95);
    bannerBg.setStrokeStyle(2.5, 0xfbbf24);
    bannerBg.setDepth(-2);

    this.add.text(bannerX, bannerY - 10, '★ SECRET CREATOR VAULT ★', {
      fontFamily: '"Oxanium", sans-serif',
      fontSize: '20px',
      color: '#fbbf24',
      fontStyle: '800'
    }).setOrigin(0.5).setDepth(-1);

    this.add.text(bannerX, bannerY + 16, 'YOU DISCOVERED THE PIXELVERSE HIDDEN EASTER EGG!', {
      fontFamily: '"Rajdhani", sans-serif',
      fontSize: '13px',
      color: '#f8fafc',
      fontStyle: '600'
    }).setOrigin(0.5).setDepth(-1);

    // Creator Bot NPC
    this.addNPC(
      220,
      this.groundY,
      'CREATOR BOT',
      'Greetings secret hunter! You unlocked the SECRET FINDER achievement & the cosmic REVERIE Special Edition armor skin! Collect all coins in the vault!'
    );

    // Central Golden Trophy Monument (drawn with crisp Phaser graphics + emblem)
    const trophyX = 500;
    const trophyBaseY = this.groundY;
    const ped = this.add.graphics();
    ped.setDepth(-1);
    // Stone & gold pedestal
    ped.fillStyle(0x1e1035, 1);
    ped.fillRect(trophyX - 36, trophyBaseY - 26, 72, 26);
    ped.lineStyle(2, 0xfbbf24, 1);
    ped.strokeRect(trophyX - 36, trophyBaseY - 26, 72, 26);
    ped.fillStyle(0xfbbf24, 0.9);
    ped.fillRect(trophyX - 28, trophyBaseY - 32, 56, 6);

    // Golden pixel-art chalice/trophy container
    const trophy = this.add.container(trophyX, trophyBaseY - 62);
    trophy.setDepth(0);
    const cup = this.add.graphics();
    // Cup handles
    cup.lineStyle(4, 0xf59e0b, 1);
    cup.strokeRoundedRect(-24, -18, 12, 18, 4);
    cup.strokeRoundedRect(12, -18, 12, 18, 4);
    // Cup body
    cup.fillStyle(0xfbbf24, 1);
    cup.fillRoundedRect(-16, -22, 32, 26, { tl: 2, tr: 2, bl: 12, br: 12 });
    cup.fillStyle(0xfef08a, 0.85);
    cup.fillRect(-10, -18, 6, 16);
    // Stem & base
    cup.fillStyle(0xd97706, 1);
    cup.fillRect(-4, 4, 8, 12);
    cup.fillStyle(0xfbbf24, 1);
    cup.fillRect(-14, 16, 28, 6);
    // Emblem star on cup
    const star = this.add.text(0, -10, '★', {
      fontFamily: 'Oxanium, sans-serif',
      fontSize: '16px',
      color: '#78350f',
      fontStyle: 'bold'
    }).setOrigin(0.5);
    trophy.add([cup, star]);

    // Soft golden aura behind trophy
    const aura = this.add.circle(trophyX, trophyBaseY - 64, 34, 0xfbbf24, 0.18).setDepth(-1);
    this.tweens.add({
      targets: aura,
      scale: 1.25,
      alpha: 0.35,
      duration: 1100,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    this.tweens.add({
      targets: trophy,
      y: trophyBaseY - 72,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Elevated Golden Tiered Platforms
    this.createElevatedPlatform(380, 420, 5, 'tech');
    this.createElevatedPlatform(660, 340, 5, 'culture');
    this.createElevatedPlatform(940, 420, 5, 'tech');

    // Bouncy Mushroom
    this.addMushroomPlatform(280, this.groundY);
    this.addMushroomPlatform(1120, this.groundY);

    // Rich clusters of REVERIE Gold Coins!
    this.addCoinsInRow(390, 360, 5, 40);
    this.addCoinsInRow(670, 280, 5, 40);
    this.addCoinsInRow(950, 360, 5, 40);
    this.addCoinsInRow(300, this.groundY - 30, 8, 48);

    // Lucky [?] Blocks packed with coins
    this.addQuestionBlock(480, 240);
    this.addQuestionBlock(520, 240);
    this.addQuestionBlock(760, 180);

    // Return Pipe (Back to Starting Kingdom)
    this.addWarpPipe(1340, this.groundY, {
      color: 'yellow',
      targetScene: 'StartingKingdomScene',
      destinationName: 'STARTING HUB',
      spawnPoint: { x: 3050, y: this.groundY - 60 }
    });
  }
}

