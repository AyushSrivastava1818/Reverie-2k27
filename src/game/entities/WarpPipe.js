import Phaser from 'phaser';
import { eventBus } from '../EventBus';
import { soundEngine } from '../systems/SoundEngine';
import { TEXT_RESOLUTION } from '../assets';

export class WarpPipe extends Phaser.GameObjects.Container {
  constructor(scene, x, y, options = {}) {
    super(scene, x, y);

    this.scene = scene;
    this.color = options.color || 'green';
    this.targetScene = options.targetScene || 'TechKingdomScene';
    this.destinationName = options.destinationName || 'WARP TUNNEL: TECH REALM';
    this.spawnPoint = options.spawnPoint || { x: 160, y: 440 };
    this.isArcade = !!options.isArcade || this.targetScene === 'arcade';
    this.isHidden = !!options.hidden;

    // 1. Pipe Sprite (76x100) with safe fallback if a color asset isn't preloaded
    const rawKey = `pipe_${this.color}`;
    const spriteKey = scene.textures.exists(rawKey) ? rawKey : 'pipe_yellow';
    this.pipeSprite = scene.add.image(0, 0, spriteKey);
    this.pipeSprite.setOrigin(0.5, 1);
    if (this.isHidden) {
      this.pipeSprite.setAlpha(0.35);
      this.pipeSprite.setTint(0x4d7c5b);
    }
    this.add(this.pipeSprite);

    // 2. Glowing Energy Rim at Pipe Lip
    const rimColor = this.getBorderColor(this.color);
    this.energyRim = scene.add.ellipse(0, -96, 68, 14, rimColor, this.isHidden ? 0.06 : 0.45);
    this.add(this.energyRim);

    // Pulsing energy rim animation (subtle when camouflaged)
    if (!this.isHidden) {
      scene.tweens.add({
        targets: this.energyRim,
        scaleX: 1.15,
        scaleY: 1.25,
        alpha: 0.8,
        duration: 800,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // 3. Floating 16-Bit Arcade Marquee Sign
    const cleanDest = this.destinationName.replace(/^WARP TUNNEL:\s*/i, '');
    const signWidth = Math.max(190, cleanDest.length * 10 + 44);
    this.signContainer = scene.add.container(0, -132);

    // Marquee frame with glowing border
    this.signBg = scene.add.rectangle(0, 0, signWidth, 38, 0x090514, 0.96);
    this.signBg.setStrokeStyle(2.5, rimColor);
    this.signContainer.add(this.signBg);

    // Crisp Portal Header Tag
    const tagLabel = (this.isArcade || this.targetScene === 'hub')
      ? '★ ARCADE PORTAL ★'
      : '★ STAGE PORTAL ★';
    this.signTag = scene.add.text(0, -10, tagLabel, {
      fontFamily: 'Oxanium, system-ui, sans-serif',
      fontSize: '9px',
      fontStyle: 'bold',
      color: '#facc15',
      letterSpacing: 1,
      resolution: TEXT_RESOLUTION
    }).setOrigin(0.5);
    this.signContainer.add(this.signTag);

    // Destination Name
    this.signText = scene.add.text(0, 6, cleanDest, {
      fontFamily: 'Oxanium, system-ui, sans-serif',
      fontSize: '12px',
      fontStyle: 'bold',
      color: '#ffffff',
      align: 'center',
      resolution: TEXT_RESOLUTION
    }).setOrigin(0.5);
    this.signContainer.add(this.signText);
    if (this.isHidden) {
      this.signContainer.setAlpha(0);
    }

    this.add(this.signContainer);

    // Gentle floating bob for marquee
    scene.tweens.add({
      targets: this.signContainer,
      y: '-=6',
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // 4. Floating Interaction Prompt: [E] or Mobile TAP
    this.promptContainer = scene.add.container(0, -172);
    this.promptBg = scene.add.rectangle(0, 0, 168, 32, 0x10b981, 0.98);
    this.promptBg.setStrokeStyle(2, 0xffffff);
    this.promptText = scene.add.text(0, 0, 'PRESS [E] TO ENTER', {
      fontFamily: 'Oxanium, system-ui, sans-serif',
      fontSize: '11px',
      color: '#ffffff',
      fontStyle: 'bold',
      resolution: TEXT_RESOLUTION
    }).setOrigin(0.5);
    this.promptContainer.add([this.promptBg, this.promptText]);
    this.promptContainer.setAlpha(0);
    this.add(this.promptContainer);

    // Physics body
    scene.add.existing(this);
    scene.physics.world.enable(this);
    this.body.setSize(76, 100);
    this.body.setOffset(-38, -100);
    this.body.setImmovable(true);
    this.body.setAllowGravity(false);

    this.isNear = false;
  }

  getBorderColor(color) {
    switch (color) {
      case 'green': return 0x22c55e;
      case 'pink': return 0xec4899;
      case 'purple': return 0xa855f7;
      case 'yellow': return 0xeab308;
      case 'cyan': return 0x06b6d4;
      case 'white': return 0x38bdf8;
      case 'gold': return 0xfbbf24;
      default: return 0x22c55e;
    }
  }

  checkProximity(player) {
    const dist = Phaser.Math.Distance.Between(this.x, this.y - 45, player.x, player.y);
    const wasNear = this.isNear;
    this.isNear = dist < 95;

    if (this.isNear && !wasNear) {
      if (this.isHidden) {
        this.pipeSprite.clearTint();
        this.scene.tweens.add({
          targets: [this.pipeSprite, this.signContainer],
          alpha: 1,
          duration: 240,
          ease: 'Sine.easeOut'
        });
        this.scene.tweens.add({
          targets: this.energyRim,
          alpha: 0.55,
          duration: 240
        });
      }
      this.scene.tweens.add({
        targets: this.promptContainer,
        alpha: 1,
        y: -178,
        duration: 200,
        ease: 'Back.easeOut'
      });
      eventBus.emit('pipe-near', {
        near: true,
        destination: this.destinationName,
        pipe: this
      });
    } else if (!this.isNear && wasNear) {
      if (this.isHidden) {
        this.pipeSprite.setTint(0x4d7c5b);
        this.scene.tweens.add({
          targets: this.pipeSprite,
          alpha: 0.35,
          duration: 200
        });
        this.scene.tweens.add({
          targets: [this.signContainer, this.energyRim],
          alpha: 0,
          duration: 200
        });
      }
      this.scene.tweens.add({
        targets: this.promptContainer,
        alpha: 0,
        y: -172,
        duration: 150
      });
      eventBus.emit('pipe-near', { near: false });
    }

    return this.isNear;
  }

  activate(player) {
    if (this.scene.isTransitioning) return;
    this.scene.isTransitioning = true;

    // Trigger player duck into pipe
    player.enterPipe(this, () => {
      // If this is the ARCADE or GAMES HUB pipe, restore player above pipe & open modal!
      if (this.isArcade || this.targetScene === 'arcade' || this.targetScene === 'hub') {
        player.isEnteringPipe = false;
        player.setAlpha(1);
        player.setPosition(this.x, this.y - 105);
        player.body.setAllowGravity(true);
        player.body.setVelocity(0, 0);
        player.anims.play(`${player.currentSkin}-idle`, true);
        this.scene.isTransitioning = false;
        soundEngine.playFanfare();
        if (this.targetScene === 'hub') {
          eventBus.emit('open-fast-travel-modal');
        } else {
          eventBus.emit('open-arcade-modal', { stage: 1, view: 'world-map' });
        }
        return;
      }

      // Trigger the spectacular Warp Tunnel Hyperspace Overlay
      eventBus.emit('warp-tunnel-active', {
        active: true,
        destinationName: this.destinationName,
        targetScene: this.targetScene,
        spawnPoint: this.spawnPoint
      });

      // Quick smooth camera fade synchronized with warp overlay
      this.scene.cameras.main.fade(300, 5, 2, 12, false, (cam, progress) => {
        if (progress === 1) {
          this.scene.scene.start(this.targetScene, {
            fromPipe: true,
            spawnPoint: this.spawnPoint
          });
        }
      });
    });
  }
}
