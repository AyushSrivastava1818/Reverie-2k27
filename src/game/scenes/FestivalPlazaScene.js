import { BaseKingdomScene } from './BaseKingdomScene';

export class FestivalPlazaScene extends BaseKingdomScene {
  constructor() {
    super('FestivalPlazaScene');
  }

  preload() {
    this.ensureBackgroundLoaded('plaza');
  }

  create() {
    // 1. Initialize Base World with 'plaza' theme & 3200px width
    this.createBaseWorld('plaza', 'FESTIVAL PLAZA');
    this.fountainDrops = [];
    this.fountainOrigin = null;

    // 2. Grand Sky Banner
    const bannerX = 540;
    const bannerY = 140;
    const banner = this.add.rectangle(bannerX, bannerY, 620, 56, 0x0f0724, 0.95);
    banner.setStrokeStyle(2.5, 0x10b981);
    banner.setDepth(-2);

    this.add.text(bannerX, bannerY - 12, '🏛️ ZONE E: FESTIVAL PLAZA & HONORS PAVILION 🏛️', {
      fontFamily: '"Oxanium", sans-serif',
      fontSize: '16px',
      color: '#34d399',
      fontStyle: 'bold'
    }).setOrigin(0.5).setDepth(-1);

    this.add.text(bannerX, bannerY + 12, 'CENTRAL FOUNTAIN • SPONSORS • ARCHIVES • STATS • HONOR PAVILION', {
      fontFamily: '"Rajdhani", sans-serif',
      fontSize: '13px',
      color: '#a7f3d0',
      fontStyle: '600'
    }).setOrigin(0.5).setDepth(-1);

    // =========================================================================
    // 3. RETURN PIPE (Connects back to Starting Kingdom Hub)
    // =========================================================================
    this.addWarpPipe(140, this.groundY, {
      color: 'yellow',
      targetScene: 'StartingKingdomScene',
      destinationName: 'STARTING HUB',
      spawnPoint: { x: 3040, y: this.groundY - 60 }
    });

    // =========================================================================
    // 4. PLAZA GUIDE KOTA BOT NPC
    // =========================================================================
    this.addNPC(280, this.groundY, 'KOTA BOT', 'Welcome to the Festival Plaza! Inspect kiosks for Festival Stats, Sponsor Perks, Photo Gallery and Box Office!');

    // Decorative golden garden lamp post
    this.createLampPost(380, this.groundY);

    // =========================================================================
    // 5. DESTINATION 1: IMPACT STATISTICS & RECORD ARCHIVES
    // =========================================================================
    const impactData = {
      id: 'plaza-stats',
      title: 'IMPACT STATS',
      category: 'flagship',
      tagline: 'FEB 18–21, 2027 • 18 EVENTS • IIIT KOTA',
      shortDesc: 'Official festival attendance statistics, competition analytics, college reach, and digital web impressions.',
      description: 'Official festival attendance statistics, competition analytics, college reach, and digital web impressions.',
      customModal: 'stats'
    };
    this.addEventPortal(520, this.groundY, impactData);

    // Elevated Garden Terrace 1
    this.createElevatedPlatform(660, 420, 6, 'grass');
    this.addCoinsInRow(680, 360, 5, 46);
    this.createPixelTree(660, 420);
    this.createPixelTree(940, 420);

    // =========================================================================
    // 6. DESTINATION 2: PAST GLIMPSES & BROCHURE ARCHIVES
    // =========================================================================
    const galleryData = {
      id: 'plaza-gallery',
      title: 'PAST GLIMPSES',
      category: 'cultural',
      tagline: 'RETRO PHOTO JOURNEY & OFFICIAL FESTIVAL BROCHURE',
      shortDesc: 'High-voltage concerts, fierce robotics clashes, esports arenas, and campus celebrations from previous REVERIE editions.',
      description: 'High-voltage concerts, fierce robotics clashes, esports arenas, and campus celebrations from previous REVERIE editions.',
      customModal: 'gallery'
    };
    this.addEventPortal(800, 420, galleryData);

    // =========================================================================
    // 7. CENTRAL ILLUMINATED WATER FOUNTAIN (Centerpiece Landmark at x = 1140)
    // =========================================================================
    this.createCentralFountain(1140, this.groundY);

    // Monumental REVERIE 2K27 Stone Archway behind the fountain
    this.createGrandPlazaArch(1140, this.groundY);

    // Interactive High Score Boulevard Leaderboard Kiosk beside fountain
    const leaderboardData = {
      id: 'plaza-leaderboard',
      title: 'HIGH SCORES',
      category: 'flagship',
      tagline: 'HIGH SCORE BOULEVARD • TOP FESTIVAL CHAMPIONS',
      shortDesc: 'Inspect campus rankings, top coin collectors, quest champions and mini-game records.',
      description: 'Inspect campus rankings, top coin collectors, quest champions and mini-game records.',
      customModal: 'leaderboard'
    };
    this.addEventPortal(980, this.groundY, leaderboardData);

    // Decorative Golden Lamp Posts flanking fountain
    this.createLampPost(1300, this.groundY);

    // =========================================================================
    // 8. DESTINATION 3: SPONSORSHIP GALLERY & PERKS MATRIX
    // =========================================================================
    const sponsorData = {
      id: 'plaza-sponsors',
      title: 'SPONSOR GALLERY',
      category: 'technical',
      tagline: 'PAST PARTNERS • SPONSORSHIP TIERS & PERKS',
      shortDesc: 'Explore national partner brands supporting REVERIE 2K27, internship pipelines, and official sponsorship benefits.',
      description: 'Explore national partner brands supporting REVERIE 2K27, internship pipelines, and official sponsorship benefits.',
      customModal: 'sponsors'
    };
    this.addEventPortal(1480, this.groundY, sponsorData);

    // Elevated Garden Terrace 2
    this.createElevatedPlatform(1640, 410, 7, 'grass');
    this.addCoinsInRow(1660, 350, 6, 46);
    this.createPixelTree(1640, 410);
    this.createPixelTree(1960, 410);

    // =========================================================================
    // 9. DESTINATION 4: HONOR PAVILION (Prize Pool & Hall of Fame)
    // =========================================================================
    const honorData = {
      id: 'plaza-honors',
      title: 'HONOR PAVILION',
      category: 'flagship',
      tagline: 'FEB 18–21, 2027 • STATS • HALL OF FAME',
      shortDesc: 'Festival statistics, local arcade scores, and quest progress across REVERIE 2K27.',
      description: 'Festival statistics, local arcade scores, and quest progress across REVERIE 2K27.',
      customModal: 'stats'
    };
    this.addEventPortal(1800, 410, honorData);

    // Decorative golden garden lamp post
    this.createLampPost(2080, this.groundY);

    // =========================================================================
    // 10. DESTINATION 5: SECRETARIAT & CAMPUS CONNECT
    // =========================================================================
    const contactData = {
      id: 'plaza-contacts',
      title: 'SECRETARIAT',
      category: 'flagship',
      tagline: 'STUDENT ACTIVITY COUNCIL & CHIEF COORDINATORS',
      shortDesc: 'Direct campus lines, PR coordinators, festival helpline, hospitality details, and Ranpur Kota campus map.',
      description: 'Direct campus lines, PR coordinators, festival helpline, hospitality details, and Ranpur Kota campus map.',
      customModal: 'contacts'
    };
    this.addEventPortal(2240, this.groundY, contactData);

    // Plaza Oracle Bot (Second NPC near Secretariat)
    this.addNPC(2440, this.groundY, 'ORACLE BOT', 'You have explored the Festival Plaza! Step into the cyan pipe ahead to visit Tech Kingdom!');

    // =========================================================================
    // 11. FORWARD WARP PIPES
    // =========================================================================
    // Warp Pipe to Tech Kingdom
    this.addWarpPipe(2640, this.groundY, {
      color: 'cyan',
      targetScene: 'TechKingdomScene',
      destinationName: 'TECH REALM',
      spawnPoint: { x: 160, y: this.groundY - 60 }
    });

    // Warp Pipe to Arcade Universe (Replaced Flagship)
    this.addWarpPipe(2880, this.groundY, {
      color: 'yellow',
      targetScene: 'arcade',
      isArcade: true,
      destinationName: 'ARCADE',
      spawnPoint: { x: 160, y: this.groundY - 60 }
    });

    // Finish Flag at world boundary
    this.add.image(3080, this.groundY, 'flag').setOrigin(0.5, 1);
  }

  // ===========================================================================
  // ARCHITECTURAL HELPERS: GRAND FOUNTAIN, ARCHWAY & GARDEN PROPS
  // ===========================================================================
  createCentralFountain(x, y) {
    // Ground reflection glow
    const glow = this.add.ellipse(x, y - 4, 210, 26, 0x38bdf8, 0.22).setDepth(-2);
    this.tweens.add({
      targets: glow,
      alpha: { from: 0.16, to: 0.34 },
      scaleX: { from: 0.96, to: 1.04 },
      duration: 1600,
      yoyo: true,
      repeat: -1
    });

    // Stepped marble plinth
    const plinth = this.add.rectangle(x, y - 6, 192, 12, 0x1e293b).setStrokeStyle(2, 0xfbbf24).setDepth(-1);
    const pool = this.add.rectangle(x, y - 24, 168, 28, 0x0f172a, 0.96).setStrokeStyle(2.5, 0x38bdf8).setDepth(-1);
    const poolWater = this.add.rectangle(x, y - 24, 156, 18, 0x0284c7, 0.9).setDepth(-1);

    // Animated water surface shimmer bars
    const shimmer = this.add.rectangle(x, y - 28, 120, 4, 0x7dd3fc, 0.65).setDepth(-1);
    this.tweens.add({
      targets: shimmer,
      scaleX: { from: 0.75, to: 1.1 },
      alpha: { from: 0.35, to: 0.85 },
      duration: 900,
      yoyo: true,
      repeat: -1
    });

    // Fluted central marble column + gold rings
    this.add.rectangle(x, y - 56, 30, 44, 0x475569).setStrokeStyle(2, 0x94a3b8).setDepth(-1);
    this.add.rectangle(x - 6, y - 56, 3, 40, 0x94a3b8, 0.45).setDepth(-1);
    this.add.rectangle(x + 6, y - 56, 3, 40, 0x94a3b8, 0.45).setDepth(-1);
    this.add.rectangle(x, y - 38, 42, 6, 0xfbbf24).setDepth(-1);

    // Middle tier bowl + cascading side waterfalls
    this.add.rectangle(x, y - 78, 96, 16, 0x1e293b).setStrokeStyle(2, 0x38bdf8).setDepth(-1);
    this.add.rectangle(x, y - 84, 84, 5, 0x38bdf8, 0.9).setDepth(-1);
    for (const side of [-42, 42]) {
      const stream = this.add.rectangle(x + side, y - 58, 5, 42, 0x7dd3fc, 0.55).setDepth(0);
      this.tweens.add({
        targets: stream,
        alpha: { from: 0.35, to: 0.85 },
        duration: 450,
        yoyo: true,
        repeat: -1
      });
    }

    // Upper spire + top bowl + golden finial
    this.add.rectangle(x, y - 98, 18, 24, 0x475569).setStrokeStyle(1.5, 0xfbbf24).setDepth(-1);
    this.add.rectangle(x, y - 110, 56, 12, 0x1e293b).setStrokeStyle(2, 0xfbbf24).setDepth(-1);
    this.add.circle(x, y - 120, 6, 0xfacc15).setDepth(0);

    // Pooled lightweight arching water spray droplets (updated in update() only when visible on camera — zero tween overhead!)
    const isMobile = window.innerWidth < 768 || window.matchMedia?.('(pointer: coarse)')?.matches;
    const dropCount = isMobile ? 10 : 16;
    this.fountainOrigin = { x, y };
    this.fountainDrops = [];
    for (let i = 0; i < dropCount; i++) {
      const sz = i % 3 === 0 ? 4 : 3;
      const drop = this.add.rectangle(x, y - 122, sz, sz, i % 3 === 0 ? 0xfef08a : 0x7dd3fc, 0.95);
      drop.setDepth(1);
      const dur = 800 + (i * 53) % 420;
      this.fountainDrops.push({
        obj: drop,
        startX: ((i % 5) - 2) * 5,
        spreadX: ((i / Math.max(1, dropCount - 1)) - 0.5) * 96,
        peakH: 22 + (i % 4) * 10,
        duration: dur,
        phase: (i / dropCount) * dur
      });
    }

    void plinth;
    void pool;
    void poolWater;

    // Fountain title label
    this.add.text(x, y - 188, '✦ GRAND PLAZA FOUNTAIN ✦', {
      fontFamily: '"Oxanium", sans-serif',
      fontSize: '12px',
      color: '#7dd3fc',
      fontStyle: 'bold'
    }).setOrigin(0.5).setDepth(2);
  }

  createGrandPlazaArch(x, y) {
    // Grand REVERIE 2K27 Landmark Arch behind the central fountain
    const archWidth = 260;
    const archHeight = 170;
    const archY = y - archHeight / 2;

    // Glowing purple arch frame
    const archBg = this.add.rectangle(x, archY - 15, archWidth, archHeight, 0x12082b, 0.9);
    archBg.setStrokeStyle(3, 0xa855f7);
    archBg.setDepth(-4);

    // Arch pillars
    const leftPillar = this.add.rectangle(x - archWidth / 2 + 18, archY - 15, 32, archHeight, 0x1e1040);
    leftPillar.setStrokeStyle(2, 0xc084fc).setDepth(-3);

    const rightPillar = this.add.rectangle(x + archWidth / 2 - 18, archY - 15, 32, archHeight, 0x1e1040);
    rightPillar.setStrokeStyle(2, 0xc084fc).setDepth(-3);

    // Arch Banner Header
    const archHeader = this.add.rectangle(x, y - archHeight - 5, archWidth + 24, 42, 0x24124d);
    archHeader.setStrokeStyle(2.5, 0xfbbf24).setDepth(-3);

    // Official REVERIE Logo
    if (this.textures.exists('reverie_logo')) {
      const logo = this.add.image(x, y - archHeight - 5, 'reverie_logo');
      logo.setScale(0.36);
      logo.setDepth(-2);
    } else {
      this.add.text(x, y - archHeight - 5, 'REVERIE 2K27', {
        fontFamily: '"Oxanium", sans-serif',
        fontSize: '16px',
        color: '#ffffff',
        fontStyle: 'bold'
      }).setOrigin(0.5).setDepth(-2);
    }
  }

  createLampPost(x, y) {
    // Golden ornate pixel lamp post
    const pole = this.add.rectangle(x, y - 32, 6, 64, 0x334155);
    pole.setDepth(-1);

    const lantern = this.add.rectangle(x, y - 68, 18, 22, 0x78350f);
    lantern.setStrokeStyle(1.5, 0xfbbf24).setDepth(-1);

    // Glowing warm bulb
    const bulb = this.add.circle(x, y - 68, 6, 0xfef08a, 0.95);
    bulb.setDepth(-1);

    // Pulsing light halo
    this.tweens.add({
      targets: bulb,
      scale: { from: 1, to: 1.35 },
      alpha: { from: 0.95, to: 0.65 },
      duration: 1600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  createPixelTree(x, y) {
    // Bake the layered pixel garden tree once into a single cached texture (1 batched draw call per tree instead of 4 Graphics meshes)
    const texKey = 'plaza_pixel_tree';
    if (!this.textures.exists(texKey)) {
      const w = 64;
      const h = 90;
      const cx = w / 2;
      const base = h - 2;
      const g = this.make.graphics({ x: 0, y: 0, add: false });

      // Trunk grounded at bottom
      g.fillStyle(0x78350f, 1);
      g.fillRect(cx - 7, base - 28, 14, 28);
      g.lineStyle(1.5, 0x451a03, 1);
      g.strokeRect(cx - 7, base - 28, 14, 28);

      // Tier 1 (bottom foliage)
      g.fillStyle(0x065f46, 1);
      g.fillTriangle(cx, base - 52, cx - 28, base - 20, cx + 28, base - 20);
      g.lineStyle(1.5, 0x10b981, 1);
      g.strokeTriangle(cx, base - 52, cx - 28, base - 20, cx + 28, base - 20);

      // Tier 2 (middle foliage)
      g.fillStyle(0x047857, 1);
      g.fillTriangle(cx, base - 70, cx - 22, base - 40, cx + 22, base - 40);
      g.lineStyle(1.5, 0x34d399, 1);
      g.strokeTriangle(cx, base - 70, cx - 22, base - 40, cx + 22, base - 40);

      // Tier 3 (top crown)
      g.fillStyle(0x059669, 1);
      g.fillTriangle(cx, base - 84, cx - 16, base - 56, cx + 16, base - 56);
      g.lineStyle(1.5, 0x6ee7b7, 1);
      g.strokeTriangle(cx, base - 84, cx - 16, base - 56, cx + 16, base - 56);

      // Warm fairy-light accents
      g.fillStyle(0xfef08a, 0.95);
      g.fillCircle(cx - 12, base - 27, 2);
      g.fillCircle(cx + 11, base - 31, 2);
      g.fillCircle(cx - 6, base - 47, 2);
      g.fillCircle(cx + 7, base - 51, 2);
      g.fillCircle(cx, base - 66, 2);

      g.generateTexture(texKey, w, h);
      g.destroy();
    }

    this.add.image(x, y + 2, texKey).setOrigin(0.5, 1).setDepth(1);
  }

  update(time, delta = 16.67) {
    super.update(time, delta);
    if (this.isGamePaused || !this.fountainDrops?.length || !this.fountainOrigin) return;

    // Skip updating fountain drops entirely when offscreen (saves mobile CPU/GPU)
    const cam = this.cameras?.main;
    if (cam) {
      const view = cam.worldView;
      if (this.fountainOrigin.x < view.left - 180 || this.fountainOrigin.x > view.right + 180) {
        return;
      }
    }

    const baseX = this.fountainOrigin.x;
    const baseY = this.fountainOrigin.y - 122;
    for (let i = 0; i < this.fountainDrops.length; i++) {
      const d = this.fountainDrops[i];
      const t = ((time + d.phase) % d.duration) / d.duration;
      const ease = 1 - Math.pow(1 - t, 3);
      d.obj.x = baseX + d.startX + d.spreadX * ease;
      d.obj.y = baseY - d.peakH * (1 - Math.pow(2 * t - 1, 2));
      d.obj.alpha = 1 - t * 0.92;
    }
  }
}
