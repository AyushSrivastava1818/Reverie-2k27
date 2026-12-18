import Phaser from 'phaser';
import { soundEngine } from '../systems/SoundEngine';
import { eventBus } from '../EventBus';
import { TEXT_RESOLUTION } from '../assets';

export class NPC extends Phaser.GameObjects.Container {
  constructor(scene, x, y, name, dialogue) {
    super(scene, x, y);

    this.scene = scene;
    this.name = name || 'KOTA BOT';
    this.dialogue = dialogue || 'Greetings Explorer! Press [E] or tap me to talk with your AI Guide!';

    // Robot Mascot sprite
    this.npcSprite = scene.add.image(0, 0, 'mascot_npc');
    this.npcSprite.setOrigin(0.5, 1);
    this.npcSprite.setInteractive({ useHandCursor: true });
    this.npcSprite.on('pointerdown', () => this.interact());
    this.add(this.npcSprite);

    // Floating name tag
    this.tagBg = scene.add.rectangle(0, -38, 96, 18, 0x1e1b4b, 0.9);
    this.tagBg.setStrokeStyle(1.5, 0x818cf8);
    this.tagText = scene.add.text(0, -38, this.name, {
      fontFamily: 'Oxanium, system-ui, sans-serif',
      fontSize: '10px',
      fontStyle: 'bold',
      color: '#c7d2fe',
      resolution: TEXT_RESOLUTION
    }).setOrigin(0.5);
    this.add([this.tagBg, this.tagText]);

    // Floating Interaction Prompt Badge [E] TALK - Elevated well above sprite
    this.promptContainer = scene.add.container(0, -74);
    this.promptBg = scene.add.rectangle(0, 0, 148, 28, 0xec4899, 0.98);
    this.promptBg.setStrokeStyle(2, 0xffffff);
    this.promptText = scene.add.text(0, 0, 'PRESS [E] TO TALK', {
      fontFamily: 'Oxanium, system-ui, sans-serif',
      fontSize: '11px',
      fontStyle: 'bold',
      color: '#ffffff',
      resolution: TEXT_RESOLUTION
    }).setOrigin(0.5);
    this.promptContainer.add([this.promptBg, this.promptText]);
    this.promptContainer.setAlpha(0);
    this.add(this.promptContainer);

    // Speech bubble container - auto-sized to fit dialogue cleanly above prompt
    this.bubbleText = scene.add.text(0, 0, this.dialogue, {
      fontFamily: 'system-ui, sans-serif',
      fontSize: '11.5px',
      fontWeight: '600',
      color: '#f8fafc',
      wordWrap: { width: 196 },
      align: 'center',
      lineSpacing: 3,
      resolution: TEXT_RESOLUTION
    }).setOrigin(0.5);

    const boxW = 218;
    const boxH = Math.max(48, Math.ceil(this.bubbleText.height) + 20);

    this.bubbleContainer = scene.add.container(0, -104 - boxH / 2);
    this.bubbleBg = scene.add.rectangle(0, 0, boxW, boxH, 0x0f172a, 0.97);
    this.bubbleBg.setStrokeStyle(1.5, 0x38bdf8);

    // Sleek speech bubble pointer tail pointing down to NPC
    const pointerTail = scene.add.triangle(0, boxH / 2 + 4, -6, 0, 6, 0, 0, 7, 0x0f172a);
    pointerTail.setStrokeStyle(1.5, 0x38bdf8);

    this.bubbleContainer.add([this.bubbleBg, pointerTail, this.bubbleText]);
    this.bubbleContainer.setAlpha(0);
    this.add(this.bubbleContainer);

    // Hover idle animation
    scene.tweens.add({
      targets: this.npcSprite,
      y: -5,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Glowing prompt pulse
    scene.tweens.add({
      targets: this.promptBg,
      scaleX: 1.05,
      scaleY: 1.05,
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Quad.easeInOut'
    });

    scene.add.existing(this);
    this.setDepth(20);
    scene.physics.world.enable(this);
    this.body.setSize(36, 36);
    this.body.setOffset(-18, -36);
    this.body.setImmovable(true);
    this.body.setAllowGravity(false);

    this.isNear = false;
  }

  checkProximity(player) {
    const dist = Phaser.Math.Distance.Between(this.x, this.y - 16, player.x, player.y);
    const wasNear = this.isNear;
    this.isNear = dist < 75;

    if (this.isNear && !wasNear) {
      soundEngine.playBlip();
      eventBus.emit('npc-near', { near: true });
      this.scene.tweens.add({
        targets: [this.bubbleContainer, this.promptContainer],
        alpha: 1,
        duration: 200,
        ease: 'Back.easeOut'
      });
    } else if (!this.isNear && wasNear) {
      eventBus.emit('npc-near', { near: false });
      this.scene.tweens.add({
        targets: [this.bubbleContainer, this.promptContainer],
        alpha: 0,
        duration: 150
      });
    }

    return this.isNear;
  }

  interact() {
    soundEngine.playSelect();
    eventBus.emit('open-kota-dialogue', {
      zone: this.scene.sceneKey,
      sceneName: this.scene.zoneName || this.scene.sceneKey
    });
  }
}
