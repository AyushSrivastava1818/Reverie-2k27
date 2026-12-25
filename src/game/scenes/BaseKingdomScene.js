import Phaser from 'phaser';
import { Player } from '../entities/Player';
import { WarpPipe } from '../entities/WarpPipe';
import { EventPortal } from '../entities/EventPortal';
import { Collectible } from '../entities/Collectible';
import { NPC } from '../entities/NPC';
import { eventBus } from '../EventBus';
import { soundEngine } from '../systems/SoundEngine';
import { achievementSystem } from '../systems/AchievementSystem';
import { SCENE_BG_MAP } from '../assets';

export class BaseKingdomScene extends Phaser.Scene {
  constructor(key) {
    super(key);
    this.sceneKey = key;
    this.worldWidth = 3200;
    this.worldHeight = 720;
    this.groundY = 560;
    this.blockSize = 48;
    this.pipes = [];
    this.eventPortals = [];
    this.collectibles = [];
    this.npcs = [];
    this.props = [];
    this.isTransitioning = false;
  }

  init(data) {
    this.spawnData = data || {};
    this.isTransitioning = false;
    this.isGamePaused = false;
    this.pipes = [];
    this.eventPortals = [];
    this.collectibles = [];
    this.npcs = [];
    this.props = [];
    this.clouds = [];
    this.ambientParticles = [];
  }

  ensureBackgroundLoaded(theme = 'grass') {
    const bg = SCENE_BG_MAP[theme] || SCENE_BG_MAP.grass;
    if (bg && !this.textures.exists(bg.key)) {
      this.load.image(bg.key, bg.url);
    }
  }

  createBaseWorld(theme = 'grass', zoneName = 'ZONE') {
    // Set physics world bounds
    this.physics.world.setBounds(0, 0, this.worldWidth, this.worldHeight);

    // Parallax Backgrounds
    this.createParallaxBackgrounds(theme);

    // Platform static group
    this.platforms = this.physics.add.staticGroup();

    // Create ground across world width using chunky 48x48 blocks
    this.createGround(theme);

    // Create Keyboard controls
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({
      W: Phaser.Input.Keyboard.KeyCodes.W,
      A: Phaser.Input.Keyboard.KeyCodes.A,
      S: Phaser.Input.Keyboard.KeyCodes.S,
      D: Phaser.Input.Keyboard.KeyCodes.D,
      E: Phaser.Input.Keyboard.KeyCodes.E,
      ENTER: Phaser.Input.Keyboard.KeyCodes.ENTER,
      SPACE: Phaser.Input.Keyboard.KeyCodes.SPACE
    });

    // Spawn player
    const spawnX = this.spawnData.spawnPoint ? this.spawnData.spawnPoint.x : 140;
    const spawnY = this.spawnData.spawnPoint ? this.spawnData.spawnPoint.y : this.groundY - 60;

    this.player = new Player(this, spawnX, spawnY);
    this.physics.add.collider(this.player, this.platforms);

    // If entering from pipe, play exit animation
    if (this.spawnData.fromPipe) {
      this.player.exitPipe(spawnX, spawnY);
    }

    // Camera setup - Wide, chunky, edge-to-edge
    this.setupCamera();

    // Listen to resize
    this.scale.on('resize', this.handleResize, this);

    // Ensure scene cleanup runs when Phaser shuts down or restarts this scene
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.shutdown, this);

    // Proximity check timer
    this.time.addEvent({
      delay: 100,
      callback: this.checkProximities,
      callbackScope: this,
      loop: true
    });

    // Key E / Enter interaction listener
    this.keys.E.on('down', () => this.handleInteraction());
    this.keys.ENTER.on('down', () => this.handleInteraction());

    // Mobile interact listener
    this.unbindMobileInteract = eventBus.on('mobile-interact', () => {
      this.handleInteraction();
    });

    // Direct scene switch request (from fast travel navigation)
    this.unbindSwitchZone = eventBus.on('switch-zone', (zoneKey) => {
      const targetKey = typeof zoneKey === 'object' && zoneKey !== null ? zoneKey.zoneKey : zoneKey;
      if (targetKey && targetKey !== this.sceneKey && !this.isTransitioning) {
        this.isTransitioning = true;
        this.cameras.main.fade(300, 10, 6, 20, false, (cam, progress) => {
          if (progress === 1) {
            this.scene.start(targetKey, {
              fromPipe: false,
              spawnPoint: { x: 140, y: this.groundY - 60 }
            });
          }
        });
      }
    });

    // Pause / Resume listener when dialogue / modals are open
    this.isGamePaused = false;
    this.unbindGamePaused = eventBus.on('game-paused', (paused) => {
      this.isGamePaused = !!paused;
      if (this.player && this.player.body && paused) {
        this.player.setVelocityX(0);
        if (this.player.anims) this.player.anims.play(`${this.player.currentSkin}-idle`, true);
      }
    });

    // Atmospheric Ambient Glowing Floating Particles
    this.createAmbientEffects(theme);

    // Record zone visited in Quest System
    this.zoneName = zoneName;
    achievementSystem.recordZone(this.sceneKey);

    // Notify React of current zone
    eventBus.emit('zone-entered', {
      zoneKey: this.sceneKey,
      zoneName: zoneName
    });

    // Apply LINEAR filtering only to Text textures after subclass create() finishes
    // so text stays smooth & legible while pixel-art sprites keep crisp NEAREST filtering
    this.time.delayedCall(0, () => {
      if (this.children && this.children.list) {
        this.applyCrispTextFiltering(this.children.list);
      }
    });
  }

  applyCrispTextFiltering(list) {
    if (!list) return;
    for (let i = 0; i < list.length; i++) {
      const child = list[i];
      if (!child) continue;
      if (child.type === 'Text' && child.texture && typeof child.texture.setFilter === 'function') {
        child.texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
      } else if (child.list && Array.isArray(child.list)) {
        this.applyCrispTextFiltering(child.list);
      }
    }
  }

  createAmbientEffects(theme) {
    const particleColors = {
      grass: [0xa855f7, 0xf472b6, 0xfef08a],
      tech: [0x06b6d4, 0x3b82f6, 0x22d3ee],
      culture: [0xec4899, 0xa855f7, 0xf43f5e],
      flagship: [0xfbbf24, 0xf59e0b, 0xa855f7],
      plaza: [0xfbbf24, 0x06b6d4, 0xec4899, 0x10b981]
    };
    const colors = particleColors[theme] || particleColors.grass;

    const isTouchOrNarrow = window.innerWidth < 768 || window.matchMedia?.('(pointer: coarse)')?.matches;
    const particleCount = isTouchOrNarrow ? 12 : 24;
    for (let i = 0; i < particleCount; i++) {
      const px = Phaser.Math.Between(0, this.worldWidth);
      const py = Phaser.Math.Between(100, this.groundY);
      const col = Phaser.Utils.Array.GetRandom(colors);
      const dot = this.add.circle(px, py, Phaser.Math.Between(1.5, 3), col, 0.75);
      dot.setDepth(-2);

      this.ambientParticles.push({
        obj: dot,
        baseX: px,
        baseY: py,
        ampY: Phaser.Math.Between(15, 40),
        ampX: Phaser.Math.Between(10, 24),
        speed: 0.0008 + Math.random() * 0.001,
        phase: Math.random() * Math.PI * 2,
        rotateSpeed: 0
      });
    }

    // Periodic Shooting Stars across the upper atmosphere (reduced rate on mobile to avoid GC stutters)
    this.time.addEvent({
      delay: isTouchOrNarrow ? 9000 : 5500,
      callback: () => {
        if (this.isGamePaused || !this.cameras || !this.cameras.main) return;
        const camX = this.cameras.main.scrollX;
        const startX = camX + Phaser.Math.Between(100, 700);
        const startY = Phaser.Math.Between(30, 110);
        const star = this.add.rectangle(startX, startY, 5, 5, 0xffffff, 1).setDepth(-10);
        const trail = this.add.rectangle(startX - 18, startY - 9, 36, 2, 0x38bdf8, 0.8)
          .setRotation(0.46)
          .setDepth(-10);

        this.tweens.add({
          targets: [star, trail],
          x: '+=240',
          y: '+=120',
          alpha: 0,
          duration: 480,
          ease: 'Cubic.easeOut',
          onComplete: () => {
            star.destroy();
            trail.destroy();
          }
        });
      },
      loop: true
    });
  }

  getCameraMetrics(height, width) {
    const dpr = (this.game && this.game.__gameDpr) || (this.scale && this.scale.zoom ? 1 / this.scale.zoom : 1) || 1;
    const h = (height || this.scale.height || window.innerHeight) / dpr;
    const w = (width || this.scale.width || window.innerWidth) / dpr;
    const isMobile = w < 768;
    const isShortLandscape = h < 500;
    const isTallPortrait = w < h && h > this.worldHeight;

    let cssZoom;
    if (isShortLandscape) {
      cssZoom = Math.min(0.85, Math.max(0.46, h / 500));
    } else if (isTallPortrait) {
      // Handles tall portrait viewports (including phones in "Desktop Site" mode)
      // so the 720px world fills vertically without black voids or horizontal clipping
      cssZoom = Math.min(2.2, Math.max(1.0, h / this.worldHeight));
    } else if (isMobile) {
      cssZoom = Math.min(1.15, Math.max(0.85, h / 580));
    } else {
      cssZoom = Math.min(1.25, Math.max(0.95, h / 560));
    }
    return {
      zoom: cssZoom * dpr,
      followOffsetY: isShortLandscape ? 12 : 65
    };
  }

  setupCamera() {
    const { zoom, followOffsetY } = this.getCameraMetrics(this.scale.height, this.scale.width);

    this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);
    this.cameras.main.setZoom(zoom);
    // Vertical offset anchors player in lower third while fitting short landscape screens
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08, 0, followOffsetY);
    this.cameras.main.fadeIn(400, 10, 6, 20);
  }

  handleResize(gameSize) {
    if (this.cameras && this.cameras.main) {
      const { zoom, followOffsetY } = this.getCameraMetrics(
        gameSize ? gameSize.height : this.scale.height,
        gameSize ? gameSize.width : this.scale.width
      );
      this.cameras.main.setZoom(zoom);
      if (this.cameras.main.followOffset) {
        this.cameras.main.followOffset.y = followOffsetY;
      }
    }
  }

  createParallaxBackgrounds(theme) {
    // -------------------------------------------------------------------------
    // 1. MASTER 16-BIT RETRO PIXEL ART PANORAMIC PARALLAX BACKDROP
    // -------------------------------------------------------------------------
    const masterBgMap = {
      grass: 'bg_starting_master',
      tech: 'bg_tech_master',
      culture: 'bg_culture_master',
      plaza: 'bg_plaza_master',
      flagship: 'bg_tech_master'
    };
    const bgKey = masterBgMap[theme] || 'bg_starting_master';

    // Tile the master artwork horizontally across the world with alternating flipX
    // so non-seamless panoramas meet edge-to-edge without any vertical seam.
    const tileW = 1278; // 2px overlap eliminates hairline gaps
    let tileIdx = 0;
    for (let x = 0; x < this.worldWidth + 1200; x += tileW) {
      const bgImg = this.add.image(x, 0, bgKey);
      bgImg.setOrigin(0, 0);
      bgImg.setDisplaySize(1280, 720);
      if (tileIdx % 2 === 1) {
        bgImg.setFlipX(true);
      }
      bgImg.setScrollFactor(0.22, 0.08);
      bgImg.setDepth(-16);

      if (theme === 'flagship') {
        bgImg.setTint(0xffd166);
      }
      tileIdx++;
    }

    // -------------------------------------------------------------------------
    // 2. THEME-SPECIFIC DYNAMIC ATMOSPHERIC OVERLAYS
    // -------------------------------------------------------------------------
    if (theme === 'tech') {
      // Animated Falling Matrix Code Rain / Data Streams in Sky (batched rectangles)
      for (let i = 0; i < 20; i++) {
        const streamX = Phaser.Math.Between(50, this.worldWidth - 50);
        const col = i % 2 === 0 ? 0x06b6d4 : 0x10b981;
        const len = Phaser.Math.Between(30, 80);
        const stream = this.add.rectangle(streamX, -100, 2.5, len, col, 0.85);
        stream.setOrigin(0.5, 0);
        stream.setDepth(-10);
        stream.setScrollFactor(0.25, 0);

        this.tweens.add({
          targets: stream,
          y: this.groundY + 200,
          duration: Phaser.Math.Between(2000, 4200),
          repeat: -1,
          delay: Phaser.Math.Between(0, 3000)
        });
      }

    } else if (theme === 'culture') {
      // Sweeping Concert Laser Beams across the sky
      const spotlightColors = [0xec4899, 0xa855f7, 0x06b6d4, 0xfacc15];
      for (let i = 0; i < 5; i++) {
        const lx = 350 + i * 550;
        const beam = this.add.graphics();
        beam.setDepth(-14);
        beam.setScrollFactor(0.18, 0);

        const bColor = spotlightColors[i % spotlightColors.length];
        beam.fillGradientStyle(bColor, bColor, 0x000000, 0x000000, 0.45);
        beam.fillTriangle(lx, this.groundY - 60, lx - 60, 20, lx + 60, 20);

        this.tweens.add({
          targets: beam,
          angle: { from: -20, to: 20 },
          duration: 3000 + i * 400,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });
      }

      // Floating Concert Confetti / Glitter (lightweight update-driven)
      for (let c = 0; c < 20; c++) {
        const cx = Phaser.Math.Between(0, this.worldWidth);
        const cy = Phaser.Math.Between(100, this.groundY);
        const col = Phaser.Utils.Array.GetRandom([0xec4899, 0xfacc15, 0x06b6d4, 0xffffff, 0xa855f7]);
        const rect = this.add.rectangle(cx, cy, 4, 3, col, 0.85);
        rect.setDepth(-5);

        this.ambientParticles.push({
          obj: rect,
          baseX: cx,
          baseY: cy,
          ampY: Phaser.Math.Between(18, 40),
          ampX: Phaser.Math.Between(12, 26),
          speed: 0.001 + Math.random() * 0.001,
          phase: Math.random() * Math.PI * 2,
          rotateSpeed: 0.08
        });
      }

    } else if (theme === 'plaza') {
      // Pooled Celebratory Fireworks Launcher (reuses spark rectangles — zero GC allocations & batches cleanly on mobile!)
      const isTouchPlaza = window.innerWidth < 768 || window.matchMedia?.('(pointer: coarse)')?.matches;
      const sparkCount = isTouchPlaza ? 10 : 16;
      const sparkPool = [];
      for (let p = 0; p < sparkCount; p++) {
        const sp = this.add.rectangle(-100, -100, 4, 4, 0xfacc15, 0).setDepth(-12).setVisible(false);
        sparkPool.push(sp);
      }
      const fireworkCols = [0xfacc15, 0xec4899, 0x06b6d4, 0x10b981, 0xf97316, 0xffffff];

      this.time.addEvent({
        delay: isTouchPlaza ? 4200 : 3000,
        callback: () => {
          if (this.isGamePaused || !this.cameras?.main) return;
          const camX = this.cameras.main.scrollX;
          const viewW = this.cameras.main.worldView?.width || 800;
          const fxX = camX + Phaser.Math.Between(80, Math.max(200, viewW - 80));
          const fxY = Phaser.Math.Between(80, 220);
          const chosenCol = Phaser.Utils.Array.GetRandom(fireworkCols);

          for (let p = 0; p < sparkCount; p++) {
            const angle = (p / sparkCount) * Math.PI * 2;
            const spd = Phaser.Math.Between(35, 95);
            const spark = sparkPool[p];
            spark.setPosition(fxX, fxY).setFillStyle(chosenCol, 1).setAlpha(1).setScale(1).setVisible(true);
            this.tweens.add({
              targets: spark,
              x: fxX + Math.cos(angle) * spd,
              y: fxY + Math.sin(angle) * spd + 18,
              alpha: 0,
              scale: 0.25,
              duration: isTouchPlaza ? 650 : 800,
              ease: 'Quad.easeOut',
              onComplete: () => spark.setVisible(false)
            });
          }
        },
        loop: true
      });
    }

    // -------------------------------------------------------------------------
    // 3. Ambient Cosmic Starfield (Single TileSprite draw call)
    // -------------------------------------------------------------------------
    this.add.tileSprite(0, 0, this.worldWidth, this.worldHeight, 'bg_stars')
      .setOrigin(0, 0)
      .setScrollFactor(0.04, 0.04)
      .setDepth(-19)
      .setAlpha(0.65);

    // -------------------------------------------------------------------------
    // 4. Drifting Living Pixel Clouds
    // -------------------------------------------------------------------------
    this.clouds = [];
    const cloudCount = (window.innerWidth < 768 || window.matchMedia?.('(pointer: coarse)')?.matches) ? 5 : 8;
    for (let i = 0; i < cloudCount; i++) {
      const cx = (i * 420) + Phaser.Math.Between(0, 80);
      const cy = Phaser.Math.Between(35, 160);
      const cloud = this.add.image(cx, cy, 'cloud_pixel');
      cloud.setOrigin(0.5, 0.5);
      cloud.setScrollFactor(0.12, 0.12);
      cloud.setDepth(-8);
      cloud.setAlpha(0.7);
      cloud.speed = 0.2 + (i % 3) * 0.12;
      this.clouds.push(cloud);
    }
  }

  createGround(theme) {
    const blockKey = theme === 'tech' ? 'block_tech' : (theme === 'culture' ? 'block_stage' : 'block_grass');

    // Single solid static ground collider spanning the entire world (replaces 73 separate colliders!)
    const groundCollider = this.platforms.create(
      this.worldWidth / 2,
      this.groundY + this.blockSize / 2,
      blockKey
    );
    groundCollider.setDisplaySize(this.worldWidth, this.blockSize);
    groundCollider.setVisible(false);
    groundCollider.refreshBody();

    // Solid dark bedrock backing rectangle + surface & upper bedrock tiles
    const bedrockH = Math.max(80, this.worldHeight - (this.groundY + this.blockSize));
    this.add.rectangle(
      this.worldWidth / 2,
      this.groundY + this.blockSize + bedrockH / 2,
      this.worldWidth,
      bedrockH,
      0x0e0a1f
    ).setDepth(-2);

    // Two TileSprites replace 146 individual ground/bedrock image objects
    this.add.tileSprite(0, this.groundY, this.worldWidth, this.blockSize, blockKey)
      .setOrigin(0, 0);
    this.add.tileSprite(0, this.groundY + this.blockSize, this.worldWidth, this.blockSize, blockKey)
      .setOrigin(0, 0)
      .setTint(0x334155);
  }

  createElevatedPlatform(x, y, widthInBlocks, theme = 'grass') {
    const blockKey = theme === 'tech' ? 'block_tech' : (theme === 'culture' ? 'block_stage' : 'block_grass');
    for (let i = 0; i < widthInBlocks; i++) {
      const block = this.platforms.create(x + i * this.blockSize + this.blockSize / 2, y, blockKey);
      block.setOrigin(0.5, 0.5);
      block.refreshBody();
    }
  }

  addWarpPipe(x, y, options) {
    const pipe = new WarpPipe(this, x, y, options);
    this.pipes.push(pipe);
    this.physics.add.collider(this.player, pipe);
    return pipe;
  }

  addEventPortal(x, y, eventData) {
    const portal = new EventPortal(this, x, y, eventData);
    this.eventPortals.push(portal);
    this.physics.add.collider(this.player, portal);
    return portal;
  }

  addCoin(x, y) {
    const coin = new Collectible(this, x, y);
    this.collectibles.push(coin);
    this.physics.add.overlap(this.player, coin, (player, c) => {
      c.collect();
      achievementSystem.recordCoin();
    });
    return coin;
  }

  addCoinsInRow(startX, y, count, spacing = 44) {
    for (let i = 0; i < count; i++) {
      this.addCoin(startX + i * spacing, y);
    }
  }

  addNPC(x, y, name, dialogue) {
    const npc = new NPC(this, x, y, name, dialogue);
    this.npcs.push(npc);
    this.physics.add.collider(this.player, npc);
    return npc;
  }

  addMushroom(x, y) {
    const mush = this.add.image(x, y, 'mushroom_purple').setOrigin(0.5, 1);
    this.props.push(mush);
    return mush;
  }

  // Mario UniMaker Style Jumpable Mushroom Platform with Cap Collision
  addMushroomPlatform(x, y) {
    const mush = this.add.image(x, y, 'mushroom_platform').setOrigin(0.5, 1);
    mush.setDepth(-1);
    this.props.push(mush);

    // Platform hitbox directly on the rounded mushroom cap
    const capWidth = 84;
    const capHeight = 20;
    const capY = y - 66;

    const capPlatform = this.platforms.create(x, capY);
    capPlatform.setDisplaySize(capWidth, capHeight);
    capPlatform.setVisible(false); // Mushroom sprite shows visual
    capPlatform.refreshBody();

    // Bouncy feel when player lands on mushroom
    this.physics.add.collider(this.player, capPlatform, (player, _plat) => {
      if (player.body.touching.down && (this.keys.W.isDown || this.keys.SPACE.isDown || player.mobileInput.jump)) {
        player.setVelocityY(-660); // Spring jump!
        soundEngine.playJump();
        // Visual squish bounce animation
        this.tweens.add({
          targets: mush,
          scaleY: 0.85,
          scaleX: 1.15,
          yoyo: true,
          duration: 120,
          ease: 'Quad.easeInOut'
        });
      }
    });

    return mush;
  }

  // Interactive Mario [?] Question Mark Block
  addQuestionBlock(x, y) {
    const block = this.platforms.create(x, y, 'qblock');
    block.setOrigin(0.5, 0.5);
    block.refreshBody();
    block.isSpent = false;

    // Detect bumping from below or landing
    this.physics.add.collider(this.player, block, (player, blk) => {
      if (blk.isSpent) return;

      // When player hits block with head (jumping from underneath)
      if (player.body.touching.up && blk.body.touching.down) {
        blk.isSpent = true;
        blk.setTexture('qblock_empty');
        soundEngine.playCoin();
        eventBus.emit('coin-collected');
        achievementSystem.recordCoin();

        // Block bounce animation
        this.tweens.add({
          targets: blk,
          y: y - 10,
          yoyo: true,
          duration: 100,
          ease: 'Quad.easeOut'
        });

        // Spawn popping coin
        const popCoin = this.add.image(x, y - 28, 'coin', 0);
        popCoin.setScale(1.2);
        this.tweens.add({
          targets: popCoin,
          y: y - 70,
          alpha: { from: 1, to: 0 },
          scale: 1.5,
          duration: 450,
          ease: 'Cubic.easeOut',
          onComplete: () => popCoin.destroy()
        });
      }
    });

    return block;
  }

  addFestivalArch(x, y) {
    const arch = this.add.image(x, y, 'festival_arch').setOrigin(0.5, 1);
    arch.setDepth(-2);
    this.props.push(arch);
    return arch;
  }

  addSpeaker(x, y) {
    const spk = this.add.image(x, y, 'speaker_stack').setOrigin(0.5, 1);
    this.props.push(spk);
    return spk;
  }

  checkProximities() {
    if (this.isGamePaused || !this.player || this.player.isEnteringPipe) return;

    this.activePipe = null;
    this.activePortal = null;
    this.activeNPC = null;

    // Check pipes
    for (const pipe of this.pipes) {
      if (pipe.checkProximity(this.player)) {
        this.activePipe = pipe;
      }
    }

    // Check portals
    for (const portal of this.eventPortals) {
      if (portal.checkProximity(this.player)) {
        this.activePortal = portal;
      }
    }

    // Check NPCs
    for (const npc of this.npcs) {
      if (npc.checkProximity(this.player)) {
        this.activeNPC = npc;
      }
    }
  }

  handleInteraction() {
    if (this.isGamePaused) return;
    if (this.activeNPC) {
      this.activeNPC.interact();
    } else if (this.activePipe) {
      this.activePipe.activate(this.player);
    } else if (this.activePortal) {
      this.activePortal.interact();
    }
  }

  update(time, delta = 16.67) {
    if (this.isGamePaused) return;
    if (this.player) {
      this.player.update(this.cursors, this.keys, delta);
    }
    const dtFactor = Math.min(delta, 50) / 16.6667;
    // Frame-rate-independent smooth camera follow (skip redundant setLerp calls)
    if (this.cameras && this.cameras.main) {
      const lerpAlpha = 1 - Math.pow(1 - 0.09, dtFactor);
      if (this._lastLerpAlpha === undefined || Math.abs(lerpAlpha - this._lastLerpAlpha) > 0.004) {
        this._lastLerpAlpha = lerpAlpha;
        this.cameras.main.setLerp(lerpAlpha, lerpAlpha);
      }
    }
    // Drift clouds across sky at framerate-independent speed
    if (this.clouds && this.clouds.length > 0) {
      for (const cloud of this.clouds) {
        cloud.x += cloud.speed * dtFactor;
        if (cloud.x > this.worldWidth + 100) {
          cloud.x = -100;
        }
      }
    }
    // Lightweight ambient orbs & confetti update (no tween allocation overhead)
    if (this.ambientParticles && this.ambientParticles.length > 0) {
      for (const p of this.ambientParticles) {
        const t = time * p.speed + p.phase;
        p.obj.y = p.baseY - Math.sin(t) * p.ampY;
        p.obj.x = p.baseX + Math.cos(t * 0.7) * p.ampX;
        if (p.rotateSpeed) {
          p.obj.angle += p.rotateSpeed * dtFactor;
        } else {
          p.obj.alpha = 0.25 + (Math.sin(t) + 1) * 0.3;
        }
      }
    }
  }

  shutdown() {
    this.scale.off('resize', this.handleResize, this);
    if (this.unbindMobileInteract) { this.unbindMobileInteract(); this.unbindMobileInteract = null; }
    if (this.unbindSwitchZone) { this.unbindSwitchZone(); this.unbindSwitchZone = null; }
    if (this.unbindGamePaused) { this.unbindGamePaused(); this.unbindGamePaused = null; }
    eventBus.emit('pipe-near', { near: false });
    eventBus.emit('event-portal-near', { near: false });
    eventBus.emit('npc-near', { near: false });
    this.ambientParticles = [];
    if (this.player) {
      this.player.destroy();
      this.player = null;
    }
  }
}
