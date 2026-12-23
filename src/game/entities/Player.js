import Phaser from 'phaser';
import { soundEngine } from '../systems/SoundEngine';
import { eventBus } from '../EventBus';

let activePlayerSkin = null;

eventBus.on('change-skin', (skinKey) => {
  if (skinKey) activePlayerSkin = skinKey;
});

function readSavedSkin() {
  try {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem('reverie_skin');
      if (stored) return stored;
    }
  } catch {}
  if (activePlayerSkin) return activePlayerSkin;
  return 'player_mario';
}

export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    const savedSkin = readSavedSkin();
    super(scene, x, y, savedSkin, 0);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    // Scale up player for bigger, bolder, distinct hero presence
    this.setScale(1.25);

    // Collision box for 48x48 sprite scaled up to 1.25x
    this.setSize(24, 38);
    this.setOffset(12, 10);
    this.setCollideWorldBounds(true);
    this.setBounce(0);

    // Platforming movement parameters - Smooth Mario acceleration & soaring super-jump!
    this.walkSpeed = 295;
    this.jumpSpeed = -700; // Big, airy, satisfying Mario super-jump!
    this.groundAccel = 1950;
    this.turnAccel = 3000;
    this.groundDecel = 2200;
    this.airAccel = 1500;
    this.airDecel = 650;
    this.isEnteringPipe = false;
    this.facing = 'right';
    this.currentSkin = savedSkin;
    activePlayerSkin = savedSkin;

    // Jump feel improvements (Time-based Coyote time + Jump buffering in ms)
    this.jumpBufferMs = 0;
    this.coyoteTimeMs = 0;
    this.jumpCutApplied = false;

    // Mobile / External input state
    this.mobileInput = { left: false, right: false, jump: false, interact: false };

    // Register mobile input listener
    this.unbindInput = eventBus.on('mobile-input', (input) => {
      this.mobileInput = { ...this.mobileInput, ...input };
    });

    // Clear stuck touch inputs when game pauses
    this.unbindPause = eventBus.on('game-paused', (paused) => {
      if (paused) {
        this.mobileInput = { left: false, right: false, jump: false, interact: false };
      }
    });

    // Register skin change listener
    this.unbindSkin = eventBus.on('change-skin', (skinKey) => {
      this.setSkin(skinKey);
    });

    this.createAnimations(scene, this.currentSkin);
  }

  setSkin(skinKey) {
    this.currentSkin = skinKey;
    activePlayerSkin = skinKey;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('reverie_skin', skinKey);
      }
    } catch {}
    this.setTexture(skinKey);
    this.createAnimations(this.scene, skinKey);
    this.anims.play(`${skinKey}-idle`, true);
    soundEngine.playFanfare();
  }

  createAnimations(scene, skinKey) {
    if (!scene.anims.exists(`${skinKey}-idle`)) {
      scene.anims.create({
        key: `${skinKey}-idle`,
        frames: [{ key: skinKey, frame: 0 }],
        frameRate: 1
      });
    }

    if (!scene.anims.exists(`${skinKey}-walk`)) {
      scene.anims.create({
        key: `${skinKey}-walk`,
        frames: [
          { key: skinKey, frame: 1 },
          { key: skinKey, frame: 2 },
          { key: skinKey, frame: 3 },
          { key: skinKey, frame: 2 }
        ],
        frameRate: 10,
        repeat: -1
      });
    }

    if (!scene.anims.exists(`${skinKey}-jump`)) {
      scene.anims.create({
        key: `${skinKey}-jump`,
        frames: [{ key: skinKey, frame: 4 }],
        frameRate: 1
      });
    }

    if (!scene.anims.exists(`${skinKey}-pipe`)) {
      scene.anims.create({
        key: `${skinKey}-pipe`,
        frames: [{ key: skinKey, frame: 5 }],
        frameRate: 1
      });
    }
  }

  update(cursors, keys, delta = 16.67) {
    if (this.isEnteringPipe || !this.body) {
      return;
    }

    const dtMs = Math.min(delta, 50);
    const dt = dtMs / 1000;
    const onGround = this.body.blocked.down || this.body.touching.down;

    // Time-based Coyote time tracking (130ms, identical across 60Hz/120Hz/144Hz)
    if (onGround) {
      this.coyoteTimeMs = 130;
      this.jumpCutApplied = false;
    } else if (this.coyoteTimeMs > 0) {
      this.coyoteTimeMs = Math.max(0, this.coyoteTimeMs - dtMs);
    }

    // Input checking (Keyboard + On-screen mobile controls)
    const moveLeft = (cursors && (cursors.left.isDown || keys.A.isDown)) || this.mobileInput.left;
    const moveRight = (cursors && (cursors.right.isDown || keys.D.isDown)) || this.mobileInput.right;
    const jumpPressed = (cursors && (cursors.up.isDown || keys.W.isDown || keys.SPACE.isDown)) || this.mobileInput.jump;

    // Smooth Mario-style horizontal acceleration, turnaround boost & friction
    let vx = this.body.velocity.x;
    if (moveLeft && !moveRight) {
      const accel = onGround ? (vx > 0 ? this.turnAccel : this.groundAccel) : this.airAccel;
      vx = Math.max(-this.walkSpeed, vx - accel * dt);
      this.setFlipX(true);
      this.facing = 'left';
      if (onGround) {
        this.anims.play(`${this.currentSkin}-walk`, true);
      }
    } else if (moveRight && !moveLeft) {
      const accel = onGround ? (vx < 0 ? this.turnAccel : this.groundAccel) : this.airAccel;
      vx = Math.min(this.walkSpeed, vx + accel * dt);
      this.setFlipX(false);
      this.facing = 'right';
      if (onGround) {
        this.anims.play(`${this.currentSkin}-walk`, true);
      }
    } else {
      const decel = onGround ? this.groundDecel : this.airDecel;
      if (vx > 0) {
        vx = Math.max(0, vx - decel * dt);
      } else if (vx < 0) {
        vx = Math.min(0, vx + decel * dt);
      }
      if (onGround) {
        if (Math.abs(vx) > 20) {
          this.anims.play(`${this.currentSkin}-walk`, true);
        } else {
          this.anims.play(`${this.currentSkin}-idle`, true);
        }
      }
    }
    this.setVelocityX(vx);

    // Time-based Jump Buffering (150ms) & Variable Jump
    if (jumpPressed) {
      this.jumpBufferMs = 150;
    } else if (this.jumpBufferMs > 0) {
      this.jumpBufferMs = Math.max(0, this.jumpBufferMs - dtMs);
    }

    if (this.jumpBufferMs > 0 && this.coyoteTimeMs > 0) {
      this.setVelocityY(this.jumpSpeed);
      this.jumpBufferMs = 0;
      this.coyoteTimeMs = 0;
      this.jumpCutApplied = false;
      soundEngine.playJump();
      this.anims.play(`${this.currentSkin}-jump`, true);
    }

    // Cut jump height once when button is released early (consistent across 60Hz/90Hz/120Hz)
    if (!jumpPressed && !this.jumpCutApplied && this.body.velocity.y < -220) {
      this.setVelocityY(this.body.velocity.y * 0.58);
      this.jumpCutApplied = true;
    }

    // Air animation
    if (!onGround) {
      this.anims.play(`${this.currentSkin}-jump`, true);
    }
  }

  enterPipe(pipe, onComplete) {
    if (this.isEnteringPipe) return;
    this.isEnteringPipe = true;
    this.setVelocity(0, 0);
    this.body.setAllowGravity(false);
    this.anims.play(`${this.currentSkin}-pipe`, true);

    soundEngine.playPipe();

    this.x = pipe.x;

    this.scene.tweens.add({
      targets: this,
      y: pipe.y + 30,
      alpha: 0,
      duration: 500,
      ease: 'Quad.easeInOut',
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });
  }

  exitPipe(pipeX, pipeY, onComplete) {
    this.isEnteringPipe = true;
    this.setPosition(pipeX, pipeY + 30);
    this.setAlpha(0);
    this.body.setAllowGravity(false);
    this.anims.play(`${this.currentSkin}-pipe`, true);

    soundEngine.playPipe();

    this.scene.tweens.add({
      targets: this,
      y: pipeY - 32,
      alpha: 1,
      duration: 500,
      ease: 'Quad.easeOut',
      onComplete: () => {
        this.isEnteringPipe = false;
        this.body.setAllowGravity(true);
        this.anims.play(`${this.currentSkin}-idle`, true);
        if (onComplete) onComplete();
      }
    });
  }

  destroy(fromScene) {
    if (this.unbindInput) { this.unbindInput(); this.unbindInput = null; }
    if (this.unbindPause) { this.unbindPause(); this.unbindPause = null; }
    if (this.unbindSkin) { this.unbindSkin(); this.unbindSkin = null; }
    super.destroy(fromScene);
  }
}
