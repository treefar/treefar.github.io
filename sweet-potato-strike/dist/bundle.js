(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-sZynWz/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-sZynWz/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser4 = __toESM(require_phaser_global_shim());

  // src/scenes/BootScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var BootScene = class extends import_phaser.default.Scene {
    constructor() {
      super({ key: "BootScene" });
    }
    preload() {
      this.load.image("floor_tile", "assets/backgrounds/night_market_floor.png");
      this.load.image("hero_base", "assets/sprites/hero_sweet_potato.png");
      this.load.image("px_enemy_foodie", "assets/sprites/px_enemy_foodie.png");
      this.load.image("px_enemy_tofu", "assets/sprites/px_enemy_tofu.png");
      this.load.image("px_enemy_boba", "assets/sprites/px_enemy_boba.png");
      this.load.image("px_enemy_glutton", "assets/sprites/px_enemy_glutton.png");
      this.load.image("stall_sweet_potato", "assets/sprites/stall_sweet_potato.png");
      this.load.image("stall_stinky_tofu", "assets/sprites/stall_stinky_tofu.png");
      this.load.image("stall_stinky_tofu_crispy", "assets/sprites/stall_stinky_tofu_crispy.png");
      this.load.image("stall_boba_tea", "assets/sprites/stall_boba_tea.png");
      this.load.image("stall_sausage", "assets/sprites/stall_sausage.png");
      this.load.image("stall_balloon_dart", "assets/sprites/stall_balloon_dart.png");
      this.load.image("stall_black_tea", "assets/sprites/stall_black_tea.png");
      this.load.image("stall_popcorn_chicken", "assets/sprites/stall_popcorn_chicken.png");
      this.load.image("weapon_skewer", "assets/sprites/weapon_skewer.png");
      this.load.image("pickup_boba", "assets/sprites/pickup_boba.png");
      this.load.image("pickup_chili", "assets/sprites/pickup_chili.png");
      this.load.image("hazard_puddle", "assets/sprites/hazard_puddle.png");
      this.load.image("proj_tofu", "assets/sprites/proj_tofu.png");
      this.load.spritesheet("hero_bounce_sheet", "assets/sprites/hero_bounce_anim_8x4.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("px_foodie_run_sheet", "assets/sprites/px_enemy_foodie_run_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("px_tofu_walk_sheet", "assets/sprites/px_enemy_tofu_walk_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("px_boba_dash_sheet", "assets/sprites/px_enemy_boba_dash_8x4.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("px_glutton_walk_sheet", "assets/sprites/px_enemy_glutton_walk_8x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
    }
    create() {
      this.applyPixelArtFiltering();
      this.createParticleTextures();
      this.createAnimations();
      this.scene.start("GameScene");
      this.scene.launch("UIScene");
    }
    applyPixelArtFiltering() {
      const pixelKeys = [
        "px_enemy_foodie",
        "px_enemy_tofu",
        "px_enemy_boba",
        "px_enemy_glutton",
        "px_foodie_run_sheet",
        "px_tofu_walk_sheet",
        "px_boba_dash_sheet",
        "px_glutton_walk_sheet"
      ];
      for (const key of pixelKeys) {
        if (this.textures.exists(key)) {
          this.textures.get(key).setFilter(import_phaser.default.Textures.FilterMode.NEAREST);
        }
      }
    }
    createParticleTextures() {
      if (!this.textures.exists("particle_peanut")) {
        const g = this.add.graphics();
        g.fillStyle(16107899, 1);
        g.fillCircle(6, 6, 5);
        g.fillStyle(14261059, 1);
        g.fillCircle(4, 5, 2.5);
        g.generateTexture("particle_peanut", 12, 12);
        g.destroy();
      }
      if (!this.textures.exists("particle_spark")) {
        const g = this.add.graphics();
        g.fillStyle(16776679, 1);
        g.fillPoints(
          [
            new import_phaser.default.Math.Vector2(8, 0),
            new import_phaser.default.Math.Vector2(12, 8),
            new import_phaser.default.Math.Vector2(8, 16),
            new import_phaser.default.Math.Vector2(4, 8)
          ],
          true
        );
        g.fillStyle(16766287, 0.9);
        g.fillCircle(8, 8, 3);
        g.generateTexture("particle_spark", 16, 16);
        g.destroy();
      }
      if (!this.textures.exists("particle_star")) {
        const g = this.add.graphics();
        const cx = 16;
        const cy = 16;
        const outer = 14;
        const inner = 6;
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? outer : inner;
          const a = i * Math.PI / 5 - Math.PI / 2;
          pts.push(new import_phaser.default.Math.Vector2(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
        }
        g.fillStyle(16771899, 1);
        g.fillPoints(pts, true);
        g.lineStyle(2.5, 6101760, 1);
        g.strokePoints(pts, true, true);
        g.fillStyle(16777215, 0.9);
        g.fillCircle(cx, cy, 4);
        g.generateTexture("particle_star", 32, 32);
        g.destroy();
      }
      if (!this.textures.exists("particle_ring")) {
        const g = this.add.graphics();
        g.lineStyle(4, 16769154, 0.95);
        g.strokeCircle(32, 32, 28);
        g.lineStyle(2, 16777215, 0.85);
        g.strokeCircle(32, 32, 24);
        g.generateTexture("particle_ring", 64, 64);
        g.destroy();
      }
      if (!this.textures.exists("particle_boba")) {
        const g = this.add.graphics();
        g.fillStyle(2298894, 1);
        g.fillCircle(10, 10, 9);
        g.lineStyle(2, 5057564, 1);
        g.strokeCircle(10, 10, 8.5);
        g.fillStyle(16777215, 0.75);
        g.fillCircle(7, 7, 2.8);
        g.generateTexture("particle_boba", 20, 20);
        g.destroy();
      }
      if (!this.textures.exists("particle_stink")) {
        const g = this.add.graphics();
        g.fillStyle(9159498, 0.42);
        g.fillCircle(32, 32, 30);
        g.fillStyle(13041408, 0.35);
        g.fillCircle(26, 26, 18);
        g.generateTexture("particle_stink", 64, 64);
        g.destroy();
      }
      if (!this.textures.exists("particle_coin")) {
        const g = this.add.graphics();
        g.fillStyle(16766287, 1);
        g.fillCircle(12, 12, 11);
        g.lineStyle(2, 11692544, 1);
        g.strokeCircle(12, 12, 10);
        g.fillStyle(16774557, 1);
        g.fillRect(10, 6, 4, 12);
        g.generateTexture("particle_coin", 24, 24);
        g.destroy();
      }
      if (!this.textures.exists("particle_glow")) {
        const g = this.add.graphics();
        g.fillStyle(16755251, 0.22);
        g.fillCircle(64, 64, 62);
        g.fillStyle(16768375, 0.18);
        g.fillCircle(64, 64, 34);
        g.generateTexture("particle_glow", 128, 128);
        g.destroy();
      }
      if (!this.textures.exists("particle_shadow")) {
        const g = this.add.graphics();
        g.fillStyle(591120, 0.45);
        g.fillEllipse(32, 16, 56, 24);
        g.generateTexture("particle_shadow", 64, 32);
        g.destroy();
      }
      if (!this.textures.exists("particle_footprint")) {
        const g = this.add.graphics();
        g.fillStyle(10245400, 0.65);
        g.fillEllipse(8, 8, 12, 8);
        g.generateTexture("particle_footprint", 16, 16);
        g.destroy();
      }
    }
    createAnimations() {
      if (!this.anims.exists("hero_bounce")) {
        this.anims.create({
          key: "hero_bounce",
          frames: this.anims.generateFrameNumbers("hero_bounce_sheet", { start: 2, end: 13 }),
          frameRate: 13,
          repeat: -1
        });
      }
      if (!this.anims.exists("px_foodie_run")) {
        this.anims.create({
          key: "px_foodie_run",
          frames: this.anims.generateFrameNumbers("px_foodie_run_sheet", { start: 2, end: 17 }),
          frameRate: 12,
          repeat: -1
        });
      }
      if (!this.anims.exists("px_tofu_walk")) {
        this.anims.create({
          key: "px_tofu_walk",
          frames: this.anims.generateFrameNumbers("px_tofu_walk_sheet", { start: 2, end: 17 }),
          frameRate: 11,
          repeat: -1
        });
      }
      if (!this.anims.exists("px_boba_dash")) {
        this.anims.create({
          key: "px_boba_dash",
          frames: this.anims.generateFrameNumbers("px_boba_dash_sheet", { start: 2, end: 17 }),
          frameRate: 14,
          repeat: -1
        });
      }
      if (!this.anims.exists("px_glutton_walk")) {
        this.anims.create({
          key: "px_glutton_walk",
          frames: this.anims.generateFrameNumbers("px_glutton_walk_sheet", { start: 2, end: 17 }),
          frameRate: 10,
          repeat: -1
        });
      }
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/config.ts
  var WORLD_W = 1920;
  var WORLD_H = 1280;
  var WALL_MARGIN = 64;
  var MAX_WAVES = 6;
  var FONT_DISPLAY = "'LilitaOne', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif";
  var FONT_BODY = "'VarelaRound', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif";
  var STALLS = [
    { x: 420, y: 340, kind: "food", textureKey: "stall_sweet_potato", signText: "\u5730\u74DC\u7403", neonColor: 16757504, neonHex: "#ffb300" },
    { x: 960, y: 310, kind: "stinky_tofu", textureKey: "stall_stinky_tofu", signText: "\u81ED\u8C46\u8150", neonColor: 7798531, neonHex: "#76ff03" },
    { x: 1500, y: 340, kind: "boba_game", textureKey: "stall_boba_tea", signText: "\u73CD\u73E0\u5976\u8336", neonColor: 16728193, neonHex: "#ff4081" },
    { x: 500, y: 695, kind: "food", textureKey: "stall_sausage", signText: "\u5927\u8178\u5305\u5C0F\u8178", neonColor: 16732754, neonHex: "#ff5252" },
    { x: 1420, y: 695, kind: "boba_game", textureKey: "stall_balloon_dart", signText: "\u5C04\u6C23\u7403", neonColor: 58879, neonHex: "#00e5ff" },
    { x: 420, y: 970, kind: "boba_game", textureKey: "stall_black_tea", signText: "\u53E4\u65E9\u5473\u7D05\u8336", neonColor: 14696699, neonHex: "#e040fb" },
    { x: 960, y: 990, kind: "stinky_tofu", textureKey: "stall_stinky_tofu_crispy", signText: "\u9165\u70B8\u81ED\u8C46\u8150", neonColor: 11463168, neonHex: "#aeea00" },
    { x: 1500, y: 970, kind: "food", textureKey: "stall_popcorn_chicken", signText: "\u9E7D\u9165\u96DE", neonColor: 16748800, neonHex: "#ff9100" }
  ];
  var PUDDLES = [
    { x: 740, y: 470, scale: 0.42, rotation: 0.2 },
    { x: 1180, y: 490, scale: 0.38, rotation: -0.4 },
    { x: 760, y: 830, scale: 0.44, rotation: 0.8 },
    { x: 1200, y: 810, scale: 0.4, rotation: -0.6 },
    { x: 960, y: 580, scale: 0.34, rotation: 0.1 }
  ];
  var WAVES = [
    {
      title: "\u7B2C 1 \u6CE2\uFF1A\u591C\u5E02\u958B\u5F35\uFF01",
      subtitle: "\u5148\u7528\u5C0F\u8FAE\u5B50\u628A\u8CAA\u5403\u5C0F\u9955\u5BA2\u62C9\u904E\u4F86\u5427\uFF01",
      spawns: [{ kind: "foodie", count: 3 }],
      spawnIntervalMs: 1350,
      enemySpeedMult: 0.62
    },
    {
      title: "\u7B2C 2 \u6CE2\uFF1A\u81ED\u9999\u56DB\u6EA2\uFF01",
      subtitle: "\u5C0F\u5FC3\u9165\u70B8\u81ED\u8C46\u8150\u602A\u4E1F\u8C46\u8150\uFF01",
      spawns: [
        { kind: "foodie", count: 4 },
        { kind: "tofu", count: 3 }
      ],
      spawnIntervalMs: 1e3
    },
    {
      title: "\u7B2C 3 \u6CE2\uFF1A\u624B\u6416\u98F2\u66B4\u8D70\uFF01",
      subtitle: "\u73CD\u73E0\u5976\u8336\u602A\u9AD8\u901F\u9023\u5C04\u73CD\u73E0\uFF01",
      spawns: [
        { kind: "foodie", count: 4 },
        { kind: "tofu", count: 2 },
        { kind: "boba", count: 3 }
      ],
      spawnIntervalMs: 950
    },
    {
      title: "\u7B2C 4 \u6CE2\uFF1A\u5927\u80C3\u738B\u767B\u5834\uFF01",
      subtitle: "\u7528\u5C0F\u8FAE\u5B50\u62C9\u4F4F\u9060\u7A0B\u602A\uFF0C\u7E5E\u958B\u5927\u80C3\u738B\uFF01",
      spawns: [
        { kind: "foodie", count: 4 },
        { kind: "tofu", count: 3 },
        { kind: "boba", count: 3 },
        { kind: "glutton", count: 2 }
      ],
      spawnIntervalMs: 880
    },
    {
      title: "\u7B2C 5 \u6CE2\uFF1A\u6392\u968A\u540D\u5E97\u5927\u4E82\u9B25\uFF01",
      subtitle: "\u5584\u7528\u81ED\u8C46\u8150\u6524\u6BD2\u6C23\u548C\u8FA3\u91AC\u7206\u885D\uFF01",
      spawns: [
        { kind: "foodie", count: 5 },
        { kind: "tofu", count: 4 },
        { kind: "boba", count: 4 },
        { kind: "glutton", count: 3 }
      ],
      spawnIntervalMs: 800
    },
    {
      title: "\u6700\u7D42\u6CE2\uFF1A\u591C\u5E02\u9955\u5BA2\u7E3D\u52D5\u54E1\uFF01",
      subtitle: "\u5B88\u4F4F\u5730\u74DC\u7403\u7684\u5C0A\u56B4\uFF01",
      spawns: [
        { kind: "foodie", count: 6 },
        { kind: "tofu", count: 5 },
        { kind: "boba", count: 5 },
        { kind: "glutton", count: 4 }
      ],
      spawnIntervalMs: 720
    }
  ];
  var ENEMY_STATS = {
    foodie: {
      name: "\u8CAA\u5403\u5C0F\u9955\u5BA2",
      hp: 40,
      speed: 142,
      score: 100,
      baseTexture: "px_enemy_foodie",
      animKey: "px_foodie_run",
      scale: 0.3,
      knockbackMult: 1.05,
      bodyW: 160,
      bodyH: 150,
      bodyOffsetX: 176,
      bodyOffsetY: 354,
      hpBarOffsetY: 84,
      barks: ["\u597D\u9999\u5594\uFF01", "\u6211\u8981\u5403\u5730\u74DC\u7403\uFF01", "\u6D41\u53E3\u6C34\u4E86\uFF01", "\u53C9\u5B50\u6E96\u5099\u597D\u4E86\uFF01"]
    },
    tofu: {
      name: "\u9165\u70B8\u81ED\u8C46\u8150\u602A",
      hp: 54,
      speed: 104,
      score: 150,
      baseTexture: "px_enemy_tofu",
      animKey: "px_tofu_walk",
      scale: 0.31,
      knockbackMult: 0.9,
      bodyW: 165,
      bodyH: 155,
      bodyOffsetX: 174,
      bodyOffsetY: 350,
      hpBarOffsetY: 88,
      barks: ["\u525B\u70B8\u597D\u7684\uFF01", "\u52A0\u6CE1\u83DC\u52A0\u8FA3\uFF01", "\u81ED\u9999\u653B\u64CA\uFF01", "\u5225\u8DD1\u554A\uFF01"]
    },
    boba: {
      name: "\u73CD\u73E0\u5976\u8336\u602A",
      hp: 34,
      speed: 185,
      score: 140,
      baseTexture: "px_enemy_boba",
      animKey: "px_boba_dash",
      scale: 0.3,
      knockbackMult: 1.2,
      bodyW: 110,
      bodyH: 130,
      bodyOffsetX: 73,
      bodyOffsetY: 120,
      hpBarOffsetY: 82,
      barks: ["\u5FAE\u7CD6\u53BB\u51B0\uFF01", "\u73CD\u73E0\u52A0\u500D\uFF01", "\u5438\u7206\u4F60\uFF01", "\u624B\u6416\u98F2\u842C\u6B72\uFF01"]
    },
    glutton: {
      name: "\u591C\u5E02\u5927\u80C3\u738B",
      hp: 95,
      speed: 92,
      score: 260,
      baseTexture: "px_enemy_glutton",
      animKey: "px_glutton_walk",
      scale: 0.37,
      knockbackMult: 0.55,
      bodyW: 175,
      bodyH: 160,
      bodyOffsetX: 168,
      bodyOffsetY: 344,
      hpBarOffsetY: 100,
      barks: ["\u901A\u901A\u5403\u5149\uFF01", "\u518D\u4F86\u5341\u4EFD\uFF01", "\u9913\u6B7B\u5566\uFF01", "\u5927\u6E6F\u5319\u4F86\u56C9\uFF01"]
    }
  };
  var PLAYER_CONFIG = {
    maxHp: 8,
    baseSpeed: 280,
    dashSpeed: 680,
    dashDurationMs: 230,
    dashIFrameTailMs: 130,
    dashCooldownMs: 640,
    invulnDurationMs: 900,
    grabRange: 410,
    grabSpeed: 1180,
    grabCooldownMs: 820,
    grabStunMs: 2400,
    grabAimAssistRad: 0.46,
    // ~26 degrees generous snap cone
    skewerCooldownMs: 330,
    skewerSpeed: 660,
    skewerRange: 360,
    skewerDamage: 18,
    meleeRange: 124,
    meleeDamage: 26,
    chiliDurationMs: 8e3,
    inputBufferMs: 150,
    scale: 0.27
  };

  // src/audio.ts
  var BGM_FILE = "assets/audio/night_market_bgm.mp3";
  var AudioManager = class {
    ctx = null;
    masterGain = null;
    noiseBuffer = null;
    bgmEl = null;
    unlocked = false;
    muted = false;
    lastPlayedAt = /* @__PURE__ */ new Map();
    isMuted() {
      return this.muted;
    }
    setMuted(mute) {
      this.muted = mute;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(mute ? 0 : 0.85, this.ctx.currentTime, 0.015);
      }
      if (this.bgmEl) {
        this.bgmEl.muted = mute;
        if (!mute && this.unlocked && this.bgmEl.paused) {
          this.bgmEl.play().catch(() => {
          });
        }
      }
    }
    toggleMute() {
      this.setMuted(!this.muted);
      return this.muted;
    }
    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          const comp = this.ctx.createDynamicsCompressor();
          comp.threshold.value = -14;
          comp.knee.value = 18;
          comp.ratio.value = 6;
          comp.attack.value = 3e-3;
          comp.release.value = 0.12;
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = this.muted ? 0 : 0.85;
          this.masterGain.connect(comp);
          comp.connect(this.ctx.destination);
          this.noiseBuffer = this.createNoiseBuffer(this.ctx);
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {
        });
      }
      this.unlocked = true;
      if (!this.bgmEl) {
        this.bgmEl = new Audio(BGM_FILE);
        this.bgmEl.loop = true;
        this.bgmEl.volume = 0.3;
        this.bgmEl.muted = this.muted;
      }
      if (!this.muted && this.bgmEl.paused) {
        this.bgmEl.play().catch(() => {
        });
      }
    }
    createNoiseBuffer(ctx) {
      const length = Math.floor(ctx.sampleRate * 0.6);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    }
    /**
     * Play a redesigned, punchy, comical arcade procedural Web Audio SFX.
     * @param key SFX identifier
     * @param volume Gain multiplier (0..1)
     * @param pitchJitter Random pitch variation
     * @param comboStep Optional combo counter for rising-pitch hit feedback
     */
    playSfx(key, volume = 0.7, pitchJitter = 0.06, comboStep = 0) {
      if (this.muted || !this.unlocked || !this.ctx || !this.masterGain) return;
      const nowMs = performance.now();
      const minGap = key === "hit" ? 32 : 42;
      const prev = this.lastPlayedAt.get(key) ?? 0;
      if (nowMs - prev < minGap) return;
      this.lastPlayedAt.set(key, nowMs);
      try {
        if (this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {
          });
        }
        const t = this.ctx.currentTime;
        const jitter = pitchJitter > 0 ? 1 + (Math.random() * 2 - 1) * pitchJitter : 1;
        const vol = Math.max(0.05, Math.min(1.2, volume));
        switch (key) {
          case "dash":
            this.synthDashBoing(t, vol, jitter);
            break;
          case "grab_shoot":
            this.synthBraidLaunch(t, vol, jitter);
            break;
          case "grab_hit":
            this.synthBraidSlurpSnap(t, vol, jitter);
            break;
          case "skewer_throw":
            this.synthSkewerWhoosh(t, vol, jitter);
            break;
          case "skewer_poke":
            this.synthSkewerPoke(t, vol, jitter, comboStep);
            break;
          case "hit":
            this.synthHitThwackCrunch(t, vol, jitter, comboStep);
            break;
          case "enemy_ko":
            this.synthEnemyKo(t, vol, jitter);
            break;
          case "hurt":
            this.synthPlayerHurt(t, vol, jitter);
            break;
          case "pickup":
            this.synthPickupChime(t, vol, jitter);
            break;
          case "stinky":
            this.synthStinkySizzlePop(t, vol, jitter);
            break;
          case "wave":
            this.synthWaveFanfare(t, vol, false);
            break;
          case "wave_clear":
            this.synthWaveFanfare(t, vol, true);
            break;
          case "stun":
            this.synthStunDizzy(t, vol, jitter);
            break;
          case "click":
            this.synthUiClick(t, vol);
            break;
        }
      } catch {
      }
    }
    /** Bouncy springy Q-彈 "boing!" for sweet potato ball dash */
    synthDashBoing(t, vol, jitter) {
      const ctx = this.ctx;
      const out = this.masterGain;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190 * jitter, t);
      osc.frequency.exponentialRampToValueAtTime(540 * jitter, t + 0.085);
      osc.frequency.exponentialRampToValueAtTime(340 * jitter, t + 0.16);
      osc.frequency.exponentialRampToValueAtTime(460 * jitter, t + 0.22);
      g.gain.setValueAtTime(1e-3, t);
      g.gain.linearRampToValueAtTime(0.45 * vol, t + 0.014);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.24);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.25);
      const pop = ctx.createOscillator();
      const pg = ctx.createGain();
      pop.type = "sine";
      pop.frequency.setValueAtTime(130 * jitter, t);
      pop.frequency.exponentialRampToValueAtTime(310 * jitter, t + 0.06);
      pg.gain.setValueAtTime(0.32 * vol, t);
      pg.gain.exponentialRampToValueAtTime(1e-3, t + 0.08);
      pop.connect(pg).connect(out);
      pop.start(t);
      pop.stop(t + 0.09);
      this.playFilteredNoise(t, 0.11, 1200 * jitter, 2, 0.16 * vol, "bandpass", 2400 * jitter);
    }
    /** Sticky braid elastic whip-zip launch */
    synthBraidLaunch(t, vol, jitter) {
      const ctx = this.ctx;
      const out = this.masterGain;
      this.playFilteredNoise(t, 0.14, 900 * jitter, 3.2, 0.28 * vol, "bandpass", 3200 * jitter);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1800, t);
      osc.frequency.setValueAtTime(260 * jitter, t);
      osc.frequency.exponentialRampToValueAtTime(780 * jitter, t + 0.11);
      g.gain.setValueAtTime(1e-3, t);
      g.gain.linearRampToValueAtTime(0.22 * vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.13);
      osc.connect(filter).connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.14);
    }
    /** Comical sticky "slurp + snap!" when braid latches onto an enemy or snack */
    synthBraidSlurpSnap(t, vol, jitter) {
      const ctx = this.ctx;
      const out = this.masterGain;
      const slurp = ctx.createOscillator();
      const sg = ctx.createGain();
      slurp.type = "sine";
      slurp.frequency.setValueAtTime(240 * jitter, t);
      slurp.frequency.exponentialRampToValueAtTime(980 * jitter, t + 0.075);
      sg.gain.setValueAtTime(1e-3, t);
      sg.gain.linearRampToValueAtTime(0.45 * vol, t + 0.015);
      sg.gain.exponentialRampToValueAtTime(1e-3, t + 0.09);
      slurp.connect(sg).connect(out);
      slurp.start(t);
      slurp.stop(t + 0.095);
      const snap = ctx.createOscillator();
      const ng = ctx.createGain();
      snap.type = "triangle";
      snap.frequency.setValueAtTime(720 * jitter, t + 0.065);
      snap.frequency.exponentialRampToValueAtTime(190 * jitter, t + 0.14);
      ng.gain.setValueAtTime(1e-3, t + 0.065);
      ng.gain.linearRampToValueAtTime(0.42 * vol, t + 0.072);
      ng.gain.exponentialRampToValueAtTime(1e-3, t + 0.15);
      snap.connect(ng).connect(out);
      snap.start(t + 0.065);
      snap.stop(t + 0.16);
      this.playFilteredNoise(t + 0.065, 0.045, 2200 * jitter, 1.5, 0.34 * vol, "bandpass", 1100 * jitter);
    }
    /** Spinning bamboo skewer boomerang whoosh */
    synthSkewerWhoosh(t, vol, jitter) {
      const ctx = this.ctx;
      const out = this.masterGain;
      this.playFilteredNoise(t, 0.15, 700 * jitter, 2.8, 0.28 * vol, "bandpass", 2400 * jitter);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520 * jitter, t);
      osc.frequency.exponentialRampToValueAtTime(280 * jitter, t + 0.08);
      g.gain.setValueAtTime(0.2 * vol, t);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.09);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.1);
    }
    /** Heavy melee skewer spin/poke with rising combo pitch */
    synthSkewerPoke(t, vol, jitter, comboStep) {
      const ctx = this.ctx;
      const out = this.masterGain;
      const comboMult = Math.pow(1.055, Math.min(comboStep, 12));
      const body = ctx.createOscillator();
      const bg = ctx.createGain();
      body.type = "triangle";
      body.frequency.setValueAtTime(220 * jitter * comboMult, t);
      body.frequency.exponentialRampToValueAtTime(68 * jitter, t + 0.11);
      bg.gain.setValueAtTime(0.55 * vol, t);
      bg.gain.exponentialRampToValueAtTime(1e-3, t + 0.13);
      body.connect(bg).connect(out);
      body.start(t);
      body.stop(t + 0.14);
      const ping = ctx.createOscillator();
      const pg = ctx.createGain();
      ping.type = "square";
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(2600, t);
      ping.frequency.setValueAtTime(580 * jitter * comboMult, t);
      ping.frequency.exponentialRampToValueAtTime(860 * jitter * comboMult, t + 0.055);
      pg.gain.setValueAtTime(0.18 * vol, t);
      pg.gain.exponentialRampToValueAtTime(1e-3, t + 0.08);
      ping.connect(lp).connect(pg).connect(out);
      ping.start(t);
      ping.stop(t + 0.09);
      this.playFilteredNoise(t, 0.075, 2400 * comboMult, 1.4, 0.36 * vol, "bandpass", 900);
    }
    /** Crisp thwack + peanut powder crunch on hit, with rising combo pitch! */
    synthHitThwackCrunch(t, vol, jitter, comboStep) {
      const ctx = this.ctx;
      const out = this.masterGain;
      const comboMult = Math.pow(1.06, Math.min(comboStep, 14));
      const thwack = ctx.createOscillator();
      const tg = ctx.createGain();
      thwack.type = "triangle";
      thwack.frequency.setValueAtTime(280 * jitter * comboMult, t);
      thwack.frequency.exponentialRampToValueAtTime(82 * jitter, t + 0.085);
      tg.gain.setValueAtTime(0.48 * vol, t);
      tg.gain.exponentialRampToValueAtTime(1e-3, t + 0.095);
      thwack.connect(tg).connect(out);
      thwack.start(t);
      thwack.stop(t + 0.1);
      this.playFilteredNoise(t, 0.06, 2800 * jitter * comboMult, 1.8, 0.32 * vol, "bandpass", 1200);
      if (comboStep >= 2) {
        const sparkle = ctx.createOscillator();
        const sg = ctx.createGain();
        sparkle.type = "sine";
        sparkle.frequency.setValueAtTime(520 * comboMult, t + 0.01);
        sparkle.frequency.exponentialRampToValueAtTime(780 * comboMult, t + 0.07);
        sg.gain.setValueAtTime(0.16 * vol, t + 0.01);
        sg.gain.exponentialRampToValueAtTime(1e-3, t + 0.085);
        sparkle.connect(sg).connect(out);
        sparkle.start(t + 0.01);
        sparkle.stop(t + 0.09);
      }
    }
    /** Comical arcade pop + celebratory chime on enemy KO */
    synthEnemyKo(t, vol, jitter) {
      const ctx = this.ctx;
      const out = this.masterGain;
      const pop = ctx.createOscillator();
      const pg = ctx.createGain();
      pop.type = "triangle";
      pop.frequency.setValueAtTime(220 * jitter, t);
      pop.frequency.exponentialRampToValueAtTime(660 * jitter, t + 0.09);
      pop.frequency.exponentialRampToValueAtTime(140 * jitter, t + 0.19);
      pg.gain.setValueAtTime(0.48 * vol, t);
      pg.gain.exponentialRampToValueAtTime(1e-3, t + 0.21);
      pop.connect(pg).connect(out);
      pop.start(t);
      pop.stop(t + 0.22);
      this.playFilteredNoise(t, 0.09, 1900, 1.2, 0.32 * vol, "bandpass", 600);
      [784, 1046.5].forEach((freq, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(freq * jitter, t + 0.05 + idx * 0.055);
        g.gain.setValueAtTime(0.2 * vol, t + 0.05 + idx * 0.055);
        g.gain.exponentialRampToValueAtTime(1e-3, t + 0.18 + idx * 0.055);
        o.connect(g).connect(out);
        o.start(t + 0.05 + idx * 0.055);
        o.stop(t + 0.19 + idx * 0.055);
      });
    }
    /** Comical squishy bonk when sweet potato ball takes damage */
    synthPlayerHurt(t, vol, jitter) {
      const ctx = this.ctx;
      const out = this.masterGain;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1100, t);
      osc.frequency.setValueAtTime(280 * jitter, t);
      osc.frequency.exponentialRampToValueAtTime(92 * jitter, t + 0.22);
      g.gain.setValueAtTime(0.42 * vol, t);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.24);
      osc.connect(lp).connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.25);
      this.playFilteredNoise(t, 0.08, 450, 1, 0.35 * vol, "lowpass", 180);
    }
    /** Pleasant sparkly pentatonic chime for pickups */
    synthPickupChime(t, vol, jitter) {
      const ctx = this.ctx;
      const out = this.masterGain;
      const notes = [587.33, 783.99, 1046.5, 1174.66];
      notes.forEach((freq, i) => {
        const start = t + i * 0.048;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(freq * jitter, start);
        g.gain.setValueAtTime(1e-3, start);
        g.gain.linearRampToValueAtTime(0.28 * vol, start + 0.01);
        g.gain.exponentialRampToValueAtTime(1e-3, start + 0.19);
        o.connect(g).connect(out);
        o.start(start);
        o.stop(start + 0.2);
      });
    }
    /** Oil sizzle + comical bubble pop for stinky tofu traps & gas clouds */
    synthStinkySizzlePop(t, vol, jitter) {
      const ctx = this.ctx;
      const out = this.masterGain;
      this.playFilteredNoise(t, 0.26, 3600 * jitter, 1.4, 0.22 * vol, "highpass", 2600);
      [0, 0.09].forEach((offset, i) => {
        const pop = ctx.createOscillator();
        const g = ctx.createGain();
        pop.type = "sine";
        const base = (i === 0 ? 180 : 250) * jitter;
        pop.frequency.setValueAtTime(base, t + offset);
        pop.frequency.exponentialRampToValueAtTime(base * 2.4, t + offset + 0.065);
        g.gain.setValueAtTime(1e-3, t + offset);
        g.gain.linearRampToValueAtTime(0.3 * vol, t + offset + 0.012);
        g.gain.exponentialRampToValueAtTime(1e-3, t + offset + 0.08);
        pop.connect(g).connect(out);
        pop.start(t + offset);
        pop.stop(t + offset + 0.09);
      });
    }
    /** Upbeat night-market arcade fanfare for wave start / wave clear */
    synthWaveFanfare(t, vol, isClear) {
      const ctx = this.ctx;
      const out = this.masterGain;
      const notes = isClear ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [392, 523.25, 659.25, 783.99];
      const step = isClear ? 0.08 : 0.09;
      notes.forEach((freq, i) => {
        const start = t + i * step;
        const isLast = i === notes.length - 1;
        const dur = isLast ? 0.36 : 0.14;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(1e-3, start);
        g.gain.linearRampToValueAtTime(0.32 * vol, start + 0.015);
        g.gain.exponentialRampToValueAtTime(1e-3, start + dur);
        o.connect(g).connect(out);
        o.start(start);
        o.stop(start + dur + 0.02);
        const hi = ctx.createOscillator();
        const hg = ctx.createGain();
        hi.type = "sine";
        hi.frequency.setValueAtTime(freq * 2, start);
        hg.gain.setValueAtTime(0.09 * vol, start);
        hg.gain.exponentialRampToValueAtTime(1e-3, start + dur * 0.8);
        hi.connect(hg).connect(out);
        hi.start(start);
        hi.stop(start + dur);
      });
    }
    /** Comical arcade bonk + warbling cartoon dizzy stars SFX when pulled enemy is stunned */
    synthStunDizzy(t, vol, jitter) {
      const ctx = this.ctx;
      const out = this.masterGain;
      const bonk = ctx.createOscillator();
      const bg = ctx.createGain();
      bonk.type = "triangle";
      bonk.frequency.setValueAtTime(340 * jitter, t);
      bonk.frequency.exponentialRampToValueAtTime(115 * jitter, t + 0.09);
      bg.gain.setValueAtTime(1e-3, t);
      bg.gain.linearRampToValueAtTime(0.5 * vol, t + 8e-3);
      bg.gain.exponentialRampToValueAtTime(1e-3, t + 0.11);
      bonk.connect(bg).connect(out);
      bonk.start(t);
      bonk.stop(t + 0.12);
      const notes = [880, 1174.66, 987.77, 1318.5];
      notes.forEach((freq, i) => {
        const start = t + 0.04 + i * 0.055;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(freq * jitter, start);
        o.frequency.exponentialRampToValueAtTime(freq * 1.12 * jitter, start + 0.05);
        g.gain.setValueAtTime(1e-3, start);
        g.gain.linearRampToValueAtTime(0.22 * vol, start + 0.01);
        g.gain.exponentialRampToValueAtTime(1e-3, start + 0.14);
        o.connect(g).connect(out);
        o.start(start);
        o.stop(start + 0.15);
      });
    }
    synthUiClick(t, vol) {
      const ctx = this.ctx;
      const out = this.masterGain;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(620, t);
      o.frequency.exponentialRampToValueAtTime(920, t + 0.045);
      g.gain.setValueAtTime(0.28 * vol, t);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.06);
      o.connect(g).connect(out);
      o.start(t);
      o.stop(t + 0.07);
    }
    playFilteredNoise(t, duration, startFreq, q, peakGain, filterType, endFreq) {
      if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = filterType;
      filter.Q.value = q;
      filter.frequency.setValueAtTime(Math.max(80, startFreq), t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(80, endFreq), t + duration);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(1e-3, t);
      g.gain.linearRampToValueAtTime(peakGain, t + 8e-3);
      g.gain.exponentialRampToValueAtTime(1e-3, t + duration);
      src.connect(filter).connect(g).connect(this.masterGain);
      src.start(t);
      src.stop(t + duration + 0.01);
    }
  };
  var audioManager = new AudioManager();

  // src/platform.ts
  var STORAGE_KEY = "sweet_potato_counterattack_save_v1";
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    highScore: 0,
    bestWave: 1,
    muted: false
  };
  var memoryFallback = /* @__PURE__ */ new Map();
  function readLocalFallback() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      const mem = memoryFallback.get(STORAGE_KEY);
      return mem ? JSON.parse(mem) : null;
    }
  }
  function writeLocalFallback(data) {
    const serialized = JSON.stringify(data);
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      memoryFallback.set(STORAGE_KEY, serialized);
    }
  }
  function sanitizeSave(raw) {
    if (!raw || typeof raw !== "object") {
      return { ...DEFAULT_SAVE };
    }
    const obj = raw;
    return {
      schemaVersion: 1,
      highScore: typeof obj.highScore === "number" && Number.isFinite(obj.highScore) ? Math.max(0, Math.floor(obj.highScore)) : DEFAULT_SAVE.highScore,
      bestWave: typeof obj.bestWave === "number" && Number.isFinite(obj.bestWave) ? Math.max(1, Math.floor(obj.bestWave)) : DEFAULT_SAVE.bestWave,
      muted: typeof obj.muted === "boolean" ? obj.muted : DEFAULT_SAVE.muted
    };
  }
  async function loadSaveData() {
    const storage = window.pillowfort?.storage;
    if (storage) {
      try {
        const result = await Promise.race([
          storage.get(STORAGE_KEY, DEFAULT_SAVE),
          new Promise((resolve) => setTimeout(() => resolve(null), 600))
        ]);
        if (result) {
          return sanitizeSave(result);
        }
      } catch {
      }
      return { ...DEFAULT_SAVE };
    }
    return sanitizeSave(readLocalFallback());
  }
  function saveProgress(data) {
    const clean = sanitizeSave(data);
    const storage = window.pillowfort?.storage;
    if (storage) {
      storage.set(STORAGE_KEY, clean).catch(() => {
      });
      return;
    }
    writeLocalFallback(clean);
  }
  function registerAutoSave(getSnapshot) {
    const storage = window.pillowfort?.storage;
    if (storage?.onAutoSave) {
      return storage.onAutoSave(
        () => ({ [STORAGE_KEY]: sanitizeSave(getSnapshot()) }),
        { intervalMs: 1e4 }
      );
    }
    return () => {
    };
  }
  function setTouchGameplayControls(active) {
    const gp = window.pillowfort?.gamepad;
    if (!gp) return;
    if (!active) {
      gp.setControls(null);
      return;
    }
    gp.setControls({
      dpad: "wasd",
      a: { label: "\u7AF9\u7C64", key: "J" },
      b: { label: "\u8FAE\u5B50", key: "E" },
      x: { label: "\u7FFB\u6EFE", key: "Space" }
    });
  }
  function isTouchDevice() {
    return typeof window !== "undefined" && (window.matchMedia?.("(pointer: coarse)").matches || "ontouchstart" in window);
  }

  // src/scenes/GameScene.ts
  var GameScene = class extends import_phaser2.default.Scene {
    screen = "title";
    saveData = { schemaVersion: 1, highScore: 0, bestWave: 1, muted: false };
    unsubAutoSave = null;
    // Player state
    player;
    playerShadow;
    chiliAura;
    aimReticle;
    playerStatusGraphics;
    braidGraphics;
    meleeSlashGraphics;
    hp = PLAYER_CONFIG.maxHp;
    maxHp = PLAYER_CONFIG.maxHp;
    score = 0;
    combo = 0;
    comboTimer = 0;
    waveIndex = 0;
    // Timers & feel state
    dashTimer = 0;
    dashCooldown = 0;
    prevDashCooldown = 0;
    dashReadyFlashTimer = 0;
    dashGhostTimer = 0;
    dashDirX = 1;
    dashDirY = 0;
    invulnTimer = 0;
    grabCooldown = 0;
    skewerCooldown = 0;
    chiliBoostTimer = 0;
    hitStopTimer = 0;
    footprintTimer = 0;
    slipTimer = 0;
    stinkSlowTimer = 0;
    elapsedMs = 0;
    // Input buffering timers (eliminates dropped clicks/presses near cooldown end)
    dashBufferMs = 0;
    grabBufferMs = 0;
    grabBufferAutoAim = false;
    skewerBufferMs = 0;
    skewerBufferAutoAim = false;
    leftMouseHeld = false;
    // Wave spawner state
    pendingSpawns = [];
    spawnTimer = 0;
    spawnInterval = 1e3;
    waveClearDelay = 0;
    nextEnemyId = 1;
    waveSpawnedCount = 0;
    braidPracticeDone = false;
    // World objects
    floorTile;
    stallGroup;
    stinkyStallPositions = [];
    puddles = [];
    lanternGlows = [];
    // Entities
    enemies = [];
    boomerangs = [];
    enemyProjectiles = [];
    pickups = [];
    stinkyClouds = [];
    grabState = {
      active: false,
      phase: "extending",
      tipX: 0,
      tipY: 0,
      dirX: 1,
      dirY: 0,
      dist: 0,
      caughtEnemy: null,
      caughtPickup: null
    };
    // Input
    cursors;
    keys;
    lastAimAngle = 0;
    pointerWorldX = WORLD_W / 2 + 120;
    pointerWorldY = WORLD_H / 2;
    usedMouseRecently = false;
    gpPrevButtons = { a: false, b: false, x: false };
    resizeHandler;
    windowBlurHandler;
    visibilityHandler;
    constructor() {
      super({ key: "GameScene" });
    }
    init() {
      this.screen = "title";
      this.hp = PLAYER_CONFIG.maxHp;
      this.maxHp = PLAYER_CONFIG.maxHp;
      this.score = 0;
      this.combo = 0;
      this.comboTimer = 0;
      this.waveIndex = 0;
      this.dashTimer = 0;
      this.dashCooldown = 0;
      this.prevDashCooldown = 0;
      this.dashReadyFlashTimer = 0;
      this.dashGhostTimer = 0;
      this.invulnTimer = 0;
      this.grabCooldown = 0;
      this.skewerCooldown = 0;
      this.chiliBoostTimer = 0;
      this.hitStopTimer = 0;
      this.footprintTimer = 0;
      this.slipTimer = 0;
      this.stinkSlowTimer = 0;
      this.elapsedMs = 0;
      this.dashBufferMs = 0;
      this.grabBufferMs = 0;
      this.skewerBufferMs = 0;
      this.leftMouseHeld = false;
      this.pendingSpawns = [];
      this.spawnTimer = 0;
      this.waveClearDelay = 0;
      this.nextEnemyId = 1;
      this.waveSpawnedCount = 0;
      this.braidPracticeDone = false;
      this.enemies = [];
      this.boomerangs = [];
      this.enemyProjectiles = [];
      this.pickups = [];
      this.stinkyClouds = [];
      this.stinkyStallPositions = [];
      this.puddles = [];
      this.lanternGlows = [];
      this.grabState = {
        active: false,
        phase: "extending",
        tipX: 0,
        tipY: 0,
        dirX: 1,
        dirY: 0,
        dist: 0,
        caughtEnemy: null,
        caughtPickup: null
      };
    }
    create() {
      loadSaveData().then((loaded) => {
        this.saveData = loaded;
        audioManager.setMuted(loaded.muted);
        this.emitHudState();
      });
      this.unsubAutoSave = registerAutoSave(() => ({
        ...this.saveData,
        highScore: Math.max(this.saveData.highScore, this.score),
        bestWave: Math.max(this.saveData.bestWave, this.waveIndex + 1),
        muted: audioManager.isMuted()
      }));
      this.physics.world.setBounds(
        WALL_MARGIN,
        WALL_MARGIN,
        WORLD_W - WALL_MARGIN * 2,
        WORLD_H - WALL_MARGIN * 2
      );
      this.floorTile = this.add.tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, "floor_tile").setDepth(-100);
      this.drawMarketPerimeter();
      this.createPuddles();
      this.createStalls();
      this.createPlayer();
      this.playerStatusGraphics = this.add.graphics().setDepth(2350);
      this.meleeSlashGraphics = this.add.graphics().setDepth(2400);
      this.braidGraphics = this.add.graphics().setDepth(2500);
      this.aimReticle = this.add.graphics().setDepth(2600);
      this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
      this.cameras.main.startFollow(this.player, true, 0.14, 0.14);
      this.updateCameraZoom();
      this.setupInput();
      this.resizeHandler = () => this.updateCameraZoom();
      this.scale.on("resize", this.resizeHandler);
      const resetStuckInputs = () => {
        this.input.keyboard?.resetKeys();
        this.leftMouseHeld = false;
        this.dashBufferMs = 0;
        this.grabBufferMs = 0;
        this.skewerBufferMs = 0;
      };
      this.windowBlurHandler = resetStuckInputs;
      this.visibilityHandler = () => {
        if (document.hidden) resetStuckInputs();
      };
      window.addEventListener("blur", this.windowBlurHandler);
      document.addEventListener("visibilitychange", this.visibilityHandler);
      this.game.events.on("ui:start", this.startGame, this);
      this.game.events.on("ui:restart", this.restartGame, this);
      this.game.events.on("ui:resume", this.resumeGame, this);
      this.game.events.on("ui:mainMenu", this.returnToTitle, this);
      this.game.events.on("ui:toggleMute", this.handleToggleMute, this);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        if (this.windowBlurHandler) {
          window.removeEventListener("blur", this.windowBlurHandler);
        }
        if (this.visibilityHandler) {
          document.removeEventListener("visibilitychange", this.visibilityHandler);
        }
        this.game.events.off("ui:start", this.startGame, this);
        this.game.events.off("ui:restart", this.restartGame, this);
        this.game.events.off("ui:resume", this.resumeGame, this);
        this.game.events.off("ui:mainMenu", this.returnToTitle, this);
        this.game.events.off("ui:toggleMute", this.handleToggleMute, this);
        if (this.unsubAutoSave) {
          this.unsubAutoSave();
          this.unsubAutoSave = null;
        }
        setTouchGameplayControls(false);
      });
      setTouchGameplayControls(false);
      this.emitHudState();
    }
    drawMarketPerimeter() {
      const border = this.add.graphics().setDepth(-90);
      border.lineStyle(8, 3874634, 0.95);
      border.strokeRect(
        WALL_MARGIN - 8,
        WALL_MARGIN - 8,
        WORLD_W - WALL_MARGIN * 2 + 16,
        WORLD_H - WALL_MARGIN * 2 + 16
      );
      border.lineStyle(3, 16757504, 0.65);
      border.strokeRect(
        WALL_MARGIN - 2,
        WALL_MARGIN - 2,
        WORLD_W - WALL_MARGIN * 2 + 4,
        WORLD_H - WALL_MARGIN * 2 + 4
      );
      const lanternColors = [16732754, 16757504, 16728193, 58879];
      for (let x = 140; x < WORLD_W - 100; x += 140) {
        const color = lanternColors[x / 140 % lanternColors.length];
        border.fillStyle(color, 0.85);
        border.fillCircle(x, 34, 11);
        border.lineStyle(2, 4071181, 1);
        border.strokeCircle(x, 34, 11);
        const glow = this.add.image(x, 34, "particle_glow").setScale(0.9).setTint(color).setAlpha(0.35).setDepth(-85);
        this.lanternGlows.push(glow);
      }
    }
    createPuddles() {
      for (const p of PUDDLES) {
        const img = this.add.image(p.x, p.y, "hazard_puddle").setScale(p.scale * 0.8).setRotation(p.rotation).setAlpha(0.72).setDepth(-50);
        img.setData("isPuddle", true);
        this.puddles.push({
          x: p.x,
          y: p.y,
          radius: 82 * p.scale
        });
      }
    }
    createStalls() {
      this.stallGroup = this.physics.add.staticGroup();
      for (const s of STALLS) {
        const texKey = s.textureKey;
        this.add.image(s.x, s.y + 8, "particle_shadow").setScale(2.7, 1.8).setAlpha(0.55).setDepth(-40);
        const glow = this.add.image(s.x, s.y - 45, "particle_glow").setScale(2.2).setTint(s.neonColor).setAlpha(0.28).setDepth(-35);
        this.lanternGlows.push(glow);
        const stallScale = 0.66;
        const stall = this.stallGroup.create(s.x, s.y, texKey);
        stall.setOrigin(0.5, 0.88);
        stall.setScale(stallScale);
        stall.setDepth(s.y);
        const bodyW = 114;
        const bodyH = 48;
        stall.setBodySize(bodyW, bodyH, false);
        stall.setOffset(
          Math.round((stall.width * stallScale - bodyW) / 2),
          Math.round(stall.height * stallScale * 0.88 - bodyH - 8)
        );
        stall.refreshBody();
        const signY = s.y - 122;
        const signWidth = Math.max(88, s.signText.length * 22 + 24);
        const signBg = this.add.graphics().setDepth(s.y + 6);
        signBg.fillStyle(1707046, 0.92);
        signBg.fillRoundedRect(s.x - signWidth / 2, signY - 17, signWidth, 34, 8);
        signBg.lineStyle(3, s.neonColor, 1);
        signBg.strokeRoundedRect(s.x - signWidth / 2, signY - 17, signWidth, 34, 8);
        this.add.text(s.x, signY, s.signText, {
          fontFamily: FONT_BODY,
          fontSize: "18px",
          fontStyle: "bold",
          color: "#ffffff",
          stroke: s.neonHex,
          strokeThickness: 3
        }).setOrigin(0.5).setDepth(s.y + 7);
        if (s.kind === "stinky_tofu") {
          this.stinkyStallPositions.push({
            x: s.x,
            y: s.y + 22,
            timer: 2600 + Math.random() * 2e3
          });
        }
      }
    }
    createPlayer() {
      const startX = WORLD_W / 2;
      const startY = WORLD_H / 2 + 50;
      this.playerShadow = this.add.image(startX, startY + 2, "particle_shadow").setScale(0.95).setDepth(startY - 1);
      this.chiliAura = this.add.image(startX, startY - 22, "particle_glow").setScale(1.1).setTint(16727296).setAlpha(0).setDepth(startY - 2);
      this.player = this.physics.add.sprite(startX, startY, "hero_base");
      this.player.setOrigin(0.5, 0.94);
      this.player.setScale(PLAYER_CONFIG.scale);
      this.player.setCollideWorldBounds(true);
      this.player.setDepth(startY);
      const body = this.player.body;
      body.setCircle(58, 70, 126);
      this.physics.add.collider(this.player, this.stallGroup);
    }
    setupInput() {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.keys = {
        W: this.input.keyboard.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.W),
        A: this.input.keyboard.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.A),
        S: this.input.keyboard.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.S),
        D: this.input.keyboard.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.D),
        E: this.input.keyboard.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.E),
        Q: this.input.keyboard.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.Q),
        J: this.input.keyboard.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.J),
        SPACE: this.input.keyboard.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.SPACE),
        SHIFT: this.input.keyboard.addKey(import_phaser2.default.Input.Keyboard.KeyCodes.SHIFT)
      };
      this.input.mouse?.disableContextMenu();
      this.input.on("pointermove", (pointer) => {
        if (!pointer.wasTouch) {
          this.usedMouseRecently = true;
        }
        const wp = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        this.pointerWorldX = wp.x;
        this.pointerWorldY = wp.y;
      });
      this.input.on("pointerdown", (pointer) => {
        audioManager.unlock();
        if (this.screen !== "playing") return;
        if (!pointer.wasTouch) {
          this.usedMouseRecently = true;
          const wp = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
          this.pointerWorldX = wp.x;
          this.pointerWorldY = wp.y;
          this.lastAimAngle = import_phaser2.default.Math.Angle.Between(
            this.player.x,
            this.player.y - 24,
            wp.x,
            wp.y
          );
        }
        if (pointer.rightButtonDown()) {
          this.queueBraidGrab(false);
        } else if (pointer.leftButtonDown()) {
          this.leftMouseHeld = true;
          this.queueSkewerAttack(false);
        }
      });
      this.input.on("pointerup", (pointer) => {
        if (!pointer.leftButtonDown()) {
          this.leftMouseHeld = false;
        }
      });
      this.keys.E.on("down", () => {
        audioManager.unlock();
        if (this.screen === "playing") this.queueBraidGrab(!this.usedMouseRecently);
      });
      this.keys.Q.on("down", () => {
        audioManager.unlock();
        if (this.screen === "playing") this.queueBraidGrab(!this.usedMouseRecently);
      });
      this.keys.J.on("down", () => {
        audioManager.unlock();
        if (this.screen === "playing") this.queueSkewerAttack(true);
      });
      this.keys.SPACE.on("down", () => {
        audioManager.unlock();
        if (this.screen === "playing") this.queueDash();
      });
      this.keys.SHIFT.on("down", () => {
        audioManager.unlock();
        if (this.screen === "playing") this.queueDash();
      });
      this.input.keyboard?.on("keydown-ESC", () => {
        if (this.screen === "playing") {
          this.pauseGame();
        } else if (this.screen === "paused") {
          this.resumeGame();
        }
      });
    }
    queueDash() {
      this.dashBufferMs = PLAYER_CONFIG.inputBufferMs;
    }
    queueBraidGrab(preferAutoAim) {
      this.grabBufferMs = PLAYER_CONFIG.inputBufferMs;
      this.grabBufferAutoAim = preferAutoAim;
    }
    queueSkewerAttack(preferAutoAim) {
      this.skewerBufferMs = PLAYER_CONFIG.inputBufferMs;
      this.skewerBufferAutoAim = preferAutoAim;
    }
    updateCameraZoom() {
      const cam = this.cameras.main;
      if (!cam) return;
      const w = this.scale.width;
      const h = this.scale.height;
      const minDim = Math.min(w, h);
      const zoom = import_phaser2.default.Math.Clamp(minDim / 640, 0.72, 1.18);
      cam.setZoom(zoom);
    }
    startGame() {
      if (this.screen === "playing") return;
      this.unpauseSystems();
      audioManager.unlock();
      audioManager.playSfx("click", 0.65, 0.03);
      this.clearDynamicEntities();
      this.screen = "playing";
      this.hp = this.maxHp;
      this.score = 0;
      this.combo = 0;
      this.comboTimer = 0;
      this.waveIndex = 0;
      this.waveSpawnedCount = 0;
      this.braidPracticeDone = false;
      this.chiliBoostTimer = 0;
      this.invulnTimer = 0;
      this.dashCooldown = 0;
      this.prevDashCooldown = 0;
      this.dashReadyFlashTimer = 0;
      this.grabCooldown = 0;
      this.skewerCooldown = 0;
      this.dashBufferMs = 0;
      this.grabBufferMs = 0;
      this.skewerBufferMs = 0;
      this.leftMouseHeld = false;
      this.player.setPosition(WORLD_W / 2, WORLD_H / 2 + 50);
      this.player.setVelocity(0, 0);
      this.player.clearTint().setTintMode(import_phaser2.default.TintModes.MULTIPLY);
      this.player.setAlpha(1);
      setTouchGameplayControls(true);
      this.beginWave(0);
      this.emitHudState();
    }
    pauseGame() {
      if (this.screen !== "playing") return;
      this.screen = "paused";
      this.leftMouseHeld = false;
      this.dashBufferMs = 0;
      this.grabBufferMs = 0;
      this.skewerBufferMs = 0;
      this.physics.world.pause();
      this.time.paused = true;
      this.tweens.pauseAll();
      this.player?.anims.pause();
      for (const e of this.enemies) {
        e.sprite.anims.pause();
      }
      setTouchGameplayControls(false);
      audioManager.playSfx("click", 0.5, 0.02);
      this.emitHudState();
    }
    resumeGame() {
      if (this.screen !== "paused") return;
      this.unpauseSystems();
      this.screen = "playing";
      setTouchGameplayControls(true);
      audioManager.playSfx("click", 0.5, 0.02);
      this.emitHudState();
    }
    returnToTitle() {
      this.unpauseSystems();
      this.clearDynamicEntities();
      this.screen = "title";
      this.leftMouseHeld = false;
      this.dashBufferMs = 0;
      this.grabBufferMs = 0;
      this.skewerBufferMs = 0;
      this.chiliBoostTimer = 0;
      this.chiliAura?.setAlpha(0);
      if (this.player) {
        this.player.setPosition(WORLD_W / 2, WORLD_H / 2 + 50);
        this.player.setVelocity(0, 0);
        this.player.clearTint().setTintMode(import_phaser2.default.TintModes.MULTIPLY);
        this.player.setAlpha(1);
      }
      setTouchGameplayControls(false);
      audioManager.playSfx("click", 0.55, 0.02);
      this.emitHudState();
    }
    unpauseSystems() {
      if (this.physics?.world?.isPaused) {
        this.physics.world.resume();
      }
      if (this.time) {
        this.time.paused = false;
      }
      this.tweens?.resumeAll();
      this.player?.anims.resume();
      for (const e of this.enemies) {
        e.sprite.anims.resume();
      }
    }
    restartGame() {
      this.unpauseSystems();
      this.screen = "title";
      this.startGame();
    }
    handleToggleMute() {
      const muted = audioManager.toggleMute();
      this.saveData.muted = muted;
      saveProgress(this.saveData);
      this.emitHudState();
    }
    clearDynamicEntities() {
      for (const e of this.enemies) {
        e.sprite.destroy();
        e.shadow.destroy();
        e.hpBarBg.destroy();
        e.hpBarFill.destroy();
        e.stunText?.destroy();
        if (e.stunStars) {
          for (const s of e.stunStars) s.destroy();
        }
      }
      this.enemies = [];
      for (const b of this.boomerangs) b.sprite.destroy();
      this.boomerangs = [];
      for (const p of this.enemyProjectiles) p.sprite.destroy();
      this.enemyProjectiles = [];
      for (const pk of this.pickups) pk.sprite.destroy();
      this.pickups = [];
      for (const c of this.stinkyClouds) c.sprite.destroy();
      this.stinkyClouds = [];
      this.grabState.active = false;
      this.grabState.caughtEnemy = null;
      this.grabState.caughtPickup = null;
      this.braidGraphics?.clear();
      this.meleeSlashGraphics?.clear();
      this.playerStatusGraphics?.clear();
    }
    beginWave(index) {
      this.waveIndex = index;
      this.waveSpawnedCount = 0;
      const def = WAVES[Math.min(index, WAVES.length - 1)];
      this.pendingSpawns = [];
      for (const group of def.spawns) {
        for (let i = 0; i < group.count; i++) {
          this.pendingSpawns.push(group.kind);
        }
      }
      import_phaser2.default.Utils.Array.Shuffle(this.pendingSpawns);
      this.spawnInterval = def.spawnIntervalMs;
      this.spawnTimer = 450;
      this.waveClearDelay = 0;
      audioManager.playSfx("wave", 0.65, 0.02);
      this.game.events.emit("hud:banner", { title: def.title, subtitle: def.subtitle });
      this.emitHudState();
    }
    getAimAngle(preferAutoAim) {
      if (!preferAutoAim && this.usedMouseRecently) {
        return import_phaser2.default.Math.Angle.Between(
          this.player.x,
          this.player.y - 24,
          this.pointerWorldX,
          this.pointerWorldY
        );
      }
      let nearest = null;
      let bestDist = 480;
      for (const e of this.enemies) {
        const d = import_phaser2.default.Math.Distance.Between(this.player.x, this.player.y, e.sprite.x, e.sprite.y);
        if (d < bestDist) {
          bestDist = d;
          nearest = e;
        }
      }
      if (nearest) {
        return import_phaser2.default.Math.Angle.Between(
          this.player.x,
          this.player.y - 24,
          nearest.sprite.x,
          nearest.sprite.y - 28
        );
      }
      const body = this.player.body;
      if (body.velocity.lengthSq() > 100) {
        return Math.atan2(body.velocity.y, body.velocity.x);
      }
      return this.lastAimAngle;
    }
    /**
     * Generous aim-assist / target-snap cone for the sticky braid grab.
     * Finds the best enemy or pickup within grabRange and within ±grabAimAssistRad of aimAngle.
     */
    findGrabTarget(aimAngle) {
      const originX = this.player.x;
      const originY = this.player.y - 36;
      let best = null;
      let bestScore = Infinity;
      for (const e of this.enemies) {
        const tx = e.sprite.x;
        const ty = e.sprite.y - 30;
        const dist = import_phaser2.default.Math.Distance.Between(originX, originY, tx, ty);
        if (dist > PLAYER_CONFIG.grabRange + 28 || dist < 18) continue;
        const angle = import_phaser2.default.Math.Angle.Between(originX, originY, tx, ty);
        const diff = Math.abs(import_phaser2.default.Math.Angle.Wrap(angle - aimAngle));
        if (diff <= PLAYER_CONFIG.grabAimAssistRad) {
          const score = diff * 520 + dist * 0.45;
          if (score < bestScore) {
            bestScore = score;
            best = { kind: "enemy", x: tx, y: ty, radius: 34, angle, dist, enemy: e };
          }
        }
      }
      for (const pk of this.pickups) {
        const tx = pk.sprite.x;
        const ty = pk.sprite.y;
        const dist = import_phaser2.default.Math.Distance.Between(originX, originY, tx, ty);
        if (dist > PLAYER_CONFIG.grabRange + 20 || dist < 24) continue;
        const angle = import_phaser2.default.Math.Angle.Between(originX, originY, tx, ty);
        const diff = Math.abs(import_phaser2.default.Math.Angle.Wrap(angle - aimAngle));
        if (diff <= PLAYER_CONFIG.grabAimAssistRad) {
          const score = diff * 520 + dist * 0.45 + 110;
          if (score < bestScore) {
            bestScore = score;
            best = { kind: "pickup", x: tx, y: ty, radius: 22, angle, dist, pickup: pk };
          }
        }
      }
      return best;
    }
    tryDash() {
      if (this.dashCooldown > 0 || this.dashTimer > 0) return false;
      const { ix, iy } = this.readMoveInput();
      if (ix !== 0 || iy !== 0) {
        const len = Math.hypot(ix, iy);
        this.dashDirX = ix / len;
        this.dashDirY = iy / len;
      } else {
        this.dashDirX = Math.cos(this.lastAimAngle);
        this.dashDirY = Math.sin(this.lastAimAngle);
      }
      this.dashTimer = PLAYER_CONFIG.dashDurationMs;
      this.dashCooldown = PLAYER_CONFIG.dashCooldownMs;
      this.dashGhostTimer = 0;
      this.invulnTimer = Math.max(
        this.invulnTimer,
        PLAYER_CONFIG.dashDurationMs + PLAYER_CONFIG.dashIFrameTailMs
      );
      audioManager.playSfx("dash", 0.72, 0.08);
      this.player.setFlipX(this.dashDirX < -0.05);
      this.tweens.killTweensOf(this.player);
      this.player.setScale(PLAYER_CONFIG.scale);
      this.tweens.add({
        targets: this.player,
        scaleX: PLAYER_CONFIG.scale * 1.32,
        scaleY: PLAYER_CONFIG.scale * 0.72,
        duration: 95,
        yoyo: true,
        ease: "Quad.easeOut"
      });
      this.spawnPeanutPowder(this.player.x, this.player.y - 8, 5);
      this.spawnDashAfterimage();
      return true;
    }
    tryBraidGrab(preferAutoAim = false) {
      if (this.grabCooldown > 0 || this.grabState.active) return false;
      let angle = this.getAimAngle(preferAutoAim);
      const locked = this.findGrabTarget(angle);
      if (locked) {
        angle = locked.angle;
      }
      this.lastAimAngle = angle;
      this.player.setFlipX(Math.cos(angle) < -0.05);
      this.grabCooldown = PLAYER_CONFIG.grabCooldownMs;
      this.grabState = {
        active: true,
        phase: "extending",
        tipX: this.player.x,
        tipY: this.player.y - 44,
        dirX: Math.cos(angle),
        dirY: Math.sin(angle),
        dist: 0,
        caughtEnemy: null,
        caughtPickup: null
      };
      audioManager.playSfx("grab_shoot", 0.72, 0.06);
      this.tweens.killTweensOf(this.player);
      this.player.setScale(PLAYER_CONFIG.scale);
      this.tweens.add({
        targets: this.player,
        scaleX: PLAYER_CONFIG.scale * 0.86,
        scaleY: PLAYER_CONFIG.scale * 1.2,
        duration: 85,
        yoyo: true
      });
      return true;
    }
    trySkewerAttack(preferAutoAim = false) {
      if (this.skewerCooldown > 0) return false;
      const angle = this.getAimAngle(preferAutoAim);
      this.lastAimAngle = angle;
      this.player.setFlipX(Math.cos(angle) < -0.05);
      const cdMult = this.chiliBoostTimer > 0 ? 0.58 : 1;
      this.skewerCooldown = PLAYER_CONFIG.skewerCooldownMs * cdMult;
      let hitMelee = false;
      let hitStunned = false;
      for (const e of [...this.enemies]) {
        const d = import_phaser2.default.Math.Distance.Between(
          this.player.x,
          this.player.y - 20,
          e.sprite.x,
          e.sprite.y - 24
        );
        if (d <= PLAYER_CONFIG.meleeRange) {
          hitMelee = true;
          const isVulnerable = e.stunTimer > 0;
          if (isVulnerable) hitStunned = true;
          const bonus = isVulnerable ? 1.65 : 1;
          const dmg = Math.round(
            PLAYER_CONFIG.meleeDamage * bonus * (this.chiliBoostTimer > 0 ? 1.25 : 1)
          );
          const kbAngle = import_phaser2.default.Math.Angle.Between(
            this.player.x,
            this.player.y,
            e.sprite.x,
            e.sprite.y
          );
          const kbForce = isVulnerable ? 380 : 290;
          this.damageEnemy(
            e,
            dmg,
            Math.cos(kbAngle) * kbForce,
            Math.sin(kbAngle) * kbForce,
            isVulnerable ? "\u8FAE\u5B50\u7206\u64CA\uFF01" : void 0,
            true
          );
        }
      }
      if (hitMelee) {
        audioManager.playSfx("skewer_poke", hitStunned ? 0.88 : 0.76, 0.06, this.combo);
        this.drawMeleeArc(angle, hitStunned);
      }
      if (this.boomerangs.length < (this.chiliBoostTimer > 0 ? 4 : 2)) {
        const skewer = this.add.image(
          this.player.x + Math.cos(angle) * 26,
          this.player.y - 26 + Math.sin(angle) * 26,
          "weapon_skewer"
        ).setScale(0.32).setDepth(this.player.y + 10);
        const spd = PLAYER_CONFIG.skewerSpeed * (this.chiliBoostTimer > 0 ? 1.22 : 1);
        this.boomerangs.push({
          sprite: skewer,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          returning: false,
          distTraveled: 0,
          maxDist: PLAYER_CONFIG.skewerRange,
          hitIdsOut: /* @__PURE__ */ new Set(),
          hitIdsBack: /* @__PURE__ */ new Set(),
          lifeMs: 2400
        });
        audioManager.playSfx("skewer_throw", 0.62, 0.08);
      }
      this.tweens.killTweensOf(this.player);
      this.player.setScale(PLAYER_CONFIG.scale);
      this.tweens.add({
        targets: this.player,
        scaleX: PLAYER_CONFIG.scale * 1.18,
        scaleY: PLAYER_CONFIG.scale * 0.86,
        duration: 70,
        yoyo: true
      });
      return true;
    }
    drawMeleeArc(angle, crit = false) {
      this.meleeSlashGraphics.clear();
      this.meleeSlashGraphics.lineStyle(crit ? 16 : 12, crit ? 16755456 : 16769154, 0.9);
      this.meleeSlashGraphics.beginPath();
      this.meleeSlashGraphics.arc(
        this.player.x,
        this.player.y - 24,
        crit ? 86 : 78,
        angle - 1.15,
        angle + 1.15,
        false
      );
      this.meleeSlashGraphics.strokePath();
      this.meleeSlashGraphics.lineStyle(6, 16777215, 0.95);
      this.meleeSlashGraphics.beginPath();
      this.meleeSlashGraphics.arc(
        this.player.x,
        this.player.y - 24,
        crit ? 94 : 86,
        angle - 0.95,
        angle + 0.95,
        false
      );
      this.meleeSlashGraphics.strokePath();
      this.time.delayedCall(120, () => {
        this.meleeSlashGraphics?.clear();
      });
    }
    readMoveInput() {
      let ix = 0;
      let iy = 0;
      if (this.cursors.left.isDown || this.keys.A.isDown) ix -= 1;
      if (this.cursors.right.isDown || this.keys.D.isDown) ix += 1;
      if (this.cursors.up.isDown || this.keys.W.isDown) iy -= 1;
      if (this.cursors.down.isDown || this.keys.S.isDown) iy += 1;
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads && pads[0];
      if (pad) {
        const ax = pad.axes[0] ?? 0;
        const ay = pad.axes[1] ?? 0;
        if (Math.abs(ax) > 0.2) ix = ax;
        if (Math.abs(ay) > 0.2) iy = ay;
        const btnA = Boolean(pad.buttons[0]?.pressed);
        const btnB = Boolean(pad.buttons[1]?.pressed);
        const btnX = Boolean(pad.buttons[2]?.pressed);
        if (this.screen === "playing") {
          if (btnA && !this.gpPrevButtons.a) this.queueSkewerAttack(true);
          if (btnB && !this.gpPrevButtons.b) this.queueBraidGrab(true);
          if (btnX && !this.gpPrevButtons.x) this.queueDash();
        }
        this.gpPrevButtons = { a: btnA, b: btnB, x: btnX };
      }
      return { ix, iy };
    }
    update(_time, rawDelta) {
      const dtMs = Math.min(rawDelta, 50);
      this.stepSimulation(dtMs);
    }
    stepSimulation(dtMs) {
      if (this.screen === "paused") {
        return;
      }
      this.elapsedMs += dtMs;
      const pulse = 0.24 + Math.sin(this.elapsedMs * 35e-4) * 0.08;
      for (let i = 0; i < this.lanternGlows.length; i++) {
        this.lanternGlows[i].setAlpha(pulse + i % 2 * 0.05);
      }
      this.updateStinkyStalls(dtMs);
      this.updateStinkyClouds(dtMs);
      if (this.screen !== "playing") {
        if (this.player && !this.player.anims.isPlaying) {
          this.player.play("hero_bounce", true);
        }
        this.playerShadow.setPosition(this.player.x, this.player.y + 2);
        this.aimReticle.clear();
        this.braidGraphics.clear();
        this.playerStatusGraphics.clear();
        return;
      }
      if (this.usedMouseRecently) {
        const ptr = this.input.activePointer;
        const wp = this.cameras.main.getWorldPoint(ptr.x, ptr.y);
        this.pointerWorldX = wp.x;
        this.pointerWorldY = wp.y;
      }
      if (this.hitStopTimer > 0) {
        this.hitStopTimer -= dtMs;
        return;
      }
      this.prevDashCooldown = this.dashCooldown;
      if (this.dashCooldown > 0) this.dashCooldown = Math.max(0, this.dashCooldown - dtMs);
      if (this.prevDashCooldown > 0 && this.dashCooldown === 0) {
        this.dashReadyFlashTimer = 260;
      }
      if (this.dashReadyFlashTimer > 0) {
        this.dashReadyFlashTimer = Math.max(0, this.dashReadyFlashTimer - dtMs);
      }
      if (this.grabCooldown > 0) this.grabCooldown = Math.max(0, this.grabCooldown - dtMs);
      if (this.skewerCooldown > 0) this.skewerCooldown = Math.max(0, this.skewerCooldown - dtMs);
      if (this.dashBufferMs > 0) {
        this.dashBufferMs = Math.max(0, this.dashBufferMs - dtMs);
        if (this.tryDash()) {
          this.dashBufferMs = 0;
        }
      }
      if (this.grabBufferMs > 0) {
        this.grabBufferMs = Math.max(0, this.grabBufferMs - dtMs);
        if (this.tryBraidGrab(this.grabBufferAutoAim)) {
          this.grabBufferMs = 0;
        }
      }
      if (this.skewerBufferMs > 0) {
        this.skewerBufferMs = Math.max(0, this.skewerBufferMs - dtMs);
        if (this.trySkewerAttack(this.skewerBufferAutoAim)) {
          this.skewerBufferMs = 0;
        }
      } else if (this.leftMouseHeld && this.skewerCooldown <= 0) {
        this.trySkewerAttack(false);
      } else if (this.keys.J.isDown && this.skewerCooldown <= 0) {
        this.trySkewerAttack(true);
      }
      if (this.invulnTimer > 0) {
        this.invulnTimer = Math.max(0, this.invulnTimer - dtMs);
        if (this.dashTimer > 0) {
          this.player.setAlpha(0.92);
        } else {
          this.player.setAlpha(
            this.invulnTimer > 0 && Math.floor(this.invulnTimer / 60) % 2 === 0 ? 0.48 : 1
          );
        }
      } else if (this.player.alpha !== 1) {
        this.player.setAlpha(1);
      }
      if (this.chiliBoostTimer > 0) {
        this.chiliBoostTimer = Math.max(0, this.chiliBoostTimer - dtMs);
        this.chiliAura.setPosition(this.player.x, this.player.y - 26);
        this.chiliAura.setAlpha(0.45 + Math.sin(this.elapsedMs * 0.015) * 0.15);
      } else {
        this.chiliAura.setAlpha(0);
      }
      if (this.comboTimer > 0) {
        this.comboTimer -= dtMs;
        if (this.comboTimer <= 0) {
          this.combo = 0;
        }
      }
      if (this.slipTimer > 0) this.slipTimer = Math.max(0, this.slipTimer - dtMs);
      if (this.stinkSlowTimer > 0) this.stinkSlowTimer = Math.max(0, this.stinkSlowTimer - dtMs);
      this.updatePlayerMovement(dtMs);
      this.updateBraidGrab(dtMs);
      this.updateBoomerangs(dtMs);
      this.updateWaveSpawner(dtMs);
      this.updateEnemies(dtMs);
      this.updateEnemyProjectiles(dtMs);
      this.updatePickups(dtMs);
      this.drawPlayerStatusIndicators();
      this.drawAimReticle();
      this.emitHudState();
    }
    updatePlayerMovement(dtMs) {
      const body = this.player.body;
      const dt = dtMs / 1e3;
      let onPuddle = false;
      for (const p of this.puddles) {
        if (import_phaser2.default.Math.Distance.Between(this.player.x, this.player.y, p.x, p.y) <= p.radius) {
          onPuddle = true;
          this.slipTimer = 360;
          break;
        }
      }
      if (this.dashTimer > 0) {
        this.dashTimer = Math.max(0, this.dashTimer - dtMs);
        body.setVelocity(
          this.dashDirX * PLAYER_CONFIG.dashSpeed,
          this.dashDirY * PLAYER_CONFIG.dashSpeed
        );
        this.dashGhostTimer -= dtMs;
        if (this.dashGhostTimer <= 0) {
          this.dashGhostTimer = 42;
          this.spawnDashAfterimage();
        }
      } else {
        const { ix, iy } = this.readMoveInput();
        let speed = PLAYER_CONFIG.baseSpeed;
        if (this.chiliBoostTimer > 0) speed *= 1.34;
        if (this.stinkSlowTimer > 0) speed *= 0.68;
        let targetVx = 0;
        let targetVy = 0;
        const hasInput = ix !== 0 || iy !== 0;
        if (hasInput) {
          const len = Math.hypot(ix, iy);
          targetVx = ix / len * speed;
          targetVy = iy / len * speed;
          if (!this.usedMouseRecently) {
            this.lastAimAngle = Math.atan2(targetVy, targetVx);
          }
        }
        const isSlippery = onPuddle || this.slipTimer > 0;
        const smoothRate = isSlippery ? 6 : hasInput ? 24 : 28;
        const alpha = 1 - Math.exp(-smoothRate * dt);
        let vx = import_phaser2.default.Math.Linear(body.velocity.x, targetVx, alpha);
        let vy = import_phaser2.default.Math.Linear(body.velocity.y, targetVy, alpha);
        if (!hasInput && !isSlippery && Math.hypot(vx, vy) < 10) {
          vx = 0;
          vy = 0;
        }
        body.setVelocity(vx, vy);
        if (Math.hypot(vx, vy) > 22) {
          this.player.play("hero_bounce", true);
          if (Math.abs(vx) > 15) {
            this.player.setFlipX(vx < 0);
          }
          if (this.slipTimer > 0) {
            this.footprintTimer -= dtMs;
            if (this.footprintTimer <= 0) {
              this.footprintTimer = 110;
              const fp = this.add.image(this.player.x + (Math.random() * 10 - 5), this.player.y, "particle_footprint").setDepth(-45).setAlpha(0.7);
              this.tweens.add({
                targets: fp,
                alpha: 0,
                duration: 1300,
                onComplete: () => fp.destroy()
              });
            }
          }
        } else {
          if (this.player.anims.isPlaying) {
            this.player.stop();
            this.player.setTexture("hero_base");
          }
        }
      }
      this.player.setDepth(this.player.y);
      this.playerShadow.setPosition(this.player.x, this.player.y + 2);
      this.playerShadow.setDepth(this.player.y - 1);
    }
    spawnDashAfterimage() {
      const ghost = this.add.image(this.player.x, this.player.y, "hero_base").setOrigin(0.5, 0.94).setScale(PLAYER_CONFIG.scale * 1.04, PLAYER_CONFIG.scale * 0.94).setFlipX(this.player.flipX).setTint(16766287).setAlpha(0.5).setDepth(this.player.y - 2);
      this.tweens.add({
        targets: ghost,
        alpha: 0,
        scaleX: PLAYER_CONFIG.scale * 0.82,
        scaleY: PLAYER_CONFIG.scale * 0.82,
        duration: 210,
        ease: "Quad.easeOut",
        onComplete: () => ghost.destroy()
      });
    }
    drawPlayerStatusIndicators() {
      const g = this.playerStatusGraphics;
      g.clear();
      const px = this.player.x;
      const py = this.player.y + 12;
      if (this.dashCooldown > 0) {
        const pct = 1 - this.dashCooldown / PLAYER_CONFIG.dashCooldownMs;
        const barW = 36;
        const barH = 5;
        g.fillStyle(1707046, 0.82);
        g.fillRoundedRect(px - barW / 2 - 1, py - 1, barW + 2, barH + 2, 3);
        g.fillStyle(58879, 0.95);
        g.fillRoundedRect(px - barW / 2, py, Math.max(2, barW * pct), barH, 2.5);
      } else if (this.dashReadyFlashTimer > 0) {
        const a = this.dashReadyFlashTimer / 260;
        g.lineStyle(2.5, 58879, a);
        g.strokeEllipse(px, this.player.y, 44 + (1 - a) * 18, 18 + (1 - a) * 8);
      }
      if (this.grabCooldown > 0) {
        const pct = 1 - this.grabCooldown / PLAYER_CONFIG.grabCooldownMs;
        const barW = 28;
        const barH = 4;
        const by = py + 8;
        g.fillStyle(1707046, 0.78);
        g.fillRoundedRect(px - barW / 2 - 1, by - 1, barW + 2, barH + 2, 2);
        g.fillStyle(16728193, 0.95);
        g.fillRoundedRect(px - barW / 2, by, Math.max(2, barW * pct), barH, 2);
      }
      for (const e of this.enemies) {
        if (e.stunTimer > 0 && !e.grabbed) {
          const stats = ENEMY_STATS[e.kind];
          const pulse = 1 + Math.sin(this.elapsedMs * 0.022) * 0.1;
          const pct = import_phaser2.default.Math.Clamp(e.stunTimer / PLAYER_CONFIG.grabStunMs, 0, 1);
          g.fillStyle(16771899, 0.24);
          g.fillEllipse(e.sprite.x, e.sprite.y + 2, 62 * pulse, 26 * pulse);
          g.lineStyle(4, 16766287, 0.95);
          g.strokeEllipse(e.sprite.x, e.sprite.y + 2, 66 * pulse, 28 * pulse);
          g.lineStyle(2, 16777215, 0.85);
          g.strokeEllipse(e.sprite.x, e.sprite.y + 2, 54 * pulse, 22 * pulse);
          const haloY = e.sprite.y - stats.hpBarOffsetY - 16;
          g.lineStyle(2.5, 16771899, 0.78);
          g.strokeEllipse(e.sprite.x, haloY, 54, 16);
          const stunBarW = 40;
          const stunBarY = e.sprite.y - stats.hpBarOffsetY + 7;
          g.fillStyle(1707046, 0.8);
          g.fillRoundedRect(e.sprite.x - stunBarW / 2 - 1, stunBarY - 1, stunBarW + 2, 5, 2);
          g.fillStyle(16771899, 0.98);
          g.fillRoundedRect(e.sprite.x - stunBarW / 2, stunBarY, Math.max(2, stunBarW * pct), 3, 1.5);
        }
      }
    }
    updateBraidGrab(dtMs) {
      this.braidGraphics.clear();
      if (!this.grabState.active) return;
      const dt = dtMs / 1e3;
      const originX = this.player.x;
      const originY = this.player.y - 46;
      if (this.grabState.phase === "extending") {
        const step = PLAYER_CONFIG.grabSpeed * dt;
        this.grabState.dist += step;
        this.grabState.tipX = originX + this.grabState.dirX * this.grabState.dist;
        this.grabState.tipY = originY + this.grabState.dirY * this.grabState.dist;
        for (const e of this.enemies) {
          const d = import_phaser2.default.Math.Distance.Between(
            this.grabState.tipX,
            this.grabState.tipY,
            e.sprite.x,
            e.sprite.y - 30
          );
          if (d <= 52) {
            this.grabState.caughtEnemy = e;
            this.grabState.phase = "retracting";
            e.grabbed = true;
            e.stunTimer = PLAYER_CONFIG.grabStunMs;
            audioManager.playSfx("grab_hit", 0.85, 0.06);
            this.hitStopTimer = Math.max(this.hitStopTimer, 34);
            this.cameras.main.shake(115, 5e-3);
            this.spawnImpactRing(e.sprite.x, e.sprite.y - 28, 16728193, 0.95);
            this.spawnSparks(e.sprite.x, e.sprite.y - 28, 7, 16771899);
            this.spawnFloatingText(e.sprite.x, e.sprite.y - 76, "\u9ECF\u4F4F\u4E86\uFF01", "#ffeb3b", 17);
            break;
          }
        }
        if (!this.grabState.caughtEnemy) {
          for (const pk of this.pickups) {
            const d = import_phaser2.default.Math.Distance.Between(
              this.grabState.tipX,
              this.grabState.tipY,
              pk.sprite.x,
              pk.sprite.y
            );
            if (d <= 42) {
              this.grabState.caughtPickup = pk;
              this.grabState.phase = "retracting";
              audioManager.playSfx("grab_hit", 0.65, 0.14);
              break;
            }
          }
        }
        if (this.grabState.dist >= PLAYER_CONFIG.grabRange) {
          this.grabState.phase = "retracting";
        }
      } else {
        const pullSpeed = PLAYER_CONFIG.grabSpeed * 1.3;
        const dx2 = originX - this.grabState.tipX;
        const dy2 = originY - this.grabState.tipY;
        const distToHero = Math.hypot(dx2, dy2);
        if (distToHero <= 62) {
          if (this.grabState.caughtEnemy && this.enemies.includes(this.grabState.caughtEnemy)) {
            const e = this.grabState.caughtEnemy;
            e.grabbed = false;
            e.stunTimer = PLAYER_CONFIG.grabStunMs;
            const landX = import_phaser2.default.Math.Clamp(
              this.player.x + this.grabState.dirX * 68,
              WALL_MARGIN + 30,
              WORLD_W - WALL_MARGIN - 30
            );
            const landY = import_phaser2.default.Math.Clamp(
              this.player.y + this.grabState.dirY * 68,
              WALL_MARGIN + 30,
              WORLD_H - WALL_MARGIN - 30
            );
            e.sprite.setPosition(landX, landY);
            e.sprite.body.setVelocity(0, 0);
            this.skewerCooldown = Math.min(this.skewerCooldown, 60);
            audioManager.playSfx("stun", 0.88, 0.05);
            this.hitStopTimer = Math.max(this.hitStopTimer, 55);
            this.cameras.main.shake(135, 62e-4);
            e.hitFlashTimer = 90;
            e.sprite.setTint(16777215).setTintMode(import_phaser2.default.TintModes.FILL);
            this.tweens.killTweensOf(e.sprite);
            e.sprite.setScale(ENEMY_STATS[e.kind].scale);
            this.tweens.add({
              targets: e.sprite,
              scaleX: ENEMY_STATS[e.kind].scale * 1.38,
              scaleY: ENEMY_STATS[e.kind].scale * 0.64,
              duration: 130,
              yoyo: true,
              ease: "Back.easeOut"
            });
            this.spawnImpactRing(landX, landY - 22, 16771899, 1.15);
            this.spawnImpactRing(landX, landY - 22, 16728193, 0.8);
            this.spawnComicStars(landX, landY - 48, 5);
            this.spawnSparks(landX, landY - 26, 8, 16771899);
            this.spawnFloatingText(landX, landY - 136, "\u{1F4AB} \u6688\u7729\uFF01\u5FEB\u9023\u64CA\uFF01", "#ffeb3b", 18);
            if (!this.braidPracticeDone) {
              this.braidPracticeDone = true;
              this.game.events.emit("hud:practiceComplete");
            }
          }
          this.grabState.active = false;
          this.grabState.caughtEnemy = null;
          this.grabState.caughtPickup = null;
          return;
        } else {
          const nx = dx2 / distToHero;
          const ny = dy2 / distToHero;
          this.grabState.tipX += nx * pullSpeed * dt;
          this.grabState.tipY += ny * pullSpeed * dt;
          if (this.grabState.caughtEnemy && this.enemies.includes(this.grabState.caughtEnemy)) {
            const e = this.grabState.caughtEnemy;
            e.sprite.setPosition(this.grabState.tipX, this.grabState.tipY + 26);
            e.sprite.body.setVelocity(0, 0);
          }
          if (this.grabState.caughtPickup && this.pickups.includes(this.grabState.caughtPickup)) {
            const pk = this.grabState.caughtPickup;
            pk.sprite.setPosition(this.grabState.tipX, this.grabState.tipY);
            pk.baseY = this.grabState.tipY;
          }
        }
      }
      const segs = 14;
      const g = this.braidGraphics;
      const dx = this.grabState.tipX - originX;
      const dy = this.grabState.tipY - originY;
      const len = Math.max(1, Math.hypot(dx, dy));
      const perpX = -dy / len;
      const perpY = dx / len;
      const waveAmp = this.grabState.caughtEnemy ? 4 : 9;
      g.lineStyle(12, 5121550, 1);
      g.beginPath();
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const wobble = Math.sin(t * Math.PI * 3 + this.elapsedMs * 0.03) * waveAmp * Math.sin(t * Math.PI);
        const px = originX + dx * t + perpX * wobble;
        const py = originY + dy * t + perpY * wobble;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.strokePath();
      g.lineStyle(7, 15903035, 1);
      g.beginPath();
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const wobble = Math.sin(t * Math.PI * 3 + this.elapsedMs * 0.03) * waveAmp * Math.sin(t * Math.PI);
        const px = originX + dx * t + perpX * wobble;
        const py = originY + dy * t + perpY * wobble;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.strokePath();
      g.fillStyle(16717636, 1);
      g.fillCircle(this.grabState.tipX, this.grabState.tipY, 10);
      g.lineStyle(3, 5121550, 1);
      g.strokeCircle(this.grabState.tipX, this.grabState.tipY, 10);
      g.fillStyle(16769154, 0.9);
      g.fillCircle(this.grabState.tipX - 2, this.grabState.tipY - 2, 4);
    }
    updateBoomerangs(dtMs) {
      const dt = dtMs / 1e3;
      for (let i = this.boomerangs.length - 1; i >= 0; i--) {
        const b = this.boomerangs[i];
        b.lifeMs -= dtMs;
        b.sprite.rotation += 22 * dt;
        if (!b.returning) {
          const stepX = b.vx * dt;
          const stepY = b.vy * dt;
          b.sprite.x += stepX;
          b.sprite.y += stepY;
          b.distTraveled += Math.hypot(stepX, stepY);
          if (b.distTraveled >= b.maxDist || b.sprite.x < WALL_MARGIN || b.sprite.x > WORLD_W - WALL_MARGIN || b.sprite.y < WALL_MARGIN || b.sprite.y > WORLD_H - WALL_MARGIN) {
            b.returning = true;
          }
        } else {
          const dx = this.player.x - b.sprite.x;
          const dy = this.player.y - 24 - b.sprite.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 38 || b.lifeMs <= 0) {
            b.sprite.destroy();
            this.boomerangs.splice(i, 1);
            continue;
          }
          const retSpeed = PLAYER_CONFIG.skewerSpeed * 1.22;
          b.sprite.x += dx / dist * retSpeed * dt;
          b.sprite.y += dy / dist * retSpeed * dt;
        }
        b.sprite.setDepth(b.sprite.y + 15);
        if (Math.random() < 0.4) {
          this.spawnPeanutPowder(b.sprite.x, b.sprite.y, 1);
        }
        const hitSet = b.returning ? b.hitIdsBack : b.hitIdsOut;
        for (const e of [...this.enemies]) {
          if (hitSet.has(e.id)) continue;
          const d = import_phaser2.default.Math.Distance.Between(
            b.sprite.x,
            b.sprite.y,
            e.sprite.x,
            e.sprite.y - 30
          );
          if (d <= 46) {
            hitSet.add(e.id);
            const isVulnerable = e.stunTimer > 0;
            const dmg = Math.round(
              PLAYER_CONFIG.skewerDamage * (isVulnerable ? 1.35 : 1) * (this.chiliBoostTimer > 0 ? 1.25 : 1)
            );
            const kbAngle = import_phaser2.default.Math.Angle.Between(
              b.sprite.x,
              b.sprite.y,
              e.sprite.x,
              e.sprite.y
            );
            this.damageEnemy(
              e,
              dmg,
              Math.cos(kbAngle) * 210,
              Math.sin(kbAngle) * 210,
              isVulnerable ? "\u8106\u5F31\u8FFD\u52A0\uFF01" : void 0,
              false
            );
          }
        }
        if (b.lifeMs <= 0) {
          b.sprite.destroy();
          this.boomerangs.splice(i, 1);
        }
      }
    }
    spawnPeanutPowder(x, y, count) {
      for (let i = 0; i < count; i++) {
        const p = this.add.image(x + (Math.random() * 14 - 7), y + (Math.random() * 14 - 7), "particle_peanut").setScale(0.55 + Math.random() * 0.75).setDepth(y + 40);
        const angle = Math.random() * Math.PI * 2;
        const dist = 26 + Math.random() * 58;
        this.tweens.add({
          targets: p,
          x: p.x + Math.cos(angle) * dist,
          y: p.y + Math.sin(angle) * dist + 14,
          alpha: 0,
          scale: 0.2,
          duration: 360 + Math.random() * 240,
          ease: "Quad.easeOut",
          onComplete: () => p.destroy()
        });
      }
    }
    spawnSparks(x, y, count, tint = 16774557) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 34 + Math.random() * 56;
        const sp = this.add.image(x, y, "particle_spark").setTint(tint).setScale(0.6 + Math.random() * 0.55).setRotation(angle + Math.PI / 2).setDepth(y + 50);
        this.tweens.add({
          targets: sp,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          alpha: 0,
          scale: 0.15,
          duration: 210 + Math.random() * 130,
          ease: "Cubic.easeOut",
          onComplete: () => sp.destroy()
        });
      }
    }
    spawnComicStars(x, y, count) {
      for (let i = 0; i < count; i++) {
        const angle = Math.PI * 2 * i / count + (Math.random() * 0.5 - 0.25);
        const dist = 32 + Math.random() * 38;
        const star = this.add.image(x, y, "particle_star").setScale(0.55 + Math.random() * 0.35).setRotation(Math.random() * Math.PI).setDepth(y + 60);
        this.tweens.add({
          targets: star,
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist - 10,
          rotation: star.rotation + (Math.random() > 0.5 ? 2.4 : -2.4),
          scale: 0.1,
          alpha: 0,
          duration: 380 + Math.random() * 140,
          ease: "Back.easeOut",
          onComplete: () => star.destroy()
        });
      }
    }
    spawnImpactRing(x, y, tint = 16769154, maxScale = 1.15) {
      const ring = this.add.image(x, y, "particle_ring").setTint(tint).setScale(0.25).setAlpha(0.95).setDepth(y + 45);
      this.tweens.add({
        targets: ring,
        scale: maxScale,
        alpha: 0,
        duration: 220,
        ease: "Cubic.easeOut",
        onComplete: () => ring.destroy()
      });
    }
    updateWaveSpawner(dtMs) {
      if (this.pendingSpawns.length > 0) {
        this.spawnTimer -= dtMs;
        if (this.spawnTimer <= 0) {
          const nextKind = this.pendingSpawns.pop();
          this.spawnEnemy(nextKind);
          this.spawnTimer = this.spawnInterval;
        }
      } else if (this.enemies.length === 0) {
        if (this.waveClearDelay <= 0) {
          this.waveClearDelay = 1700;
          if (this.waveIndex + 1 >= MAX_WAVES) {
            this.handleVictory();
            return;
          }
          audioManager.playSfx("wave_clear", 0.72, 0);
          this.spawnPickup(WORLD_W / 2, WORLD_H / 2 + 40, "boba");
          this.spawnFloatingText(this.player.x, this.player.y - 70, "\u6CE2\u6B21\u6E05\u7A7A\uFF01\u73CD\u5976\u88DC\u7D66\uFF01", "#69f0ae", 18);
        } else {
          this.waveClearDelay -= dtMs;
          if (this.waveClearDelay <= 0) {
            this.beginWave(this.waveIndex + 1);
          }
        }
      }
    }
    spawnEnemy(kind) {
      const stats = ENEMY_STATS[kind];
      this.waveSpawnedCount += 1;
      let sx = WALL_MARGIN + 80;
      let sy = WALL_MARGIN + 80;
      if (this.waveIndex === 0 && this.waveSpawnedCount === 1) {
        sx = import_phaser2.default.Math.Clamp(this.player.x + 250, WALL_MARGIN + 90, WORLD_W - WALL_MARGIN - 90);
        sy = import_phaser2.default.Math.Clamp(this.player.y - 60, WALL_MARGIN + 90, WORLD_H - WALL_MARGIN - 90);
      } else {
        for (let tries = 0; tries < 10; tries++) {
          const side = Math.floor(Math.random() * 4);
          if (side === 0) {
            sx = import_phaser2.default.Math.Between(140, WORLD_W - 140);
            sy = WALL_MARGIN + 60;
          } else if (side === 1) {
            sx = import_phaser2.default.Math.Between(140, WORLD_W - 140);
            sy = WORLD_H - WALL_MARGIN - 60;
          } else if (side === 2) {
            sx = WALL_MARGIN + 60;
            sy = import_phaser2.default.Math.Between(140, WORLD_H - 140);
          } else {
            sx = WORLD_W - WALL_MARGIN - 60;
            sy = import_phaser2.default.Math.Between(140, WORLD_H - 140);
          }
          if (import_phaser2.default.Math.Distance.Between(sx, sy, this.player.x, this.player.y) > 340) {
            break;
          }
        }
      }
      const shadowScale = kind === "glutton" ? 1.3 : 1;
      const shadow = this.add.image(sx, sy + 2, "particle_shadow").setScale(shadowScale).setDepth(sy - 1);
      const sprite = this.physics.add.sprite(sx, sy, stats.baseTexture);
      sprite.setOrigin(0.5, 0.96);
      sprite.setScale(stats.scale);
      sprite.setCollideWorldBounds(true);
      sprite.setDepth(sy);
      sprite.play(stats.animKey);
      const body = sprite.body;
      body.setSize(stats.bodyW, stats.bodyH, false);
      body.setOffset(stats.bodyOffsetX, stats.bodyOffsetY);
      this.physics.add.collider(sprite, this.stallGroup);
      const barW = kind === "glutton" ? 62 : 48;
      const hpBarBg = this.add.rectangle(sx, sy - stats.hpBarOffsetY, barW, 7, 1707046, 0.85).setDepth(sy + 20);
      const hpBarFill = this.add.rectangle(sx - (barW - 2) / 2, sy - stats.hpBarOffsetY, barW - 2, 5, kind === "glutton" ? 16748800 : 16732754, 1).setOrigin(0, 0.5).setDepth(sy + 21);
      const waveHpMult = 1 + this.waveIndex * 0.14;
      const maxHp = Math.round(stats.hp * waveHpMult);
      this.enemies.push({
        id: this.nextEnemyId++,
        kind,
        sprite,
        shadow,
        hpBarBg,
        hpBarFill,
        hp: maxHp,
        maxHp,
        stunTimer: 0,
        knockbackTimer: 0,
        grabbed: false,
        attackCooldown: 1e3 + Math.random() * 900,
        hitFlashTimer: 0,
        stinkSlowTimer: 0,
        barkCooldown: 2400 + Math.random() * 4e3
      });
    }
    updateEnemyStunVisuals(e) {
      const stats = ENEMY_STATS[e.kind];
      if (e.sprite.anims.isPlaying) {
        e.sprite.anims.pause();
      }
      e.sprite.setAngle(Math.sin(this.elapsedMs * 0.022 + e.id) * 9);
      if (e.hitFlashTimer <= 0) {
        const stunTint = Math.sin(this.elapsedMs * 0.02 + e.id) > 0 ? 16774557 : 16766287;
        e.sprite.setTint(stunTint).setTintMode(import_phaser2.default.TintModes.MULTIPLY);
      }
      if (!e.stunStars) {
        e.stunStars = [];
        for (let k = 0; k < 3; k++) {
          const star = this.add.image(e.sprite.x, e.sprite.y - stats.hpBarOffsetY, "particle_star").setScale(0.68).setDepth(e.sprite.y + 32);
          e.stunStars.push(star);
        }
      }
      const haloCenterY = e.sprite.y - stats.hpBarOffsetY - 16;
      const baseAngle = this.elapsedMs * 85e-4 + e.id;
      for (let k = 0; k < e.stunStars.length; k++) {
        const a = baseAngle + k * Math.PI * 2 / e.stunStars.length;
        const sx = e.sprite.x + Math.cos(a) * 27;
        const sy = haloCenterY + Math.sin(a) * 8;
        const depthBoost = Math.sin(a) >= 0 ? 35 : 22;
        const starScale = 0.58 + (Math.sin(a) + 1) * 0.14;
        e.stunStars[k].setPosition(sx, sy).setScale(starScale).setRotation(a * 1.4).setDepth(e.sprite.y + depthBoost);
      }
      if (!e.stunText) {
        e.stunText = this.add.text(e.sprite.x, e.sprite.y - stats.hpBarOffsetY - 38, "\u2605 \u6688\u7729\u4E2D \u2605", {
          fontFamily: FONT_DISPLAY,
          fontSize: "15px",
          fontStyle: "bold",
          color: "#ffeb3b",
          stroke: "#2b1200",
          strokeThickness: 5
        }).setOrigin(0.5).setDepth(e.sprite.y + 36);
      }
      e.stunText.setPosition(
        e.sprite.x + Math.sin(this.elapsedMs * 0.025 + e.id) * 5,
        e.sprite.y - stats.hpBarOffsetY - 38
      ).setDepth(e.sprite.y + 36);
    }
    clearEnemyStunVisuals(e) {
      if (e.stunText) {
        e.stunText.destroy();
        e.stunText = void 0;
      }
      if (e.stunStars) {
        for (const s of e.stunStars) s.destroy();
        e.stunStars = void 0;
      }
      if (e.sprite.active) {
        e.sprite.setAngle(0);
        if (e.sprite.anims.isPaused) {
          e.sprite.anims.resume();
        }
        if (e.hitFlashTimer <= 0) {
          e.sprite.clearTint().setTintMode(import_phaser2.default.TintModes.MULTIPLY);
        }
      }
    }
    updateEnemies(dtMs) {
      const dt = dtMs / 1e3;
      const waveSpeedMult = WAVES[Math.min(this.waveIndex, WAVES.length - 1)].enemySpeedMult ?? 1;
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        const body = e.sprite.body;
        const stats = ENEMY_STATS[e.kind];
        if (e.hitFlashTimer > 0) {
          e.hitFlashTimer -= dtMs;
          if (e.hitFlashTimer <= 0) {
            if (e.stunTimer > 0 && !e.grabbed) {
              e.sprite.setTint(16774557).setTintMode(import_phaser2.default.TintModes.MULTIPLY);
            } else {
              e.sprite.clearTint().setTintMode(import_phaser2.default.TintModes.MULTIPLY);
            }
          }
        }
        if (e.stinkSlowTimer > 0) e.stinkSlowTimer = Math.max(0, e.stinkSlowTimer - dtMs);
        const barInnerW = e.kind === "glutton" ? 60 : 46;
        e.sprite.setDepth(e.sprite.y);
        e.shadow.setPosition(e.sprite.x, e.sprite.y + 2).setDepth(e.sprite.y - 1);
        e.hpBarBg.setPosition(e.sprite.x, e.sprite.y - stats.hpBarOffsetY).setDepth(e.sprite.y + 20);
        e.hpBarFill.setPosition(e.sprite.x - barInnerW / 2, e.sprite.y - stats.hpBarOffsetY).setSize(Math.max(0, barInnerW * (e.hp / e.maxHp)), 5).setDepth(e.sprite.y + 21);
        if (e.grabbed) {
          continue;
        }
        if (e.knockbackTimer > 0) {
          e.knockbackTimer = Math.max(0, e.knockbackTimer - dtMs);
          const damp = Math.exp(-9.5 * dt);
          body.setVelocity(body.velocity.x * damp, body.velocity.y * damp);
          if (e.stunTimer > 0) {
            this.updateEnemyStunVisuals(e);
          }
          continue;
        }
        if (e.stunTimer > 0) {
          e.stunTimer -= dtMs;
          const damp = Math.exp(-10 * dt);
          body.setVelocity(body.velocity.x * damp, body.velocity.y * damp);
          if (e.stunTimer > 0) {
            this.updateEnemyStunVisuals(e);
          } else {
            this.clearEnemyStunVisuals(e);
          }
          continue;
        }
        e.barkCooldown -= dtMs;
        if (e.barkCooldown <= 0) {
          e.barkCooldown = 5500 + Math.random() * 5e3;
          const bark = import_phaser2.default.Utils.Array.GetRandom(stats.barks);
          this.spawnFloatingText(e.sprite.x, e.sprite.y - stats.hpBarOffsetY - 14, bark, "#ffffff", 13);
        }
        const dx = this.player.x - e.sprite.x;
        const dy = this.player.y - e.sprite.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const nx = dx / dist;
        const ny = dy / dist;
        const spd = stats.speed * waveSpeedMult * (e.stinkSlowTimer > 0 ? 0.55 : 1);
        let sepX = 0;
        let sepY = 0;
        for (const other of this.enemies) {
          if (other.id === e.id) continue;
          const odx = e.sprite.x - other.sprite.x;
          const ody = e.sprite.y - other.sprite.y;
          const od = Math.hypot(odx, ody);
          if (od > 0 && od < 62) {
            sepX += odx / od * (62 - od) * 2.4;
            sepY += ody / od * (62 - od) * 2.4;
          }
        }
        if (e.kind === "foodie") {
          body.setVelocity(nx * spd + sepX, ny * spd + sepY);
        } else if (e.kind === "tofu") {
          if (dist > 290) {
            body.setVelocity(nx * spd + sepX, ny * spd + sepY);
          } else if (dist < 170) {
            body.setVelocity(-nx * spd * 0.7 + sepX, -ny * spd * 0.7 + sepY);
          } else {
            body.setVelocity(-ny * spd * 0.55 + sepX, nx * spd * 0.55 + sepY);
          }
          e.attackCooldown -= dtMs;
          if (e.attackCooldown <= 0 && dist < 520) {
            e.attackCooldown = 2100 + Math.random() * 500;
            this.fireEnemyProjectile(e.sprite.x, e.sprite.y - 30, nx, ny, "tofu");
          }
        } else if (e.kind === "boba") {
          const zig = Math.sin(this.elapsedMs * 6e-3 + e.id) * 0.55;
          const vx = (nx - ny * zig) * spd + sepX;
          const vy = (ny + nx * zig) * spd + sepY;
          body.setVelocity(vx, vy);
          e.attackCooldown -= dtMs;
          if (e.attackCooldown <= 0 && dist < 440) {
            e.attackCooldown = 1650 + Math.random() * 450;
            this.fireEnemyProjectile(e.sprite.x, e.sprite.y - 30, nx, ny, "boba");
          }
        } else {
          e.attackCooldown -= dtMs;
          const burst = e.attackCooldown < 420 && dist < 280 ? 1.55 : 1;
          if (e.attackCooldown <= 0) {
            e.attackCooldown = 2800 + Math.random() * 700;
          }
          body.setVelocity(nx * spd * burst + sepX * 0.6, ny * spd * burst + sepY * 0.6);
        }
        if (Math.abs(dx) > 8) {
          e.sprite.setFlipX(dx < 0);
        }
        const contactDist = e.kind === "glutton" ? 54 : 44;
        if (dist < contactDist && this.invulnTimer <= 0 && this.dashTimer <= 0) {
          const hitMsg = e.kind === "foodie" ? "\u5DEE\u9EDE\u88AB\u54AC\u4E00\u53E3\uFF01" : e.kind === "glutton" ? "\u88AB\u5927\u80C3\u738B\u649E\u98DB\uFF01" : e.kind === "tofu" ? "\u597D\u71D9\u7684\u81ED\u8C46\u8150\uFF01" : "\u88AB\u73CD\u5976\u649E\u5230\u4E86\uFF01";
          this.damagePlayer(1, nx * 260, ny * 260, hitMsg);
        }
      }
    }
    fireEnemyProjectile(x, y, nx, ny, type) {
      const tex = type === "tofu" ? "proj_tofu" : "particle_boba";
      const scale = type === "tofu" ? 0.16 : 0.95;
      const speed = type === "tofu" ? 275 : 370;
      const proj = this.add.image(x, y, tex).setScale(scale).setDepth(y + 15);
      this.enemyProjectiles.push({
        sprite: proj,
        vx: nx * speed,
        vy: ny * speed,
        spin: type === "tofu" ? 7 : 0,
        damage: 1,
        lifeMs: 2800,
        radius: type === "tofu" ? 18 : 11
      });
    }
    updateEnemyProjectiles(dtMs) {
      const dt = dtMs / 1e3;
      for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
        const p = this.enemyProjectiles[i];
        p.lifeMs -= dtMs;
        p.sprite.x += p.vx * dt;
        p.sprite.y += p.vy * dt;
        p.sprite.rotation += p.spin * dt;
        p.sprite.setDepth(p.sprite.y + 15);
        const hitPlayer = this.invulnTimer <= 0 && this.dashTimer <= 0 && import_phaser2.default.Math.Distance.Between(p.sprite.x, p.sprite.y, this.player.x, this.player.y - 24) <= p.radius + 19;
        if (hitPlayer) {
          this.damagePlayer(p.damage, p.vx * 0.45, p.vy * 0.45, "\u4E2D\u62DB\u4E86\uFF01");
          p.sprite.destroy();
          this.enemyProjectiles.splice(i, 1);
          continue;
        }
        if (p.lifeMs <= 0 || p.sprite.x < WALL_MARGIN || p.sprite.x > WORLD_W - WALL_MARGIN || p.sprite.y < WALL_MARGIN || p.sprite.y > WORLD_H - WALL_MARGIN) {
          p.sprite.destroy();
          this.enemyProjectiles.splice(i, 1);
        }
      }
    }
    updateStinkyStalls(dtMs) {
      for (const st of this.stinkyStallPositions) {
        st.timer -= dtMs;
        if (st.timer <= 0) {
          st.timer = 5200 + Math.random() * 2e3;
          const cx = st.x + (Math.random() * 90 - 45);
          const cy = st.y + 38 + Math.random() * 36;
          const cloud = this.add.image(cx, cy, "particle_stink").setScale(0.6).setAlpha(0.75).setDepth(cy - 10);
          this.stinkyClouds.push({
            sprite: cloud,
            x: cx,
            y: cy,
            radius: 76,
            lifeMs: 3600,
            maxLifeMs: 3600,
            tickTimer: 300
          });
          if (this.screen === "playing") {
            const distToPlayer = import_phaser2.default.Math.Distance.Between(cx, cy, this.player.x, this.player.y);
            if (distToPlayer < 520) {
              audioManager.playSfx("stinky", 0.52, 0.12);
            }
            this.spawnFloatingText(st.x, st.y - 105, "\u5657\u6ECB\uFF5E\u597D\u81ED\uFF01", "#b2ff59", 14);
          }
        }
      }
    }
    updateStinkyClouds(dtMs) {
      for (let i = this.stinkyClouds.length - 1; i >= 0; i--) {
        const c = this.stinkyClouds[i];
        c.lifeMs -= dtMs;
        const progress = 1 - c.lifeMs / c.maxLifeMs;
        const scale = 0.8 + progress * 1.65;
        c.sprite.setScale(scale);
        c.sprite.setAlpha(Math.max(0, (1 - progress) * 0.65));
        c.sprite.rotation += dtMs * 5e-4;
        if (this.screen === "playing") {
          c.tickTimer -= dtMs;
          if (c.tickTimer <= 0) {
            c.tickTimer = 550;
            for (const e of [...this.enemies]) {
              if (import_phaser2.default.Math.Distance.Between(c.x, c.y, e.sprite.x, e.sprite.y) <= c.radius * scale * 0.65) {
                e.stinkSlowTimer = 850;
                this.damageEnemy(e, 6, 0, 0, "\u597D\u81ED\u554A\uFF01", false);
              }
            }
            if (import_phaser2.default.Math.Distance.Between(c.x, c.y, this.player.x, this.player.y) <= c.radius * scale * 0.55) {
              this.stinkSlowTimer = 600;
            }
          }
        }
        if (c.lifeMs <= 0) {
          c.sprite.destroy();
          this.stinkyClouds.splice(i, 1);
        }
      }
    }
    damageEnemy(e, amount, kbX, kbY, callout, isHeavy = false) {
      if (!this.enemies.includes(e)) return;
      const stats = ENEMY_STATS[e.kind];
      e.hp -= amount;
      e.hitFlashTimer = 115;
      e.sprite.setTint(16777215).setTintMode(import_phaser2.default.TintModes.FILL);
      this.tweens.killTweensOf(e.sprite);
      e.sprite.setScale(stats.scale);
      this.tweens.add({
        targets: e.sprite,
        scaleX: stats.scale * (isHeavy ? 1.36 : 1.24),
        scaleY: stats.scale * (isHeavy ? 0.68 : 0.78),
        duration: isHeavy ? 110 : 85,
        yoyo: true,
        ease: "Back.easeOut"
      });
      const body = e.sprite.body;
      const kbMult = stats.knockbackMult;
      if (kbX !== 0 || kbY !== 0) {
        body.setVelocity(kbX * kbMult, kbY * kbMult);
        e.knockbackTimer = Math.max(e.knockbackTimer, isHeavy ? 185 : 135);
      }
      this.combo += 1;
      this.comboTimer = 3400;
      const hitY = e.sprite.y - 30;
      this.spawnPeanutPowder(e.sprite.x, hitY, isHeavy ? 12 : 8);
      this.spawnSparks(e.sprite.x, hitY, isHeavy ? 7 : 4, isHeavy ? 16771899 : 16777215);
      if (isHeavy || this.combo >= 4) {
        this.spawnComicStars(e.sprite.x, hitY - 6, isHeavy ? 3 : 1);
        this.spawnImpactRing(e.sprite.x, hitY, isHeavy ? 16755456 : 16769154, isHeavy ? 1.1 : 0.78);
      }
      audioManager.playSfx("hit", isHeavy ? 0.78 : 0.66, 0.05, this.combo);
      this.hitStopTimer = Math.max(this.hitStopTimer, isHeavy ? 46 : 22);
      this.cameras.main.shake(isHeavy ? 115 : 70, isHeavy ? 55e-4 : 28e-4);
      this.spawnFloatingText(
        e.sprite.x + (Math.random() * 18 - 9),
        e.sprite.y - stats.hpBarOffsetY - 4,
        callout ? `${callout} -${amount}` : `-${amount}`,
        callout ? "#ffeb3b" : "#ffcc80",
        callout ? 18 : 15
      );
      if (e.hp <= 0) {
        this.killEnemy(e);
      }
    }
    killEnemy(e) {
      const idx = this.enemies.indexOf(e);
      if (idx === -1) return;
      const ex = e.sprite.x;
      const ey = e.sprite.y;
      const stats = ENEMY_STATS[e.kind];
      if (this.grabState.caughtEnemy === e) {
        this.grabState.caughtEnemy = null;
      }
      e.sprite.destroy();
      e.shadow.destroy();
      e.hpBarBg.destroy();
      e.hpBarFill.destroy();
      e.stunText?.destroy();
      if (e.stunStars) {
        for (const s of e.stunStars) s.destroy();
        e.stunStars = void 0;
      }
      this.enemies.splice(idx, 1);
      const comboMult = 1 + Math.min(this.combo, 20) * 0.08;
      const pts = Math.round(stats.score * comboMult);
      this.score += pts;
      if (this.score > this.saveData.highScore) {
        this.saveData.highScore = this.score;
        saveProgress(this.saveData);
      }
      audioManager.playSfx("enemy_ko", 0.76, 0.07);
      this.hitStopTimer = Math.max(this.hitStopTimer, 56);
      this.cameras.main.shake(130, 68e-4);
      this.spawnPeanutPowder(ex, ey - 24, 16);
      this.spawnSparks(ex, ey - 26, 9, 16769154);
      this.spawnComicStars(ex, ey - 30, 4);
      this.spawnImpactRing(ex, ey - 24, 16766287, 1.35);
      this.spawnFloatingText(ex, ey - 58, `+${pts}`, "#ffd54f", 19);
      const roll = Math.random();
      if (e.kind === "glutton") {
        this.spawnPickup(ex, ey - 10, this.hp < this.maxHp ? "boba" : "chili");
      } else if (roll < 0.17 && this.hp < this.maxHp) {
        this.spawnPickup(ex, ey - 10, "boba");
      } else if (roll < 0.3) {
        this.spawnPickup(ex, ey - 10, "chili");
      } else if (roll < 0.74) {
        this.spawnPickup(ex, ey - 10, "coin");
      }
    }
    spawnPickup(x, y, kind) {
      const tex = kind === "boba" ? "pickup_boba" : kind === "chili" ? "pickup_chili" : "particle_coin";
      const scale = kind === "coin" ? 1.05 : 0.19;
      const sprite = this.add.image(x, y, tex).setScale(scale).setDepth(y);
      this.pickups.push({
        kind,
        sprite,
        baseY: y,
        bobPhase: Math.random() * Math.PI * 2,
        lifeMs: 14e3
      });
    }
    updatePickups(dtMs) {
      for (let i = this.pickups.length - 1; i >= 0; i--) {
        const pk = this.pickups[i];
        pk.lifeMs -= dtMs;
        pk.bobPhase += dtMs * 6e-3;
        pk.sprite.y = pk.baseY + Math.sin(pk.bobPhase) * 5;
        pk.sprite.setDepth(pk.baseY);
        const d = import_phaser2.default.Math.Distance.Between(
          this.player.x,
          this.player.y - 16,
          pk.sprite.x,
          pk.sprite.y
        );
        if (d <= 46) {
          audioManager.playSfx("pickup", 0.72, 0.05);
          this.spawnSparks(pk.sprite.x, pk.sprite.y, 6, 6942894);
          if (pk.kind === "boba") {
            this.hp = Math.min(this.maxHp, this.hp + 2);
            this.spawnFloatingText(pk.sprite.x, pk.sprite.y - 30, "\u73CD\u73E0\u5976\u8336\uFF01\u98FD\u6EFF\u5EA6 +2", "#69f0ae", 16);
          } else if (pk.kind === "chili") {
            this.chiliBoostTimer = PLAYER_CONFIG.chiliDurationMs;
            this.spawnFloatingText(pk.sprite.x, pk.sprite.y - 30, "\u591C\u5E02\u8FA3\u91AC\uFF01\u706B\u529B\u7206\u885D\uFF01", "#ff5252", 17);
          } else {
            this.score += 50;
            this.spawnFloatingText(pk.sprite.x, pk.sprite.y - 24, "+50 \u591C\u5E02\u91D1\u5E63", "#ffd54f", 14);
          }
          if (this.grabState.caughtPickup === pk) {
            this.grabState.caughtPickup = null;
          }
          pk.sprite.destroy();
          this.pickups.splice(i, 1);
          continue;
        }
        if (pk.lifeMs <= 0) {
          if (this.grabState.caughtPickup === pk) {
            this.grabState.caughtPickup = null;
          }
          pk.sprite.destroy();
          this.pickups.splice(i, 1);
        }
      }
    }
    damagePlayer(amount, kbX, kbY, msg) {
      this.hp = Math.max(0, this.hp - amount);
      this.invulnTimer = PLAYER_CONFIG.invulnDurationMs;
      this.combo = 0;
      audioManager.playSfx("hurt", 0.8, 0.06);
      this.cameras.main.shake(190, 9e-3);
      this.hitStopTimer = Math.max(this.hitStopTimer, 45);
      this.spawnImpactRing(this.player.x, this.player.y - 20, 16732754, 1.1);
      const body = this.player.body;
      body.setVelocity(kbX, kbY);
      this.player.setTint(16732754).setTintMode(import_phaser2.default.TintModes.FILL);
      this.time.delayedCall(120, () => {
        if (this.player && this.player.active) {
          this.player.clearTint().setTintMode(import_phaser2.default.TintModes.MULTIPLY);
        }
      });
      this.spawnFloatingText(this.player.x, this.player.y - 62, msg, "#ff5252", 16);
      if (this.hp <= 0) {
        this.handleGameOver();
      }
    }
    handleGameOver() {
      this.screen = "gameover";
      this.leftMouseHeld = false;
      this.player.setVelocity(0, 0);
      setTouchGameplayControls(false);
      if (this.score > this.saveData.highScore) {
        this.saveData.highScore = this.score;
      }
      if (this.waveIndex + 1 > this.saveData.bestWave) {
        this.saveData.bestWave = this.waveIndex + 1;
      }
      saveProgress(this.saveData);
      this.emitHudState();
    }
    handleVictory() {
      this.screen = "victory";
      this.leftMouseHeld = false;
      this.player.setVelocity(0, 0);
      this.score += 1e3;
      setTouchGameplayControls(false);
      if (this.score > this.saveData.highScore) {
        this.saveData.highScore = this.score;
      }
      this.saveData.bestWave = MAX_WAVES;
      saveProgress(this.saveData);
      audioManager.playSfx("wave_clear", 0.85, 0);
      this.emitHudState();
    }
    drawAimReticle() {
      const g = this.aimReticle;
      g.clear();
      const aimAngle = this.getAimAngle(!this.usedMouseRecently);
      const grabCandidate = this.grabCooldown <= 0 && !this.grabState.active ? this.findGrabTarget(aimAngle) : null;
      if (grabCandidate) {
        const pulse = 1 + Math.sin(this.elapsedMs * 0.018) * 0.1;
        const r = grabCandidate.radius * pulse;
        const tx = grabCandidate.x;
        const ty = grabCandidate.y;
        const ox = this.player.x;
        const oy = this.player.y - 42;
        const steps = 8;
        g.fillStyle(16744619, 0.55);
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          g.fillCircle(ox + (tx - ox) * t, oy + (ty - oy) * t, 2.5);
        }
        g.lineStyle(2.5, 16728193, 0.92);
        g.strokeCircle(tx, ty, r);
        g.lineStyle(2, 16769154, 0.95);
        const tick = 7;
        g.lineBetween(tx - r - 4, ty, tx - r + tick, ty);
        g.lineBetween(tx + r - tick, ty, tx + r + 4, ty);
        g.lineBetween(tx, ty - r - 4, tx, ty - r + tick);
        g.lineBetween(tx, ty + r - tick, tx, ty + r + 4);
      }
      if (!this.usedMouseRecently) return;
      const wx = this.pointerWorldX;
      const wy = this.pointerWorldY;
      const reticleColor = grabCandidate ? 16728193 : 16766287;
      g.lineStyle(2.5, reticleColor, 0.9);
      g.strokeCircle(wx, wy, grabCandidate ? 14 : 11);
      g.lineStyle(2, 16777215, 0.75);
      g.lineBetween(wx - 16, wy, wx - 8, wy);
      g.lineBetween(wx + 8, wy, wx + 16, wy);
      g.lineBetween(wx, wy - 16, wx, wy - 8);
      g.lineBetween(wx, wy + 8, wx, wy + 16);
      g.fillStyle(grabCandidate ? 16771899 : 16732754, 0.95);
      g.fillCircle(wx, wy, 3);
    }
    spawnFloatingText(x, y, text, color, size = 15) {
      const t = this.add.text(x, y, text, {
        fontFamily: FONT_DISPLAY,
        fontSize: `${size}px`,
        fontStyle: "bold",
        color,
        stroke: "#241008",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(3e3);
      this.tweens.add({
        targets: t,
        y: y - 34,
        alpha: 0,
        duration: 780,
        ease: "Cubic.easeOut",
        onComplete: () => t.destroy()
      });
    }
    getStateSnapshot() {
      const body = this.player?.body;
      return {
        screen: this.screen,
        score: this.score,
        highScore: Math.max(this.saveData.highScore, this.score),
        lives: this.hp,
        hp: this.hp,
        maxHp: this.maxHp,
        wave: this.waveIndex + 1,
        maxWaves: MAX_WAVES,
        combo: this.combo,
        enemiesRemaining: this.enemies.length + this.pendingSpawns.length,
        chiliBoostRemaining: Math.ceil(this.chiliBoostTimer / 1e3),
        braidPracticeDone: this.braidPracticeDone,
        player: {
          x: Math.round(this.player?.x ?? 0),
          y: Math.round(this.player?.y ?? 0),
          vx: Math.round(body?.velocity.x ?? 0),
          vy: Math.round(body?.velocity.y ?? 0),
          dashing: this.dashTimer > 0,
          grabbing: this.grabState.active
        }
      };
    }
    emitHudState() {
      this.game.events.emit("hud:state", {
        ...this.getStateSnapshot(),
        muted: audioManager.isMuted(),
        grabReady: this.grabCooldown <= 0,
        dashReady: this.dashCooldown <= 0,
        skewerReady: this.skewerCooldown <= 0
      });
    }
  };

  // src/scenes/UIScene.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());
  var UIScene = class extends import_phaser3.default.Scene {
    currentState = {
      screen: "title",
      score: 0,
      highScore: 0,
      hp: 8,
      maxHp: 8,
      wave: 1,
      maxWaves: MAX_WAVES,
      combo: 0,
      enemiesRemaining: 0,
      chiliBoostRemaining: 0,
      braidPracticeDone: false,
      muted: false,
      grabReady: true,
      dashReady: true,
      skewerReady: true
    };
    // Gameplay HUD elements
    hudContainer;
    hpPanelBg;
    hpLabel;
    hpPips = [];
    chiliBadge;
    scorePanelBg;
    scoreText;
    waveText;
    comboText;
    muteBtnBg;
    muteBtnText;
    muteHitZone;
    controlsHintBg;
    controlsHintText;
    // Opening Wave 1 braid-pull practice prompt
    practiceContainer;
    practiceBg;
    practiceText;
    practiceState = "hidden";
    practiceHideTimer;
    // Wave banner
    bannerContainer;
    bannerBg;
    bannerTitle;
    bannerSub;
    // Title overlay
    titleContainer;
    titleBackdrop;
    titleBoardBg;
    titleHeroIcon;
    titleMainText;
    titleSubText;
    titleHighScoreText;
    titleTipsText;
    startBtnBg;
    startBtnText;
    startBtnZone;
    // End screen overlay (Game Over / Victory)
    endContainer;
    endBackdrop;
    endPanelBg;
    endTitleText;
    endStatsText;
    retryBtnBg;
    retryBtnText;
    retryBtnZone;
    // Pause menu overlay (Esc)
    pauseContainer;
    pauseBackdrop;
    pausePanelBg;
    pauseTitleText;
    pauseSubText;
    pauseResumeBg;
    pauseResumeText;
    pauseResumeZone;
    pauseRestartBg;
    pauseRestartText;
    pauseRestartZone;
    pauseMenuBg;
    pauseMenuText;
    pauseMenuZone;
    resizeHandler;
    constructor() {
      super({ key: "UIScene" });
    }
    create() {
      this.practiceState = "hidden";
      this.practiceHideTimer = void 0;
      this.buildGameplayHud();
      this.buildPracticePrompt();
      this.buildWaveBanner();
      this.buildTitleOverlay();
      this.buildEndOverlay();
      this.buildPauseOverlay();
      this.layoutUI();
      this.game.events.on("hud:state", this.onHudState, this);
      this.game.events.on("hud:banner", this.showWaveBanner, this);
      this.game.events.on("hud:practiceComplete", this.onPracticeComplete, this);
      this.resizeHandler = () => this.layoutUI();
      this.scale.on("resize", this.resizeHandler);
      this.input.keyboard?.on("keydown-ENTER", () => {
        if (this.currentState.screen === "title") {
          this.game.events.emit("ui:start");
        } else if (this.currentState.screen === "gameover" || this.currentState.screen === "victory") {
          this.game.events.emit("ui:restart");
        }
      });
      this.events.once("shutdown", () => {
        this.game.events.off("hud:state", this.onHudState, this);
        this.game.events.off("hud:banner", this.showWaveBanner, this);
        this.game.events.off("hud:practiceComplete", this.onPracticeComplete, this);
        if (this.practiceHideTimer) {
          this.practiceHideTimer.remove(false);
          this.practiceHideTimer = void 0;
        }
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.refreshVisibility();
    }
    buildGameplayHud() {
      this.hudContainer = this.add.container(0, 0).setDepth(100);
      this.hpPanelBg = this.add.graphics();
      this.hpLabel = this.add.text(0, 0, "\u98FD\u6EFF\u5EA6", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        fontStyle: "bold",
        color: "#ffe082",
        stroke: "#2b1200",
        strokeThickness: 3
      });
      this.hpPips = [];
      for (let i = 0; i < 8; i++) {
        const pip = this.add.circle(0, 0, 8, 16757504, 1);
        pip.setStrokeStyle(2.5, 5121550, 1);
        this.hpPips.push(pip);
      }
      this.chiliBadge = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "14px",
        fontStyle: "bold",
        color: "#ff8a65",
        stroke: "#2b0900",
        strokeThickness: 3
      });
      this.scorePanelBg = this.add.graphics();
      this.scoreText = this.add.text(0, 0, "\u5206\u6578 0", {
        fontFamily: FONT_DISPLAY,
        fontSize: "20px",
        color: "#ffd54f",
        stroke: "#240f08",
        strokeThickness: 4
      }).setOrigin(1, 0);
      this.waveText = this.add.text(0, 0, `\u7B2C 1 / ${MAX_WAVES} \u6CE2  \u5269\u9918 0`, {
        fontFamily: FONT_BODY,
        fontSize: "14px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#1f0b2e",
        strokeThickness: 3
      }).setOrigin(1, 0);
      this.comboText = this.add.text(0, 0, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "16px",
        color: "#ff80ab",
        stroke: "#240818",
        strokeThickness: 4
      }).setOrigin(1, 0);
      this.muteBtnBg = this.add.graphics();
      this.muteBtnText = this.add.text(0, 0, "\u97F3\u6548 \u958B", {
        fontFamily: FONT_BODY,
        fontSize: "13px",
        fontStyle: "bold",
        color: "#ffffff"
      }).setOrigin(0.5);
      this.muteHitZone = this.add.zone(0, 0, 68, 36).setInteractive({ useHandCursor: true }).on("pointerdown", () => {
        this.game.events.emit("ui:toggleMute");
      });
      this.controlsHintBg = this.add.graphics();
      this.controlsHintText = this.add.text(0, 0, "WASD \u79FB\u52D5  |  \u5DE6\u9375 \u7AF9\u7C64\u8FF4\u65CB  |  \u53F3\u9375 / E \u5C0F\u8FAE\u5B50\u62C9\u4EBA  |  \u7A7A\u767D\u9375 \u7FFB\u6EFE  |  Esc \u66AB\u505C", {
        fontFamily: FONT_BODY,
        fontSize: "13px",
        fontStyle: "bold",
        color: "#fff8e1",
        stroke: "#1a0c26",
        strokeThickness: 3
      }).setOrigin(0.5);
      this.hudContainer.add([
        this.hpPanelBg,
        this.hpLabel,
        ...this.hpPips,
        this.chiliBadge,
        this.scorePanelBg,
        this.scoreText,
        this.waveText,
        this.comboText,
        this.muteBtnBg,
        this.muteBtnText,
        this.muteHitZone,
        this.controlsHintBg,
        this.controlsHintText
      ]);
      this.hudContainer.setScrollFactor(0, 0, true);
    }
    buildPracticePrompt() {
      this.practiceContainer = this.add.container(0, 0).setDepth(145).setAlpha(0).setVisible(false);
      this.practiceBg = this.add.graphics();
      const promptCopy = isTouchDevice() ? "\u{1F380} \u7DF4\u7FD2\uFF1A\u6309\u3010\u8FAE\u5B50\u3011\u628A\u6575\u4EBA\u62C9\u904E\u4F86\uFF01" : "\u{1F380} \u7DF4\u7FD2\uFF1A\u7528\u53F3\u9375\u6216 E \u4F38\u51FA\u5C0F\u8FAE\u5B50\u628A\u6575\u4EBA\u62C9\u904E\u4F86\uFF01";
      this.practiceText = this.add.text(0, 0, promptCopy, {
        fontFamily: FONT_BODY,
        fontSize: "16px",
        fontStyle: "bold",
        color: "#fff8e1",
        stroke: "#2b0d1f",
        strokeThickness: 4,
        align: "center"
      }).setOrigin(0.5);
      this.practiceContainer.add([this.practiceBg, this.practiceText]);
      this.practiceContainer.setScrollFactor(0, 0, true);
    }
    drawPracticePill(celebrating) {
      const compact = this.scale.height < 480 || this.scale.width < 700;
      const padX = compact ? 18 : 26;
      const pillH = compact ? 38 : 44;
      const maxW = compact ? Math.min(this.scale.width - 170, 420) : Math.min(this.scale.width - 48, 560);
      const textW = Math.ceil(this.practiceText.width);
      const pillW = Math.min(maxW, Math.max(240, textW + padX * 2));
      const fillCol = celebrating ? 994850 : 2493486;
      const borderCol = celebrating ? 6942894 : 16728193;
      const innerCol = celebrating ? 16769154 : 16766287;
      this.practiceBg.clear();
      this.practiceBg.fillStyle(fillCol, 0.92);
      this.practiceBg.fillRoundedRect(-pillW / 2, -pillH / 2, pillW, pillH, 14);
      this.practiceBg.lineStyle(3, borderCol, 1);
      this.practiceBg.strokeRoundedRect(-pillW / 2, -pillH / 2, pillW, pillH, 14);
      this.practiceBg.lineStyle(1.5, innerCol, 0.8);
      this.practiceBg.strokeRoundedRect(-pillW / 2 + 4, -pillH / 2 + 4, pillW - 8, pillH - 8, 10);
    }
    buildWaveBanner() {
      this.bannerContainer = this.add.container(0, 0).setDepth(150).setAlpha(0);
      this.bannerBg = this.add.graphics();
      this.bannerTitle = this.add.text(0, -10, "", {
        fontFamily: FONT_DISPLAY,
        fontSize: "26px",
        color: "#ffe082",
        stroke: "#3e1400",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.bannerSub = this.add.text(0, 18, "", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#1f0b2e",
        strokeThickness: 3
      }).setOrigin(0.5);
      this.bannerContainer.add([this.bannerBg, this.bannerTitle, this.bannerSub]);
      this.bannerContainer.setScrollFactor(0, 0, true);
    }
    buildTitleOverlay() {
      this.titleContainer = this.add.container(0, 0).setDepth(200);
      this.titleBackdrop = this.add.rectangle(0, 0, 100, 100, 1181727, 0.56).setOrigin(0);
      this.titleBoardBg = this.add.graphics();
      this.titleHeroIcon = this.add.image(0, 0, "hero_base").setScale(0.32).setOrigin(0.5);
      this.tweens.add({
        targets: this.titleHeroIcon,
        scaleY: 0.29,
        scaleX: 0.34,
        duration: 520,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.titleMainText = this.add.text(0, 0, "\u5730\u74DC\u7403\u5927\u53CD\u64CA", {
        fontFamily: FONT_DISPLAY,
        fontSize: "48px",
        fontStyle: "bold",
        color: "#ffd54f",
        stroke: "#4e1900",
        strokeThickness: 9
      }).setOrigin(0.5);
      this.titleSubText = this.add.text(0, 0, "\u53F0\u7063\u591C\u5E02\u751F\u5B58\u52D5\u4F5C\u5927\u4F5C\u6230", {
        fontFamily: FONT_BODY,
        fontSize: "18px",
        fontStyle: "bold",
        color: "#ff80ab",
        stroke: "#1d0724",
        strokeThickness: 4
      }).setOrigin(0.5);
      this.titleHighScoreText = this.add.text(0, 0, "\u6700\u9AD8\u7D00\u9304\uFF1A0 \u5206", {
        fontFamily: FONT_BODY,
        fontSize: "15px",
        fontStyle: "bold",
        color: "#ffe082"
      }).setOrigin(0.5);
      const tipCopy = isTouchDevice() ? "\u6416\u687F\u79FB\u52D5 \u2022 \u3010\u8FAE\u5B50\u3011\u628A\u6575\u4EBA\u62C9\u8FD1\u6688\u7729\n\u3010\u7AF9\u7C64\u3011\u8FF4\u65CB\u7051\u82B1\u751F\u7C89 \u2022 \u3010\u7FFB\u6EFE\u3011\u9583\u907F\uFF01" : "WASD \u79FB\u52D5 \u2022 \u53F3\u9375 / E \u5C0F\u8FAE\u5B50\u62C9\u4EBA\u6688\u7729\n\u5DE6\u9375 \u9577\u7AF9\u7C64\u8FF4\u65CB\u7051\u82B1\u751F\u7C89 \u2022 \u7A7A\u767D\u9375 Q\u5F48\u7FFB\u6EFE";
      this.titleTipsText = this.add.text(0, 0, tipCopy, {
        fontFamily: FONT_BODY,
        fontSize: "14px",
        fontStyle: "bold",
        color: "#f3e5f5",
        align: "center",
        lineSpacing: 6
      }).setOrigin(0.5);
      this.startBtnBg = this.add.graphics();
      this.startBtnText = this.add.text(0, 0, "\u958B\u59CB\u53CD\u64CA\uFF01", {
        fontFamily: FONT_DISPLAY,
        fontSize: "26px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#5e1400",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.startBtnZone = this.add.zone(0, 0, 230, 58).setInteractive({ useHandCursor: true }).on("pointerdown", () => {
        this.game.events.emit("ui:start");
      });
      this.titleContainer.add([
        this.titleBackdrop,
        this.titleBoardBg,
        this.titleHeroIcon,
        this.titleMainText,
        this.titleSubText,
        this.titleHighScoreText,
        this.titleTipsText,
        this.startBtnBg,
        this.startBtnText,
        this.startBtnZone
      ]);
      this.titleContainer.setScrollFactor(0, 0, true);
    }
    buildEndOverlay() {
      this.endContainer = this.add.container(0, 0).setDepth(210);
      this.endBackdrop = this.add.rectangle(0, 0, 100, 100, 1181727, 0.72).setOrigin(0);
      this.endPanelBg = this.add.graphics();
      this.endTitleText = this.add.text(0, 0, "\u5730\u74DC\u7403\u88AB\u5403\u6389\u4E86...", {
        fontFamily: FONT_DISPLAY,
        fontSize: "38px",
        fontStyle: "bold",
        color: "#ff8a80",
        stroke: "#3b0a0a",
        strokeThickness: 7
      }).setOrigin(0.5);
      this.endStatsText = this.add.text(0, 0, "", {
        fontFamily: FONT_BODY,
        fontSize: "18px",
        fontStyle: "bold",
        color: "#fff8e1",
        align: "center",
        lineSpacing: 8
      }).setOrigin(0.5);
      this.retryBtnBg = this.add.graphics();
      this.retryBtnText = this.add.text(0, 0, "\u518D\u6230\u591C\u5E02\uFF01", {
        fontFamily: FONT_DISPLAY,
        fontSize: "24px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#5e1400",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.retryBtnZone = this.add.zone(0, 0, 210, 54).setInteractive({ useHandCursor: true }).on("pointerdown", () => {
        this.game.events.emit("ui:restart");
      });
      this.endContainer.add([
        this.endBackdrop,
        this.endPanelBg,
        this.endTitleText,
        this.endStatsText,
        this.retryBtnBg,
        this.retryBtnText,
        this.retryBtnZone
      ]);
      this.endContainer.setScrollFactor(0, 0, true);
    }
    buildPauseOverlay() {
      this.pauseContainer = this.add.container(0, 0).setDepth(220).setVisible(false);
      this.pauseBackdrop = this.add.rectangle(0, 0, 100, 100, 1181727, 0.72).setOrigin(0).setInteractive();
      this.pausePanelBg = this.add.graphics();
      this.pauseTitleText = this.add.text(0, 0, "\u904A\u6232\u66AB\u505C", {
        fontFamily: FONT_DISPLAY,
        fontSize: "38px",
        fontStyle: "bold",
        color: "#ffd54f",
        stroke: "#4e1900",
        strokeThickness: 7
      }).setOrigin(0.5);
      this.pauseSubText = this.add.text(0, 0, "\u6309 Esc \u9375\u53EF\u5FEB\u901F\u7E7C\u7E8C\u904A\u6232", {
        fontFamily: FONT_BODY,
        fontSize: "14px",
        fontStyle: "bold",
        color: "#f3e5f5",
        stroke: "#1d0724",
        strokeThickness: 3
      }).setOrigin(0.5);
      this.pauseResumeBg = this.add.graphics();
      this.pauseResumeText = this.add.text(0, 0, "\u7E7C\u7E8C", {
        fontFamily: FONT_DISPLAY,
        fontSize: "23px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#5e1400",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.pauseResumeZone = this.add.zone(0, 0, 220, 48).setInteractive({ useHandCursor: true }).on("pointerdown", () => {
        this.game.events.emit("ui:resume");
      }).on("pointerover", () => this.pauseResumeText.setScale(1.06)).on("pointerout", () => this.pauseResumeText.setScale(1));
      this.pauseRestartBg = this.add.graphics();
      this.pauseRestartText = this.add.text(0, 0, "\u91CD\u65B0\u958B\u59CB", {
        fontFamily: FONT_DISPLAY,
        fontSize: "23px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#4a0728",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.pauseRestartZone = this.add.zone(0, 0, 220, 48).setInteractive({ useHandCursor: true }).on("pointerdown", () => {
        this.game.events.emit("ui:restart");
      }).on("pointerover", () => this.pauseRestartText.setScale(1.06)).on("pointerout", () => this.pauseRestartText.setScale(1));
      this.pauseMenuBg = this.add.graphics();
      this.pauseMenuText = this.add.text(0, 0, "\u56DE\u4E3B\u756B\u9762", {
        fontFamily: FONT_DISPLAY,
        fontSize: "23px",
        fontStyle: "bold",
        color: "#fff8e1",
        stroke: "#1a0c26",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.pauseMenuZone = this.add.zone(0, 0, 220, 48).setInteractive({ useHandCursor: true }).on("pointerdown", () => {
        this.game.events.emit("ui:mainMenu");
      }).on("pointerover", () => this.pauseMenuText.setScale(1.06)).on("pointerout", () => this.pauseMenuText.setScale(1));
      this.pauseContainer.add([
        this.pauseBackdrop,
        this.pausePanelBg,
        this.pauseTitleText,
        this.pauseSubText,
        this.pauseResumeBg,
        this.pauseResumeText,
        this.pauseResumeZone,
        this.pauseRestartBg,
        this.pauseRestartText,
        this.pauseRestartZone,
        this.pauseMenuBg,
        this.pauseMenuText,
        this.pauseMenuZone
      ]);
      this.pauseContainer.setScrollFactor(0, 0, true);
    }
    layoutUI() {
      const w = this.scale.width;
      const h = this.scale.height;
      const compact = h < 480 || w < 700;
      const touch = isTouchDevice();
      const leftSafeX = touch || compact ? 64 : 18;
      const topSafeY = compact ? 12 : 16;
      const hpPanelW = 248;
      const hpPanelH = 44;
      this.hpPanelBg.clear();
      this.hpPanelBg.fillStyle(1707046, 0.84);
      this.hpPanelBg.fillRoundedRect(leftSafeX, topSafeY, hpPanelW, hpPanelH, 12);
      this.hpPanelBg.lineStyle(2.5, 16757504, 0.95);
      this.hpPanelBg.strokeRoundedRect(leftSafeX, topSafeY, hpPanelW, hpPanelH, 12);
      this.hpLabel.setPosition(leftSafeX + 12, topSafeY + 13);
      for (let i = 0; i < this.hpPips.length; i++) {
        this.hpPips[i].setPosition(leftSafeX + 76 + i * 21, topSafeY + 22);
      }
      this.chiliBadge.setPosition(leftSafeX + 8, topSafeY + hpPanelH + 6);
      const rightSafeX = w - 16;
      const scoreW = 228;
      const scoreH = 56;
      this.scorePanelBg.clear();
      this.scorePanelBg.fillStyle(1707046, 0.84);
      this.scorePanelBg.fillRoundedRect(rightSafeX - scoreW, topSafeY, scoreW, scoreH, 12);
      this.scorePanelBg.lineStyle(2.5, 16728193, 0.95);
      this.scorePanelBg.strokeRoundedRect(rightSafeX - scoreW, topSafeY, scoreW, scoreH, 12);
      this.scoreText.setPosition(rightSafeX - 12, topSafeY + 6);
      this.waveText.setPosition(rightSafeX - 12, topSafeY + 32);
      this.comboText.setPosition(rightSafeX - 10, topSafeY + scoreH + 6);
      const muteX = rightSafeX - scoreW - 44;
      const muteY = topSafeY + 22;
      this.muteBtnBg.clear();
      this.muteBtnBg.fillStyle(2626363, 0.88);
      this.muteBtnBg.fillRoundedRect(muteX - 34, muteY - 18, 68, 36, 10);
      this.muteBtnBg.lineStyle(2, 58879, 0.9);
      this.muteBtnBg.strokeRoundedRect(muteX - 34, muteY - 18, 68, 36, 10);
      this.muteBtnText.setPosition(muteX, muteY);
      this.muteHitZone.setPosition(muteX, muteY);
      const showHint = !touch && !compact;
      this.controlsHintBg.setVisible(showHint);
      this.controlsHintText.setVisible(showHint);
      if (showHint) {
        const hintW = Math.min(w - 40, 660);
        const hintH = 32;
        const hintY = h - 28;
        this.controlsHintBg.clear();
        this.controlsHintBg.fillStyle(1313055, 0.78);
        this.controlsHintBg.fillRoundedRect(w / 2 - hintW / 2, hintY - hintH / 2, hintW, hintH, 10);
        this.controlsHintBg.lineStyle(1.5, 16766287, 0.55);
        this.controlsHintBg.strokeRoundedRect(w / 2 - hintW / 2, hintY - hintH / 2, hintW, hintH, 10);
        this.controlsHintText.setPosition(w / 2, hintY);
      }
      const practiceY = showHint ? h - 76 : h - 38;
      this.practiceContainer.setPosition(w / 2, practiceY);
      this.practiceText.setFontSize(compact ? "14px" : "16px");
      this.drawPracticePill(this.practiceState === "celebrating");
      this.bannerContainer.setPosition(w / 2, compact ? 112 : 114);
      this.bannerBg.clear();
      this.bannerBg.fillStyle(2034478, 0.9);
      this.bannerBg.fillRoundedRect(-210, -34, 420, 72, 16);
      this.bannerBg.lineStyle(3, 16757504, 1);
      this.bannerBg.strokeRoundedRect(-210, -34, 420, 72, 16);
      this.titleBackdrop.setSize(w, h);
      const boardW = Math.min(w - 36, 560);
      const boardH = compact ? Math.min(h - 24, 326) : 395;
      const bx = w / 2 - boardW / 2;
      const by = h / 2 - boardH / 2;
      this.titleBoardBg.clear();
      this.titleBoardBg.fillStyle(1903403, 0.92);
      this.titleBoardBg.fillRoundedRect(bx, by, boardW, boardH, 22);
      this.titleBoardBg.lineStyle(4, 16757504, 1);
      this.titleBoardBg.strokeRoundedRect(bx, by, boardW, boardH, 22);
      this.titleBoardBg.lineStyle(2, 16728193, 0.85);
      this.titleBoardBg.strokeRoundedRect(bx + 8, by + 8, boardW - 16, boardH - 16, 16);
      if (compact) {
        this.titleHeroIcon.setPosition(bx + 62, by + 64).setScale(0.24);
        this.titleMainText.setFontSize("34px").setPosition(w / 2 + 24, by + 56);
        this.titleSubText.setFontSize("15px").setPosition(w / 2 + 24, by + 94);
        this.titleHighScoreText.setPosition(w / 2, by + 130);
        this.titleTipsText.setPosition(w / 2, by + 178);
      } else {
        this.titleHeroIcon.setPosition(w / 2, by + 58).setScale(0.32);
        this.titleMainText.setFontSize("48px").setPosition(w / 2, by + 132);
        this.titleSubText.setFontSize("18px").setPosition(w / 2, by + 178);
        this.titleHighScoreText.setPosition(w / 2, by + 210);
        this.titleTipsText.setPosition(w / 2, by + 258);
      }
      const startBtnY = by + boardH - (compact ? 46 : 56);
      this.startBtnBg.clear();
      this.startBtnBg.fillStyle(16739584, 1);
      this.startBtnBg.fillRoundedRect(w / 2 - 115, startBtnY - 28, 230, 56, 16);
      this.startBtnBg.lineStyle(3, 16769154, 1);
      this.startBtnBg.strokeRoundedRect(w / 2 - 115, startBtnY - 28, 230, 56, 16);
      this.startBtnText.setPosition(w / 2, startBtnY);
      this.startBtnZone.setPosition(w / 2, startBtnY);
      this.endBackdrop.setSize(w, h);
      const endW = Math.min(w - 36, 460);
      const endH = compact ? Math.min(h - 28, 270) : 290;
      const ex = w / 2 - endW / 2;
      const ey = h / 2 - endH / 2;
      this.endPanelBg.clear();
      this.endPanelBg.fillStyle(1903403, 0.94);
      this.endPanelBg.fillRoundedRect(ex, ey, endW, endH, 20);
      this.endPanelBg.lineStyle(4, 16728193, 1);
      this.endPanelBg.strokeRoundedRect(ex, ey, endW, endH, 20);
      this.endTitleText.setFontSize(compact ? "30px" : "38px").setPosition(w / 2, ey + 56);
      this.endStatsText.setPosition(w / 2, ey + (compact ? 132 : 144));
      const retryY = ey + endH - 48;
      this.retryBtnBg.clear();
      this.retryBtnBg.fillStyle(16739584, 1);
      this.retryBtnBg.fillRoundedRect(w / 2 - 105, retryY - 26, 210, 52, 14);
      this.retryBtnBg.lineStyle(3, 16769154, 1);
      this.retryBtnBg.strokeRoundedRect(w / 2 - 105, retryY - 26, 210, 52, 14);
      this.retryBtnText.setPosition(w / 2, retryY);
      this.retryBtnZone.setPosition(w / 2, retryY);
      this.pauseBackdrop.setSize(w, h);
      const pauseW = Math.min(w - 40, 360);
      const pauseH = compact ? Math.min(h - 24, 300) : 340;
      const px = w / 2 - pauseW / 2;
      const py = h / 2 - pauseH / 2;
      this.pausePanelBg.clear();
      this.pausePanelBg.fillStyle(1903403, 0.95);
      this.pausePanelBg.fillRoundedRect(px, py, pauseW, pauseH, 22);
      this.pausePanelBg.lineStyle(4, 16757504, 1);
      this.pausePanelBg.strokeRoundedRect(px, py, pauseW, pauseH, 22);
      this.pausePanelBg.lineStyle(2, 16728193, 0.85);
      this.pausePanelBg.strokeRoundedRect(px + 8, py + 8, pauseW - 16, pauseH - 16, 16);
      this.pauseTitleText.setFontSize(compact ? "30px" : "36px").setPosition(w / 2, py + (compact ? 42 : 50));
      this.pauseSubText.setPosition(w / 2, py + (compact ? 74 : 88));
      const btnW = Math.min(pauseW - 60, 228);
      const btnH = compact ? 44 : 48;
      const btnGap = compact ? 12 : 16;
      const firstBtnY = py + (compact ? 124 : 144);
      const drawPauseBtn = (bg, txt, zone, cy, fillColor, borderColor) => {
        bg.clear();
        bg.fillStyle(fillColor, 1);
        bg.fillRoundedRect(w / 2 - btnW / 2, cy - btnH / 2, btnW, btnH, 14);
        bg.lineStyle(3, borderColor, 1);
        bg.strokeRoundedRect(w / 2 - btnW / 2, cy - btnH / 2, btnW, btnH, 14);
        txt.setFontSize(compact ? "20px" : "23px").setPosition(w / 2, cy);
        zone.setSize(btnW, btnH).setPosition(w / 2, cy);
      };
      drawPauseBtn(this.pauseResumeBg, this.pauseResumeText, this.pauseResumeZone, firstBtnY, 16739584, 16769154);
      drawPauseBtn(
        this.pauseRestartBg,
        this.pauseRestartText,
        this.pauseRestartZone,
        firstBtnY + btnH + btnGap,
        12720219,
        16744619
      );
      drawPauseBtn(
        this.pauseMenuBg,
        this.pauseMenuText,
        this.pauseMenuZone,
        firstBtnY + (btnH + btnGap) * 2,
        3743828,
        58879
      );
    }
    onHudState(payload) {
      this.currentState = payload;
      for (let i = 0; i < this.hpPips.length; i++) {
        const filled = i < payload.hp;
        this.hpPips[i].setFillStyle(filled ? 16757504 : 3810365, filled ? 1 : 0.7);
      }
      this.chiliBadge.setText(
        payload.chiliBoostRemaining > 0 ? `\u{1F525} \u8FA3\u91AC\u7206\u885D ${payload.chiliBoostRemaining}s` : ""
      );
      this.scoreText.setText(`\u5206\u6578 ${payload.score}`);
      this.waveText.setText(`\u7B2C ${payload.wave}/${payload.maxWaves} \u6CE2  \u5269\u9918 ${payload.enemiesRemaining}`);
      this.comboText.setText(payload.combo >= 2 ? `${payload.combo} \u9023\u64CA\uFF01` : "");
      this.muteBtnText.setText(payload.muted ? "\u97F3\u6548 \u95DC" : "\u97F3\u6548 \u958B");
      this.titleHighScoreText.setText(`\u6700\u9AD8\u7D00\u9304\uFF1A${payload.highScore} \u5206`);
      if (payload.screen === "victory") {
        this.endTitleText.setText("\u591C\u5E02\u9738\u4E3B\u5730\u74DC\u7403\uFF01").setColor("#ffd54f");
      } else if (payload.screen === "gameover") {
        this.endTitleText.setText("\u5730\u74DC\u7403\u88AB\u5403\u6389\u4E86...").setColor("#ff8a80");
      }
      this.endStatsText.setText(
        `\u6700\u7D42\u5206\u6578\uFF1A${payload.score}
\u6700\u9AD8\u7D00\u9304\uFF1A${payload.highScore}
\u6311\u6230\u9032\u5EA6\uFF1A\u7B2C ${payload.wave} / ${payload.maxWaves} \u6CE2`
      );
      this.refreshVisibility();
      this.syncPracticePrompt(payload);
    }
    refreshVisibility() {
      const s = this.currentState.screen;
      this.titleContainer.setVisible(s === "title");
      this.hudContainer.setVisible(s === "playing" || s === "paused");
      this.pauseContainer.setVisible(s === "paused");
      this.endContainer.setVisible(s === "gameover" || s === "victory");
      if (s !== "playing") {
        this.hidePracticePromptImmediate();
      }
      if (s !== "playing" && s !== "paused") {
        this.tweens.killTweensOf(this.bannerContainer);
        this.bannerContainer.setAlpha(0);
      }
    }
    syncPracticePrompt(payload) {
      if (payload.screen !== "playing") {
        this.hidePracticePromptImmediate();
        return;
      }
      if (payload.wave === 1 && !payload.braidPracticeDone) {
        if (this.practiceState !== "active") {
          this.practiceState = "active";
          if (this.practiceHideTimer) {
            this.practiceHideTimer.remove(false);
            this.practiceHideTimer = void 0;
          }
          this.tweens.killTweensOf(this.practiceContainer);
          const promptCopy = isTouchDevice() ? "\u{1F380} \u7DF4\u7FD2\uFF1A\u6309\u3010\u8FAE\u5B50\u3011\u628A\u6575\u4EBA\u62C9\u904E\u4F86\uFF01" : "\u{1F380} \u7DF4\u7FD2\uFF1A\u7528\u53F3\u9375\u6216 E \u4F38\u51FA\u5C0F\u8FAE\u5B50\u628A\u6575\u4EBA\u62C9\u904E\u4F86\uFF01";
          this.practiceText.setText(promptCopy).setColor("#fff8e1");
          this.drawPracticePill(false);
          this.practiceContainer.setVisible(true).setAlpha(0).setScale(0.92);
          this.tweens.add({
            targets: this.practiceContainer,
            alpha: 1,
            scale: 1,
            duration: 260,
            ease: "Back.easeOut",
            onComplete: () => {
              if (this.practiceState !== "active") return;
              this.tweens.add({
                targets: this.practiceContainer,
                scale: 1.03,
                duration: 720,
                yoyo: true,
                repeat: -1,
                ease: "Sine.easeInOut"
              });
            }
          });
        }
      } else if (payload.wave > 1 && this.practiceState === "active") {
        this.hidePracticePromptImmediate();
      }
    }
    onPracticeComplete() {
      if (this.currentState.screen !== "playing") return;
      this.practiceState = "celebrating";
      if (this.practiceHideTimer) {
        this.practiceHideTimer.remove(false);
        this.practiceHideTimer = void 0;
      }
      this.tweens.killTweensOf(this.practiceContainer);
      const celebrateCopy = isTouchDevice() ? "\u2728 \u592A\u68D2\u4E86\uFF01\u6575\u4EBA\u6688\u7729\u4E2D\uFF0C\u5FEB\u6309\u3010\u7AF9\u7C64\u3011\u9023\u64CA\uFF01" : "\u2728 \u592A\u68D2\u4E86\uFF01\u6575\u4EBA\u6688\u7729\u4E2D\uFF0C\u5FEB\u6309\u5DE6\u9375\u9023\u64CA\uFF01";
      this.practiceText.setText(celebrateCopy).setColor("#b9f6ca");
      this.drawPracticePill(true);
      this.practiceContainer.setVisible(true).setAlpha(1).setScale(0.88);
      this.tweens.add({
        targets: this.practiceContainer,
        scale: 1.06,
        duration: 200,
        ease: "Back.easeOut",
        yoyo: true,
        onComplete: () => {
          this.practiceContainer.setScale(1);
        }
      });
      this.practiceHideTimer = this.time.delayedCall(2300, () => {
        this.practiceHideTimer = void 0;
        this.tweens.add({
          targets: this.practiceContainer,
          alpha: 0,
          scale: 0.94,
          duration: 320,
          ease: "Quad.easeIn",
          onComplete: () => {
            if (this.practiceState === "celebrating") {
              this.practiceState = "hidden";
              this.practiceContainer.setVisible(false);
            }
          }
        });
      });
    }
    hidePracticePromptImmediate() {
      if (this.practiceHideTimer) {
        this.practiceHideTimer.remove(false);
        this.practiceHideTimer = void 0;
      }
      this.tweens.killTweensOf(this.practiceContainer);
      this.practiceState = "hidden";
      this.practiceContainer.setVisible(false).setAlpha(0).setScale(1);
    }
    showWaveBanner(data) {
      this.tweens.killTweensOf(this.bannerContainer);
      this.bannerTitle.setText(data.title);
      this.bannerSub.setText(data.subtitle);
      this.bannerContainer.setAlpha(0).setScale(0.88);
      this.tweens.add({
        targets: this.bannerContainer,
        alpha: 1,
        scale: 1,
        duration: 240,
        ease: "Back.easeOut",
        onComplete: () => {
          this.tweens.add({
            targets: this.bannerContainer,
            alpha: 0,
            delay: 1900,
            duration: 380
          });
        }
      });
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser4.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser4.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  function bootGame() {
    const config = {
      type: import_phaser4.default.AUTO,
      parent: "game-container",
      backgroundColor: "#140f1d",
      scale: {
        mode: import_phaser4.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      physics: {
        default: "arcade",
        arcade: {
          gravity: { x: 0, y: 0 },
          debug: false
        }
      },
      scene: [BootScene, GameScene, UIScene],
      callbacks: {
        postBoot: (game) => {
          enableTileSpriteHardwareRepeat(game);
          game.canvas?.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }
      }
    };
    const phaserGame = new import_phaser4.default.Game(config);
    const getGameScene = () => {
      try {
        const s = phaserGame.scene.getScene("GameScene");
        return s && s.sys?.isActive() ? s : null;
      } catch {
        return null;
      }
    };
    window.game = {
      get state() {
        const gs = getGameScene();
        if (gs) {
          return gs.getStateSnapshot();
        }
        return {
          screen: "title",
          score: 0,
          highScore: 0,
          lives: 8,
          hp: 8,
          maxHp: 8,
          wave: 1,
          maxWaves: 6,
          combo: 0,
          enemiesRemaining: 0,
          chiliBoostRemaining: 0,
          braidPracticeDone: false,
          player: { x: 0, y: 0, vx: 0, vy: 0, dashing: false, grabbing: false }
        };
      },
      sim(seconds) {
        const gs = getGameScene();
        if (!gs) return;
        const steps = Math.max(1, Math.round(seconds * 60));
        const dtMs = seconds * 1e3 / steps;
        for (let i = 0; i < steps; i++) {
          gs.stepSimulation(dtMs);
        }
      },
      pause() {
        const gs = getGameScene();
        if (gs) gs.pauseGame();
        else phaserGame.scene.pause("GameScene");
      },
      resume() {
        const gs = getGameScene();
        if (gs) gs.resumeGame();
        else phaserGame.scene.resume("GameScene");
      },
      startGame() {
        const gs = getGameScene();
        gs?.startGame();
      },
      restartGame() {
        const gs = getGameScene();
        gs?.restartGame();
      }
    };
  }
  var fontReady = typeof document !== "undefined" && document.fonts?.ready ? Promise.race([
    document.fonts.ready,
    new Promise((resolve) => setTimeout(resolve, 400))
  ]) : Promise.resolve();
  fontReady.then(() => {
    bootGame();
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXNaeW5Xei9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvQm9vdFNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuZXMvR2FtZVNjZW5lLnRzIiwgIi4uL3NyYy9jb25maWcudHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9wbGF0Zm9ybS50cyIsICIuLi9zcmMvc2NlbmVzL1VJU2NlbmUudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQm9vdFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQm9vdFNjZW5lJztcbmltcG9ydCB7IEdhbWVTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0dhbWVTY2VuZSc7XG5pbXBvcnQgeyBVSVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvVUlTY2VuZSc7XG5cbi8vIFByZXZlbnQgV2ViR0wxIG1pcG1hcCBzZWFtcyBvbiBzZWFtbGVzcyBUaWxlU3ByaXRlcyB3aGVuIHRyaWxpbmVhciBtaXBtYXBwaW5nIGlzIGFjdGl2ZVxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IG5vZGVzID0gKGdhbWUucmVuZGVyZXIgYXMgdW5rbm93biBhcyB7IHJlbmRlck5vZGVzPzogeyBnZXROb2RlPzogKGs6IHN0cmluZykgPT4gYW55IH0gfSlcbiAgICA/LnJlbmRlck5vZGVzO1xuICBjb25zdCBzdWJtaXR0ZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdTdWJtaXR0ZXJUaWxlU3ByaXRlJyk7XG4gIGNvbnN0IHRleHR1cmVyID0gbm9kZXM/LmdldE5vZGU/LignVGV4dHVyZXJUaWxlU3ByaXRlJyk7XG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAodGhpczogYW55LCBjdHg6IGFueSwgZ286IGFueSwgZWw6IGFueSkge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmZ1bmN0aW9uIGJvb3RHYW1lKCk6IHZvaWQge1xuICBjb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxNDBmMWQnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHBoeXNpY3M6IHtcbiAgICAgIGRlZmF1bHQ6ICdhcmNhZGUnLFxuICAgICAgYXJjYWRlOiB7XG4gICAgICAgIGdyYXZpdHk6IHsgeDogMCwgeTogMCB9LFxuICAgICAgICBkZWJ1ZzogZmFsc2UsXG4gICAgICB9LFxuICAgIH0sXG4gICAgc2NlbmU6IFtCb290U2NlbmUsIEdhbWVTY2VuZSwgVUlTY2VuZV0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogKGdhbWUpID0+IHtcbiAgICAgICAgZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWUpO1xuXG4gICAgICAgIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICAgICAgICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSxcbiAgfTtcblxuICBjb25zdCBwaGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG5cbiAgY29uc3QgZ2V0R2FtZVNjZW5lID0gKCk6IEdhbWVTY2VuZSB8IG51bGwgPT4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzID0gcGhhc2VyR2FtZS5zY2VuZS5nZXRTY2VuZSgnR2FtZVNjZW5lJykgYXMgR2FtZVNjZW5lIHwgbnVsbDtcbiAgICAgIHJldHVybiBzICYmIHMuc3lzPy5pc0FjdGl2ZSgpID8gcyA6IG51bGw7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH07XG5cbiAgLy8gRXhwb3NlIHR5cGVkIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgZGV0ZXJtaW5pc3RpYyB0ZXN0aW5nICYgZGVidWdnaW5nXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IGdzID0gZ2V0R2FtZVNjZW5lKCk7XG4gICAgICBpZiAoZ3MpIHtcbiAgICAgICAgcmV0dXJuIGdzLmdldFN0YXRlU25hcHNob3QoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogJ3RpdGxlJyBhcyBjb25zdCxcbiAgICAgICAgc2NvcmU6IDAsXG4gICAgICAgIGhpZ2hTY29yZTogMCxcbiAgICAgICAgbGl2ZXM6IDgsXG4gICAgICAgIGhwOiA4LFxuICAgICAgICBtYXhIcDogOCxcbiAgICAgICAgd2F2ZTogMSxcbiAgICAgICAgbWF4V2F2ZXM6IDYsXG4gICAgICAgIGNvbWJvOiAwLFxuICAgICAgICBlbmVtaWVzUmVtYWluaW5nOiAwLFxuICAgICAgICBjaGlsaUJvb3N0UmVtYWluaW5nOiAwLFxuICAgICAgICBicmFpZFByYWN0aWNlRG9uZTogZmFsc2UsXG4gICAgICAgIHBsYXllcjogeyB4OiAwLCB5OiAwLCB2eDogMCwgdnk6IDAsIGRhc2hpbmc6IGZhbHNlLCBncmFiYmluZzogZmFsc2UgfSxcbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBncyA9IGdldEdhbWVTY2VuZSgpO1xuICAgICAgaWYgKCFncykgcmV0dXJuO1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHRNcyA9IChzZWNvbmRzICogMTAwMCkgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBncy5zdGVwU2ltdWxhdGlvbihkdE1zKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgY29uc3QgZ3MgPSBnZXRHYW1lU2NlbmUoKTtcbiAgICAgIGlmIChncykgZ3MucGF1c2VHYW1lKCk7XG4gICAgICBlbHNlIHBoYXNlckdhbWUuc2NlbmUucGF1c2UoJ0dhbWVTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgY29uc3QgZ3MgPSBnZXRHYW1lU2NlbmUoKTtcbiAgICAgIGlmIChncykgZ3MucmVzdW1lR2FtZSgpO1xuICAgICAgZWxzZSBwaGFzZXJHYW1lLnNjZW5lLnJlc3VtZSgnR2FtZVNjZW5lJyk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBjb25zdCBncyA9IGdldEdhbWVTY2VuZSgpO1xuICAgICAgZ3M/LnN0YXJ0R2FtZSgpO1xuICAgIH0sXG4gICAgcmVzdGFydEdhbWUoKSB7XG4gICAgICBjb25zdCBncyA9IGdldEdhbWVTY2VuZSgpO1xuICAgICAgZ3M/LnJlc3RhcnRHYW1lKCk7XG4gICAgfSxcbiAgfTtcbn1cblxuLy8gV2FpdCBicmllZmx5IGZvciBvZmZsaW5lIEBmb250LWZhY2UgZm9udHMgc28gQ2FudmFzIHRleHQgcmVuZGVycyBjbGVhbmx5XG5jb25zdCBmb250UmVhZHkgPVxuICB0eXBlb2YgZG9jdW1lbnQgIT09ICd1bmRlZmluZWQnICYmIGRvY3VtZW50LmZvbnRzPy5yZWFkeVxuICAgID8gUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICAgIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiBzZXRUaW1lb3V0KHJlc29sdmUsIDQwMCkpLFxuICAgICAgXSlcbiAgICA6IFByb21pc2UucmVzb2x2ZSgpO1xuXG5mb250UmVhZHkudGhlbigoKSA9PiB7XG4gIGJvb3RHYW1lKCk7XG59KTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5cbmV4cG9ydCBjbGFzcyBCb290U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0Jvb3RTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICAvLyBCYWNrZ3JvdW5kIGZsb29yIHRpbGVcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Zsb29yX3RpbGUnLCAnYXNzZXRzL2JhY2tncm91bmRzL25pZ2h0X21hcmtldF9mbG9vci5wbmcnKTtcblxuICAgIC8vIFN0YXRpYyBiYXNlIHNwcml0ZXNcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hlcm9fYmFzZScsICdhc3NldHMvc3ByaXRlcy9oZXJvX3N3ZWV0X3BvdGF0by5wbmcnKTtcblxuICAgIC8vIEN1dGUgRWFzdHdhcmQtaW5zcGlyZWQgcGl4ZWwtYXJ0IG5pZ2h0IG1hcmtldCBlbmVtaWVzXG4gICAgdGhpcy5sb2FkLmltYWdlKCdweF9lbmVteV9mb29kaWUnLCAnYXNzZXRzL3Nwcml0ZXMvcHhfZW5lbXlfZm9vZGllLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncHhfZW5lbXlfdG9mdScsICdhc3NldHMvc3ByaXRlcy9weF9lbmVteV90b2Z1LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncHhfZW5lbXlfYm9iYScsICdhc3NldHMvc3ByaXRlcy9weF9lbmVteV9ib2JhLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncHhfZW5lbXlfZ2x1dHRvbicsICdhc3NldHMvc3ByaXRlcy9weF9lbmVteV9nbHV0dG9uLnBuZycpO1xuXG4gICAgLy8gRGlzdGluY3QgbmlnaHQgbWFya2V0IHN0YWxsc1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RhbGxfc3dlZXRfcG90YXRvJywgJ2Fzc2V0cy9zcHJpdGVzL3N0YWxsX3N3ZWV0X3BvdGF0by5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N0YWxsX3N0aW5reV90b2Z1JywgJ2Fzc2V0cy9zcHJpdGVzL3N0YWxsX3N0aW5reV90b2Z1LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RhbGxfc3Rpbmt5X3RvZnVfY3Jpc3B5JywgJ2Fzc2V0cy9zcHJpdGVzL3N0YWxsX3N0aW5reV90b2Z1X2NyaXNweS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N0YWxsX2JvYmFfdGVhJywgJ2Fzc2V0cy9zcHJpdGVzL3N0YWxsX2JvYmFfdGVhLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RhbGxfc2F1c2FnZScsICdhc3NldHMvc3ByaXRlcy9zdGFsbF9zYXVzYWdlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RhbGxfYmFsbG9vbl9kYXJ0JywgJ2Fzc2V0cy9zcHJpdGVzL3N0YWxsX2JhbGxvb25fZGFydC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3N0YWxsX2JsYWNrX3RlYScsICdhc3NldHMvc3ByaXRlcy9zdGFsbF9ibGFja190ZWEucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdGFsbF9wb3Bjb3JuX2NoaWNrZW4nLCAnYXNzZXRzL3Nwcml0ZXMvc3RhbGxfcG9wY29ybl9jaGlja2VuLnBuZycpO1xuXG4gICAgLy8gV2VhcG9ucywgcGlja3VwcywgaGF6YXJkcywgcHJvamVjdGlsZXNcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dlYXBvbl9za2V3ZXInLCAnYXNzZXRzL3Nwcml0ZXMvd2VhcG9uX3NrZXdlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BpY2t1cF9ib2JhJywgJ2Fzc2V0cy9zcHJpdGVzL3BpY2t1cF9ib2JhLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGlja3VwX2NoaWxpJywgJ2Fzc2V0cy9zcHJpdGVzL3BpY2t1cF9jaGlsaS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hhemFyZF9wdWRkbGUnLCAnYXNzZXRzL3Nwcml0ZXMvaGF6YXJkX3B1ZGRsZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Byb2pfdG9mdScsICdhc3NldHMvc3ByaXRlcy9wcm9qX3RvZnUucG5nJyk7XG5cbiAgICAvLyBBbmltYXRlZCBzcHJpdGVzaGVldHMgKGV4YWN0IG1ldGFkYXRhIGZyb20gYXNzZXRfYWRkX2FuaW1hdGlvbilcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ2hlcm9fYm91bmNlX3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL2hlcm9fYm91bmNlX2FuaW1fOHg0LnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDI1NixcbiAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdweF9mb29kaWVfcnVuX3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL3B4X2VuZW15X2Zvb2RpZV9ydW5fOHg0LnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdweF90b2Z1X3dhbGtfc2hlZXQnLCAnYXNzZXRzL3Nwcml0ZXMvcHhfZW5lbXlfdG9mdV93YWxrXzh4NC5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIH0pO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgncHhfYm9iYV9kYXNoX3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL3B4X2VuZW15X2JvYmFfZGFzaF84eDQucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ3B4X2dsdXR0b25fd2Fsa19zaGVldCcsICdhc3NldHMvc3ByaXRlcy9weF9lbmVteV9nbHV0dG9uX3dhbGtfOHg0LnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDUxMixcbiAgICAgIGZyYW1lSGVpZ2h0OiA1MTIsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuYXBwbHlQaXhlbEFydEZpbHRlcmluZygpO1xuICAgIHRoaXMuY3JlYXRlUGFydGljbGVUZXh0dXJlcygpO1xuICAgIHRoaXMuY3JlYXRlQW5pbWF0aW9ucygpO1xuXG4gICAgLy8gTGF1bmNoIGxpdmUgR2FtZVNjZW5lIGFuZCBIVUQvTWVudSBVSVNjZW5lIHRvZ2V0aGVyXG4gICAgdGhpcy5zY2VuZS5zdGFydCgnR2FtZVNjZW5lJyk7XG4gICAgdGhpcy5zY2VuZS5sYXVuY2goJ1VJU2NlbmUnKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlQaXhlbEFydEZpbHRlcmluZygpOiB2b2lkIHtcbiAgICAvLyBLZWVwIGFsbCBwaXhlbC1hcnQgbW9uc3RlciBzcHJpdGVzICYgYW5pbWF0aW9uIHNoZWV0cyByYXpvci1zaGFycCB3aXRoIG5lYXJlc3QtbmVpZ2hib3Igc2FtcGxpbmdcbiAgICBjb25zdCBwaXhlbEtleXMgPSBbXG4gICAgICAncHhfZW5lbXlfZm9vZGllJyxcbiAgICAgICdweF9lbmVteV90b2Z1JyxcbiAgICAgICdweF9lbmVteV9ib2JhJyxcbiAgICAgICdweF9lbmVteV9nbHV0dG9uJyxcbiAgICAgICdweF9mb29kaWVfcnVuX3NoZWV0JyxcbiAgICAgICdweF90b2Z1X3dhbGtfc2hlZXQnLFxuICAgICAgJ3B4X2JvYmFfZGFzaF9zaGVldCcsXG4gICAgICAncHhfZ2x1dHRvbl93YWxrX3NoZWV0JyxcbiAgICBdO1xuICAgIGZvciAoY29uc3Qga2V5IG9mIHBpeGVsS2V5cykge1xuICAgICAgaWYgKHRoaXMudGV4dHVyZXMuZXhpc3RzKGtleSkpIHtcbiAgICAgICAgdGhpcy50ZXh0dXJlcy5nZXQoa2V5KS5zZXRGaWx0ZXIoUGhhc2VyLlRleHR1cmVzLkZpbHRlck1vZGUuTkVBUkVTVCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQYXJ0aWNsZVRleHR1cmVzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3BhcnRpY2xlX3BlYW51dCcpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZjVjOTdiLCAxKTtcbiAgICAgIGcuZmlsbENpcmNsZSg2LCA2LCA1KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZDk5YjQzLCAxKTtcbiAgICAgIGcuZmlsbENpcmNsZSg0LCA1LCAyLjUpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ3BhcnRpY2xlX3BlYW51dCcsIDEyLCAxMik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdwYXJ0aWNsZV9zcGFyaycpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmZGU3LCAxKTtcbiAgICAgIGcuZmlsbFBvaW50cyhcbiAgICAgICAgW1xuICAgICAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKDgsIDApLFxuICAgICAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKDEyLCA4KSxcbiAgICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMig4LCAxNiksXG4gICAgICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoNCwgOCksXG4gICAgICAgIF0sXG4gICAgICAgIHRydWVcbiAgICAgICk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZDU0ZiwgMC45KTtcbiAgICAgIGcuZmlsbENpcmNsZSg4LCA4LCAzKTtcbiAgICAgIGcuZ2VuZXJhdGVUZXh0dXJlKCdwYXJ0aWNsZV9zcGFyaycsIDE2LCAxNik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdwYXJ0aWNsZV9zdGFyJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgY3ggPSAxNjtcbiAgICAgIGNvbnN0IGN5ID0gMTY7XG4gICAgICBjb25zdCBvdXRlciA9IDE0O1xuICAgICAgY29uc3QgaW5uZXIgPSA2O1xuICAgICAgY29uc3QgcHRzOiBQaGFzZXIuTWF0aC5WZWN0b3IyW10gPSBbXTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTA7IGkrKykge1xuICAgICAgICBjb25zdCByID0gaSAlIDIgPT09IDAgPyBvdXRlciA6IGlubmVyO1xuICAgICAgICBjb25zdCBhID0gKGkgKiBNYXRoLlBJKSAvIDUgLSBNYXRoLlBJIC8gMjtcbiAgICAgICAgcHRzLnB1c2gobmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoY3ggKyBNYXRoLmNvcyhhKSAqIHIsIGN5ICsgTWF0aC5zaW4oYSkgKiByKSk7XG4gICAgICB9XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZWIzYiwgMSk7XG4gICAgICBnLmZpbGxQb2ludHMocHRzLCB0cnVlKTtcbiAgICAgIGcubGluZVN0eWxlKDIuNSwgMHg1ZDFiMDAsIDEpO1xuICAgICAgZy5zdHJva2VQb2ludHMocHRzLCB0cnVlLCB0cnVlKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmZmZmLCAwLjkpO1xuICAgICAgZy5maWxsQ2lyY2xlKGN4LCBjeSwgNCk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgncGFydGljbGVfc3RhcicsIDMyLCAzMik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG5cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdwYXJ0aWNsZV9yaW5nJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgZy5saW5lU3R5bGUoNCwgMHhmZmUwODIsIDAuOTUpO1xuICAgICAgZy5zdHJva2VDaXJjbGUoMzIsIDMyLCAyOCk7XG4gICAgICBnLmxpbmVTdHlsZSgyLCAweGZmZmZmZiwgMC44NSk7XG4gICAgICBnLnN0cm9rZUNpcmNsZSgzMiwgMzIsIDI0KTtcbiAgICAgIGcuZ2VuZXJhdGVUZXh0dXJlKCdwYXJ0aWNsZV9yaW5nJywgNjQsIDY0KTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3BhcnRpY2xlX2JvYmEnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBnLmZpbGxTdHlsZSgweDIzMTQwZSwgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMTAsIDEwLCA5KTtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4NGQyYzFjLCAxKTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKDEwLCAxMCwgOC41KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmZmZmLCAwLjc1KTtcbiAgICAgIGcuZmlsbENpcmNsZSg3LCA3LCAyLjgpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ3BhcnRpY2xlX2JvYmEnLCAyMCwgMjApO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygncGFydGljbGVfc3RpbmsnKSkge1xuICAgICAgY29uc3QgZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBnLmZpbGxTdHlsZSgweDhiYzM0YSwgMC40Mik7XG4gICAgICBnLmZpbGxDaXJjbGUoMzIsIDMyLCAzMCk7XG4gICAgICBnLmZpbGxTdHlsZSgweGM2ZmYwMCwgMC4zNSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMjYsIDI2LCAxOCk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgncGFydGljbGVfc3RpbmsnLCA2NCwgNjQpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygncGFydGljbGVfY29pbicpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZkNTRmLCAxKTtcbiAgICAgIGcuZmlsbENpcmNsZSgxMiwgMTIsIDExKTtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4YjI2YTAwLCAxKTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKDEyLCAxMiwgMTApO1xuICAgICAgZy5maWxsU3R5bGUoMHhmZmY1OWQsIDEpO1xuICAgICAgZy5maWxsUmVjdCgxMCwgNiwgNCwgMTIpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ3BhcnRpY2xlX2NvaW4nLCAyNCwgMjQpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygncGFydGljbGVfZ2xvdycpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZhYTMzLCAwLjIyKTtcbiAgICAgIGcuZmlsbENpcmNsZSg2NCwgNjQsIDYyKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZkZDc3LCAwLjE4KTtcbiAgICAgIGcuZmlsbENpcmNsZSg2NCwgNjQsIDM0KTtcbiAgICAgIGcuZ2VuZXJhdGVUZXh0dXJlKCdwYXJ0aWNsZV9nbG93JywgMTI4LCAxMjgpO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygncGFydGljbGVfc2hhZG93JykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgZy5maWxsU3R5bGUoMHgwOTA1MTAsIDAuNDUpO1xuICAgICAgZy5maWxsRWxsaXBzZSgzMiwgMTYsIDU2LCAyNCk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgncGFydGljbGVfc2hhZG93JywgNjQsIDMyKTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cblxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3BhcnRpY2xlX2Zvb3RwcmludCcpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4OWM1NTE4LCAwLjY1KTtcbiAgICAgIGcuZmlsbEVsbGlwc2UoOCwgOCwgMTIsIDgpO1xuICAgICAgZy5nZW5lcmF0ZVRleHR1cmUoJ3BhcnRpY2xlX2Zvb3RwcmludCcsIDE2LCAxNik7XG4gICAgICBnLmRlc3Ryb3koKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUFuaW1hdGlvbnMoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFuaW1zLmV4aXN0cygnaGVyb19ib3VuY2UnKSkge1xuICAgICAgdGhpcy5hbmltcy5jcmVhdGUoe1xuICAgICAgICBrZXk6ICdoZXJvX2JvdW5jZScsXG4gICAgICAgIGZyYW1lczogdGhpcy5hbmltcy5nZW5lcmF0ZUZyYW1lTnVtYmVycygnaGVyb19ib3VuY2Vfc2hlZXQnLCB7IHN0YXJ0OiAyLCBlbmQ6IDEzIH0pLFxuICAgICAgICBmcmFtZVJhdGU6IDEzLFxuICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmFuaW1zLmV4aXN0cygncHhfZm9vZGllX3J1bicpKSB7XG4gICAgICB0aGlzLmFuaW1zLmNyZWF0ZSh7XG4gICAgICAgIGtleTogJ3B4X2Zvb2RpZV9ydW4nLFxuICAgICAgICBmcmFtZXM6IHRoaXMuYW5pbXMuZ2VuZXJhdGVGcmFtZU51bWJlcnMoJ3B4X2Zvb2RpZV9ydW5fc2hlZXQnLCB7IHN0YXJ0OiAyLCBlbmQ6IDE3IH0pLFxuICAgICAgICBmcmFtZVJhdGU6IDEyLFxuICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmFuaW1zLmV4aXN0cygncHhfdG9mdV93YWxrJykpIHtcbiAgICAgIHRoaXMuYW5pbXMuY3JlYXRlKHtcbiAgICAgICAga2V5OiAncHhfdG9mdV93YWxrJyxcbiAgICAgICAgZnJhbWVzOiB0aGlzLmFuaW1zLmdlbmVyYXRlRnJhbWVOdW1iZXJzKCdweF90b2Z1X3dhbGtfc2hlZXQnLCB7IHN0YXJ0OiAyLCBlbmQ6IDE3IH0pLFxuICAgICAgICBmcmFtZVJhdGU6IDExLFxuICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmFuaW1zLmV4aXN0cygncHhfYm9iYV9kYXNoJykpIHtcbiAgICAgIHRoaXMuYW5pbXMuY3JlYXRlKHtcbiAgICAgICAga2V5OiAncHhfYm9iYV9kYXNoJyxcbiAgICAgICAgZnJhbWVzOiB0aGlzLmFuaW1zLmdlbmVyYXRlRnJhbWVOdW1iZXJzKCdweF9ib2JhX2Rhc2hfc2hlZXQnLCB7IHN0YXJ0OiAyLCBlbmQ6IDE3IH0pLFxuICAgICAgICBmcmFtZVJhdGU6IDE0LFxuICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmFuaW1zLmV4aXN0cygncHhfZ2x1dHRvbl93YWxrJykpIHtcbiAgICAgIHRoaXMuYW5pbXMuY3JlYXRlKHtcbiAgICAgICAga2V5OiAncHhfZ2x1dHRvbl93YWxrJyxcbiAgICAgICAgZnJhbWVzOiB0aGlzLmFuaW1zLmdlbmVyYXRlRnJhbWVOdW1iZXJzKCdweF9nbHV0dG9uX3dhbGtfc2hlZXQnLCB7IHN0YXJ0OiAyLCBlbmQ6IDE3IH0pLFxuICAgICAgICBmcmFtZVJhdGU6IDEwLFxuICAgICAgICByZXBlYXQ6IC0xLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgRU5FTVlfU1RBVFMsXG4gIEZPTlRfQk9EWSxcbiAgRk9OVF9ESVNQTEFZLFxuICBNQVhfV0FWRVMsXG4gIFBMQVlFUl9DT05GSUcsXG4gIFBVRERMRVMsXG4gIFNUQUxMUyxcbiAgV0FMTF9NQVJHSU4sXG4gIFdBVkVTLFxuICBXT1JMRF9ILFxuICBXT1JMRF9XLFxufSBmcm9tICcuLi9jb25maWcnO1xuaW1wb3J0IHsgYXVkaW9NYW5hZ2VyIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgbG9hZFNhdmVEYXRhLCByZWdpc3RlckF1dG9TYXZlLCBzYXZlUHJvZ3Jlc3MsIHNldFRvdWNoR2FtZXBsYXlDb250cm9scyB9IGZyb20gJy4uL3BsYXRmb3JtJztcbmltcG9ydCB7IEVuZW15S2luZCwgR2FtZVNjcmVlbiwgR2FtZVN0YXRlU25hcHNob3QsIFBpY2t1cEtpbmQsIFNhdmVEYXRhIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgRW5lbXlFbnRpdHkge1xuICBpZDogbnVtYmVyO1xuICBraW5kOiBFbmVteUtpbmQ7XG4gIHNwcml0ZTogUGhhc2VyLlBoeXNpY3MuQXJjYWRlLlNwcml0ZTtcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGhwQmFyQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGhwQmFyRmlsbDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgc3R1blRleHQ/OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3R1blN0YXJzPzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW107XG4gIGhwOiBudW1iZXI7XG4gIG1heEhwOiBudW1iZXI7XG4gIHN0dW5UaW1lcjogbnVtYmVyO1xuICBrbm9ja2JhY2tUaW1lcjogbnVtYmVyO1xuICBncmFiYmVkOiBib29sZWFuO1xuICBhdHRhY2tDb29sZG93bjogbnVtYmVyO1xuICBoaXRGbGFzaFRpbWVyOiBudW1iZXI7XG4gIHN0aW5rU2xvd1RpbWVyOiBudW1iZXI7XG4gIGJhcmtDb29sZG93bjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQm9vbWVyYW5nRW50aXR5IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHJldHVybmluZzogYm9vbGVhbjtcbiAgZGlzdFRyYXZlbGVkOiBudW1iZXI7XG4gIG1heERpc3Q6IG51bWJlcjtcbiAgaGl0SWRzT3V0OiBTZXQ8bnVtYmVyPjtcbiAgaGl0SWRzQmFjazogU2V0PG51bWJlcj47XG4gIGxpZmVNczogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRW5lbXlQcm9qRW50aXR5IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIHNwaW46IG51bWJlcjtcbiAgZGFtYWdlOiBudW1iZXI7XG4gIGxpZmVNczogbnVtYmVyO1xuICByYWRpdXM6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFBpY2t1cEVudGl0eSB7XG4gIGtpbmQ6IFBpY2t1cEtpbmQ7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBiYXNlWTogbnVtYmVyO1xuICBib2JQaGFzZTogbnVtYmVyO1xuICBsaWZlTXM6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFN0aW5reUNsb3VkRW50aXR5IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICByYWRpdXM6IG51bWJlcjtcbiAgbGlmZU1zOiBudW1iZXI7XG4gIG1heExpZmVNczogbnVtYmVyO1xuICB0aWNrVGltZXI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIEdyYWJTdGF0ZSB7XG4gIGFjdGl2ZTogYm9vbGVhbjtcbiAgcGhhc2U6ICdleHRlbmRpbmcnIHwgJ3JldHJhY3RpbmcnO1xuICB0aXBYOiBudW1iZXI7XG4gIHRpcFk6IG51bWJlcjtcbiAgZGlyWDogbnVtYmVyO1xuICBkaXJZOiBudW1iZXI7XG4gIGRpc3Q6IG51bWJlcjtcbiAgY2F1Z2h0RW5lbXk6IEVuZW15RW50aXR5IHwgbnVsbDtcbiAgY2F1Z2h0UGlja3VwOiBQaWNrdXBFbnRpdHkgfCBudWxsO1xufVxuXG5pbnRlcmZhY2UgR3JhYlRhcmdldENhbmRpZGF0ZSB7XG4gIGtpbmQ6ICdlbmVteScgfCAncGlja3VwJztcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xuICBhbmdsZTogbnVtYmVyO1xuICBkaXN0OiBudW1iZXI7XG4gIGVuZW15PzogRW5lbXlFbnRpdHk7XG4gIHBpY2t1cD86IFBpY2t1cEVudGl0eTtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBzYXZlRGF0YTogU2F2ZURhdGEgPSB7IHNjaGVtYVZlcnNpb246IDEsIGhpZ2hTY29yZTogMCwgYmVzdFdhdmU6IDEsIG11dGVkOiBmYWxzZSB9O1xuICBwcml2YXRlIHVuc3ViQXV0b1NhdmU6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIC8vIFBsYXllciBzdGF0ZVxuICBwcml2YXRlIHBsYXllciE6IFBoYXNlci5QaHlzaWNzLkFyY2FkZS5TcHJpdGU7XG4gIHByaXZhdGUgcGxheWVyU2hhZG93ITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNoaWxpQXVyYSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBhaW1SZXRpY2xlITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBsYXllclN0YXR1c0dyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGJyYWlkR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbWVsZWVTbGFzaEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgaHAgPSBQTEFZRVJfQ09ORklHLm1heEhwO1xuICBwcml2YXRlIG1heEhwID0gUExBWUVSX0NPTkZJRy5tYXhIcDtcbiAgcHJpdmF0ZSBzY29yZSA9IDA7XG4gIHByaXZhdGUgY29tYm8gPSAwO1xuICBwcml2YXRlIGNvbWJvVGltZXIgPSAwO1xuICBwcml2YXRlIHdhdmVJbmRleCA9IDA7XG5cbiAgLy8gVGltZXJzICYgZmVlbCBzdGF0ZVxuICBwcml2YXRlIGRhc2hUaW1lciA9IDA7XG4gIHByaXZhdGUgZGFzaENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBwcmV2RGFzaENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBkYXNoUmVhZHlGbGFzaFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBkYXNoR2hvc3RUaW1lciA9IDA7XG4gIHByaXZhdGUgZGFzaERpclggPSAxO1xuICBwcml2YXRlIGRhc2hEaXJZID0gMDtcbiAgcHJpdmF0ZSBpbnZ1bG5UaW1lciA9IDA7XG4gIHByaXZhdGUgZ3JhYkNvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBza2V3ZXJDb29sZG93biA9IDA7XG4gIHByaXZhdGUgY2hpbGlCb29zdFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBoaXRTdG9wVGltZXIgPSAwO1xuICBwcml2YXRlIGZvb3RwcmludFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBzbGlwVGltZXIgPSAwO1xuICBwcml2YXRlIHN0aW5rU2xvd1RpbWVyID0gMDtcbiAgcHJpdmF0ZSBlbGFwc2VkTXMgPSAwO1xuXG4gIC8vIElucHV0IGJ1ZmZlcmluZyB0aW1lcnMgKGVsaW1pbmF0ZXMgZHJvcHBlZCBjbGlja3MvcHJlc3NlcyBuZWFyIGNvb2xkb3duIGVuZClcbiAgcHJpdmF0ZSBkYXNoQnVmZmVyTXMgPSAwO1xuICBwcml2YXRlIGdyYWJCdWZmZXJNcyA9IDA7XG4gIHByaXZhdGUgZ3JhYkJ1ZmZlckF1dG9BaW0gPSBmYWxzZTtcbiAgcHJpdmF0ZSBza2V3ZXJCdWZmZXJNcyA9IDA7XG4gIHByaXZhdGUgc2tld2VyQnVmZmVyQXV0b0FpbSA9IGZhbHNlO1xuICBwcml2YXRlIGxlZnRNb3VzZUhlbGQgPSBmYWxzZTtcblxuICAvLyBXYXZlIHNwYXduZXIgc3RhdGVcbiAgcHJpdmF0ZSBwZW5kaW5nU3Bhd25zOiBFbmVteUtpbmRbXSA9IFtdO1xuICBwcml2YXRlIHNwYXduVGltZXIgPSAwO1xuICBwcml2YXRlIHNwYXduSW50ZXJ2YWwgPSAxMDAwO1xuICBwcml2YXRlIHdhdmVDbGVhckRlbGF5ID0gMDtcbiAgcHJpdmF0ZSBuZXh0RW5lbXlJZCA9IDE7XG4gIHByaXZhdGUgd2F2ZVNwYXduZWRDb3VudCA9IDA7XG4gIHByaXZhdGUgYnJhaWRQcmFjdGljZURvbmUgPSBmYWxzZTtcblxuICAvLyBXb3JsZCBvYmplY3RzXG4gIHByaXZhdGUgZmxvb3JUaWxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgc3RhbGxHcm91cCE6IFBoYXNlci5QaHlzaWNzLkFyY2FkZS5TdGF0aWNHcm91cDtcbiAgcHJpdmF0ZSBzdGlua3lTdGFsbFBvc2l0aW9uczogQXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlcjsgdGltZXI6IG51bWJlciB9PiA9IFtdO1xuICBwcml2YXRlIHB1ZGRsZXM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHJhZGl1czogbnVtYmVyIH0+ID0gW107XG4gIHByaXZhdGUgbGFudGVybkdsb3dzOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2VbXSA9IFtdO1xuXG4gIC8vIEVudGl0aWVzXG4gIHByaXZhdGUgZW5lbWllczogRW5lbXlFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIGJvb21lcmFuZ3M6IEJvb21lcmFuZ0VudGl0eVtdID0gW107XG4gIHByaXZhdGUgZW5lbXlQcm9qZWN0aWxlczogRW5lbXlQcm9qRW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBwaWNrdXBzOiBQaWNrdXBFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIHN0aW5reUNsb3VkczogU3Rpbmt5Q2xvdWRFbnRpdHlbXSA9IFtdO1xuXG4gIHByaXZhdGUgZ3JhYlN0YXRlOiBHcmFiU3RhdGUgPSB7XG4gICAgYWN0aXZlOiBmYWxzZSxcbiAgICBwaGFzZTogJ2V4dGVuZGluZycsXG4gICAgdGlwWDogMCxcbiAgICB0aXBZOiAwLFxuICAgIGRpclg6IDEsXG4gICAgZGlyWTogMCxcbiAgICBkaXN0OiAwLFxuICAgIGNhdWdodEVuZW15OiBudWxsLFxuICAgIGNhdWdodFBpY2t1cDogbnVsbCxcbiAgfTtcblxuICAvLyBJbnB1dFxuICBwcml2YXRlIGN1cnNvcnMhOiBQaGFzZXIuVHlwZXMuSW5wdXQuS2V5Ym9hcmQuQ3Vyc29yS2V5cztcbiAgcHJpdmF0ZSBrZXlzIToge1xuICAgIFc6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgQTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBTOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIEQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgRTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBROiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIEo6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgU1BBQ0U6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgU0hJRlQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gIH07XG4gIHByaXZhdGUgbGFzdEFpbUFuZ2xlID0gMDtcbiAgcHJpdmF0ZSBwb2ludGVyV29ybGRYID0gV09STERfVyAvIDIgKyAxMjA7XG4gIHByaXZhdGUgcG9pbnRlcldvcmxkWSA9IFdPUkxEX0ggLyAyO1xuICBwcml2YXRlIHVzZWRNb3VzZVJlY2VudGx5ID0gZmFsc2U7XG4gIHByaXZhdGUgZ3BQcmV2QnV0dG9ucyA9IHsgYTogZmFsc2UsIGI6IGZhbHNlLCB4OiBmYWxzZSB9O1xuXG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgd2luZG93Qmx1ckhhbmRsZXI/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIHZpc2liaWxpdHlIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0dhbWVTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgaW5pdCgpOiB2b2lkIHtcbiAgICAvLyBSZXNldCBhbGwgcGVyLXJ1biBzdGF0ZSBjbGVhbmx5IG9uIHJlc3RhcnRcbiAgICB0aGlzLnNjcmVlbiA9ICd0aXRsZSc7XG4gICAgdGhpcy5ocCA9IFBMQVlFUl9DT05GSUcubWF4SHA7XG4gICAgdGhpcy5tYXhIcCA9IFBMQVlFUl9DT05GSUcubWF4SHA7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5jb21ibyA9IDA7XG4gICAgdGhpcy5jb21ib1RpbWVyID0gMDtcbiAgICB0aGlzLndhdmVJbmRleCA9IDA7XG5cbiAgICB0aGlzLmRhc2hUaW1lciA9IDA7XG4gICAgdGhpcy5kYXNoQ29vbGRvd24gPSAwO1xuICAgIHRoaXMucHJldkRhc2hDb29sZG93biA9IDA7XG4gICAgdGhpcy5kYXNoUmVhZHlGbGFzaFRpbWVyID0gMDtcbiAgICB0aGlzLmRhc2hHaG9zdFRpbWVyID0gMDtcbiAgICB0aGlzLmludnVsblRpbWVyID0gMDtcbiAgICB0aGlzLmdyYWJDb29sZG93biA9IDA7XG4gICAgdGhpcy5za2V3ZXJDb29sZG93biA9IDA7XG4gICAgdGhpcy5jaGlsaUJvb3N0VGltZXIgPSAwO1xuICAgIHRoaXMuaGl0U3RvcFRpbWVyID0gMDtcbiAgICB0aGlzLmZvb3RwcmludFRpbWVyID0gMDtcbiAgICB0aGlzLnNsaXBUaW1lciA9IDA7XG4gICAgdGhpcy5zdGlua1Nsb3dUaW1lciA9IDA7XG4gICAgdGhpcy5lbGFwc2VkTXMgPSAwO1xuXG4gICAgdGhpcy5kYXNoQnVmZmVyTXMgPSAwO1xuICAgIHRoaXMuZ3JhYkJ1ZmZlck1zID0gMDtcbiAgICB0aGlzLnNrZXdlckJ1ZmZlck1zID0gMDtcbiAgICB0aGlzLmxlZnRNb3VzZUhlbGQgPSBmYWxzZTtcblxuICAgIHRoaXMucGVuZGluZ1NwYXducyA9IFtdO1xuICAgIHRoaXMuc3Bhd25UaW1lciA9IDA7XG4gICAgdGhpcy53YXZlQ2xlYXJEZWxheSA9IDA7XG4gICAgdGhpcy5uZXh0RW5lbXlJZCA9IDE7XG4gICAgdGhpcy53YXZlU3Bhd25lZENvdW50ID0gMDtcbiAgICB0aGlzLmJyYWlkUHJhY3RpY2VEb25lID0gZmFsc2U7XG5cbiAgICB0aGlzLmVuZW1pZXMgPSBbXTtcbiAgICB0aGlzLmJvb21lcmFuZ3MgPSBbXTtcbiAgICB0aGlzLmVuZW15UHJvamVjdGlsZXMgPSBbXTtcbiAgICB0aGlzLnBpY2t1cHMgPSBbXTtcbiAgICB0aGlzLnN0aW5reUNsb3VkcyA9IFtdO1xuICAgIHRoaXMuc3Rpbmt5U3RhbGxQb3NpdGlvbnMgPSBbXTtcbiAgICB0aGlzLnB1ZGRsZXMgPSBbXTtcbiAgICB0aGlzLmxhbnRlcm5HbG93cyA9IFtdO1xuXG4gICAgdGhpcy5ncmFiU3RhdGUgPSB7XG4gICAgICBhY3RpdmU6IGZhbHNlLFxuICAgICAgcGhhc2U6ICdleHRlbmRpbmcnLFxuICAgICAgdGlwWDogMCxcbiAgICAgIHRpcFk6IDAsXG4gICAgICBkaXJYOiAxLFxuICAgICAgZGlyWTogMCxcbiAgICAgIGRpc3Q6IDAsXG4gICAgICBjYXVnaHRFbmVteTogbnVsbCxcbiAgICAgIGNhdWdodFBpY2t1cDogbnVsbCxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICAvLyBIeWRyYXRlIHNhdmVkIHByb2dyZXNzIGFzeW5jaHJvbm91c2x5IHdpdGhvdXQgYmxvY2tpbmcgYm9vdFxuICAgIGxvYWRTYXZlRGF0YSgpLnRoZW4oKGxvYWRlZCkgPT4ge1xuICAgICAgdGhpcy5zYXZlRGF0YSA9IGxvYWRlZDtcbiAgICAgIGF1ZGlvTWFuYWdlci5zZXRNdXRlZChsb2FkZWQubXV0ZWQpO1xuICAgICAgdGhpcy5lbWl0SHVkU3RhdGUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMudW5zdWJBdXRvU2F2ZSA9IHJlZ2lzdGVyQXV0b1NhdmUoKCkgPT4gKHtcbiAgICAgIC4uLnRoaXMuc2F2ZURhdGEsXG4gICAgICBoaWdoU2NvcmU6IE1hdGgubWF4KHRoaXMuc2F2ZURhdGEuaGlnaFNjb3JlLCB0aGlzLnNjb3JlKSxcbiAgICAgIGJlc3RXYXZlOiBNYXRoLm1heCh0aGlzLnNhdmVEYXRhLmJlc3RXYXZlLCB0aGlzLndhdmVJbmRleCArIDEpLFxuICAgICAgbXV0ZWQ6IGF1ZGlvTWFuYWdlci5pc011dGVkKCksXG4gICAgfSkpO1xuXG4gICAgLy8gUGh5c2ljcyB3b3JsZCBib3VuZHNcbiAgICB0aGlzLnBoeXNpY3Mud29ybGQuc2V0Qm91bmRzKFxuICAgICAgV0FMTF9NQVJHSU4sXG4gICAgICBXQUxMX01BUkdJTixcbiAgICAgIFdPUkxEX1cgLSBXQUxMX01BUkdJTiAqIDIsXG4gICAgICBXT1JMRF9IIC0gV0FMTF9NQVJHSU4gKiAyXG4gICAgKTtcblxuICAgIC8vIDEuIE5pZ2h0IG1hcmtldCBwYXZlbWVudCBmbG9vciAoc2VhbWxlc3MgVGlsZVNwcml0ZSlcbiAgICB0aGlzLmZsb29yVGlsZSA9IHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZShXT1JMRF9XIC8gMiwgV09STERfSCAvIDIsIFdPUkxEX1csIFdPUkxEX0gsICdmbG9vcl90aWxlJylcbiAgICAgIC5zZXREZXB0aCgtMTAwKTtcbiAgICB0aGlzLmRyYXdNYXJrZXRQZXJpbWV0ZXIoKTtcblxuICAgIC8vIDIuIFNsaXBwZXJ5IG9pbCAvIHNveSBzYXVjZSBwdWRkbGVzXG4gICAgdGhpcy5jcmVhdGVQdWRkbGVzKCk7XG5cbiAgICAvLyAzLiBOaWdodCBtYXJrZXQgc3RhbGxzIHdpdGggZ2xvd2luZyBuZW9uIHNpZ25zXG4gICAgdGhpcy5jcmVhdGVTdGFsbHMoKTtcblxuICAgIC8vIDQuIFBsYXllciAoU3dlZXQgUG90YXRvIEJhbGwpXG4gICAgdGhpcy5jcmVhdGVQbGF5ZXIoKTtcblxuICAgIC8vIDUuIEdyYXBoaWNzIGxheWVycyBmb3IgYnJhaWQgZ3JhYiwgbWVsZWUgc2xhc2gsIHBsYXllciBzdGF0dXMgcmluZ3MsIGFuZCByZXRpY2xlXG4gICAgdGhpcy5wbGF5ZXJTdGF0dXNHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjM1MCk7XG4gICAgdGhpcy5tZWxlZVNsYXNoR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDI0MDApO1xuICAgIHRoaXMuYnJhaWRHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjUwMCk7XG4gICAgdGhpcy5haW1SZXRpY2xlID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyNjAwKTtcblxuICAgIC8vIDYuIENhbWVyYSBzZXR1cFxuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygwLCAwLCBXT1JMRF9XLCBXT1JMRF9IKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zdGFydEZvbGxvdyh0aGlzLnBsYXllciwgdHJ1ZSwgMC4xNCwgMC4xNCk7XG4gICAgdGhpcy51cGRhdGVDYW1lcmFab29tKCk7XG5cbiAgICAvLyA3LiBJbnB1dCBzZXR1cFxuICAgIHRoaXMuc2V0dXBJbnB1dCgpO1xuXG4gICAgLy8gOC4gUmVzaXplICYgYmx1ciBsaXN0ZW5lcnMgKGNsZWFuZWQgdXAgb24gc2h1dGRvd24gc28ga2V5cyBuZXZlciBnZXQgc3R1Y2spXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy51cGRhdGVDYW1lcmFab29tKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcblxuICAgIGNvbnN0IHJlc2V0U3R1Y2tJbnB1dHMgPSAoKSA9PiB7XG4gICAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5yZXNldEtleXMoKTtcbiAgICAgIHRoaXMubGVmdE1vdXNlSGVsZCA9IGZhbHNlO1xuICAgICAgdGhpcy5kYXNoQnVmZmVyTXMgPSAwO1xuICAgICAgdGhpcy5ncmFiQnVmZmVyTXMgPSAwO1xuICAgICAgdGhpcy5za2V3ZXJCdWZmZXJNcyA9IDA7XG4gICAgfTtcbiAgICB0aGlzLndpbmRvd0JsdXJIYW5kbGVyID0gcmVzZXRTdHVja0lucHV0cztcbiAgICB0aGlzLnZpc2liaWxpdHlIYW5kbGVyID0gKCkgPT4ge1xuICAgICAgaWYgKGRvY3VtZW50LmhpZGRlbikgcmVzZXRTdHVja0lucHV0cygpO1xuICAgIH07XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2JsdXInLCB0aGlzLndpbmRvd0JsdXJIYW5kbGVyKTtcbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCd2aXNpYmlsaXR5Y2hhbmdlJywgdGhpcy52aXNpYmlsaXR5SGFuZGxlcik7XG5cbiAgICAvLyA5LiBMaXN0ZW4gdG8gVUkgY29tbWFuZHNcbiAgICB0aGlzLmdhbWUuZXZlbnRzLm9uKCd1aTpzdGFydCcsIHRoaXMuc3RhcnRHYW1lLCB0aGlzKTtcbiAgICB0aGlzLmdhbWUuZXZlbnRzLm9uKCd1aTpyZXN0YXJ0JywgdGhpcy5yZXN0YXJ0R2FtZSwgdGhpcyk7XG4gICAgdGhpcy5nYW1lLmV2ZW50cy5vbigndWk6cmVzdW1lJywgdGhpcy5yZXN1bWVHYW1lLCB0aGlzKTtcbiAgICB0aGlzLmdhbWUuZXZlbnRzLm9uKCd1aTptYWluTWVudScsIHRoaXMucmV0dXJuVG9UaXRsZSwgdGhpcyk7XG4gICAgdGhpcy5nYW1lLmV2ZW50cy5vbigndWk6dG9nZ2xlTXV0ZScsIHRoaXMuaGFuZGxlVG9nZ2xlTXV0ZSwgdGhpcyk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy53aW5kb3dCbHVySGFuZGxlcikge1xuICAgICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignYmx1cicsIHRoaXMud2luZG93Qmx1ckhhbmRsZXIpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMudmlzaWJpbGl0eUhhbmRsZXIpIHtcbiAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndmlzaWJpbGl0eWNoYW5nZScsIHRoaXMudmlzaWJpbGl0eUhhbmRsZXIpO1xuICAgICAgfVxuICAgICAgdGhpcy5nYW1lLmV2ZW50cy5vZmYoJ3VpOnN0YXJ0JywgdGhpcy5zdGFydEdhbWUsIHRoaXMpO1xuICAgICAgdGhpcy5nYW1lLmV2ZW50cy5vZmYoJ3VpOnJlc3RhcnQnLCB0aGlzLnJlc3RhcnRHYW1lLCB0aGlzKTtcbiAgICAgIHRoaXMuZ2FtZS5ldmVudHMub2ZmKCd1aTpyZXN1bWUnLCB0aGlzLnJlc3VtZUdhbWUsIHRoaXMpO1xuICAgICAgdGhpcy5nYW1lLmV2ZW50cy5vZmYoJ3VpOm1haW5NZW51JywgdGhpcy5yZXR1cm5Ub1RpdGxlLCB0aGlzKTtcbiAgICAgIHRoaXMuZ2FtZS5ldmVudHMub2ZmKCd1aTp0b2dnbGVNdXRlJywgdGhpcy5oYW5kbGVUb2dnbGVNdXRlLCB0aGlzKTtcbiAgICAgIGlmICh0aGlzLnVuc3ViQXV0b1NhdmUpIHtcbiAgICAgICAgdGhpcy51bnN1YkF1dG9TYXZlKCk7XG4gICAgICAgIHRoaXMudW5zdWJBdXRvU2F2ZSA9IG51bGw7XG4gICAgICB9XG4gICAgICBzZXRUb3VjaEdhbWVwbGF5Q29udHJvbHMoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgc2V0VG91Y2hHYW1lcGxheUNvbnRyb2xzKGZhbHNlKTtcbiAgICB0aGlzLmVtaXRIdWRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3TWFya2V0UGVyaW1ldGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IGJvcmRlciA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoLTkwKTtcbiAgICBib3JkZXIubGluZVN0eWxlKDgsIDB4M2IxZjRhLCAwLjk1KTtcbiAgICBib3JkZXIuc3Ryb2tlUmVjdChcbiAgICAgIFdBTExfTUFSR0lOIC0gOCxcbiAgICAgIFdBTExfTUFSR0lOIC0gOCxcbiAgICAgIFdPUkxEX1cgLSBXQUxMX01BUkdJTiAqIDIgKyAxNixcbiAgICAgIFdPUkxEX0ggLSBXQUxMX01BUkdJTiAqIDIgKyAxNlxuICAgICk7XG4gICAgYm9yZGVyLmxpbmVTdHlsZSgzLCAweGZmYjMwMCwgMC42NSk7XG4gICAgYm9yZGVyLnN0cm9rZVJlY3QoXG4gICAgICBXQUxMX01BUkdJTiAtIDIsXG4gICAgICBXQUxMX01BUkdJTiAtIDIsXG4gICAgICBXT1JMRF9XIC0gV0FMTF9NQVJHSU4gKiAyICsgNCxcbiAgICAgIFdPUkxEX0ggLSBXQUxMX01BUkdJTiAqIDIgKyA0XG4gICAgKTtcblxuICAgIGNvbnN0IGxhbnRlcm5Db2xvcnMgPSBbMHhmZjUyNTIsIDB4ZmZiMzAwLCAweGZmNDA4MSwgMHgwMGU1ZmZdO1xuICAgIGZvciAobGV0IHggPSAxNDA7IHggPCBXT1JMRF9XIC0gMTAwOyB4ICs9IDE0MCkge1xuICAgICAgY29uc3QgY29sb3IgPSBsYW50ZXJuQ29sb3JzWyh4IC8gMTQwKSAlIGxhbnRlcm5Db2xvcnMubGVuZ3RoXTtcbiAgICAgIGJvcmRlci5maWxsU3R5bGUoY29sb3IsIDAuODUpO1xuICAgICAgYm9yZGVyLmZpbGxDaXJjbGUoeCwgMzQsIDExKTtcbiAgICAgIGJvcmRlci5saW5lU3R5bGUoMiwgMHgzZTFmMGQsIDEpO1xuICAgICAgYm9yZGVyLnN0cm9rZUNpcmNsZSh4LCAzNCwgMTEpO1xuICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSh4LCAzNCwgJ3BhcnRpY2xlX2dsb3cnKVxuICAgICAgICAuc2V0U2NhbGUoMC45KVxuICAgICAgICAuc2V0VGludChjb2xvcilcbiAgICAgICAgLnNldEFscGhhKDAuMzUpXG4gICAgICAgIC5zZXREZXB0aCgtODUpO1xuICAgICAgdGhpcy5sYW50ZXJuR2xvd3MucHVzaChnbG93KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVB1ZGRsZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBwIG9mIFBVRERMRVMpIHtcbiAgICAgIGNvbnN0IGltZyA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShwLngsIHAueSwgJ2hhemFyZF9wdWRkbGUnKVxuICAgICAgICAuc2V0U2NhbGUocC5zY2FsZSAqIDAuOClcbiAgICAgICAgLnNldFJvdGF0aW9uKHAucm90YXRpb24pXG4gICAgICAgIC5zZXRBbHBoYSgwLjcyKVxuICAgICAgICAuc2V0RGVwdGgoLTUwKTtcbiAgICAgIGltZy5zZXREYXRhKCdpc1B1ZGRsZScsIHRydWUpO1xuICAgICAgdGhpcy5wdWRkbGVzLnB1c2goe1xuICAgICAgICB4OiBwLngsXG4gICAgICAgIHk6IHAueSxcbiAgICAgICAgcmFkaXVzOiA4MiAqIHAuc2NhbGUsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVN0YWxscygpOiB2b2lkIHtcbiAgICB0aGlzLnN0YWxsR3JvdXAgPSB0aGlzLnBoeXNpY3MuYWRkLnN0YXRpY0dyb3VwKCk7XG5cbiAgICBmb3IgKGNvbnN0IHMgb2YgU1RBTExTKSB7XG4gICAgICBjb25zdCB0ZXhLZXkgPSBzLnRleHR1cmVLZXk7XG5cbiAgICAgIHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzLngsIHMueSArIDgsICdwYXJ0aWNsZV9zaGFkb3cnKVxuICAgICAgICAuc2V0U2NhbGUoMi43LCAxLjgpXG4gICAgICAgIC5zZXRBbHBoYSgwLjU1KVxuICAgICAgICAuc2V0RGVwdGgoLTQwKTtcblxuICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzLngsIHMueSAtIDQ1LCAncGFydGljbGVfZ2xvdycpXG4gICAgICAgIC5zZXRTY2FsZSgyLjIpXG4gICAgICAgIC5zZXRUaW50KHMubmVvbkNvbG9yKVxuICAgICAgICAuc2V0QWxwaGEoMC4yOClcbiAgICAgICAgLnNldERlcHRoKC0zNSk7XG4gICAgICB0aGlzLmxhbnRlcm5HbG93cy5wdXNoKGdsb3cpO1xuXG4gICAgICBjb25zdCBzdGFsbFNjYWxlID0gMC42NjtcbiAgICAgIGNvbnN0IHN0YWxsID0gdGhpcy5zdGFsbEdyb3VwLmNyZWF0ZShzLngsIHMueSwgdGV4S2V5KSBhcyBQaGFzZXIuUGh5c2ljcy5BcmNhZGUuU3ByaXRlO1xuICAgICAgc3RhbGwuc2V0T3JpZ2luKDAuNSwgMC44OCk7XG4gICAgICBzdGFsbC5zZXRTY2FsZShzdGFsbFNjYWxlKTtcbiAgICAgIHN0YWxsLnNldERlcHRoKHMueSk7XG5cbiAgICAgIC8vIFNsaWdodGx5IHRyaW1tZWQgY2FydCBmb290cHJpbnQgc28gcGxheWVyIGdsaWRlcyBzbW9vdGhseSBhcm91bmQgc3RhbGwgY29ybmVycyB3aXRoIHplcm8gc25hZ3NcbiAgICAgIGNvbnN0IGJvZHlXID0gMTE0O1xuICAgICAgY29uc3QgYm9keUggPSA0ODtcbiAgICAgIHN0YWxsLnNldEJvZHlTaXplKGJvZHlXLCBib2R5SCwgZmFsc2UpO1xuICAgICAgc3RhbGwuc2V0T2Zmc2V0KFxuICAgICAgICBNYXRoLnJvdW5kKChzdGFsbC53aWR0aCAqIHN0YWxsU2NhbGUgLSBib2R5VykgLyAyKSxcbiAgICAgICAgTWF0aC5yb3VuZChzdGFsbC5oZWlnaHQgKiBzdGFsbFNjYWxlICogMC44OCAtIGJvZHlIIC0gOClcbiAgICAgICk7XG4gICAgICBzdGFsbC5yZWZyZXNoQm9keSgpO1xuXG4gICAgICBjb25zdCBzaWduWSA9IHMueSAtIDEyMjtcbiAgICAgIGNvbnN0IHNpZ25XaWR0aCA9IE1hdGgubWF4KDg4LCBzLnNpZ25UZXh0Lmxlbmd0aCAqIDIyICsgMjQpO1xuICAgICAgY29uc3Qgc2lnbkJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aChzLnkgKyA2KTtcbiAgICAgIHNpZ25CZy5maWxsU3R5bGUoMHgxYTBjMjYsIDAuOTIpO1xuICAgICAgc2lnbkJnLmZpbGxSb3VuZGVkUmVjdChzLnggLSBzaWduV2lkdGggLyAyLCBzaWduWSAtIDE3LCBzaWduV2lkdGgsIDM0LCA4KTtcbiAgICAgIHNpZ25CZy5saW5lU3R5bGUoMywgcy5uZW9uQ29sb3IsIDEpO1xuICAgICAgc2lnbkJnLnN0cm9rZVJvdW5kZWRSZWN0KHMueCAtIHNpZ25XaWR0aCAvIDIsIHNpZ25ZIC0gMTcsIHNpZ25XaWR0aCwgMzQsIDgpO1xuXG4gICAgICB0aGlzLmFkZFxuICAgICAgICAudGV4dChzLngsIHNpZ25ZLCBzLnNpZ25UZXh0LCB7XG4gICAgICAgICAgZm9udEZhbWlseTogRk9OVF9CT0RZLFxuICAgICAgICAgIGZvbnRTaXplOiAnMThweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgICBzdHJva2U6IHMubmVvbkhleCxcbiAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0RGVwdGgocy55ICsgNyk7XG5cbiAgICAgIGlmIChzLmtpbmQgPT09ICdzdGlua3lfdG9mdScpIHtcbiAgICAgICAgdGhpcy5zdGlua3lTdGFsbFBvc2l0aW9ucy5wdXNoKHtcbiAgICAgICAgICB4OiBzLngsXG4gICAgICAgICAgeTogcy55ICsgMjIsXG4gICAgICAgICAgdGltZXI6IDI2MDAgKyBNYXRoLnJhbmRvbSgpICogMjAwMCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQbGF5ZXIoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRYID0gV09STERfVyAvIDI7XG4gICAgY29uc3Qgc3RhcnRZID0gV09STERfSCAvIDIgKyA1MDtcblxuICAgIHRoaXMucGxheWVyU2hhZG93ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShzdGFydFgsIHN0YXJ0WSArIDIsICdwYXJ0aWNsZV9zaGFkb3cnKVxuICAgICAgLnNldFNjYWxlKDAuOTUpXG4gICAgICAuc2V0RGVwdGgoc3RhcnRZIC0gMSk7XG5cbiAgICB0aGlzLmNoaWxpQXVyYSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2Uoc3RhcnRYLCBzdGFydFkgLSAyMiwgJ3BhcnRpY2xlX2dsb3cnKVxuICAgICAgLnNldFNjYWxlKDEuMSlcbiAgICAgIC5zZXRUaW50KDB4ZmYzZDAwKVxuICAgICAgLnNldEFscGhhKDApXG4gICAgICAuc2V0RGVwdGgoc3RhcnRZIC0gMik7XG5cbiAgICB0aGlzLnBsYXllciA9IHRoaXMucGh5c2ljcy5hZGQuc3ByaXRlKHN0YXJ0WCwgc3RhcnRZLCAnaGVyb19iYXNlJyk7XG4gICAgdGhpcy5wbGF5ZXIuc2V0T3JpZ2luKDAuNSwgMC45NCk7XG4gICAgdGhpcy5wbGF5ZXIuc2V0U2NhbGUoUExBWUVSX0NPTkZJRy5zY2FsZSk7XG4gICAgdGhpcy5wbGF5ZXIuc2V0Q29sbGlkZVdvcmxkQm91bmRzKHRydWUpO1xuICAgIHRoaXMucGxheWVyLnNldERlcHRoKHN0YXJ0WSk7XG5cbiAgICAvLyBDb21wYWN0IGNpcmN1bGFyIGhpdGJveCBzaXplZCB0byB0aGUgcm91bmQgc3dlZXQgcG90YXRvIGNvcmUgZm9yIHNtb290aCBuYXZpZ2F0aW9uIGJldHdlZW4gc3RhbGxzXG4gICAgY29uc3QgYm9keSA9IHRoaXMucGxheWVyLmJvZHkgYXMgUGhhc2VyLlBoeXNpY3MuQXJjYWRlLkJvZHk7XG4gICAgYm9keS5zZXRDaXJjbGUoNTgsIDcwLCAxMjYpO1xuXG4gICAgdGhpcy5waHlzaWNzLmFkZC5jb2xsaWRlcih0aGlzLnBsYXllciwgdGhpcy5zdGFsbEdyb3VwKTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0dXBJbnB1dCgpOiB2b2lkIHtcbiAgICB0aGlzLmN1cnNvcnMgPSB0aGlzLmlucHV0LmtleWJvYXJkIS5jcmVhdGVDdXJzb3JLZXlzKCk7XG4gICAgdGhpcy5rZXlzID0ge1xuICAgICAgVzogdGhpcy5pbnB1dC5rZXlib2FyZCEuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5XKSxcbiAgICAgIEE6IHRoaXMuaW5wdXQua2V5Ym9hcmQhLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuQSksXG4gICAgICBTOiB0aGlzLmlucHV0LmtleWJvYXJkIS5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlMpLFxuICAgICAgRDogdGhpcy5pbnB1dC5rZXlib2FyZCEuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5EKSxcbiAgICAgIEU6IHRoaXMuaW5wdXQua2V5Ym9hcmQhLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRSksXG4gICAgICBROiB0aGlzLmlucHV0LmtleWJvYXJkIS5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlEpLFxuICAgICAgSjogdGhpcy5pbnB1dC5rZXlib2FyZCEuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5KKSxcbiAgICAgIFNQQUNFOiB0aGlzLmlucHV0LmtleWJvYXJkIS5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNQQUNFKSxcbiAgICAgIFNISUZUOiB0aGlzLmlucHV0LmtleWJvYXJkIS5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNISUZUKSxcbiAgICB9O1xuXG4gICAgLy8gRGlzYWJsZSByaWdodC1jbGljayBjb250ZXh0IG1lbnUgb24gY2FudmFzIHNvIHJpZ2h0LWNsaWNrIHNob290cyBzdGlja3kgYnJhaWQgY2xlYW5seVxuICAgIHRoaXMuaW5wdXQubW91c2U/LmRpc2FibGVDb250ZXh0TWVudSgpO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghcG9pbnRlci53YXNUb3VjaCkge1xuICAgICAgICB0aGlzLnVzZWRNb3VzZVJlY2VudGx5ID0gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHdwID0gdGhpcy5jYW1lcmFzLm1haW4uZ2V0V29ybGRQb2ludChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICB0aGlzLnBvaW50ZXJXb3JsZFggPSB3cC54O1xuICAgICAgdGhpcy5wb2ludGVyV29ybGRZID0gd3AueTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBhdWRpb01hbmFnZXIudW5sb2NrKCk7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgICBpZiAoIXBvaW50ZXIud2FzVG91Y2gpIHtcbiAgICAgICAgdGhpcy51c2VkTW91c2VSZWNlbnRseSA9IHRydWU7XG4gICAgICAgIGNvbnN0IHdwID0gdGhpcy5jYW1lcmFzLm1haW4uZ2V0V29ybGRQb2ludChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICAgIHRoaXMucG9pbnRlcldvcmxkWCA9IHdwLng7XG4gICAgICAgIHRoaXMucG9pbnRlcldvcmxkWSA9IHdwLnk7XG4gICAgICAgIHRoaXMubGFzdEFpbUFuZ2xlID0gUGhhc2VyLk1hdGguQW5nbGUuQmV0d2VlbihcbiAgICAgICAgICB0aGlzLnBsYXllci54LFxuICAgICAgICAgIHRoaXMucGxheWVyLnkgLSAyNCxcbiAgICAgICAgICB3cC54LFxuICAgICAgICAgIHdwLnlcbiAgICAgICAgKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHBvaW50ZXIucmlnaHRCdXR0b25Eb3duKCkpIHtcbiAgICAgICAgdGhpcy5xdWV1ZUJyYWlkR3JhYihmYWxzZSk7XG4gICAgICB9IGVsc2UgaWYgKHBvaW50ZXIubGVmdEJ1dHRvbkRvd24oKSkge1xuICAgICAgICB0aGlzLmxlZnRNb3VzZUhlbGQgPSB0cnVlO1xuICAgICAgICB0aGlzLnF1ZXVlU2tld2VyQXR0YWNrKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCFwb2ludGVyLmxlZnRCdXR0b25Eb3duKCkpIHtcbiAgICAgICAgdGhpcy5sZWZ0TW91c2VIZWxkID0gZmFsc2U7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBhY3Rpb24gdHJpZ2dlcnMgKGFsbCB1c2UgaW5wdXQgYnVmZmVyaW5nIHNvIHByZXNzZXMgbmV2ZXIgZmVlbCBkcm9wcGVkKVxuICAgIHRoaXMua2V5cy5FLm9uKCdkb3duJywgKCkgPT4ge1xuICAgICAgYXVkaW9NYW5hZ2VyLnVubG9jaygpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHRoaXMucXVldWVCcmFpZEdyYWIoIXRoaXMudXNlZE1vdXNlUmVjZW50bHkpO1xuICAgIH0pO1xuICAgIHRoaXMua2V5cy5RLm9uKCdkb3duJywgKCkgPT4ge1xuICAgICAgYXVkaW9NYW5hZ2VyLnVubG9jaygpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHRoaXMucXVldWVCcmFpZEdyYWIoIXRoaXMudXNlZE1vdXNlUmVjZW50bHkpO1xuICAgIH0pO1xuICAgIHRoaXMua2V5cy5KLm9uKCdkb3duJywgKCkgPT4ge1xuICAgICAgYXVkaW9NYW5hZ2VyLnVubG9jaygpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHRoaXMucXVldWVTa2V3ZXJBdHRhY2sodHJ1ZSk7XG4gICAgfSk7XG4gICAgdGhpcy5rZXlzLlNQQUNFLm9uKCdkb3duJywgKCkgPT4ge1xuICAgICAgYXVkaW9NYW5hZ2VyLnVubG9jaygpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHRoaXMucXVldWVEYXNoKCk7XG4gICAgfSk7XG4gICAgdGhpcy5rZXlzLlNISUZULm9uKCdkb3duJywgKCkgPT4ge1xuICAgICAgYXVkaW9NYW5hZ2VyLnVubG9jaygpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHRoaXMucXVldWVEYXNoKCk7XG4gICAgfSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tRVNDJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5wYXVzZUdhbWUoKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdwYXVzZWQnKSB7XG4gICAgICAgIHRoaXMucmVzdW1lR2FtZSgpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBxdWV1ZURhc2goKTogdm9pZCB7XG4gICAgdGhpcy5kYXNoQnVmZmVyTXMgPSBQTEFZRVJfQ09ORklHLmlucHV0QnVmZmVyTXM7XG4gIH1cblxuICBwcml2YXRlIHF1ZXVlQnJhaWRHcmFiKHByZWZlckF1dG9BaW06IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmdyYWJCdWZmZXJNcyA9IFBMQVlFUl9DT05GSUcuaW5wdXRCdWZmZXJNcztcbiAgICB0aGlzLmdyYWJCdWZmZXJBdXRvQWltID0gcHJlZmVyQXV0b0FpbTtcbiAgfVxuXG4gIHByaXZhdGUgcXVldWVTa2V3ZXJBdHRhY2socHJlZmVyQXV0b0FpbTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc2tld2VyQnVmZmVyTXMgPSBQTEFZRVJfQ09ORklHLmlucHV0QnVmZmVyTXM7XG4gICAgdGhpcy5za2V3ZXJCdWZmZXJBdXRvQWltID0gcHJlZmVyQXV0b0FpbTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ2FtZXJhWm9vbSgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBjb25zdCBtaW5EaW0gPSBNYXRoLm1pbih3LCBoKTtcbiAgICBjb25zdCB6b29tID0gUGhhc2VyLk1hdGguQ2xhbXAobWluRGltIC8gNjQwLCAwLjcyLCAxLjE4KTtcbiAgICBjYW0uc2V0Wm9vbSh6b29tKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnVucGF1c2VTeXN0ZW1zKCk7XG4gICAgYXVkaW9NYW5hZ2VyLnVubG9jaygpO1xuICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCdjbGljaycsIDAuNjUsIDAuMDMpO1xuXG4gICAgdGhpcy5jbGVhckR5bmFtaWNFbnRpdGllcygpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuaHAgPSB0aGlzLm1heEhwO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuY29tYm8gPSAwO1xuICAgIHRoaXMuY29tYm9UaW1lciA9IDA7XG4gICAgdGhpcy53YXZlSW5kZXggPSAwO1xuICAgIHRoaXMud2F2ZVNwYXduZWRDb3VudCA9IDA7XG4gICAgdGhpcy5icmFpZFByYWN0aWNlRG9uZSA9IGZhbHNlO1xuICAgIHRoaXMuY2hpbGlCb29zdFRpbWVyID0gMDtcbiAgICB0aGlzLmludnVsblRpbWVyID0gMDtcbiAgICB0aGlzLmRhc2hDb29sZG93biA9IDA7XG4gICAgdGhpcy5wcmV2RGFzaENvb2xkb3duID0gMDtcbiAgICB0aGlzLmRhc2hSZWFkeUZsYXNoVGltZXIgPSAwO1xuICAgIHRoaXMuZ3JhYkNvb2xkb3duID0gMDtcbiAgICB0aGlzLnNrZXdlckNvb2xkb3duID0gMDtcbiAgICB0aGlzLmRhc2hCdWZmZXJNcyA9IDA7XG4gICAgdGhpcy5ncmFiQnVmZmVyTXMgPSAwO1xuICAgIHRoaXMuc2tld2VyQnVmZmVyTXMgPSAwO1xuICAgIHRoaXMubGVmdE1vdXNlSGVsZCA9IGZhbHNlO1xuXG4gICAgdGhpcy5wbGF5ZXIuc2V0UG9zaXRpb24oV09STERfVyAvIDIsIFdPUkxEX0ggLyAyICsgNTApO1xuICAgIHRoaXMucGxheWVyLnNldFZlbG9jaXR5KDAsIDApO1xuICAgIHRoaXMucGxheWVyLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgIHRoaXMucGxheWVyLnNldEFscGhhKDEpO1xuXG4gICAgc2V0VG91Y2hHYW1lcGxheUNvbnRyb2xzKHRydWUpO1xuICAgIHRoaXMuYmVnaW5XYXZlKDApO1xuICAgIHRoaXMuZW1pdEh1ZFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgcGF1c2VHYW1lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zY3JlZW4gPSAncGF1c2VkJztcbiAgICB0aGlzLmxlZnRNb3VzZUhlbGQgPSBmYWxzZTtcbiAgICB0aGlzLmRhc2hCdWZmZXJNcyA9IDA7XG4gICAgdGhpcy5ncmFiQnVmZmVyTXMgPSAwO1xuICAgIHRoaXMuc2tld2VyQnVmZmVyTXMgPSAwO1xuXG4gICAgdGhpcy5waHlzaWNzLndvcmxkLnBhdXNlKCk7XG4gICAgdGhpcy50aW1lLnBhdXNlZCA9IHRydWU7XG4gICAgdGhpcy50d2VlbnMucGF1c2VBbGwoKTtcbiAgICB0aGlzLnBsYXllcj8uYW5pbXMucGF1c2UoKTtcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICBlLnNwcml0ZS5hbmltcy5wYXVzZSgpO1xuICAgIH1cblxuICAgIHNldFRvdWNoR2FtZXBsYXlDb250cm9scyhmYWxzZSk7XG4gICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ2NsaWNrJywgMC41LCAwLjAyKTtcbiAgICB0aGlzLmVtaXRIdWRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHJlc3VtZUdhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGF1c2VkJykgcmV0dXJuO1xuICAgIHRoaXMudW5wYXVzZVN5c3RlbXMoKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICBzZXRUb3VjaEdhbWVwbGF5Q29udHJvbHModHJ1ZSk7XG4gICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ2NsaWNrJywgMC41LCAwLjAyKTtcbiAgICB0aGlzLmVtaXRIdWRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHJldHVyblRvVGl0bGUoKTogdm9pZCB7XG4gICAgdGhpcy51bnBhdXNlU3lzdGVtcygpO1xuICAgIHRoaXMuY2xlYXJEeW5hbWljRW50aXRpZXMoKTtcbiAgICB0aGlzLnNjcmVlbiA9ICd0aXRsZSc7XG4gICAgdGhpcy5sZWZ0TW91c2VIZWxkID0gZmFsc2U7XG4gICAgdGhpcy5kYXNoQnVmZmVyTXMgPSAwO1xuICAgIHRoaXMuZ3JhYkJ1ZmZlck1zID0gMDtcbiAgICB0aGlzLnNrZXdlckJ1ZmZlck1zID0gMDtcbiAgICB0aGlzLmNoaWxpQm9vc3RUaW1lciA9IDA7XG4gICAgdGhpcy5jaGlsaUF1cmE/LnNldEFscGhhKDApO1xuXG4gICAgaWYgKHRoaXMucGxheWVyKSB7XG4gICAgICB0aGlzLnBsYXllci5zZXRQb3NpdGlvbihXT1JMRF9XIC8gMiwgV09STERfSCAvIDIgKyA1MCk7XG4gICAgICB0aGlzLnBsYXllci5zZXRWZWxvY2l0eSgwLCAwKTtcbiAgICAgIHRoaXMucGxheWVyLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgdGhpcy5wbGF5ZXIuc2V0QWxwaGEoMSk7XG4gICAgfVxuXG4gICAgc2V0VG91Y2hHYW1lcGxheUNvbnRyb2xzKGZhbHNlKTtcbiAgICBhdWRpb01hbmFnZXIucGxheVNmeCgnY2xpY2snLCAwLjU1LCAwLjAyKTtcbiAgICB0aGlzLmVtaXRIdWRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1bnBhdXNlU3lzdGVtcygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5waHlzaWNzPy53b3JsZD8uaXNQYXVzZWQpIHtcbiAgICAgIHRoaXMucGh5c2ljcy53b3JsZC5yZXN1bWUoKTtcbiAgICB9XG4gICAgaWYgKHRoaXMudGltZSkge1xuICAgICAgdGhpcy50aW1lLnBhdXNlZCA9IGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnR3ZWVucz8ucmVzdW1lQWxsKCk7XG4gICAgdGhpcy5wbGF5ZXI/LmFuaW1zLnJlc3VtZSgpO1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgIGUuc3ByaXRlLmFuaW1zLnJlc3VtZSgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZXN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnVucGF1c2VTeXN0ZW1zKCk7XG4gICAgdGhpcy5zY3JlZW4gPSAndGl0bGUnO1xuICAgIHRoaXMuc3RhcnRHYW1lKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVRvZ2dsZU11dGUoKTogdm9pZCB7XG4gICAgY29uc3QgbXV0ZWQgPSBhdWRpb01hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIHRoaXMuc2F2ZURhdGEubXV0ZWQgPSBtdXRlZDtcbiAgICBzYXZlUHJvZ3Jlc3ModGhpcy5zYXZlRGF0YSk7XG4gICAgdGhpcy5lbWl0SHVkU3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xlYXJEeW5hbWljRW50aXRpZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBlIG9mIHRoaXMuZW5lbWllcykge1xuICAgICAgZS5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgZS5zaGFkb3cuZGVzdHJveSgpO1xuICAgICAgZS5ocEJhckJnLmRlc3Ryb3koKTtcbiAgICAgIGUuaHBCYXJGaWxsLmRlc3Ryb3koKTtcbiAgICAgIGUuc3R1blRleHQ/LmRlc3Ryb3koKTtcbiAgICAgIGlmIChlLnN0dW5TdGFycykge1xuICAgICAgICBmb3IgKGNvbnN0IHMgb2YgZS5zdHVuU3RhcnMpIHMuZGVzdHJveSgpO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmVuZW1pZXMgPSBbXTtcblxuICAgIGZvciAoY29uc3QgYiBvZiB0aGlzLmJvb21lcmFuZ3MpIGIuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB0aGlzLmJvb21lcmFuZ3MgPSBbXTtcblxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLmVuZW15UHJvamVjdGlsZXMpIHAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB0aGlzLmVuZW15UHJvamVjdGlsZXMgPSBbXTtcblxuICAgIGZvciAoY29uc3QgcGsgb2YgdGhpcy5waWNrdXBzKSBway5zcHJpdGUuZGVzdHJveSgpO1xuICAgIHRoaXMucGlja3VwcyA9IFtdO1xuXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuc3Rpbmt5Q2xvdWRzKSBjLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgdGhpcy5zdGlua3lDbG91ZHMgPSBbXTtcblxuICAgIHRoaXMuZ3JhYlN0YXRlLmFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuZ3JhYlN0YXRlLmNhdWdodEVuZW15ID0gbnVsbDtcbiAgICB0aGlzLmdyYWJTdGF0ZS5jYXVnaHRQaWNrdXAgPSBudWxsO1xuICAgIHRoaXMuYnJhaWRHcmFwaGljcz8uY2xlYXIoKTtcbiAgICB0aGlzLm1lbGVlU2xhc2hHcmFwaGljcz8uY2xlYXIoKTtcbiAgICB0aGlzLnBsYXllclN0YXR1c0dyYXBoaWNzPy5jbGVhcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBiZWdpbldhdmUoaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMud2F2ZUluZGV4ID0gaW5kZXg7XG4gICAgdGhpcy53YXZlU3Bhd25lZENvdW50ID0gMDtcbiAgICBjb25zdCBkZWYgPSBXQVZFU1tNYXRoLm1pbihpbmRleCwgV0FWRVMubGVuZ3RoIC0gMSldO1xuICAgIHRoaXMucGVuZGluZ1NwYXducyA9IFtdO1xuICAgIGZvciAoY29uc3QgZ3JvdXAgb2YgZGVmLnNwYXducykge1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBncm91cC5jb3VudDsgaSsrKSB7XG4gICAgICAgIHRoaXMucGVuZGluZ1NwYXducy5wdXNoKGdyb3VwLmtpbmQpO1xuICAgICAgfVxuICAgIH1cbiAgICBQaGFzZXIuVXRpbHMuQXJyYXkuU2h1ZmZsZSh0aGlzLnBlbmRpbmdTcGF3bnMpO1xuICAgIHRoaXMuc3Bhd25JbnRlcnZhbCA9IGRlZi5zcGF3bkludGVydmFsTXM7XG4gICAgdGhpcy5zcGF3blRpbWVyID0gNDUwO1xuICAgIHRoaXMud2F2ZUNsZWFyRGVsYXkgPSAwO1xuXG4gICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ3dhdmUnLCAwLjY1LCAwLjAyKTtcbiAgICB0aGlzLmdhbWUuZXZlbnRzLmVtaXQoJ2h1ZDpiYW5uZXInLCB7IHRpdGxlOiBkZWYudGl0bGUsIHN1YnRpdGxlOiBkZWYuc3VidGl0bGUgfSk7XG4gICAgdGhpcy5lbWl0SHVkU3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0QWltQW5nbGUocHJlZmVyQXV0b0FpbTogYm9vbGVhbik6IG51bWJlciB7XG4gICAgaWYgKCFwcmVmZXJBdXRvQWltICYmIHRoaXMudXNlZE1vdXNlUmVjZW50bHkpIHtcbiAgICAgIHJldHVybiBQaGFzZXIuTWF0aC5BbmdsZS5CZXR3ZWVuKFxuICAgICAgICB0aGlzLnBsYXllci54LFxuICAgICAgICB0aGlzLnBsYXllci55IC0gMjQsXG4gICAgICAgIHRoaXMucG9pbnRlcldvcmxkWCxcbiAgICAgICAgdGhpcy5wb2ludGVyV29ybGRZXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIEF1dG8tYWltIHRvd2FyZCBuZWFyZXN0IGVuZW15IHdoZW4gdXNpbmcga2V5Ym9hcmQvdG91Y2gvZ2FtZXBhZFxuICAgIGxldCBuZWFyZXN0OiBFbmVteUVudGl0eSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RGlzdCA9IDQ4MDtcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICBjb25zdCBkID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55LCBlLnNwcml0ZS54LCBlLnNwcml0ZS55KTtcbiAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICBuZWFyZXN0ID0gZTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKG5lYXJlc3QpIHtcbiAgICAgIHJldHVybiBQaGFzZXIuTWF0aC5BbmdsZS5CZXR3ZWVuKFxuICAgICAgICB0aGlzLnBsYXllci54LFxuICAgICAgICB0aGlzLnBsYXllci55IC0gMjQsXG4gICAgICAgIG5lYXJlc3Quc3ByaXRlLngsXG4gICAgICAgIG5lYXJlc3Quc3ByaXRlLnkgLSAyOFxuICAgICAgKTtcbiAgICB9XG5cbiAgICBjb25zdCBib2R5ID0gdGhpcy5wbGF5ZXIuYm9keSBhcyBQaGFzZXIuUGh5c2ljcy5BcmNhZGUuQm9keTtcbiAgICBpZiAoYm9keS52ZWxvY2l0eS5sZW5ndGhTcSgpID4gMTAwKSB7XG4gICAgICByZXR1cm4gTWF0aC5hdGFuMihib2R5LnZlbG9jaXR5LnksIGJvZHkudmVsb2NpdHkueCk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzLmxhc3RBaW1BbmdsZTtcbiAgfVxuXG4gIC8qKlxuICAgKiBHZW5lcm91cyBhaW0tYXNzaXN0IC8gdGFyZ2V0LXNuYXAgY29uZSBmb3IgdGhlIHN0aWNreSBicmFpZCBncmFiLlxuICAgKiBGaW5kcyB0aGUgYmVzdCBlbmVteSBvciBwaWNrdXAgd2l0aGluIGdyYWJSYW5nZSBhbmQgd2l0aGluIFx1MDBCMWdyYWJBaW1Bc3Npc3RSYWQgb2YgYWltQW5nbGUuXG4gICAqL1xuICBwcml2YXRlIGZpbmRHcmFiVGFyZ2V0KGFpbUFuZ2xlOiBudW1iZXIpOiBHcmFiVGFyZ2V0Q2FuZGlkYXRlIHwgbnVsbCB7XG4gICAgY29uc3Qgb3JpZ2luWCA9IHRoaXMucGxheWVyLng7XG4gICAgY29uc3Qgb3JpZ2luWSA9IHRoaXMucGxheWVyLnkgLSAzNjtcbiAgICBsZXQgYmVzdDogR3JhYlRhcmdldENhbmRpZGF0ZSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0U2NvcmUgPSBJbmZpbml0eTtcblxuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgIGNvbnN0IHR4ID0gZS5zcHJpdGUueDtcbiAgICAgIGNvbnN0IHR5ID0gZS5zcHJpdGUueSAtIDMwO1xuICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4ob3JpZ2luWCwgb3JpZ2luWSwgdHgsIHR5KTtcbiAgICAgIGlmIChkaXN0ID4gUExBWUVSX0NPTkZJRy5ncmFiUmFuZ2UgKyAyOCB8fCBkaXN0IDwgMTgpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgYW5nbGUgPSBQaGFzZXIuTWF0aC5BbmdsZS5CZXR3ZWVuKG9yaWdpblgsIG9yaWdpblksIHR4LCB0eSk7XG4gICAgICBjb25zdCBkaWZmID0gTWF0aC5hYnMoUGhhc2VyLk1hdGguQW5nbGUuV3JhcChhbmdsZSAtIGFpbUFuZ2xlKSk7XG4gICAgICBpZiAoZGlmZiA8PSBQTEFZRVJfQ09ORklHLmdyYWJBaW1Bc3Npc3RSYWQpIHtcbiAgICAgICAgLy8gUHJlZmVyIHRhcmdldHMgY2xvc2VzdCB0byBjdXJzb3IgbGluZSwgdGhlbiBjbG9zZXIgZGlzdGFuY2VcbiAgICAgICAgY29uc3Qgc2NvcmUgPSBkaWZmICogNTIwICsgZGlzdCAqIDAuNDU7XG4gICAgICAgIGlmIChzY29yZSA8IGJlc3RTY29yZSkge1xuICAgICAgICAgIGJlc3RTY29yZSA9IHNjb3JlO1xuICAgICAgICAgIGJlc3QgPSB7IGtpbmQ6ICdlbmVteScsIHg6IHR4LCB5OiB0eSwgcmFkaXVzOiAzNCwgYW5nbGUsIGRpc3QsIGVuZW15OiBlIH07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHBrIG9mIHRoaXMucGlja3Vwcykge1xuICAgICAgY29uc3QgdHggPSBway5zcHJpdGUueDtcbiAgICAgIGNvbnN0IHR5ID0gcGsuc3ByaXRlLnk7XG4gICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihvcmlnaW5YLCBvcmlnaW5ZLCB0eCwgdHkpO1xuICAgICAgaWYgKGRpc3QgPiBQTEFZRVJfQ09ORklHLmdyYWJSYW5nZSArIDIwIHx8IGRpc3QgPCAyNCkgY29udGludWU7XG4gICAgICBjb25zdCBhbmdsZSA9IFBoYXNlci5NYXRoLkFuZ2xlLkJldHdlZW4ob3JpZ2luWCwgb3JpZ2luWSwgdHgsIHR5KTtcbiAgICAgIGNvbnN0IGRpZmYgPSBNYXRoLmFicyhQaGFzZXIuTWF0aC5BbmdsZS5XcmFwKGFuZ2xlIC0gYWltQW5nbGUpKTtcbiAgICAgIGlmIChkaWZmIDw9IFBMQVlFUl9DT05GSUcuZ3JhYkFpbUFzc2lzdFJhZCkge1xuICAgICAgICAvLyBTbGlnaHRseSBsb3dlciBwcmlvcml0eSB0aGFuIGVuZW1pZXMgc28gY29tYmF0IGdyYWJzIGZlZWwgcmVsaWFibGVcbiAgICAgICAgY29uc3Qgc2NvcmUgPSBkaWZmICogNTIwICsgZGlzdCAqIDAuNDUgKyAxMTA7XG4gICAgICAgIGlmIChzY29yZSA8IGJlc3RTY29yZSkge1xuICAgICAgICAgIGJlc3RTY29yZSA9IHNjb3JlO1xuICAgICAgICAgIGJlc3QgPSB7IGtpbmQ6ICdwaWNrdXAnLCB4OiB0eCwgeTogdHksIHJhZGl1czogMjIsIGFuZ2xlLCBkaXN0LCBwaWNrdXA6IHBrIH07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gYmVzdDtcbiAgfVxuXG4gIHByaXZhdGUgdHJ5RGFzaCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5kYXNoQ29vbGRvd24gPiAwIHx8IHRoaXMuZGFzaFRpbWVyID4gMCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgeyBpeCwgaXkgfSA9IHRoaXMucmVhZE1vdmVJbnB1dCgpO1xuICAgIGlmIChpeCAhPT0gMCB8fCBpeSAhPT0gMCkge1xuICAgICAgY29uc3QgbGVuID0gTWF0aC5oeXBvdChpeCwgaXkpO1xuICAgICAgdGhpcy5kYXNoRGlyWCA9IGl4IC8gbGVuO1xuICAgICAgdGhpcy5kYXNoRGlyWSA9IGl5IC8gbGVuO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRhc2hEaXJYID0gTWF0aC5jb3ModGhpcy5sYXN0QWltQW5nbGUpO1xuICAgICAgdGhpcy5kYXNoRGlyWSA9IE1hdGguc2luKHRoaXMubGFzdEFpbUFuZ2xlKTtcbiAgICB9XG5cbiAgICB0aGlzLmRhc2hUaW1lciA9IFBMQVlFUl9DT05GSUcuZGFzaER1cmF0aW9uTXM7XG4gICAgdGhpcy5kYXNoQ29vbGRvd24gPSBQTEFZRVJfQ09ORklHLmRhc2hDb29sZG93bk1zO1xuICAgIHRoaXMuZGFzaEdob3N0VGltZXIgPSAwO1xuICAgIHRoaXMuaW52dWxuVGltZXIgPSBNYXRoLm1heChcbiAgICAgIHRoaXMuaW52dWxuVGltZXIsXG4gICAgICBQTEFZRVJfQ09ORklHLmRhc2hEdXJhdGlvbk1zICsgUExBWUVSX0NPTkZJRy5kYXNoSUZyYW1lVGFpbE1zXG4gICAgKTtcblxuICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCdkYXNoJywgMC43MiwgMC4wOCk7XG4gICAgdGhpcy5wbGF5ZXIuc2V0RmxpcFgodGhpcy5kYXNoRGlyWCA8IC0wLjA1KTtcblxuICAgIC8vIEN1dGUgYm91bmN5IHNxdWFzaC1hbmQtc3RyZXRjaCArIGNyaXNwIGR1c3QgYnVyc3Qgb24gZGFzaFxuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLnBsYXllcik7XG4gICAgdGhpcy5wbGF5ZXIuc2V0U2NhbGUoUExBWUVSX0NPTkZJRy5zY2FsZSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMucGxheWVyLFxuICAgICAgc2NhbGVYOiBQTEFZRVJfQ09ORklHLnNjYWxlICogMS4zMixcbiAgICAgIHNjYWxlWTogUExBWUVSX0NPTkZJRy5zY2FsZSAqIDAuNzIsXG4gICAgICBkdXJhdGlvbjogOTUsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgZWFzZTogJ1F1YWQuZWFzZU91dCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLnNwYXduUGVhbnV0UG93ZGVyKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnkgLSA4LCA1KTtcbiAgICB0aGlzLnNwYXduRGFzaEFmdGVyaW1hZ2UoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgdHJ5QnJhaWRHcmFiKHByZWZlckF1dG9BaW0gPSBmYWxzZSk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLmdyYWJDb29sZG93biA+IDAgfHwgdGhpcy5ncmFiU3RhdGUuYWN0aXZlKSByZXR1cm4gZmFsc2U7XG5cbiAgICBsZXQgYW5nbGUgPSB0aGlzLmdldEFpbUFuZ2xlKHByZWZlckF1dG9BaW0pO1xuICAgIC8vIEFwcGx5IGdlbmVyb3VzIGFpbS1hc3Npc3QgdGFyZ2V0IHNuYXAgdG93YXJkIGVuZW15IG9yIHBpY2t1cCBpbiBjb25lIVxuICAgIGNvbnN0IGxvY2tlZCA9IHRoaXMuZmluZEdyYWJUYXJnZXQoYW5nbGUpO1xuICAgIGlmIChsb2NrZWQpIHtcbiAgICAgIGFuZ2xlID0gbG9ja2VkLmFuZ2xlO1xuICAgIH1cblxuICAgIHRoaXMubGFzdEFpbUFuZ2xlID0gYW5nbGU7XG4gICAgdGhpcy5wbGF5ZXIuc2V0RmxpcFgoTWF0aC5jb3MoYW5nbGUpIDwgLTAuMDUpO1xuXG4gICAgdGhpcy5ncmFiQ29vbGRvd24gPSBQTEFZRVJfQ09ORklHLmdyYWJDb29sZG93bk1zO1xuICAgIHRoaXMuZ3JhYlN0YXRlID0ge1xuICAgICAgYWN0aXZlOiB0cnVlLFxuICAgICAgcGhhc2U6ICdleHRlbmRpbmcnLFxuICAgICAgdGlwWDogdGhpcy5wbGF5ZXIueCxcbiAgICAgIHRpcFk6IHRoaXMucGxheWVyLnkgLSA0NCxcbiAgICAgIGRpclg6IE1hdGguY29zKGFuZ2xlKSxcbiAgICAgIGRpclk6IE1hdGguc2luKGFuZ2xlKSxcbiAgICAgIGRpc3Q6IDAsXG4gICAgICBjYXVnaHRFbmVteTogbnVsbCxcbiAgICAgIGNhdWdodFBpY2t1cDogbnVsbCxcbiAgICB9O1xuXG4gICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ2dyYWJfc2hvb3QnLCAwLjcyLCAwLjA2KTtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5wbGF5ZXIpO1xuICAgIHRoaXMucGxheWVyLnNldFNjYWxlKFBMQVlFUl9DT05GSUcuc2NhbGUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnBsYXllcixcbiAgICAgIHNjYWxlWDogUExBWUVSX0NPTkZJRy5zY2FsZSAqIDAuODYsXG4gICAgICBzY2FsZVk6IFBMQVlFUl9DT05GSUcuc2NhbGUgKiAxLjIsXG4gICAgICBkdXJhdGlvbjogODUsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgIH0pO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSB0cnlTa2V3ZXJBdHRhY2socHJlZmVyQXV0b0FpbSA9IGZhbHNlKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2tld2VyQ29vbGRvd24gPiAwKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBhbmdsZSA9IHRoaXMuZ2V0QWltQW5nbGUocHJlZmVyQXV0b0FpbSk7XG4gICAgdGhpcy5sYXN0QWltQW5nbGUgPSBhbmdsZTtcbiAgICB0aGlzLnBsYXllci5zZXRGbGlwWChNYXRoLmNvcyhhbmdsZSkgPCAtMC4wNSk7XG5cbiAgICBjb25zdCBjZE11bHQgPSB0aGlzLmNoaWxpQm9vc3RUaW1lciA+IDAgPyAwLjU4IDogMS4wO1xuICAgIHRoaXMuc2tld2VyQ29vbGRvd24gPSBQTEFZRVJfQ09ORklHLnNrZXdlckNvb2xkb3duTXMgKiBjZE11bHQ7XG5cbiAgICAvLyAxLiBDaGVjayBmb3IgY2xvc2UtcmFuZ2Ugc2tld2VyIHBva2Uvc3BpbiBjb21ibyFcbiAgICBsZXQgaGl0TWVsZWUgPSBmYWxzZTtcbiAgICBsZXQgaGl0U3R1bm5lZCA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgZSBvZiBbLi4udGhpcy5lbmVtaWVzXSkge1xuICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oXG4gICAgICAgIHRoaXMucGxheWVyLngsXG4gICAgICAgIHRoaXMucGxheWVyLnkgLSAyMCxcbiAgICAgICAgZS5zcHJpdGUueCxcbiAgICAgICAgZS5zcHJpdGUueSAtIDI0XG4gICAgICApO1xuICAgICAgaWYgKGQgPD0gUExBWUVSX0NPTkZJRy5tZWxlZVJhbmdlKSB7XG4gICAgICAgIGhpdE1lbGVlID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgaXNWdWxuZXJhYmxlID0gZS5zdHVuVGltZXIgPiAwO1xuICAgICAgICBpZiAoaXNWdWxuZXJhYmxlKSBoaXRTdHVubmVkID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgYm9udXMgPSBpc1Z1bG5lcmFibGUgPyAxLjY1IDogMS4wO1xuICAgICAgICBjb25zdCBkbWcgPSBNYXRoLnJvdW5kKFxuICAgICAgICAgIFBMQVlFUl9DT05GSUcubWVsZWVEYW1hZ2UgKiBib251cyAqICh0aGlzLmNoaWxpQm9vc3RUaW1lciA+IDAgPyAxLjI1IDogMSlcbiAgICAgICAgKTtcbiAgICAgICAgY29uc3Qga2JBbmdsZSA9IFBoYXNlci5NYXRoLkFuZ2xlLkJldHdlZW4oXG4gICAgICAgICAgdGhpcy5wbGF5ZXIueCxcbiAgICAgICAgICB0aGlzLnBsYXllci55LFxuICAgICAgICAgIGUuc3ByaXRlLngsXG4gICAgICAgICAgZS5zcHJpdGUueVxuICAgICAgICApO1xuICAgICAgICBjb25zdCBrYkZvcmNlID0gaXNWdWxuZXJhYmxlID8gMzgwIDogMjkwO1xuICAgICAgICB0aGlzLmRhbWFnZUVuZW15KFxuICAgICAgICAgIGUsXG4gICAgICAgICAgZG1nLFxuICAgICAgICAgIE1hdGguY29zKGtiQW5nbGUpICoga2JGb3JjZSxcbiAgICAgICAgICBNYXRoLnNpbihrYkFuZ2xlKSAqIGtiRm9yY2UsXG4gICAgICAgICAgaXNWdWxuZXJhYmxlID8gJ1x1OEZBRVx1NUI1MFx1NzIwNlx1NjRDQVx1RkYwMScgOiB1bmRlZmluZWQsXG4gICAgICAgICAgdHJ1ZVxuICAgICAgICApO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChoaXRNZWxlZSkge1xuICAgICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ3NrZXdlcl9wb2tlJywgaGl0U3R1bm5lZCA/IDAuODggOiAwLjc2LCAwLjA2LCB0aGlzLmNvbWJvKTtcbiAgICAgIHRoaXMuZHJhd01lbGVlQXJjKGFuZ2xlLCBoaXRTdHVubmVkKTtcbiAgICB9XG5cbiAgICAvLyAyLiBUaHJvdyBzcGlubmluZyBCYW1ib28gU2tld2VyIEJvb21lcmFuZyFcbiAgICBpZiAodGhpcy5ib29tZXJhbmdzLmxlbmd0aCA8ICh0aGlzLmNoaWxpQm9vc3RUaW1lciA+IDAgPyA0IDogMikpIHtcbiAgICAgIGNvbnN0IHNrZXdlciA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShcbiAgICAgICAgICB0aGlzLnBsYXllci54ICsgTWF0aC5jb3MoYW5nbGUpICogMjYsXG4gICAgICAgICAgdGhpcy5wbGF5ZXIueSAtIDI2ICsgTWF0aC5zaW4oYW5nbGUpICogMjYsXG4gICAgICAgICAgJ3dlYXBvbl9za2V3ZXInXG4gICAgICAgIClcbiAgICAgICAgLnNldFNjYWxlKDAuMzIpXG4gICAgICAgIC5zZXREZXB0aCh0aGlzLnBsYXllci55ICsgMTApO1xuXG4gICAgICBjb25zdCBzcGQgPSBQTEFZRVJfQ09ORklHLnNrZXdlclNwZWVkICogKHRoaXMuY2hpbGlCb29zdFRpbWVyID4gMCA/IDEuMjIgOiAxKTtcbiAgICAgIHRoaXMuYm9vbWVyYW5ncy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBza2V3ZXIsXG4gICAgICAgIHZ4OiBNYXRoLmNvcyhhbmdsZSkgKiBzcGQsXG4gICAgICAgIHZ5OiBNYXRoLnNpbihhbmdsZSkgKiBzcGQsXG4gICAgICAgIHJldHVybmluZzogZmFsc2UsXG4gICAgICAgIGRpc3RUcmF2ZWxlZDogMCxcbiAgICAgICAgbWF4RGlzdDogUExBWUVSX0NPTkZJRy5za2V3ZXJSYW5nZSxcbiAgICAgICAgaGl0SWRzT3V0OiBuZXcgU2V0PG51bWJlcj4oKSxcbiAgICAgICAgaGl0SWRzQmFjazogbmV3IFNldDxudW1iZXI+KCksXG4gICAgICAgIGxpZmVNczogMjQwMCxcbiAgICAgIH0pO1xuICAgICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ3NrZXdlcl90aHJvdycsIDAuNjIsIDAuMDgpO1xuICAgIH1cblxuICAgIC8vIENyaXNwIHNxdWFzaCBmZWVkYmFja1xuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLnBsYXllcik7XG4gICAgdGhpcy5wbGF5ZXIuc2V0U2NhbGUoUExBWUVSX0NPTkZJRy5zY2FsZSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMucGxheWVyLFxuICAgICAgc2NhbGVYOiBQTEFZRVJfQ09ORklHLnNjYWxlICogMS4xOCxcbiAgICAgIHNjYWxlWTogUExBWUVSX0NPTkZJRy5zY2FsZSAqIDAuODYsXG4gICAgICBkdXJhdGlvbjogNzAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgIH0pO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3TWVsZWVBcmMoYW5nbGU6IG51bWJlciwgY3JpdCA9IGZhbHNlKTogdm9pZCB7XG4gICAgdGhpcy5tZWxlZVNsYXNoR3JhcGhpY3MuY2xlYXIoKTtcbiAgICB0aGlzLm1lbGVlU2xhc2hHcmFwaGljcy5saW5lU3R5bGUoY3JpdCA/IDE2IDogMTIsIGNyaXQgPyAweGZmYWIwMCA6IDB4ZmZlMDgyLCAwLjkpO1xuICAgIHRoaXMubWVsZWVTbGFzaEdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgIHRoaXMubWVsZWVTbGFzaEdyYXBoaWNzLmFyYyhcbiAgICAgIHRoaXMucGxheWVyLngsXG4gICAgICB0aGlzLnBsYXllci55IC0gMjQsXG4gICAgICBjcml0ID8gODYgOiA3OCxcbiAgICAgIGFuZ2xlIC0gMS4xNSxcbiAgICAgIGFuZ2xlICsgMS4xNSxcbiAgICAgIGZhbHNlXG4gICAgKTtcbiAgICB0aGlzLm1lbGVlU2xhc2hHcmFwaGljcy5zdHJva2VQYXRoKCk7XG5cbiAgICB0aGlzLm1lbGVlU2xhc2hHcmFwaGljcy5saW5lU3R5bGUoNiwgMHhmZmZmZmYsIDAuOTUpO1xuICAgIHRoaXMubWVsZWVTbGFzaEdyYXBoaWNzLmJlZ2luUGF0aCgpO1xuICAgIHRoaXMubWVsZWVTbGFzaEdyYXBoaWNzLmFyYyhcbiAgICAgIHRoaXMucGxheWVyLngsXG4gICAgICB0aGlzLnBsYXllci55IC0gMjQsXG4gICAgICBjcml0ID8gOTQgOiA4NixcbiAgICAgIGFuZ2xlIC0gMC45NSxcbiAgICAgIGFuZ2xlICsgMC45NSxcbiAgICAgIGZhbHNlXG4gICAgKTtcbiAgICB0aGlzLm1lbGVlU2xhc2hHcmFwaGljcy5zdHJva2VQYXRoKCk7XG5cbiAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoMTIwLCAoKSA9PiB7XG4gICAgICB0aGlzLm1lbGVlU2xhc2hHcmFwaGljcz8uY2xlYXIoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVhZE1vdmVJbnB1dCgpOiB7IGl4OiBudW1iZXI7IGl5OiBudW1iZXIgfSB7XG4gICAgbGV0IGl4ID0gMDtcbiAgICBsZXQgaXkgPSAwO1xuXG4gICAgaWYgKHRoaXMuY3Vyc29ycy5sZWZ0LmlzRG93biB8fCB0aGlzLmtleXMuQS5pc0Rvd24pIGl4IC09IDE7XG4gICAgaWYgKHRoaXMuY3Vyc29ycy5yaWdodC5pc0Rvd24gfHwgdGhpcy5rZXlzLkQuaXNEb3duKSBpeCArPSAxO1xuICAgIGlmICh0aGlzLmN1cnNvcnMudXAuaXNEb3duIHx8IHRoaXMua2V5cy5XLmlzRG93bikgaXkgLT0gMTtcbiAgICBpZiAodGhpcy5jdXJzb3JzLmRvd24uaXNEb3duIHx8IHRoaXMua2V5cy5TLmlzRG93bikgaXkgKz0gMTtcblxuICAgIC8vIEhhcmR3YXJlIGdhbWVwYWQgc3VwcG9ydFxuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMgPyBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKSA6IFtdO1xuICAgIGNvbnN0IHBhZCA9IHBhZHMgJiYgcGFkc1swXTtcbiAgICBpZiAocGFkKSB7XG4gICAgICBjb25zdCBheCA9IHBhZC5heGVzWzBdID8/IDA7XG4gICAgICBjb25zdCBheSA9IHBhZC5heGVzWzFdID8/IDA7XG4gICAgICBpZiAoTWF0aC5hYnMoYXgpID4gMC4yKSBpeCA9IGF4O1xuICAgICAgaWYgKE1hdGguYWJzKGF5KSA+IDAuMikgaXkgPSBheTtcblxuICAgICAgY29uc3QgYnRuQSA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMF0/LnByZXNzZWQpO1xuICAgICAgY29uc3QgYnRuQiA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMV0/LnByZXNzZWQpO1xuICAgICAgY29uc3QgYnRuWCA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMl0/LnByZXNzZWQpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgaWYgKGJ0bkEgJiYgIXRoaXMuZ3BQcmV2QnV0dG9ucy5hKSB0aGlzLnF1ZXVlU2tld2VyQXR0YWNrKHRydWUpO1xuICAgICAgICBpZiAoYnRuQiAmJiAhdGhpcy5ncFByZXZCdXR0b25zLmIpIHRoaXMucXVldWVCcmFpZEdyYWIodHJ1ZSk7XG4gICAgICAgIGlmIChidG5YICYmICF0aGlzLmdwUHJldkJ1dHRvbnMueCkgdGhpcy5xdWV1ZURhc2goKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZ3BQcmV2QnV0dG9ucyA9IHsgYTogYnRuQSwgYjogYnRuQiwgeDogYnRuWCB9O1xuICAgIH1cblxuICAgIHJldHVybiB7IGl4LCBpeSB9O1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCByYXdEZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHRNcyA9IE1hdGgubWluKHJhd0RlbHRhLCA1MCk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdE1zKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltdWxhdGlvbihkdE1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwYXVzZWQnKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5lbGFwc2VkTXMgKz0gZHRNcztcblxuICAgIC8vIEFtYmllbnQgbGFudGVybiBwdWxzaW5nIGV2ZW4gb24gVGl0bGUgc2NyZWVuXG4gICAgY29uc3QgcHVsc2UgPSAwLjI0ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkTXMgKiAwLjAwMzUpICogMC4wODtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMubGFudGVybkdsb3dzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB0aGlzLmxhbnRlcm5HbG93c1tpXS5zZXRBbHBoYShwdWxzZSArIChpICUgMikgKiAwLjA1KTtcbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZVN0aW5reVN0YWxscyhkdE1zKTtcbiAgICB0aGlzLnVwZGF0ZVN0aW5reUNsb3VkcyhkdE1zKTtcblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICBpZiAodGhpcy5wbGF5ZXIgJiYgIXRoaXMucGxheWVyLmFuaW1zLmlzUGxheWluZykge1xuICAgICAgICB0aGlzLnBsYXllci5wbGF5KCdoZXJvX2JvdW5jZScsIHRydWUpO1xuICAgICAgfVxuICAgICAgdGhpcy5wbGF5ZXJTaGFkb3cuc2V0UG9zaXRpb24odGhpcy5wbGF5ZXIueCwgdGhpcy5wbGF5ZXIueSArIDIpO1xuICAgICAgdGhpcy5haW1SZXRpY2xlLmNsZWFyKCk7XG4gICAgICB0aGlzLmJyYWlkR3JhcGhpY3MuY2xlYXIoKTtcbiAgICAgIHRoaXMucGxheWVyU3RhdHVzR3JhcGhpY3MuY2xlYXIoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBLZWVwIG1vdXNlIHdvcmxkIHBvc2l0aW9uIGNvbnRpbnVvdXNseSBzeW5jZWQgd2l0aCBtb3ZpbmcgY2FtZXJhIVxuICAgIGlmICh0aGlzLnVzZWRNb3VzZVJlY2VudGx5KSB7XG4gICAgICBjb25zdCBwdHIgPSB0aGlzLmlucHV0LmFjdGl2ZVBvaW50ZXI7XG4gICAgICBjb25zdCB3cCA9IHRoaXMuY2FtZXJhcy5tYWluLmdldFdvcmxkUG9pbnQocHRyLngsIHB0ci55KTtcbiAgICAgIHRoaXMucG9pbnRlcldvcmxkWCA9IHdwLng7XG4gICAgICB0aGlzLnBvaW50ZXJXb3JsZFkgPSB3cC55O1xuICAgIH1cblxuICAgIC8vIE1pY3JvIGhpdC1zdG9wIGZvciBqdWljeSBpbXBhY3RzIChzdGlsbCBhbGxvd3MgaW5wdXQgYnVmZmVycyB0byBzdGF5IGFsaXZlISlcbiAgICBpZiAodGhpcy5oaXRTdG9wVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmhpdFN0b3BUaW1lciAtPSBkdE1zO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENvb2xkb3ducyAmIHN0YXR1cyB0aW1lcnNcbiAgICB0aGlzLnByZXZEYXNoQ29vbGRvd24gPSB0aGlzLmRhc2hDb29sZG93bjtcbiAgICBpZiAodGhpcy5kYXNoQ29vbGRvd24gPiAwKSB0aGlzLmRhc2hDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuZGFzaENvb2xkb3duIC0gZHRNcyk7XG4gICAgaWYgKHRoaXMucHJldkRhc2hDb29sZG93biA+IDAgJiYgdGhpcy5kYXNoQ29vbGRvd24gPT09IDApIHtcbiAgICAgIHRoaXMuZGFzaFJlYWR5Rmxhc2hUaW1lciA9IDI2MDtcbiAgICB9XG4gICAgaWYgKHRoaXMuZGFzaFJlYWR5Rmxhc2hUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuZGFzaFJlYWR5Rmxhc2hUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuZGFzaFJlYWR5Rmxhc2hUaW1lciAtIGR0TXMpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmdyYWJDb29sZG93biA+IDApIHRoaXMuZ3JhYkNvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5ncmFiQ29vbGRvd24gLSBkdE1zKTtcbiAgICBpZiAodGhpcy5za2V3ZXJDb29sZG93biA+IDApIHRoaXMuc2tld2VyQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLnNrZXdlckNvb2xkb3duIC0gZHRNcyk7XG5cbiAgICAvLyBQcm9jZXNzIGlucHV0IGJ1ZmZlcnMgJiBob2xkLXRvLWF0dGFjayBjbGVhbmx5XG4gICAgaWYgKHRoaXMuZGFzaEJ1ZmZlck1zID4gMCkge1xuICAgICAgdGhpcy5kYXNoQnVmZmVyTXMgPSBNYXRoLm1heCgwLCB0aGlzLmRhc2hCdWZmZXJNcyAtIGR0TXMpO1xuICAgICAgaWYgKHRoaXMudHJ5RGFzaCgpKSB7XG4gICAgICAgIHRoaXMuZGFzaEJ1ZmZlck1zID0gMDtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuZ3JhYkJ1ZmZlck1zID4gMCkge1xuICAgICAgdGhpcy5ncmFiQnVmZmVyTXMgPSBNYXRoLm1heCgwLCB0aGlzLmdyYWJCdWZmZXJNcyAtIGR0TXMpO1xuICAgICAgaWYgKHRoaXMudHJ5QnJhaWRHcmFiKHRoaXMuZ3JhYkJ1ZmZlckF1dG9BaW0pKSB7XG4gICAgICAgIHRoaXMuZ3JhYkJ1ZmZlck1zID0gMDtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuc2tld2VyQnVmZmVyTXMgPiAwKSB7XG4gICAgICB0aGlzLnNrZXdlckJ1ZmZlck1zID0gTWF0aC5tYXgoMCwgdGhpcy5za2V3ZXJCdWZmZXJNcyAtIGR0TXMpO1xuICAgICAgaWYgKHRoaXMudHJ5U2tld2VyQXR0YWNrKHRoaXMuc2tld2VyQnVmZmVyQXV0b0FpbSkpIHtcbiAgICAgICAgdGhpcy5za2V3ZXJCdWZmZXJNcyA9IDA7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmxlZnRNb3VzZUhlbGQgJiYgdGhpcy5za2V3ZXJDb29sZG93biA8PSAwKSB7XG4gICAgICB0aGlzLnRyeVNrZXdlckF0dGFjayhmYWxzZSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmtleXMuSi5pc0Rvd24gJiYgdGhpcy5za2V3ZXJDb29sZG93biA8PSAwKSB7XG4gICAgICB0aGlzLnRyeVNrZXdlckF0dGFjayh0cnVlKTtcbiAgICB9XG5cbiAgICAvLyBJbnZpbmNpYmlsaXR5IGZyYW1lcyB2aXN1YWwgZmVlZGJhY2tcbiAgICBpZiAodGhpcy5pbnZ1bG5UaW1lciA+IDApIHtcbiAgICAgIHRoaXMuaW52dWxuVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmludnVsblRpbWVyIC0gZHRNcyk7XG4gICAgICBpZiAodGhpcy5kYXNoVGltZXIgPiAwKSB7XG4gICAgICAgIC8vIEdvbGRlbiBzaGltbWVyIHdoaWxlIGRhc2hpbmdcbiAgICAgICAgdGhpcy5wbGF5ZXIuc2V0QWxwaGEoMC45Mik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnBsYXllci5zZXRBbHBoYShcbiAgICAgICAgICB0aGlzLmludnVsblRpbWVyID4gMCAmJiBNYXRoLmZsb29yKHRoaXMuaW52dWxuVGltZXIgLyA2MCkgJSAyID09PSAwID8gMC40OCA6IDFcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMucGxheWVyLmFscGhhICE9PSAxKSB7XG4gICAgICB0aGlzLnBsYXllci5zZXRBbHBoYSgxKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jaGlsaUJvb3N0VGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmNoaWxpQm9vc3RUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuY2hpbGlCb29zdFRpbWVyIC0gZHRNcyk7XG4gICAgICB0aGlzLmNoaWxpQXVyYS5zZXRQb3NpdGlvbih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55IC0gMjYpO1xuICAgICAgdGhpcy5jaGlsaUF1cmEuc2V0QWxwaGEoMC40NSArIE1hdGguc2luKHRoaXMuZWxhcHNlZE1zICogMC4wMTUpICogMC4xNSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY2hpbGlBdXJhLnNldEFscGhhKDApO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmNvbWJvVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmNvbWJvVGltZXIgLT0gZHRNcztcbiAgICAgIGlmICh0aGlzLmNvbWJvVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmNvbWJvID0gMDtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuc2xpcFRpbWVyID4gMCkgdGhpcy5zbGlwVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLnNsaXBUaW1lciAtIGR0TXMpO1xuICAgIGlmICh0aGlzLnN0aW5rU2xvd1RpbWVyID4gMCkgdGhpcy5zdGlua1Nsb3dUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuc3RpbmtTbG93VGltZXIgLSBkdE1zKTtcblxuICAgIHRoaXMudXBkYXRlUGxheWVyTW92ZW1lbnQoZHRNcyk7XG4gICAgdGhpcy51cGRhdGVCcmFpZEdyYWIoZHRNcyk7XG4gICAgdGhpcy51cGRhdGVCb29tZXJhbmdzKGR0TXMpO1xuICAgIHRoaXMudXBkYXRlV2F2ZVNwYXduZXIoZHRNcyk7XG4gICAgdGhpcy51cGRhdGVFbmVtaWVzKGR0TXMpO1xuICAgIHRoaXMudXBkYXRlRW5lbXlQcm9qZWN0aWxlcyhkdE1zKTtcbiAgICB0aGlzLnVwZGF0ZVBpY2t1cHMoZHRNcyk7XG4gICAgdGhpcy5kcmF3UGxheWVyU3RhdHVzSW5kaWNhdG9ycygpO1xuICAgIHRoaXMuZHJhd0FpbVJldGljbGUoKTtcblxuICAgIHRoaXMuZW1pdEh1ZFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBsYXllck1vdmVtZW50KGR0TXM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGJvZHkgPSB0aGlzLnBsYXllci5ib2R5IGFzIFBoYXNlci5QaHlzaWNzLkFyY2FkZS5Cb2R5O1xuICAgIGNvbnN0IGR0ID0gZHRNcyAvIDEwMDA7XG5cbiAgICAvLyBDaGVjayBpZiBzdGFuZGluZyBpbiBhIHNsaXBwZXJ5IG9pbC9zYXVjZSBwdWRkbGVcbiAgICBsZXQgb25QdWRkbGUgPSBmYWxzZTtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wdWRkbGVzKSB7XG4gICAgICBpZiAoUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55LCBwLngsIHAueSkgPD0gcC5yYWRpdXMpIHtcbiAgICAgICAgb25QdWRkbGUgPSB0cnVlO1xuICAgICAgICB0aGlzLnNsaXBUaW1lciA9IDM2MDtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZGFzaFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5kYXNoVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmRhc2hUaW1lciAtIGR0TXMpO1xuICAgICAgYm9keS5zZXRWZWxvY2l0eShcbiAgICAgICAgdGhpcy5kYXNoRGlyWCAqIFBMQVlFUl9DT05GSUcuZGFzaFNwZWVkLFxuICAgICAgICB0aGlzLmRhc2hEaXJZICogUExBWUVSX0NPTkZJRy5kYXNoU3BlZWRcbiAgICAgICk7XG4gICAgICB0aGlzLmRhc2hHaG9zdFRpbWVyIC09IGR0TXM7XG4gICAgICBpZiAodGhpcy5kYXNoR2hvc3RUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuZGFzaEdob3N0VGltZXIgPSA0MjtcbiAgICAgICAgdGhpcy5zcGF3bkRhc2hBZnRlcmltYWdlKCk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHsgaXgsIGl5IH0gPSB0aGlzLnJlYWRNb3ZlSW5wdXQoKTtcbiAgICAgIGxldCBzcGVlZCA9IFBMQVlFUl9DT05GSUcuYmFzZVNwZWVkO1xuICAgICAgaWYgKHRoaXMuY2hpbGlCb29zdFRpbWVyID4gMCkgc3BlZWQgKj0gMS4zNDtcbiAgICAgIGlmICh0aGlzLnN0aW5rU2xvd1RpbWVyID4gMCkgc3BlZWQgKj0gMC42ODtcblxuICAgICAgbGV0IHRhcmdldFZ4ID0gMDtcbiAgICAgIGxldCB0YXJnZXRWeSA9IDA7XG4gICAgICBjb25zdCBoYXNJbnB1dCA9IGl4ICE9PSAwIHx8IGl5ICE9PSAwO1xuICAgICAgaWYgKGhhc0lucHV0KSB7XG4gICAgICAgIGNvbnN0IGxlbiA9IE1hdGguaHlwb3QoaXgsIGl5KTtcbiAgICAgICAgdGFyZ2V0VnggPSAoaXggLyBsZW4pICogc3BlZWQ7XG4gICAgICAgIHRhcmdldFZ5ID0gKGl5IC8gbGVuKSAqIHNwZWVkO1xuICAgICAgICBpZiAoIXRoaXMudXNlZE1vdXNlUmVjZW50bHkpIHtcbiAgICAgICAgICB0aGlzLmxhc3RBaW1BbmdsZSA9IE1hdGguYXRhbjIodGFyZ2V0VnksIHRhcmdldFZ4KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBGcmFtZS1yYXRlLWluZGVwZW5kZW50IGNyaXNwIGFjY2VsZXJhdGlvbiAmIHNuYXBweSBzdG9wcGluZyFcbiAgICAgIGNvbnN0IGlzU2xpcHBlcnkgPSBvblB1ZGRsZSB8fCB0aGlzLnNsaXBUaW1lciA+IDA7XG4gICAgICBjb25zdCBzbW9vdGhSYXRlID0gaXNTbGlwcGVyeSA/IDYuMCA6IGhhc0lucHV0ID8gMjQuMCA6IDI4LjA7XG4gICAgICBjb25zdCBhbHBoYSA9IDEgLSBNYXRoLmV4cCgtc21vb3RoUmF0ZSAqIGR0KTtcbiAgICAgIGxldCB2eCA9IFBoYXNlci5NYXRoLkxpbmVhcihib2R5LnZlbG9jaXR5LngsIHRhcmdldFZ4LCBhbHBoYSk7XG4gICAgICBsZXQgdnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYm9keS52ZWxvY2l0eS55LCB0YXJnZXRWeSwgYWxwaGEpO1xuXG4gICAgICBpZiAoIWhhc0lucHV0ICYmICFpc1NsaXBwZXJ5ICYmIE1hdGguaHlwb3QodngsIHZ5KSA8IDEwKSB7XG4gICAgICAgIHZ4ID0gMDtcbiAgICAgICAgdnkgPSAwO1xuICAgICAgfVxuICAgICAgYm9keS5zZXRWZWxvY2l0eSh2eCwgdnkpO1xuXG4gICAgICBpZiAoTWF0aC5oeXBvdCh2eCwgdnkpID4gMjIpIHtcbiAgICAgICAgdGhpcy5wbGF5ZXIucGxheSgnaGVyb19ib3VuY2UnLCB0cnVlKTtcbiAgICAgICAgaWYgKE1hdGguYWJzKHZ4KSA+IDE1KSB7XG4gICAgICAgICAgdGhpcy5wbGF5ZXIuc2V0RmxpcFgodnggPCAwKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5zbGlwVGltZXIgPiAwKSB7XG4gICAgICAgICAgdGhpcy5mb290cHJpbnRUaW1lciAtPSBkdE1zO1xuICAgICAgICAgIGlmICh0aGlzLmZvb3RwcmludFRpbWVyIDw9IDApIHtcbiAgICAgICAgICAgIHRoaXMuZm9vdHByaW50VGltZXIgPSAxMTA7XG4gICAgICAgICAgICBjb25zdCBmcCA9IHRoaXMuYWRkXG4gICAgICAgICAgICAgIC5pbWFnZSh0aGlzLnBsYXllci54ICsgKE1hdGgucmFuZG9tKCkgKiAxMCAtIDUpLCB0aGlzLnBsYXllci55LCAncGFydGljbGVfZm9vdHByaW50JylcbiAgICAgICAgICAgICAgLnNldERlcHRoKC00NSlcbiAgICAgICAgICAgICAgLnNldEFscGhhKDAuNyk7XG4gICAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgICB0YXJnZXRzOiBmcCxcbiAgICAgICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgICAgIGR1cmF0aW9uOiAxMzAwLFxuICAgICAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBmcC5kZXN0cm95KCksXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmICh0aGlzLnBsYXllci5hbmltcy5pc1BsYXlpbmcpIHtcbiAgICAgICAgICB0aGlzLnBsYXllci5zdG9wKCk7XG4gICAgICAgICAgdGhpcy5wbGF5ZXIuc2V0VGV4dHVyZSgnaGVyb19iYXNlJyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnBsYXllci5zZXREZXB0aCh0aGlzLnBsYXllci55KTtcbiAgICB0aGlzLnBsYXllclNoYWRvdy5zZXRQb3NpdGlvbih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55ICsgMik7XG4gICAgdGhpcy5wbGF5ZXJTaGFkb3cuc2V0RGVwdGgodGhpcy5wbGF5ZXIueSAtIDEpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkRhc2hBZnRlcmltYWdlKCk6IHZvaWQge1xuICAgIGNvbnN0IGdob3N0ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55LCAnaGVyb19iYXNlJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjk0KVxuICAgICAgLnNldFNjYWxlKFBMQVlFUl9DT05GSUcuc2NhbGUgKiAxLjA0LCBQTEFZRVJfQ09ORklHLnNjYWxlICogMC45NClcbiAgICAgIC5zZXRGbGlwWCh0aGlzLnBsYXllci5mbGlwWClcbiAgICAgIC5zZXRUaW50KDB4ZmZkNTRmKVxuICAgICAgLnNldEFscGhhKDAuNSlcbiAgICAgIC5zZXREZXB0aCh0aGlzLnBsYXllci55IC0gMik7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGdob3N0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBzY2FsZVg6IFBMQVlFUl9DT05GSUcuc2NhbGUgKiAwLjgyLFxuICAgICAgc2NhbGVZOiBQTEFZRVJfQ09ORklHLnNjYWxlICogMC44MixcbiAgICAgIGR1cmF0aW9uOiAyMTAsXG4gICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGdob3N0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1BsYXllclN0YXR1c0luZGljYXRvcnMoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucGxheWVyU3RhdHVzR3JhcGhpY3M7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgY29uc3QgcHggPSB0aGlzLnBsYXllci54O1xuICAgIGNvbnN0IHB5ID0gdGhpcy5wbGF5ZXIueSArIDEyO1xuXG4gICAgLy8gMS4gRGFzaCBjb29sZG93biBjcmlzcCBhcmMvcGlsbCByaWdodCBiZW5lYXRoIHRoZSBzd2VldCBwb3RhdG8gYmFsbFxuICAgIGlmICh0aGlzLmRhc2hDb29sZG93biA+IDApIHtcbiAgICAgIGNvbnN0IHBjdCA9IDEgLSB0aGlzLmRhc2hDb29sZG93biAvIFBMQVlFUl9DT05GSUcuZGFzaENvb2xkb3duTXM7XG4gICAgICBjb25zdCBiYXJXID0gMzY7XG4gICAgICBjb25zdCBiYXJIID0gNTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4MWEwYzI2LCAwLjgyKTtcbiAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KHB4IC0gYmFyVyAvIDIgLSAxLCBweSAtIDEsIGJhclcgKyAyLCBiYXJIICsgMiwgMyk7XG4gICAgICBnLmZpbGxTdHlsZSgweDAwZTVmZiwgMC45NSk7XG4gICAgICBnLmZpbGxSb3VuZGVkUmVjdChweCAtIGJhclcgLyAyLCBweSwgTWF0aC5tYXgoMiwgYmFyVyAqIHBjdCksIGJhckgsIDIuNSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmRhc2hSZWFkeUZsYXNoVGltZXIgPiAwKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5kYXNoUmVhZHlGbGFzaFRpbWVyIC8gMjYwO1xuICAgICAgZy5saW5lU3R5bGUoMi41LCAweDAwZTVmZiwgYSk7XG4gICAgICBnLnN0cm9rZUVsbGlwc2UocHgsIHRoaXMucGxheWVyLnksIDQ0ICsgKDEgLSBhKSAqIDE4LCAxOCArICgxIC0gYSkgKiA4KTtcbiAgICB9XG5cbiAgICAvLyAyLiBCcmFpZCBjb29sZG93biBtaW5pIGluZGljYXRvciBkb3QvYmFyIGp1c3QgYmVsb3cgZGFzaCBiYXJcbiAgICBpZiAodGhpcy5ncmFiQ29vbGRvd24gPiAwKSB7XG4gICAgICBjb25zdCBwY3QgPSAxIC0gdGhpcy5ncmFiQ29vbGRvd24gLyBQTEFZRVJfQ09ORklHLmdyYWJDb29sZG93bk1zO1xuICAgICAgY29uc3QgYmFyVyA9IDI4O1xuICAgICAgY29uc3QgYmFySCA9IDQ7XG4gICAgICBjb25zdCBieSA9IHB5ICsgODtcbiAgICAgIGcuZmlsbFN0eWxlKDB4MWEwYzI2LCAwLjc4KTtcbiAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KHB4IC0gYmFyVyAvIDIgLSAxLCBieSAtIDEsIGJhclcgKyAyLCBiYXJIICsgMiwgMik7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmNDA4MSwgMC45NSk7XG4gICAgICBnLmZpbGxSb3VuZGVkUmVjdChweCAtIGJhclcgLyAyLCBieSwgTWF0aC5tYXgoMiwgYmFyVyAqIHBjdCksIGJhckgsIDIpO1xuICAgIH1cblxuICAgIC8vIDMuIERyYXcgdW5taXN0YWthYmxlIHB1bHNpbmcgZ29sZGVuIHN0dW4gcmluZ3MgJiBkaXp6eSBoYWxvIG9uIHN0dW5uZWQgZW5lbWllcyFcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICBpZiAoZS5zdHVuVGltZXIgPiAwICYmICFlLmdyYWJiZWQpIHtcbiAgICAgICAgY29uc3Qgc3RhdHMgPSBFTkVNWV9TVEFUU1tlLmtpbmRdO1xuICAgICAgICBjb25zdCBwdWxzZSA9IDEgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWRNcyAqIDAuMDIyKSAqIDAuMTtcbiAgICAgICAgY29uc3QgcGN0ID0gUGhhc2VyLk1hdGguQ2xhbXAoZS5zdHVuVGltZXIgLyBQTEFZRVJfQ09ORklHLmdyYWJTdHVuTXMsIDAsIDEpO1xuXG4gICAgICAgIC8vIEJyaWdodCBncm91bmQgc3R1biByaW5nICsgaW5uZXIgZ2xvd1xuICAgICAgICBnLmZpbGxTdHlsZSgweGZmZWIzYiwgMC4yNCk7XG4gICAgICAgIGcuZmlsbEVsbGlwc2UoZS5zcHJpdGUueCwgZS5zcHJpdGUueSArIDIsIDYyICogcHVsc2UsIDI2ICogcHVsc2UpO1xuICAgICAgICBnLmxpbmVTdHlsZSg0LCAweGZmZDU0ZiwgMC45NSk7XG4gICAgICAgIGcuc3Ryb2tlRWxsaXBzZShlLnNwcml0ZS54LCBlLnNwcml0ZS55ICsgMiwgNjYgKiBwdWxzZSwgMjggKiBwdWxzZSk7XG4gICAgICAgIGcubGluZVN0eWxlKDIsIDB4ZmZmZmZmLCAwLjg1KTtcbiAgICAgICAgZy5zdHJva2VFbGxpcHNlKGUuc3ByaXRlLngsIGUuc3ByaXRlLnkgKyAyLCA1NCAqIHB1bHNlLCAyMiAqIHB1bHNlKTtcblxuICAgICAgICAvLyBDbGVhbiBkaXp6eSBoYWxvIHRyYWNrIGFib3ZlIEhQIGJhciArIGNvbXBhY3QgZ29sZGVuIHN0dW4gdGltZXIgYmFyXG4gICAgICAgIGNvbnN0IGhhbG9ZID0gZS5zcHJpdGUueSAtIHN0YXRzLmhwQmFyT2Zmc2V0WSAtIDE2O1xuICAgICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4ZmZlYjNiLCAwLjc4KTtcbiAgICAgICAgZy5zdHJva2VFbGxpcHNlKGUuc3ByaXRlLngsIGhhbG9ZLCA1NCwgMTYpO1xuXG4gICAgICAgIGNvbnN0IHN0dW5CYXJXID0gNDA7XG4gICAgICAgIGNvbnN0IHN0dW5CYXJZID0gZS5zcHJpdGUueSAtIHN0YXRzLmhwQmFyT2Zmc2V0WSArIDc7XG4gICAgICAgIGcuZmlsbFN0eWxlKDB4MWEwYzI2LCAwLjgpO1xuICAgICAgICBnLmZpbGxSb3VuZGVkUmVjdChlLnNwcml0ZS54IC0gc3R1bkJhclcgLyAyIC0gMSwgc3R1bkJhclkgLSAxLCBzdHVuQmFyVyArIDIsIDUsIDIpO1xuICAgICAgICBnLmZpbGxTdHlsZSgweGZmZWIzYiwgMC45OCk7XG4gICAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KGUuc3ByaXRlLnggLSBzdHVuQmFyVyAvIDIsIHN0dW5CYXJZLCBNYXRoLm1heCgyLCBzdHVuQmFyVyAqIHBjdCksIDMsIDEuNSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVCcmFpZEdyYWIoZHRNczogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5icmFpZEdyYXBoaWNzLmNsZWFyKCk7XG4gICAgaWYgKCF0aGlzLmdyYWJTdGF0ZS5hY3RpdmUpIHJldHVybjtcblxuICAgIGNvbnN0IGR0ID0gZHRNcyAvIDEwMDA7XG4gICAgY29uc3Qgb3JpZ2luWCA9IHRoaXMucGxheWVyLng7XG4gICAgY29uc3Qgb3JpZ2luWSA9IHRoaXMucGxheWVyLnkgLSA0NjtcblxuICAgIGlmICh0aGlzLmdyYWJTdGF0ZS5waGFzZSA9PT0gJ2V4dGVuZGluZycpIHtcbiAgICAgIGNvbnN0IHN0ZXAgPSBQTEFZRVJfQ09ORklHLmdyYWJTcGVlZCAqIGR0O1xuICAgICAgdGhpcy5ncmFiU3RhdGUuZGlzdCArPSBzdGVwO1xuICAgICAgdGhpcy5ncmFiU3RhdGUudGlwWCA9IG9yaWdpblggKyB0aGlzLmdyYWJTdGF0ZS5kaXJYICogdGhpcy5ncmFiU3RhdGUuZGlzdDtcbiAgICAgIHRoaXMuZ3JhYlN0YXRlLnRpcFkgPSBvcmlnaW5ZICsgdGhpcy5ncmFiU3RhdGUuZGlyWSAqIHRoaXMuZ3JhYlN0YXRlLmRpc3Q7XG5cbiAgICAgIC8vIEdlbmVyb3VzIGxhdGNoIGhpdGJveCBvbiBlbmVtaWVzXG4gICAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKFxuICAgICAgICAgIHRoaXMuZ3JhYlN0YXRlLnRpcFgsXG4gICAgICAgICAgdGhpcy5ncmFiU3RhdGUudGlwWSxcbiAgICAgICAgICBlLnNwcml0ZS54LFxuICAgICAgICAgIGUuc3ByaXRlLnkgLSAzMFxuICAgICAgICApO1xuICAgICAgICBpZiAoZCA8PSA1Mikge1xuICAgICAgICAgIHRoaXMuZ3JhYlN0YXRlLmNhdWdodEVuZW15ID0gZTtcbiAgICAgICAgICB0aGlzLmdyYWJTdGF0ZS5waGFzZSA9ICdyZXRyYWN0aW5nJztcbiAgICAgICAgICBlLmdyYWJiZWQgPSB0cnVlO1xuICAgICAgICAgIGUuc3R1blRpbWVyID0gUExBWUVSX0NPTkZJRy5ncmFiU3R1bk1zO1xuICAgICAgICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCdncmFiX2hpdCcsIDAuODUsIDAuMDYpO1xuICAgICAgICAgIHRoaXMuaGl0U3RvcFRpbWVyID0gTWF0aC5tYXgodGhpcy5oaXRTdG9wVGltZXIsIDM0KTtcbiAgICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxMTUsIDAuMDA1KTtcbiAgICAgICAgICB0aGlzLnNwYXduSW1wYWN0UmluZyhlLnNwcml0ZS54LCBlLnNwcml0ZS55IC0gMjgsIDB4ZmY0MDgxLCAwLjk1KTtcbiAgICAgICAgICB0aGlzLnNwYXduU3BhcmtzKGUuc3ByaXRlLngsIGUuc3ByaXRlLnkgLSAyOCwgNywgMHhmZmViM2IpO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoZS5zcHJpdGUueCwgZS5zcHJpdGUueSAtIDc2LCAnXHU5RUNGXHU0RjRGXHU0RTg2XHVGRjAxJywgJyNmZmViM2InLCAxNyk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gQ2hlY2sgY29sbGlzaW9uIHdpdGggcGlja3VwcyBzbyBicmFpZCBjYW4geWFuayBzbmFja3MgdG9vIVxuICAgICAgaWYgKCF0aGlzLmdyYWJTdGF0ZS5jYXVnaHRFbmVteSkge1xuICAgICAgICBmb3IgKGNvbnN0IHBrIG9mIHRoaXMucGlja3Vwcykge1xuICAgICAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKFxuICAgICAgICAgICAgdGhpcy5ncmFiU3RhdGUudGlwWCxcbiAgICAgICAgICAgIHRoaXMuZ3JhYlN0YXRlLnRpcFksXG4gICAgICAgICAgICBway5zcHJpdGUueCxcbiAgICAgICAgICAgIHBrLnNwcml0ZS55XG4gICAgICAgICAgKTtcbiAgICAgICAgICBpZiAoZCA8PSA0Mikge1xuICAgICAgICAgICAgdGhpcy5ncmFiU3RhdGUuY2F1Z2h0UGlja3VwID0gcGs7XG4gICAgICAgICAgICB0aGlzLmdyYWJTdGF0ZS5waGFzZSA9ICdyZXRyYWN0aW5nJztcbiAgICAgICAgICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCdncmFiX2hpdCcsIDAuNjUsIDAuMTQpO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLmdyYWJTdGF0ZS5kaXN0ID49IFBMQVlFUl9DT05GSUcuZ3JhYlJhbmdlKSB7XG4gICAgICAgIHRoaXMuZ3JhYlN0YXRlLnBoYXNlID0gJ3JldHJhY3RpbmcnO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBwdWxsU3BlZWQgPSBQTEFZRVJfQ09ORklHLmdyYWJTcGVlZCAqIDEuMztcbiAgICAgIGNvbnN0IGR4ID0gb3JpZ2luWCAtIHRoaXMuZ3JhYlN0YXRlLnRpcFg7XG4gICAgICBjb25zdCBkeSA9IG9yaWdpblkgLSB0aGlzLmdyYWJTdGF0ZS50aXBZO1xuICAgICAgY29uc3QgZGlzdFRvSGVybyA9IE1hdGguaHlwb3QoZHgsIGR5KTtcblxuICAgICAgaWYgKGRpc3RUb0hlcm8gPD0gNjIpIHtcbiAgICAgICAgaWYgKHRoaXMuZ3JhYlN0YXRlLmNhdWdodEVuZW15ICYmIHRoaXMuZW5lbWllcy5pbmNsdWRlcyh0aGlzLmdyYWJTdGF0ZS5jYXVnaHRFbmVteSkpIHtcbiAgICAgICAgICBjb25zdCBlID0gdGhpcy5ncmFiU3RhdGUuY2F1Z2h0RW5lbXk7XG4gICAgICAgICAgZS5ncmFiYmVkID0gZmFsc2U7XG4gICAgICAgICAgZS5zdHVuVGltZXIgPSBQTEFZRVJfQ09ORklHLmdyYWJTdHVuTXM7XG4gICAgICAgICAgLy8gTGFuZCBlbmVteSByaWdodCBpbiBtZWxlZSBzd2VldC1zcG90IGluIGZyb250IG9mIHBsYXllclxuICAgICAgICAgIGNvbnN0IGxhbmRYID0gUGhhc2VyLk1hdGguQ2xhbXAoXG4gICAgICAgICAgICB0aGlzLnBsYXllci54ICsgdGhpcy5ncmFiU3RhdGUuZGlyWCAqIDY4LFxuICAgICAgICAgICAgV0FMTF9NQVJHSU4gKyAzMCxcbiAgICAgICAgICAgIFdPUkxEX1cgLSBXQUxMX01BUkdJTiAtIDMwXG4gICAgICAgICAgKTtcbiAgICAgICAgICBjb25zdCBsYW5kWSA9IFBoYXNlci5NYXRoLkNsYW1wKFxuICAgICAgICAgICAgdGhpcy5wbGF5ZXIueSArIHRoaXMuZ3JhYlN0YXRlLmRpclkgKiA2OCxcbiAgICAgICAgICAgIFdBTExfTUFSR0lOICsgMzAsXG4gICAgICAgICAgICBXT1JMRF9IIC0gV0FMTF9NQVJHSU4gLSAzMFxuICAgICAgICAgICk7XG4gICAgICAgICAgZS5zcHJpdGUuc2V0UG9zaXRpb24obGFuZFgsIGxhbmRZKTtcbiAgICAgICAgICAoZS5zcHJpdGUuYm9keSBhcyBQaGFzZXIuUGh5c2ljcy5BcmNhZGUuQm9keSkuc2V0VmVsb2NpdHkoMCwgMCk7XG5cbiAgICAgICAgICAvLyBSZXdhcmRpbmcgZm9sbG93LXVwOiBpbW1lZGlhdGVseSByZWFkeSBtZWxlZS9za2V3ZXIgc28gY29tYm8gZmVlbHMgZWZmb3J0bGVzcyFcbiAgICAgICAgICB0aGlzLnNrZXdlckNvb2xkb3duID0gTWF0aC5taW4odGhpcy5za2V3ZXJDb29sZG93biwgNjApO1xuXG4gICAgICAgICAgLy8gVW5taXN0YWthYmxlIHN0dW4gaW1wYWN0OiBkaXp6eSBTRlgsIGhpdC1zdG9wLCBjYW1lcmEgcHVuY2gsIHNxdWFzaCwgZG91YmxlIHJpbmdzICYgc3RhcnMhXG4gICAgICAgICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ3N0dW4nLCAwLjg4LCAwLjA1KTtcbiAgICAgICAgICB0aGlzLmhpdFN0b3BUaW1lciA9IE1hdGgubWF4KHRoaXMuaGl0U3RvcFRpbWVyLCA1NSk7XG4gICAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTM1LCAwLjAwNjIpO1xuXG4gICAgICAgICAgZS5oaXRGbGFzaFRpbWVyID0gOTA7XG4gICAgICAgICAgZS5zcHJpdGUuc2V0VGludCgweGZmZmZmZikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcblxuICAgICAgICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZihlLnNwcml0ZSk7XG4gICAgICAgICAgZS5zcHJpdGUuc2V0U2NhbGUoRU5FTVlfU1RBVFNbZS5raW5kXS5zY2FsZSk7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IGUuc3ByaXRlLFxuICAgICAgICAgICAgc2NhbGVYOiBFTkVNWV9TVEFUU1tlLmtpbmRdLnNjYWxlICogMS4zOCxcbiAgICAgICAgICAgIHNjYWxlWTogRU5FTVlfU1RBVFNbZS5raW5kXS5zY2FsZSAqIDAuNjQsXG4gICAgICAgICAgICBkdXJhdGlvbjogMTMwLFxuICAgICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHRoaXMuc3Bhd25JbXBhY3RSaW5nKGxhbmRYLCBsYW5kWSAtIDIyLCAweGZmZWIzYiwgMS4xNSk7XG4gICAgICAgICAgdGhpcy5zcGF3bkltcGFjdFJpbmcobGFuZFgsIGxhbmRZIC0gMjIsIDB4ZmY0MDgxLCAwLjgpO1xuICAgICAgICAgIHRoaXMuc3Bhd25Db21pY1N0YXJzKGxhbmRYLCBsYW5kWSAtIDQ4LCA1KTtcbiAgICAgICAgICB0aGlzLnNwYXduU3BhcmtzKGxhbmRYLCBsYW5kWSAtIDI2LCA4LCAweGZmZWIzYik7XG4gICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChsYW5kWCwgbGFuZFkgLSAxMzYsICdcdUQ4M0RcdURDQUIgXHU2Njg4XHU3NzI5XHVGRjAxXHU1RkVCXHU5MDIzXHU2NENBXHVGRjAxJywgJyNmZmViM2InLCAxOCk7XG5cbiAgICAgICAgICAvLyBDb21wbGV0ZSBvcGVuaW5nIFdhdmUgMSBicmFpZC1wdWxsIHByYWN0aWNlIG9uIGZpcnN0IHN1Y2Nlc3NmdWwgcHVsbCFcbiAgICAgICAgICBpZiAoIXRoaXMuYnJhaWRQcmFjdGljZURvbmUpIHtcbiAgICAgICAgICAgIHRoaXMuYnJhaWRQcmFjdGljZURvbmUgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5nYW1lLmV2ZW50cy5lbWl0KCdodWQ6cHJhY3RpY2VDb21wbGV0ZScpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICB0aGlzLmdyYWJTdGF0ZS5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5ncmFiU3RhdGUuY2F1Z2h0RW5lbXkgPSBudWxsO1xuICAgICAgICB0aGlzLmdyYWJTdGF0ZS5jYXVnaHRQaWNrdXAgPSBudWxsO1xuICAgICAgICByZXR1cm47XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBueCA9IGR4IC8gZGlzdFRvSGVybztcbiAgICAgICAgY29uc3QgbnkgPSBkeSAvIGRpc3RUb0hlcm87XG4gICAgICAgIHRoaXMuZ3JhYlN0YXRlLnRpcFggKz0gbnggKiBwdWxsU3BlZWQgKiBkdDtcbiAgICAgICAgdGhpcy5ncmFiU3RhdGUudGlwWSArPSBueSAqIHB1bGxTcGVlZCAqIGR0O1xuXG4gICAgICAgIGlmICh0aGlzLmdyYWJTdGF0ZS5jYXVnaHRFbmVteSAmJiB0aGlzLmVuZW1pZXMuaW5jbHVkZXModGhpcy5ncmFiU3RhdGUuY2F1Z2h0RW5lbXkpKSB7XG4gICAgICAgICAgY29uc3QgZSA9IHRoaXMuZ3JhYlN0YXRlLmNhdWdodEVuZW15O1xuICAgICAgICAgIGUuc3ByaXRlLnNldFBvc2l0aW9uKHRoaXMuZ3JhYlN0YXRlLnRpcFgsIHRoaXMuZ3JhYlN0YXRlLnRpcFkgKyAyNik7XG4gICAgICAgICAgKGUuc3ByaXRlLmJvZHkgYXMgUGhhc2VyLlBoeXNpY3MuQXJjYWRlLkJvZHkpLnNldFZlbG9jaXR5KDAsIDApO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmdyYWJTdGF0ZS5jYXVnaHRQaWNrdXAgJiYgdGhpcy5waWNrdXBzLmluY2x1ZGVzKHRoaXMuZ3JhYlN0YXRlLmNhdWdodFBpY2t1cCkpIHtcbiAgICAgICAgICBjb25zdCBwayA9IHRoaXMuZ3JhYlN0YXRlLmNhdWdodFBpY2t1cDtcbiAgICAgICAgICBway5zcHJpdGUuc2V0UG9zaXRpb24odGhpcy5ncmFiU3RhdGUudGlwWCwgdGhpcy5ncmFiU3RhdGUudGlwWSk7XG4gICAgICAgICAgcGsuYmFzZVkgPSB0aGlzLmdyYWJTdGF0ZS50aXBZO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUmVuZGVyIGVsYXN0aWMgYnJhaWRlZCBnb2xkZW4tYnJvd24gcG9ueXRhaWwgd2l0aCB3YXZ5IHNpbmUgd2hpcCArIGN1dGUgcmVkIHJpYmJvbiB0aXAhXG4gICAgY29uc3Qgc2VncyA9IDE0O1xuICAgIGNvbnN0IGcgPSB0aGlzLmJyYWlkR3JhcGhpY3M7XG4gICAgY29uc3QgZHggPSB0aGlzLmdyYWJTdGF0ZS50aXBYIC0gb3JpZ2luWDtcbiAgICBjb25zdCBkeSA9IHRoaXMuZ3JhYlN0YXRlLnRpcFkgLSBvcmlnaW5ZO1xuICAgIGNvbnN0IGxlbiA9IE1hdGgubWF4KDEsIE1hdGguaHlwb3QoZHgsIGR5KSk7XG4gICAgY29uc3QgcGVycFggPSAtZHkgLyBsZW47XG4gICAgY29uc3QgcGVycFkgPSBkeCAvIGxlbjtcbiAgICBjb25zdCB3YXZlQW1wID0gdGhpcy5ncmFiU3RhdGUuY2F1Z2h0RW5lbXkgPyA0IDogOTtcblxuICAgIGcubGluZVN0eWxlKDEyLCAweDRlMjYwZSwgMSk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8PSBzZWdzOyBpKyspIHtcbiAgICAgIGNvbnN0IHQgPSBpIC8gc2VncztcbiAgICAgIGNvbnN0IHdvYmJsZSA9XG4gICAgICAgIE1hdGguc2luKHQgKiBNYXRoLlBJICogMyArIHRoaXMuZWxhcHNlZE1zICogMC4wMykgKiB3YXZlQW1wICogTWF0aC5zaW4odCAqIE1hdGguUEkpO1xuICAgICAgY29uc3QgcHggPSBvcmlnaW5YICsgZHggKiB0ICsgcGVycFggKiB3b2JibGU7XG4gICAgICBjb25zdCBweSA9IG9yaWdpblkgKyBkeSAqIHQgKyBwZXJwWSAqIHdvYmJsZTtcbiAgICAgIGlmIChpID09PSAwKSBnLm1vdmVUbyhweCwgcHkpO1xuICAgICAgZWxzZSBnLmxpbmVUbyhweCwgcHkpO1xuICAgIH1cbiAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgIGcubGluZVN0eWxlKDcsIDB4ZjJhOTNiLCAxKTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IHNlZ3M7IGkrKykge1xuICAgICAgY29uc3QgdCA9IGkgLyBzZWdzO1xuICAgICAgY29uc3Qgd29iYmxlID1cbiAgICAgICAgTWF0aC5zaW4odCAqIE1hdGguUEkgKiAzICsgdGhpcy5lbGFwc2VkTXMgKiAwLjAzKSAqIHdhdmVBbXAgKiBNYXRoLnNpbih0ICogTWF0aC5QSSk7XG4gICAgICBjb25zdCBweCA9IG9yaWdpblggKyBkeCAqIHQgKyBwZXJwWCAqIHdvYmJsZTtcbiAgICAgIGNvbnN0IHB5ID0gb3JpZ2luWSArIGR5ICogdCArIHBlcnBZICogd29iYmxlO1xuICAgICAgaWYgKGkgPT09IDApIGcubW92ZVRvKHB4LCBweSk7XG4gICAgICBlbHNlIGcubGluZVRvKHB4LCBweSk7XG4gICAgfVxuICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgZy5maWxsU3R5bGUoMHhmZjE3NDQsIDEpO1xuICAgIGcuZmlsbENpcmNsZSh0aGlzLmdyYWJTdGF0ZS50aXBYLCB0aGlzLmdyYWJTdGF0ZS50aXBZLCAxMCk7XG4gICAgZy5saW5lU3R5bGUoMywgMHg0ZTI2MGUsIDEpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKHRoaXMuZ3JhYlN0YXRlLnRpcFgsIHRoaXMuZ3JhYlN0YXRlLnRpcFksIDEwKTtcbiAgICBnLmZpbGxTdHlsZSgweGZmZTA4MiwgMC45KTtcbiAgICBnLmZpbGxDaXJjbGUodGhpcy5ncmFiU3RhdGUudGlwWCAtIDIsIHRoaXMuZ3JhYlN0YXRlLnRpcFkgLSAyLCA0KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQm9vbWVyYW5ncyhkdE1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IGR0TXMgLyAxMDAwO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmJvb21lcmFuZ3MubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLmJvb21lcmFuZ3NbaV07XG4gICAgICBiLmxpZmVNcyAtPSBkdE1zO1xuICAgICAgYi5zcHJpdGUucm90YXRpb24gKz0gMjIgKiBkdDtcblxuICAgICAgaWYgKCFiLnJldHVybmluZykge1xuICAgICAgICBjb25zdCBzdGVwWCA9IGIudnggKiBkdDtcbiAgICAgICAgY29uc3Qgc3RlcFkgPSBiLnZ5ICogZHQ7XG4gICAgICAgIGIuc3ByaXRlLnggKz0gc3RlcFg7XG4gICAgICAgIGIuc3ByaXRlLnkgKz0gc3RlcFk7XG4gICAgICAgIGIuZGlzdFRyYXZlbGVkICs9IE1hdGguaHlwb3Qoc3RlcFgsIHN0ZXBZKTtcblxuICAgICAgICBpZiAoXG4gICAgICAgICAgYi5kaXN0VHJhdmVsZWQgPj0gYi5tYXhEaXN0IHx8XG4gICAgICAgICAgYi5zcHJpdGUueCA8IFdBTExfTUFSR0lOIHx8XG4gICAgICAgICAgYi5zcHJpdGUueCA+IFdPUkxEX1cgLSBXQUxMX01BUkdJTiB8fFxuICAgICAgICAgIGIuc3ByaXRlLnkgPCBXQUxMX01BUkdJTiB8fFxuICAgICAgICAgIGIuc3ByaXRlLnkgPiBXT1JMRF9IIC0gV0FMTF9NQVJHSU5cbiAgICAgICAgKSB7XG4gICAgICAgICAgYi5yZXR1cm5pbmcgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBkeCA9IHRoaXMucGxheWVyLnggLSBiLnNwcml0ZS54O1xuICAgICAgICBjb25zdCBkeSA9IHRoaXMucGxheWVyLnkgLSAyNCAtIGIuc3ByaXRlLnk7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICAgIGlmIChkaXN0IDwgMzggfHwgYi5saWZlTXMgPD0gMCkge1xuICAgICAgICAgIGIuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgICB0aGlzLmJvb21lcmFuZ3Muc3BsaWNlKGksIDEpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHJldFNwZWVkID0gUExBWUVSX0NPTkZJRy5za2V3ZXJTcGVlZCAqIDEuMjI7XG4gICAgICAgIGIuc3ByaXRlLnggKz0gKGR4IC8gZGlzdCkgKiByZXRTcGVlZCAqIGR0O1xuICAgICAgICBiLnNwcml0ZS55ICs9IChkeSAvIGRpc3QpICogcmV0U3BlZWQgKiBkdDtcbiAgICAgIH1cblxuICAgICAgYi5zcHJpdGUuc2V0RGVwdGgoYi5zcHJpdGUueSArIDE1KTtcblxuICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjQpIHtcbiAgICAgICAgdGhpcy5zcGF3blBlYW51dFBvd2RlcihiLnNwcml0ZS54LCBiLnNwcml0ZS55LCAxKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgaGl0U2V0ID0gYi5yZXR1cm5pbmcgPyBiLmhpdElkc0JhY2sgOiBiLmhpdElkc091dDtcbiAgICAgIGZvciAoY29uc3QgZSBvZiBbLi4udGhpcy5lbmVtaWVzXSkge1xuICAgICAgICBpZiAoaGl0U2V0LmhhcyhlLmlkKSkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKFxuICAgICAgICAgIGIuc3ByaXRlLngsXG4gICAgICAgICAgYi5zcHJpdGUueSxcbiAgICAgICAgICBlLnNwcml0ZS54LFxuICAgICAgICAgIGUuc3ByaXRlLnkgLSAzMFxuICAgICAgICApO1xuICAgICAgICBpZiAoZCA8PSA0Nikge1xuICAgICAgICAgIGhpdFNldC5hZGQoZS5pZCk7XG4gICAgICAgICAgY29uc3QgaXNWdWxuZXJhYmxlID0gZS5zdHVuVGltZXIgPiAwO1xuICAgICAgICAgIGNvbnN0IGRtZyA9IE1hdGgucm91bmQoXG4gICAgICAgICAgICBQTEFZRVJfQ09ORklHLnNrZXdlckRhbWFnZSAqXG4gICAgICAgICAgICAgIChpc1Z1bG5lcmFibGUgPyAxLjM1IDogMSkgKlxuICAgICAgICAgICAgICAodGhpcy5jaGlsaUJvb3N0VGltZXIgPiAwID8gMS4yNSA6IDEpXG4gICAgICAgICAgKTtcbiAgICAgICAgICBjb25zdCBrYkFuZ2xlID0gUGhhc2VyLk1hdGguQW5nbGUuQmV0d2VlbihcbiAgICAgICAgICAgIGIuc3ByaXRlLngsXG4gICAgICAgICAgICBiLnNwcml0ZS55LFxuICAgICAgICAgICAgZS5zcHJpdGUueCxcbiAgICAgICAgICAgIGUuc3ByaXRlLnlcbiAgICAgICAgICApO1xuICAgICAgICAgIHRoaXMuZGFtYWdlRW5lbXkoXG4gICAgICAgICAgICBlLFxuICAgICAgICAgICAgZG1nLFxuICAgICAgICAgICAgTWF0aC5jb3Moa2JBbmdsZSkgKiAyMTAsXG4gICAgICAgICAgICBNYXRoLnNpbihrYkFuZ2xlKSAqIDIxMCxcbiAgICAgICAgICAgIGlzVnVsbmVyYWJsZSA/ICdcdTgxMDZcdTVGMzFcdThGRkRcdTUyQTBcdUZGMDEnIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgZmFsc2VcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChiLmxpZmVNcyA8PSAwKSB7XG4gICAgICAgIGIuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5ib29tZXJhbmdzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduUGVhbnV0UG93ZGVyKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHggKyAoTWF0aC5yYW5kb20oKSAqIDE0IC0gNyksIHkgKyAoTWF0aC5yYW5kb20oKSAqIDE0IC0gNyksICdwYXJ0aWNsZV9wZWFudXQnKVxuICAgICAgICAuc2V0U2NhbGUoMC41NSArIE1hdGgucmFuZG9tKCkgKiAwLjc1KVxuICAgICAgICAuc2V0RGVwdGgoeSArIDQwKTtcbiAgICAgIGNvbnN0IGFuZ2xlID0gTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyO1xuICAgICAgY29uc3QgZGlzdCA9IDI2ICsgTWF0aC5yYW5kb20oKSAqIDU4O1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogcCxcbiAgICAgICAgeDogcC54ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCxcbiAgICAgICAgeTogcC55ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCArIDE0LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgc2NhbGU6IDAuMixcbiAgICAgICAgZHVyYXRpb246IDM2MCArIE1hdGgucmFuZG9tKCkgKiAyNDAsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBwLmRlc3Ryb3koKSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TcGFya3MoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvdW50OiBudW1iZXIsIHRpbnQgPSAweGZmZjU5ZCk6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgYW5nbGUgPSBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDI7XG4gICAgICBjb25zdCBkaXN0ID0gMzQgKyBNYXRoLnJhbmRvbSgpICogNTY7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZSh4LCB5LCAncGFydGljbGVfc3BhcmsnKVxuICAgICAgICAuc2V0VGludCh0aW50KVxuICAgICAgICAuc2V0U2NhbGUoMC42ICsgTWF0aC5yYW5kb20oKSAqIDAuNTUpXG4gICAgICAgIC5zZXRSb3RhdGlvbihhbmdsZSArIE1hdGguUEkgLyAyKVxuICAgICAgICAuc2V0RGVwdGgoeSArIDUwKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHNwLFxuICAgICAgICB4OiB4ICsgTWF0aC5jb3MoYW5nbGUpICogZGlzdCxcbiAgICAgICAgeTogeSArIE1hdGguc2luKGFuZ2xlKSAqIGRpc3QsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBzY2FsZTogMC4xNSxcbiAgICAgICAgZHVyYXRpb246IDIxMCArIE1hdGgucmFuZG9tKCkgKiAxMzAsXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gc3AuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkNvbWljU3RhcnMoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZ2xlID0gKE1hdGguUEkgKiAyICogaSkgLyBjb3VudCArIChNYXRoLnJhbmRvbSgpICogMC41IC0gMC4yNSk7XG4gICAgICBjb25zdCBkaXN0ID0gMzIgKyBNYXRoLnJhbmRvbSgpICogMzg7XG4gICAgICBjb25zdCBzdGFyID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHgsIHksICdwYXJ0aWNsZV9zdGFyJylcbiAgICAgICAgLnNldFNjYWxlKDAuNTUgKyBNYXRoLnJhbmRvbSgpICogMC4zNSlcbiAgICAgICAgLnNldFJvdGF0aW9uKE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJKVxuICAgICAgICAuc2V0RGVwdGgoeSArIDYwKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHN0YXIsXG4gICAgICAgIHg6IHggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0LFxuICAgICAgICB5OiB5ICsgTWF0aC5zaW4oYW5nbGUpICogZGlzdCAtIDEwLFxuICAgICAgICByb3RhdGlvbjogc3Rhci5yb3RhdGlvbiArIChNYXRoLnJhbmRvbSgpID4gMC41ID8gMi40IDogLTIuNCksXG4gICAgICAgIHNjYWxlOiAwLjEsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBkdXJhdGlvbjogMzgwICsgTWF0aC5yYW5kb20oKSAqIDE0MCxcbiAgICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHN0YXIuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkltcGFjdFJpbmcoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRpbnQgPSAweGZmZTA4MiwgbWF4U2NhbGUgPSAxLjE1KTogdm9pZCB7XG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoeCwgeSwgJ3BhcnRpY2xlX3JpbmcnKVxuICAgICAgLnNldFRpbnQodGludClcbiAgICAgIC5zZXRTY2FsZSgwLjI1KVxuICAgICAgLnNldEFscGhhKDAuOTUpXG4gICAgICAuc2V0RGVwdGgoeSArIDQ1KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogcmluZyxcbiAgICAgIHNjYWxlOiBtYXhTY2FsZSxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDIyMCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHJpbmcuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXYXZlU3Bhd25lcihkdE1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wZW5kaW5nU3Bhd25zLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMuc3Bhd25UaW1lciAtPSBkdE1zO1xuICAgICAgaWYgKHRoaXMuc3Bhd25UaW1lciA8PSAwKSB7XG4gICAgICAgIGNvbnN0IG5leHRLaW5kID0gdGhpcy5wZW5kaW5nU3Bhd25zLnBvcCgpITtcbiAgICAgICAgdGhpcy5zcGF3bkVuZW15KG5leHRLaW5kKTtcbiAgICAgICAgdGhpcy5zcGF3blRpbWVyID0gdGhpcy5zcGF3bkludGVydmFsO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5lbmVtaWVzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgaWYgKHRoaXMud2F2ZUNsZWFyRGVsYXkgPD0gMCkge1xuICAgICAgICB0aGlzLndhdmVDbGVhckRlbGF5ID0gMTcwMDtcbiAgICAgICAgaWYgKHRoaXMud2F2ZUluZGV4ICsgMSA+PSBNQVhfV0FWRVMpIHtcbiAgICAgICAgICB0aGlzLmhhbmRsZVZpY3RvcnkoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ3dhdmVfY2xlYXInLCAwLjcyLCAwKTtcbiAgICAgICAgdGhpcy5zcGF3blBpY2t1cChXT1JMRF9XIC8gMiwgV09STERfSCAvIDIgKyA0MCwgJ2JvYmEnKTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55IC0gNzAsICdcdTZDRTJcdTZCMjFcdTZFMDVcdTdBN0FcdUZGMDFcdTczQ0RcdTU5NzZcdTg4RENcdTdENjZcdUZGMDEnLCAnIzY5ZjBhZScsIDE4KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMud2F2ZUNsZWFyRGVsYXkgLT0gZHRNcztcbiAgICAgICAgaWYgKHRoaXMud2F2ZUNsZWFyRGVsYXkgPD0gMCkge1xuICAgICAgICAgIHRoaXMuYmVnaW5XYXZlKHRoaXMud2F2ZUluZGV4ICsgMSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRW5lbXkoa2luZDogRW5lbXlLaW5kKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhdHMgPSBFTkVNWV9TVEFUU1traW5kXTtcbiAgICB0aGlzLndhdmVTcGF3bmVkQ291bnQgKz0gMTtcblxuICAgIGxldCBzeCA9IFdBTExfTUFSR0lOICsgODA7XG4gICAgbGV0IHN5ID0gV0FMTF9NQVJHSU4gKyA4MDtcblxuICAgIGlmICh0aGlzLndhdmVJbmRleCA9PT0gMCAmJiB0aGlzLndhdmVTcGF3bmVkQ291bnQgPT09IDEpIHtcbiAgICAgIC8vIFNwYXduIHRoZSB2ZXJ5IGZpcnN0IFdhdmUgMSBlbmVteSBpbiBjbGVhciB2aWV3IHdpdGhpbiBicmFpZCByYW5nZSBzbyB0aGUgcGxheWVyIGNhbiBpbW1lZGlhdGVseSBwcmFjdGljZSBwdWxsaW5nXG4gICAgICBzeCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMucGxheWVyLnggKyAyNTAsIFdBTExfTUFSR0lOICsgOTAsIFdPUkxEX1cgLSBXQUxMX01BUkdJTiAtIDkwKTtcbiAgICAgIHN5ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wbGF5ZXIueSAtIDYwLCBXQUxMX01BUkdJTiArIDkwLCBXT1JMRF9IIC0gV0FMTF9NQVJHSU4gLSA5MCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGZvciAobGV0IHRyaWVzID0gMDsgdHJpZXMgPCAxMDsgdHJpZXMrKykge1xuICAgICAgICBjb25zdCBzaWRlID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogNCk7XG4gICAgICAgIGlmIChzaWRlID09PSAwKSB7XG4gICAgICAgICAgc3ggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDE0MCwgV09STERfVyAtIDE0MCk7XG4gICAgICAgICAgc3kgPSBXQUxMX01BUkdJTiArIDYwO1xuICAgICAgICB9IGVsc2UgaWYgKHNpZGUgPT09IDEpIHtcbiAgICAgICAgICBzeCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMTQwLCBXT1JMRF9XIC0gMTQwKTtcbiAgICAgICAgICBzeSA9IFdPUkxEX0ggLSBXQUxMX01BUkdJTiAtIDYwO1xuICAgICAgICB9IGVsc2UgaWYgKHNpZGUgPT09IDIpIHtcbiAgICAgICAgICBzeCA9IFdBTExfTUFSR0lOICsgNjA7XG4gICAgICAgICAgc3kgPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDE0MCwgV09STERfSCAtIDE0MCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgc3ggPSBXT1JMRF9XIC0gV0FMTF9NQVJHSU4gLSA2MDtcbiAgICAgICAgICBzeSA9IFBoYXNlci5NYXRoLkJldHdlZW4oMTQwLCBXT1JMRF9IIC0gMTQwKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihzeCwgc3ksIHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnkpID4gMzQwKSB7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzaGFkb3dTY2FsZSA9IGtpbmQgPT09ICdnbHV0dG9uJyA/IDEuMyA6IDEuMDtcbiAgICBjb25zdCBzaGFkb3cgPSB0aGlzLmFkZC5pbWFnZShzeCwgc3kgKyAyLCAncGFydGljbGVfc2hhZG93Jykuc2V0U2NhbGUoc2hhZG93U2NhbGUpLnNldERlcHRoKHN5IC0gMSk7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5waHlzaWNzLmFkZC5zcHJpdGUoc3gsIHN5LCBzdGF0cy5iYXNlVGV4dHVyZSk7XG4gICAgc3ByaXRlLnNldE9yaWdpbigwLjUsIDAuOTYpO1xuICAgIHNwcml0ZS5zZXRTY2FsZShzdGF0cy5zY2FsZSk7XG4gICAgc3ByaXRlLnNldENvbGxpZGVXb3JsZEJvdW5kcyh0cnVlKTtcbiAgICBzcHJpdGUuc2V0RGVwdGgoc3kpO1xuICAgIHNwcml0ZS5wbGF5KHN0YXRzLmFuaW1LZXkpO1xuXG4gICAgLy8gUGVyLW1vbnN0ZXIgc291cmNlLXBpeGVsIGhpdGJveCBtYXRjaGVkIHRvIGl0cyBhbmltYXRpb24gZnJhbWUgbGF5b3V0XG4gICAgY29uc3QgYm9keSA9IHNwcml0ZS5ib2R5IGFzIFBoYXNlci5QaHlzaWNzLkFyY2FkZS5Cb2R5O1xuICAgIGJvZHkuc2V0U2l6ZShzdGF0cy5ib2R5Vywgc3RhdHMuYm9keUgsIGZhbHNlKTtcbiAgICBib2R5LnNldE9mZnNldChzdGF0cy5ib2R5T2Zmc2V0WCwgc3RhdHMuYm9keU9mZnNldFkpO1xuXG4gICAgdGhpcy5waHlzaWNzLmFkZC5jb2xsaWRlcihzcHJpdGUsIHRoaXMuc3RhbGxHcm91cCk7XG5cbiAgICBjb25zdCBiYXJXID0ga2luZCA9PT0gJ2dsdXR0b24nID8gNjIgOiA0ODtcbiAgICBjb25zdCBocEJhckJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoc3gsIHN5IC0gc3RhdHMuaHBCYXJPZmZzZXRZLCBiYXJXLCA3LCAweDFhMGMyNiwgMC44NSlcbiAgICAgIC5zZXREZXB0aChzeSArIDIwKTtcbiAgICBjb25zdCBocEJhckZpbGwgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZShzeCAtIChiYXJXIC0gMikgLyAyLCBzeSAtIHN0YXRzLmhwQmFyT2Zmc2V0WSwgYmFyVyAtIDIsIDUsIGtpbmQgPT09ICdnbHV0dG9uJyA/IDB4ZmY5MTAwIDogMHhmZjUyNTIsIDEpXG4gICAgICAuc2V0T3JpZ2luKDAsIDAuNSlcbiAgICAgIC5zZXREZXB0aChzeSArIDIxKTtcblxuICAgIGNvbnN0IHdhdmVIcE11bHQgPSAxICsgdGhpcy53YXZlSW5kZXggKiAwLjE0O1xuICAgIGNvbnN0IG1heEhwID0gTWF0aC5yb3VuZChzdGF0cy5ocCAqIHdhdmVIcE11bHQpO1xuXG4gICAgdGhpcy5lbmVtaWVzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dEVuZW15SWQrKyxcbiAgICAgIGtpbmQsXG4gICAgICBzcHJpdGUsXG4gICAgICBzaGFkb3csXG4gICAgICBocEJhckJnLFxuICAgICAgaHBCYXJGaWxsLFxuICAgICAgaHA6IG1heEhwLFxuICAgICAgbWF4SHAsXG4gICAgICBzdHVuVGltZXI6IDAsXG4gICAgICBrbm9ja2JhY2tUaW1lcjogMCxcbiAgICAgIGdyYWJiZWQ6IGZhbHNlLFxuICAgICAgYXR0YWNrQ29vbGRvd246IDEwMDAgKyBNYXRoLnJhbmRvbSgpICogOTAwLFxuICAgICAgaGl0Rmxhc2hUaW1lcjogMCxcbiAgICAgIHN0aW5rU2xvd1RpbWVyOiAwLFxuICAgICAgYmFya0Nvb2xkb3duOiAyNDAwICsgTWF0aC5yYW5kb20oKSAqIDQwMDAsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUVuZW15U3R1blZpc3VhbHMoZTogRW5lbXlFbnRpdHkpOiB2b2lkIHtcbiAgICBjb25zdCBzdGF0cyA9IEVORU1ZX1NUQVRTW2Uua2luZF07XG5cbiAgICAvLyBQYXVzZSB3YWxrIGFuaW1hdGlvbiAmIGFwcGx5IGRhemVkIHNpZGUtdG8tc2lkZSB3b2JibGVcbiAgICBpZiAoZS5zcHJpdGUuYW5pbXMuaXNQbGF5aW5nKSB7XG4gICAgICBlLnNwcml0ZS5hbmltcy5wYXVzZSgpO1xuICAgIH1cbiAgICBlLnNwcml0ZS5zZXRBbmdsZShNYXRoLnNpbih0aGlzLmVsYXBzZWRNcyAqIDAuMDIyICsgZS5pZCkgKiA5KTtcblxuICAgIC8vIERpc3RpbmN0IHB1bHNpbmcgZ29sZGVuIGRpenp5IHRpbnQgd2hlbiBub3Qgd2hpdGUgaGl0LWZsYXNoaW5nXG4gICAgaWYgKGUuaGl0Rmxhc2hUaW1lciA8PSAwKSB7XG4gICAgICBjb25zdCBzdHVuVGludCA9IE1hdGguc2luKHRoaXMuZWxhcHNlZE1zICogMC4wMiArIGUuaWQpID4gMCA/IDB4ZmZmNTlkIDogMHhmZmQ1NGY7XG4gICAgICBlLnNwcml0ZS5zZXRUaW50KHN0dW5UaW50KS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLk1VTFRJUExZKTtcbiAgICB9XG5cbiAgICAvLyBPcmJpdGluZyAzLXN0YXIgY2FydG9vbiBkaXp6eSBoYWxvIGFib3ZlIGhlYWRcbiAgICBpZiAoIWUuc3R1blN0YXJzKSB7XG4gICAgICBlLnN0dW5TdGFycyA9IFtdO1xuICAgICAgZm9yIChsZXQgayA9IDA7IGsgPCAzOyBrKyspIHtcbiAgICAgICAgY29uc3Qgc3RhciA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKGUuc3ByaXRlLngsIGUuc3ByaXRlLnkgLSBzdGF0cy5ocEJhck9mZnNldFksICdwYXJ0aWNsZV9zdGFyJylcbiAgICAgICAgICAuc2V0U2NhbGUoMC42OClcbiAgICAgICAgICAuc2V0RGVwdGgoZS5zcHJpdGUueSArIDMyKTtcbiAgICAgICAgZS5zdHVuU3RhcnMucHVzaChzdGFyKTtcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgaGFsb0NlbnRlclkgPSBlLnNwcml0ZS55IC0gc3RhdHMuaHBCYXJPZmZzZXRZIC0gMTY7XG4gICAgY29uc3QgYmFzZUFuZ2xlID0gdGhpcy5lbGFwc2VkTXMgKiAwLjAwODUgKyBlLmlkO1xuICAgIGZvciAobGV0IGsgPSAwOyBrIDwgZS5zdHVuU3RhcnMubGVuZ3RoOyBrKyspIHtcbiAgICAgIGNvbnN0IGEgPSBiYXNlQW5nbGUgKyAoayAqIE1hdGguUEkgKiAyKSAvIGUuc3R1blN0YXJzLmxlbmd0aDtcbiAgICAgIGNvbnN0IHN4ID0gZS5zcHJpdGUueCArIE1hdGguY29zKGEpICogMjc7XG4gICAgICBjb25zdCBzeSA9IGhhbG9DZW50ZXJZICsgTWF0aC5zaW4oYSkgKiA4O1xuICAgICAgY29uc3QgZGVwdGhCb29zdCA9IE1hdGguc2luKGEpID49IDAgPyAzNSA6IDIyO1xuICAgICAgY29uc3Qgc3RhclNjYWxlID0gMC41OCArIChNYXRoLnNpbihhKSArIDEpICogMC4xNDtcbiAgICAgIGUuc3R1blN0YXJzW2tdXG4gICAgICAgIC5zZXRQb3NpdGlvbihzeCwgc3kpXG4gICAgICAgIC5zZXRTY2FsZShzdGFyU2NhbGUpXG4gICAgICAgIC5zZXRSb3RhdGlvbihhICogMS40KVxuICAgICAgICAuc2V0RGVwdGgoZS5zcHJpdGUueSArIGRlcHRoQm9vc3QpO1xuICAgIH1cblxuICAgIC8vIEJvbGQgdW5taXN0YWthYmxlIHN0dW4gbGFiZWwgYWJvdmUgb3JiaXRpbmcgc3RhcnNcbiAgICBpZiAoIWUuc3R1blRleHQpIHtcbiAgICAgIGUuc3R1blRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChlLnNwcml0ZS54LCBlLnNwcml0ZS55IC0gc3RhdHMuaHBCYXJPZmZzZXRZIC0gMzgsICdcdTI2MDUgXHU2Njg4XHU3NzI5XHU0RTJEIFx1MjYwNScsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmViM2InLFxuICAgICAgICAgIHN0cm9rZTogJyMyYjEyMDAnLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAgIC5zZXREZXB0aChlLnNwcml0ZS55ICsgMzYpO1xuICAgIH1cbiAgICBlLnN0dW5UZXh0XG4gICAgICAuc2V0UG9zaXRpb24oXG4gICAgICAgIGUuc3ByaXRlLnggKyBNYXRoLnNpbih0aGlzLmVsYXBzZWRNcyAqIDAuMDI1ICsgZS5pZCkgKiA1LFxuICAgICAgICBlLnNwcml0ZS55IC0gc3RhdHMuaHBCYXJPZmZzZXRZIC0gMzhcbiAgICAgIClcbiAgICAgIC5zZXREZXB0aChlLnNwcml0ZS55ICsgMzYpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckVuZW15U3R1blZpc3VhbHMoZTogRW5lbXlFbnRpdHkpOiB2b2lkIHtcbiAgICBpZiAoZS5zdHVuVGV4dCkge1xuICAgICAgZS5zdHVuVGV4dC5kZXN0cm95KCk7XG4gICAgICBlLnN0dW5UZXh0ID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBpZiAoZS5zdHVuU3RhcnMpIHtcbiAgICAgIGZvciAoY29uc3QgcyBvZiBlLnN0dW5TdGFycykgcy5kZXN0cm95KCk7XG4gICAgICBlLnN0dW5TdGFycyA9IHVuZGVmaW5lZDtcbiAgICB9XG4gICAgaWYgKGUuc3ByaXRlLmFjdGl2ZSkge1xuICAgICAgZS5zcHJpdGUuc2V0QW5nbGUoMCk7XG4gICAgICBpZiAoZS5zcHJpdGUuYW5pbXMuaXNQYXVzZWQpIHtcbiAgICAgICAgZS5zcHJpdGUuYW5pbXMucmVzdW1lKCk7XG4gICAgICB9XG4gICAgICBpZiAoZS5oaXRGbGFzaFRpbWVyIDw9IDApIHtcbiAgICAgICAgZS5zcHJpdGUuY2xlYXJUaW50KCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVFbmVtaWVzKGR0TXM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gZHRNcyAvIDEwMDA7XG4gICAgY29uc3Qgd2F2ZVNwZWVkTXVsdCA9IFdBVkVTW01hdGgubWluKHRoaXMud2F2ZUluZGV4LCBXQVZFUy5sZW5ndGggLSAxKV0uZW5lbXlTcGVlZE11bHQgPz8gMTtcblxuICAgIGZvciAobGV0IGkgPSB0aGlzLmVuZW1pZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGUgPSB0aGlzLmVuZW1pZXNbaV07XG4gICAgICBjb25zdCBib2R5ID0gZS5zcHJpdGUuYm9keSBhcyBQaGFzZXIuUGh5c2ljcy5BcmNhZGUuQm9keTtcbiAgICAgIGNvbnN0IHN0YXRzID0gRU5FTVlfU1RBVFNbZS5raW5kXTtcblxuICAgICAgaWYgKGUuaGl0Rmxhc2hUaW1lciA+IDApIHtcbiAgICAgICAgZS5oaXRGbGFzaFRpbWVyIC09IGR0TXM7XG4gICAgICAgIGlmIChlLmhpdEZsYXNoVGltZXIgPD0gMCkge1xuICAgICAgICAgIGlmIChlLnN0dW5UaW1lciA+IDAgJiYgIWUuZ3JhYmJlZCkge1xuICAgICAgICAgICAgZS5zcHJpdGUuc2V0VGludCgweGZmZjU5ZCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGUuc3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKGUuc3RpbmtTbG93VGltZXIgPiAwKSBlLnN0aW5rU2xvd1RpbWVyID0gTWF0aC5tYXgoMCwgZS5zdGlua1Nsb3dUaW1lciAtIGR0TXMpO1xuXG4gICAgICAvLyBVcGRhdGUgc2hhZG93ICYgaGVhbHRoIGJhciBwb3NpdGlvbnNcbiAgICAgIGNvbnN0IGJhcklubmVyVyA9IGUua2luZCA9PT0gJ2dsdXR0b24nID8gNjAgOiA0NjtcbiAgICAgIGUuc3ByaXRlLnNldERlcHRoKGUuc3ByaXRlLnkpO1xuICAgICAgZS5zaGFkb3cuc2V0UG9zaXRpb24oZS5zcHJpdGUueCwgZS5zcHJpdGUueSArIDIpLnNldERlcHRoKGUuc3ByaXRlLnkgLSAxKTtcbiAgICAgIGUuaHBCYXJCZy5zZXRQb3NpdGlvbihlLnNwcml0ZS54LCBlLnNwcml0ZS55IC0gc3RhdHMuaHBCYXJPZmZzZXRZKS5zZXREZXB0aChlLnNwcml0ZS55ICsgMjApO1xuICAgICAgZS5ocEJhckZpbGxcbiAgICAgICAgLnNldFBvc2l0aW9uKGUuc3ByaXRlLnggLSBiYXJJbm5lclcgLyAyLCBlLnNwcml0ZS55IC0gc3RhdHMuaHBCYXJPZmZzZXRZKVxuICAgICAgICAuc2V0U2l6ZShNYXRoLm1heCgwLCBiYXJJbm5lclcgKiAoZS5ocCAvIGUubWF4SHApKSwgNSlcbiAgICAgICAgLnNldERlcHRoKGUuc3ByaXRlLnkgKyAyMSk7XG5cbiAgICAgIGlmIChlLmdyYWJiZWQpIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIFByZXNlcnZlIHB1bmNoeSBkaXJlY3Rpb25hbCBrbm9ja2JhY2sgaW5zdGVhZCBvZiBpbW1lZGlhdGVseSBvdmVyd3JpdGluZyB3aXRoIEFJIHZlbG9jaXR5IVxuICAgICAgaWYgKGUua25vY2tiYWNrVGltZXIgPiAwKSB7XG4gICAgICAgIGUua25vY2tiYWNrVGltZXIgPSBNYXRoLm1heCgwLCBlLmtub2NrYmFja1RpbWVyIC0gZHRNcyk7XG4gICAgICAgIGNvbnN0IGRhbXAgPSBNYXRoLmV4cCgtOS41ICogZHQpO1xuICAgICAgICBib2R5LnNldFZlbG9jaXR5KGJvZHkudmVsb2NpdHkueCAqIGRhbXAsIGJvZHkudmVsb2NpdHkueSAqIGRhbXApO1xuICAgICAgICBpZiAoZS5zdHVuVGltZXIgPiAwKSB7XG4gICAgICAgICAgdGhpcy51cGRhdGVFbmVteVN0dW5WaXN1YWxzKGUpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAoZS5zdHVuVGltZXIgPiAwKSB7XG4gICAgICAgIGUuc3R1blRpbWVyIC09IGR0TXM7XG4gICAgICAgIGNvbnN0IGRhbXAgPSBNYXRoLmV4cCgtMTAgKiBkdCk7XG4gICAgICAgIGJvZHkuc2V0VmVsb2NpdHkoYm9keS52ZWxvY2l0eS54ICogZGFtcCwgYm9keS52ZWxvY2l0eS55ICogZGFtcCk7XG4gICAgICAgIGlmIChlLnN0dW5UaW1lciA+IDApIHtcbiAgICAgICAgICB0aGlzLnVwZGF0ZUVuZW15U3R1blZpc3VhbHMoZSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5jbGVhckVuZW15U3R1blZpc3VhbHMoZSk7XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIEZ1bm55IG9jY2FzaW9uYWwgbmlnaHQgbWFya2V0IGJhcmtzXG4gICAgICBlLmJhcmtDb29sZG93biAtPSBkdE1zO1xuICAgICAgaWYgKGUuYmFya0Nvb2xkb3duIDw9IDApIHtcbiAgICAgICAgZS5iYXJrQ29vbGRvd24gPSA1NTAwICsgTWF0aC5yYW5kb20oKSAqIDUwMDA7XG4gICAgICAgIGNvbnN0IGJhcmsgPSBQaGFzZXIuVXRpbHMuQXJyYXkuR2V0UmFuZG9tKHN0YXRzLmJhcmtzKTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChlLnNwcml0ZS54LCBlLnNwcml0ZS55IC0gc3RhdHMuaHBCYXJPZmZzZXRZIC0gMTQsIGJhcmssICcjZmZmZmZmJywgMTMpO1xuICAgICAgfVxuXG4gICAgICAvLyBBSSBtb3ZlbWVudCBieSBwaXhlbC1hcnQgbW9uc3RlciB0eXBlXG4gICAgICBjb25zdCBkeCA9IHRoaXMucGxheWVyLnggLSBlLnNwcml0ZS54O1xuICAgICAgY29uc3QgZHkgPSB0aGlzLnBsYXllci55IC0gZS5zcHJpdGUueTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLm1heCgxLCBNYXRoLmh5cG90KGR4LCBkeSkpO1xuICAgICAgY29uc3QgbnggPSBkeCAvIGRpc3Q7XG4gICAgICBjb25zdCBueSA9IGR5IC8gZGlzdDtcblxuICAgICAgY29uc3Qgc3BkID0gc3RhdHMuc3BlZWQgKiB3YXZlU3BlZWRNdWx0ICogKGUuc3RpbmtTbG93VGltZXIgPiAwID8gMC41NSA6IDEpO1xuXG4gICAgICAvLyBTb2Z0IHNlcGFyYXRpb24gYmV0d2VlbiBlbmVtaWVzIHNvIHRoZXkgZm9ybSByZWFkYWJsZSBzd2FybXMgaW5zdGVhZCBvZiBzdGFja2luZ1xuICAgICAgbGV0IHNlcFggPSAwO1xuICAgICAgbGV0IHNlcFkgPSAwO1xuICAgICAgZm9yIChjb25zdCBvdGhlciBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgICAgaWYgKG90aGVyLmlkID09PSBlLmlkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3Qgb2R4ID0gZS5zcHJpdGUueCAtIG90aGVyLnNwcml0ZS54O1xuICAgICAgICBjb25zdCBvZHkgPSBlLnNwcml0ZS55IC0gb3RoZXIuc3ByaXRlLnk7XG4gICAgICAgIGNvbnN0IG9kID0gTWF0aC5oeXBvdChvZHgsIG9keSk7XG4gICAgICAgIGlmIChvZCA+IDAgJiYgb2QgPCA2Mikge1xuICAgICAgICAgIHNlcFggKz0gKG9keCAvIG9kKSAqICg2MiAtIG9kKSAqIDIuNDtcbiAgICAgICAgICBzZXBZICs9IChvZHkgLyBvZCkgKiAoNjIgLSBvZCkgKiAyLjQ7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKGUua2luZCA9PT0gJ2Zvb2RpZScpIHtcbiAgICAgICAgLy8gRWFnZXIgY2hhc2VyIVxuICAgICAgICBib2R5LnNldFZlbG9jaXR5KG54ICogc3BkICsgc2VwWCwgbnkgKiBzcGQgKyBzZXBZKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5raW5kID09PSAndG9mdScpIHtcbiAgICAgICAgLy8gS2VlcHMgbWlkLXJhbmdlIGFuZCB0b3NzZXMgY3Jpc3B5IHN0aW5reSB0b2Z1IGN1YmVzXG4gICAgICAgIGlmIChkaXN0ID4gMjkwKSB7XG4gICAgICAgICAgYm9keS5zZXRWZWxvY2l0eShueCAqIHNwZCArIHNlcFgsIG55ICogc3BkICsgc2VwWSk7XG4gICAgICAgIH0gZWxzZSBpZiAoZGlzdCA8IDE3MCkge1xuICAgICAgICAgIGJvZHkuc2V0VmVsb2NpdHkoLW54ICogc3BkICogMC43ICsgc2VwWCwgLW55ICogc3BkICogMC43ICsgc2VwWSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgYm9keS5zZXRWZWxvY2l0eSgtbnkgKiBzcGQgKiAwLjU1ICsgc2VwWCwgbnggKiBzcGQgKiAwLjU1ICsgc2VwWSk7XG4gICAgICAgIH1cbiAgICAgICAgZS5hdHRhY2tDb29sZG93biAtPSBkdE1zO1xuICAgICAgICBpZiAoZS5hdHRhY2tDb29sZG93biA8PSAwICYmIGRpc3QgPCA1MjApIHtcbiAgICAgICAgICBlLmF0dGFja0Nvb2xkb3duID0gMjEwMCArIE1hdGgucmFuZG9tKCkgKiA1MDA7XG4gICAgICAgICAgdGhpcy5maXJlRW5lbXlQcm9qZWN0aWxlKGUuc3ByaXRlLngsIGUuc3ByaXRlLnkgLSAzMCwgbngsIG55LCAndG9mdScpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGUua2luZCA9PT0gJ2JvYmEnKSB7XG4gICAgICAgIC8vIEJvYmEgbW9uc3RlcjogZmFzdCB6aWctemFnIGhvcHBlciAmIHRhcGlvY2EgcGVhcmwgc2hvb3RlciFcbiAgICAgICAgY29uc3QgemlnID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkTXMgKiAwLjAwNiArIGUuaWQpICogMC41NTtcbiAgICAgICAgY29uc3QgdnggPSAobnggLSBueSAqIHppZykgKiBzcGQgKyBzZXBYO1xuICAgICAgICBjb25zdCB2eSA9IChueSArIG54ICogemlnKSAqIHNwZCArIHNlcFk7XG4gICAgICAgIGJvZHkuc2V0VmVsb2NpdHkodngsIHZ5KTtcblxuICAgICAgICBlLmF0dGFja0Nvb2xkb3duIC09IGR0TXM7XG4gICAgICAgIGlmIChlLmF0dGFja0Nvb2xkb3duIDw9IDAgJiYgZGlzdCA8IDQ0MCkge1xuICAgICAgICAgIGUuYXR0YWNrQ29vbGRvd24gPSAxNjUwICsgTWF0aC5yYW5kb20oKSAqIDQ1MDtcbiAgICAgICAgICB0aGlzLmZpcmVFbmVteVByb2plY3RpbGUoZS5zcHJpdGUueCwgZS5zcHJpdGUueSAtIDMwLCBueCwgbnksICdib2JhJyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIE5pZ2h0IG1hcmtldCBCaWctRWF0ZXIgYnJ1dGU6IHN0ZWFkeSB1bnN0b3BwYWJsZSBtYXJjaCB3aXRoIHBlcmlvZGljIGJ1cnN0IGx1bmdlIVxuICAgICAgICBlLmF0dGFja0Nvb2xkb3duIC09IGR0TXM7XG4gICAgICAgIGNvbnN0IGJ1cnN0ID0gZS5hdHRhY2tDb29sZG93biA8IDQyMCAmJiBkaXN0IDwgMjgwID8gMS41NSA6IDEuMDtcbiAgICAgICAgaWYgKGUuYXR0YWNrQ29vbGRvd24gPD0gMCkge1xuICAgICAgICAgIGUuYXR0YWNrQ29vbGRvd24gPSAyODAwICsgTWF0aC5yYW5kb20oKSAqIDcwMDtcbiAgICAgICAgfVxuICAgICAgICBib2R5LnNldFZlbG9jaXR5KG54ICogc3BkICogYnVyc3QgKyBzZXBYICogMC42LCBueSAqIHNwZCAqIGJ1cnN0ICsgc2VwWSAqIDAuNik7XG4gICAgICB9XG5cbiAgICAgIGlmIChNYXRoLmFicyhkeCkgPiA4KSB7XG4gICAgICAgIGUuc3ByaXRlLnNldEZsaXBYKGR4IDwgMCk7XG4gICAgICB9XG5cbiAgICAgIC8vIENvbnRhY3QgZGFtYWdlIHRvIHBsYXllclxuICAgICAgY29uc3QgY29udGFjdERpc3QgPSBlLmtpbmQgPT09ICdnbHV0dG9uJyA/IDU0IDogNDQ7XG4gICAgICBpZiAoZGlzdCA8IGNvbnRhY3REaXN0ICYmIHRoaXMuaW52dWxuVGltZXIgPD0gMCAmJiB0aGlzLmRhc2hUaW1lciA8PSAwKSB7XG4gICAgICAgIGNvbnN0IGhpdE1zZyA9XG4gICAgICAgICAgZS5raW5kID09PSAnZm9vZGllJ1xuICAgICAgICAgICAgPyAnXHU1REVFXHU5RURFXHU4OEFCXHU1NEFDXHU0RTAwXHU1M0UzXHVGRjAxJ1xuICAgICAgICAgICAgOiBlLmtpbmQgPT09ICdnbHV0dG9uJ1xuICAgICAgICAgICAgPyAnXHU4OEFCXHU1OTI3XHU4MEMzXHU3MzhCXHU2NDlFXHU5OERCXHVGRjAxJ1xuICAgICAgICAgICAgOiBlLmtpbmQgPT09ICd0b2Z1J1xuICAgICAgICAgICAgPyAnXHU1OTdEXHU3MUQ5XHU3Njg0XHU4MUVEXHU4QzQ2XHU4MTUwXHVGRjAxJ1xuICAgICAgICAgICAgOiAnXHU4OEFCXHU3M0NEXHU1OTc2XHU2NDlFXHU1MjMwXHU0RTg2XHVGRjAxJztcbiAgICAgICAgdGhpcy5kYW1hZ2VQbGF5ZXIoMSwgbnggKiAyNjAsIG55ICogMjYwLCBoaXRNc2cpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZmlyZUVuZW15UHJvamVjdGlsZSh4OiBudW1iZXIsIHk6IG51bWJlciwgbng6IG51bWJlciwgbnk6IG51bWJlciwgdHlwZTogJ3RvZnUnIHwgJ2JvYmEnKTogdm9pZCB7XG4gICAgY29uc3QgdGV4ID0gdHlwZSA9PT0gJ3RvZnUnID8gJ3Byb2pfdG9mdScgOiAncGFydGljbGVfYm9iYSc7XG4gICAgY29uc3Qgc2NhbGUgPSB0eXBlID09PSAndG9mdScgPyAwLjE2IDogMC45NTtcbiAgICBjb25zdCBzcGVlZCA9IHR5cGUgPT09ICd0b2Z1JyA/IDI3NSA6IDM3MDtcblxuICAgIGNvbnN0IHByb2ogPSB0aGlzLmFkZC5pbWFnZSh4LCB5LCB0ZXgpLnNldFNjYWxlKHNjYWxlKS5zZXREZXB0aCh5ICsgMTUpO1xuICAgIHRoaXMuZW5lbXlQcm9qZWN0aWxlcy5wdXNoKHtcbiAgICAgIHNwcml0ZTogcHJvaixcbiAgICAgIHZ4OiBueCAqIHNwZWVkLFxuICAgICAgdnk6IG55ICogc3BlZWQsXG4gICAgICBzcGluOiB0eXBlID09PSAndG9mdScgPyA3IDogMCxcbiAgICAgIGRhbWFnZTogMSxcbiAgICAgIGxpZmVNczogMjgwMCxcbiAgICAgIHJhZGl1czogdHlwZSA9PT0gJ3RvZnUnID8gMTggOiAxMSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRW5lbXlQcm9qZWN0aWxlcyhkdE1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IGR0TXMgLyAxMDAwO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmVuZW15UHJvamVjdGlsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmVuZW15UHJvamVjdGlsZXNbaV07XG4gICAgICBwLmxpZmVNcyAtPSBkdE1zO1xuICAgICAgcC5zcHJpdGUueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnNwcml0ZS55ICs9IHAudnkgKiBkdDtcbiAgICAgIHAuc3ByaXRlLnJvdGF0aW9uICs9IHAuc3BpbiAqIGR0O1xuICAgICAgcC5zcHJpdGUuc2V0RGVwdGgocC5zcHJpdGUueSArIDE1KTtcblxuICAgICAgY29uc3QgaGl0UGxheWVyID1cbiAgICAgICAgdGhpcy5pbnZ1bG5UaW1lciA8PSAwICYmXG4gICAgICAgIHRoaXMuZGFzaFRpbWVyIDw9IDAgJiZcbiAgICAgICAgUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihwLnNwcml0ZS54LCBwLnNwcml0ZS55LCB0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55IC0gMjQpIDw9XG4gICAgICAgICAgcC5yYWRpdXMgKyAxOTtcblxuICAgICAgaWYgKGhpdFBsYXllcikge1xuICAgICAgICB0aGlzLmRhbWFnZVBsYXllcihwLmRhbWFnZSwgcC52eCAqIDAuNDUsIHAudnkgKiAwLjQ1LCAnXHU0RTJEXHU2MkRCXHU0RTg2XHVGRjAxJyk7XG4gICAgICAgIHAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5lbmVteVByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGlmIChcbiAgICAgICAgcC5saWZlTXMgPD0gMCB8fFxuICAgICAgICBwLnNwcml0ZS54IDwgV0FMTF9NQVJHSU4gfHxcbiAgICAgICAgcC5zcHJpdGUueCA+IFdPUkxEX1cgLSBXQUxMX01BUkdJTiB8fFxuICAgICAgICBwLnNwcml0ZS55IDwgV0FMTF9NQVJHSU4gfHxcbiAgICAgICAgcC5zcHJpdGUueSA+IFdPUkxEX0ggLSBXQUxMX01BUkdJTlxuICAgICAgKSB7XG4gICAgICAgIHAuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5lbmVteVByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVN0aW5reVN0YWxscyhkdE1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3Rpbmt5U3RhbGxQb3NpdGlvbnMpIHtcbiAgICAgIHN0LnRpbWVyIC09IGR0TXM7XG4gICAgICBpZiAoc3QudGltZXIgPD0gMCkge1xuICAgICAgICBzdC50aW1lciA9IDUyMDAgKyBNYXRoLnJhbmRvbSgpICogMjAwMDtcbiAgICAgICAgY29uc3QgY3ggPSBzdC54ICsgKE1hdGgucmFuZG9tKCkgKiA5MCAtIDQ1KTtcbiAgICAgICAgY29uc3QgY3kgPSBzdC55ICsgMzggKyBNYXRoLnJhbmRvbSgpICogMzY7XG4gICAgICAgIGNvbnN0IGNsb3VkID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UoY3gsIGN5LCAncGFydGljbGVfc3RpbmsnKVxuICAgICAgICAgIC5zZXRTY2FsZSgwLjYpXG4gICAgICAgICAgLnNldEFscGhhKDAuNzUpXG4gICAgICAgICAgLnNldERlcHRoKGN5IC0gMTApO1xuXG4gICAgICAgIHRoaXMuc3Rpbmt5Q2xvdWRzLnB1c2goe1xuICAgICAgICAgIHNwcml0ZTogY2xvdWQsXG4gICAgICAgICAgeDogY3gsXG4gICAgICAgICAgeTogY3ksXG4gICAgICAgICAgcmFkaXVzOiA3NixcbiAgICAgICAgICBsaWZlTXM6IDM2MDAsXG4gICAgICAgICAgbWF4TGlmZU1zOiAzNjAwLFxuICAgICAgICAgIHRpY2tUaW1lcjogMzAwLFxuICAgICAgICB9KTtcblxuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICAgIGNvbnN0IGRpc3RUb1BsYXllciA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oY3gsIGN5LCB0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55KTtcbiAgICAgICAgICBpZiAoZGlzdFRvUGxheWVyIDwgNTIwKSB7XG4gICAgICAgICAgICBhdWRpb01hbmFnZXIucGxheVNmeCgnc3Rpbmt5JywgMC41MiwgMC4xMik7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoc3QueCwgc3QueSAtIDEwNSwgJ1x1NTY1N1x1NkVDQlx1RkY1RVx1NTk3RFx1ODFFRFx1RkYwMScsICcjYjJmZjU5JywgMTQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTdGlua3lDbG91ZHMoZHRNczogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuc3Rpbmt5Q2xvdWRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5zdGlua3lDbG91ZHNbaV07XG4gICAgICBjLmxpZmVNcyAtPSBkdE1zO1xuICAgICAgY29uc3QgcHJvZ3Jlc3MgPSAxIC0gYy5saWZlTXMgLyBjLm1heExpZmVNcztcbiAgICAgIGNvbnN0IHNjYWxlID0gMC44ICsgcHJvZ3Jlc3MgKiAxLjY1O1xuICAgICAgYy5zcHJpdGUuc2V0U2NhbGUoc2NhbGUpO1xuICAgICAgYy5zcHJpdGUuc2V0QWxwaGEoTWF0aC5tYXgoMCwgKDEgLSBwcm9ncmVzcykgKiAwLjY1KSk7XG4gICAgICBjLnNwcml0ZS5yb3RhdGlvbiArPSBkdE1zICogMC4wMDA1O1xuXG4gICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICBjLnRpY2tUaW1lciAtPSBkdE1zO1xuICAgICAgICBpZiAoYy50aWNrVGltZXIgPD0gMCkge1xuICAgICAgICAgIGMudGlja1RpbWVyID0gNTUwO1xuICAgICAgICAgIGZvciAoY29uc3QgZSBvZiBbLi4udGhpcy5lbmVtaWVzXSkge1xuICAgICAgICAgICAgaWYgKFxuICAgICAgICAgICAgICBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKGMueCwgYy55LCBlLnNwcml0ZS54LCBlLnNwcml0ZS55KSA8PVxuICAgICAgICAgICAgICBjLnJhZGl1cyAqIHNjYWxlICogMC42NVxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgIGUuc3RpbmtTbG93VGltZXIgPSA4NTA7XG4gICAgICAgICAgICAgIHRoaXMuZGFtYWdlRW5lbXkoZSwgNiwgMCwgMCwgJ1x1NTk3RFx1ODFFRFx1NTU0QVx1RkYwMScsIGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKFxuICAgICAgICAgICAgUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihjLngsIGMueSwgdGhpcy5wbGF5ZXIueCwgdGhpcy5wbGF5ZXIueSkgPD1cbiAgICAgICAgICAgIGMucmFkaXVzICogc2NhbGUgKiAwLjU1XG4gICAgICAgICAgKSB7XG4gICAgICAgICAgICB0aGlzLnN0aW5rU2xvd1RpbWVyID0gNjAwO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoYy5saWZlTXMgPD0gMCkge1xuICAgICAgICBjLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuc3Rpbmt5Q2xvdWRzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRhbWFnZUVuZW15KFxuICAgIGU6IEVuZW15RW50aXR5LFxuICAgIGFtb3VudDogbnVtYmVyLFxuICAgIGtiWDogbnVtYmVyLFxuICAgIGtiWTogbnVtYmVyLFxuICAgIGNhbGxvdXQ/OiBzdHJpbmcsXG4gICAgaXNIZWF2eSA9IGZhbHNlXG4gICk6IHZvaWQge1xuICAgIGlmICghdGhpcy5lbmVtaWVzLmluY2x1ZGVzKGUpKSByZXR1cm47XG5cbiAgICBjb25zdCBzdGF0cyA9IEVORU1ZX1NUQVRTW2Uua2luZF07XG4gICAgZS5ocCAtPSBhbW91bnQ7XG4gICAgZS5oaXRGbGFzaFRpbWVyID0gMTE1O1xuXG4gICAgLy8gMS4gQ3Jpc3Agd2hpdGUgaGl0LWZsYXNoIChQaGFzZXIgNCBmaWxsIHRpbnQpXG4gICAgZS5zcHJpdGUuc2V0VGludCgweGZmZmZmZikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcblxuICAgIC8vIDIuIFB1bmNoeSBzcXVhc2ggJiBzdHJldGNoIG9uIGhpdCFcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YoZS5zcHJpdGUpO1xuICAgIGUuc3ByaXRlLnNldFNjYWxlKHN0YXRzLnNjYWxlKTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogZS5zcHJpdGUsXG4gICAgICBzY2FsZVg6IHN0YXRzLnNjYWxlICogKGlzSGVhdnkgPyAxLjM2IDogMS4yNCksXG4gICAgICBzY2FsZVk6IHN0YXRzLnNjYWxlICogKGlzSGVhdnkgPyAwLjY4IDogMC43OCksXG4gICAgICBkdXJhdGlvbjogaXNIZWF2eSA/IDExMCA6IDg1LFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgIH0pO1xuXG4gICAgLy8gMy4gVHJ1ZSBkaXJlY3Rpb25hbCBrbm9ja2JhY2sgd2l0aCBrbm9ja2JhY2tUaW1lciBzbyBBSSBkb2Vzbid0IGVyYXNlIGl0IVxuICAgIGNvbnN0IGJvZHkgPSBlLnNwcml0ZS5ib2R5IGFzIFBoYXNlci5QaHlzaWNzLkFyY2FkZS5Cb2R5O1xuICAgIGNvbnN0IGtiTXVsdCA9IHN0YXRzLmtub2NrYmFja011bHQ7XG4gICAgaWYgKGtiWCAhPT0gMCB8fCBrYlkgIT09IDApIHtcbiAgICAgIGJvZHkuc2V0VmVsb2NpdHkoa2JYICoga2JNdWx0LCBrYlkgKiBrYk11bHQpO1xuICAgICAgZS5rbm9ja2JhY2tUaW1lciA9IE1hdGgubWF4KGUua25vY2tiYWNrVGltZXIsIGlzSGVhdnkgPyAxODUgOiAxMzUpO1xuICAgIH1cblxuICAgIC8vIDQuIENvbWJvICYgcmlzaW5nLXBpdGNoIGF1ZGlvICsganVpY3kgcGFydGljbGVzIVxuICAgIHRoaXMuY29tYm8gKz0gMTtcbiAgICB0aGlzLmNvbWJvVGltZXIgPSAzNDAwO1xuXG4gICAgY29uc3QgaGl0WSA9IGUuc3ByaXRlLnkgLSAzMDtcbiAgICB0aGlzLnNwYXduUGVhbnV0UG93ZGVyKGUuc3ByaXRlLngsIGhpdFksIGlzSGVhdnkgPyAxMiA6IDgpO1xuICAgIHRoaXMuc3Bhd25TcGFya3MoZS5zcHJpdGUueCwgaGl0WSwgaXNIZWF2eSA/IDcgOiA0LCBpc0hlYXZ5ID8gMHhmZmViM2IgOiAweGZmZmZmZik7XG4gICAgaWYgKGlzSGVhdnkgfHwgdGhpcy5jb21ibyA+PSA0KSB7XG4gICAgICB0aGlzLnNwYXduQ29taWNTdGFycyhlLnNwcml0ZS54LCBoaXRZIC0gNiwgaXNIZWF2eSA/IDMgOiAxKTtcbiAgICAgIHRoaXMuc3Bhd25JbXBhY3RSaW5nKGUuc3ByaXRlLngsIGhpdFksIGlzSGVhdnkgPyAweGZmYWIwMCA6IDB4ZmZlMDgyLCBpc0hlYXZ5ID8gMS4xIDogMC43OCk7XG4gICAgfVxuXG4gICAgYXVkaW9NYW5hZ2VyLnBsYXlTZngoJ2hpdCcsIGlzSGVhdnkgPyAwLjc4IDogMC42NiwgMC4wNSwgdGhpcy5jb21ibyk7XG5cbiAgICAvLyA1LiBNaWNybyBoaXQtc3RvcCAmIGltcGFjdC1zY2FsZWQgY2FtZXJhIHNoYWtlXG4gICAgdGhpcy5oaXRTdG9wVGltZXIgPSBNYXRoLm1heCh0aGlzLmhpdFN0b3BUaW1lciwgaXNIZWF2eSA/IDQ2IDogMjIpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKGlzSGVhdnkgPyAxMTUgOiA3MCwgaXNIZWF2eSA/IDAuMDA1NSA6IDAuMDAyOCk7XG5cbiAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KFxuICAgICAgZS5zcHJpdGUueCArIChNYXRoLnJhbmRvbSgpICogMTggLSA5KSxcbiAgICAgIGUuc3ByaXRlLnkgLSBzdGF0cy5ocEJhck9mZnNldFkgLSA0LFxuICAgICAgY2FsbG91dCA/IGAke2NhbGxvdXR9IC0ke2Ftb3VudH1gIDogYC0ke2Ftb3VudH1gLFxuICAgICAgY2FsbG91dCA/ICcjZmZlYjNiJyA6ICcjZmZjYzgwJyxcbiAgICAgIGNhbGxvdXQgPyAxOCA6IDE1XG4gICAgKTtcblxuICAgIGlmIChlLmhwIDw9IDApIHtcbiAgICAgIHRoaXMua2lsbEVuZW15KGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUga2lsbEVuZW15KGU6IEVuZW15RW50aXR5KTogdm9pZCB7XG4gICAgY29uc3QgaWR4ID0gdGhpcy5lbmVtaWVzLmluZGV4T2YoZSk7XG4gICAgaWYgKGlkeCA9PT0gLTEpIHJldHVybjtcblxuICAgIGNvbnN0IGV4ID0gZS5zcHJpdGUueDtcbiAgICBjb25zdCBleSA9IGUuc3ByaXRlLnk7XG4gICAgY29uc3Qgc3RhdHMgPSBFTkVNWV9TVEFUU1tlLmtpbmRdO1xuXG4gICAgaWYgKHRoaXMuZ3JhYlN0YXRlLmNhdWdodEVuZW15ID09PSBlKSB7XG4gICAgICB0aGlzLmdyYWJTdGF0ZS5jYXVnaHRFbmVteSA9IG51bGw7XG4gICAgfVxuXG4gICAgZS5zcHJpdGUuZGVzdHJveSgpO1xuICAgIGUuc2hhZG93LmRlc3Ryb3koKTtcbiAgICBlLmhwQmFyQmcuZGVzdHJveSgpO1xuICAgIGUuaHBCYXJGaWxsLmRlc3Ryb3koKTtcbiAgICBlLnN0dW5UZXh0Py5kZXN0cm95KCk7XG4gICAgaWYgKGUuc3R1blN0YXJzKSB7XG4gICAgICBmb3IgKGNvbnN0IHMgb2YgZS5zdHVuU3RhcnMpIHMuZGVzdHJveSgpO1xuICAgICAgZS5zdHVuU3RhcnMgPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIHRoaXMuZW5lbWllcy5zcGxpY2UoaWR4LCAxKTtcblxuICAgIGNvbnN0IGNvbWJvTXVsdCA9IDEgKyBNYXRoLm1pbih0aGlzLmNvbWJvLCAyMCkgKiAwLjA4O1xuICAgIGNvbnN0IHB0cyA9IE1hdGgucm91bmQoc3RhdHMuc2NvcmUgKiBjb21ib011bHQpO1xuICAgIHRoaXMuc2NvcmUgKz0gcHRzO1xuICAgIGlmICh0aGlzLnNjb3JlID4gdGhpcy5zYXZlRGF0YS5oaWdoU2NvcmUpIHtcbiAgICAgIHRoaXMuc2F2ZURhdGEuaGlnaFNjb3JlID0gdGhpcy5zY29yZTtcbiAgICAgIHNhdmVQcm9ncmVzcyh0aGlzLnNhdmVEYXRhKTtcbiAgICB9XG5cbiAgICAvLyBDZWxlYnJhdG9yeSBLTyBqdWljZSFcbiAgICBhdWRpb01hbmFnZXIucGxheVNmeCgnZW5lbXlfa28nLCAwLjc2LCAwLjA3KTtcbiAgICB0aGlzLmhpdFN0b3BUaW1lciA9IE1hdGgubWF4KHRoaXMuaGl0U3RvcFRpbWVyLCA1Nik7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTMwLCAwLjAwNjgpO1xuICAgIHRoaXMuc3Bhd25QZWFudXRQb3dkZXIoZXgsIGV5IC0gMjQsIDE2KTtcbiAgICB0aGlzLnNwYXduU3BhcmtzKGV4LCBleSAtIDI2LCA5LCAweGZmZTA4Mik7XG4gICAgdGhpcy5zcGF3bkNvbWljU3RhcnMoZXgsIGV5IC0gMzAsIDQpO1xuICAgIHRoaXMuc3Bhd25JbXBhY3RSaW5nKGV4LCBleSAtIDI0LCAweGZmZDU0ZiwgMS4zNSk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChleCwgZXkgLSA1OCwgYCske3B0c31gLCAnI2ZmZDU0ZicsIDE5KTtcblxuICAgIC8vIERyb3AgbmlnaHQgbWFya2V0IGxvb3QhIChCaWctZWF0ZXIgYWx3YXlzIGRyb3BzIGdvb2QgbG9vdClcbiAgICBjb25zdCByb2xsID0gTWF0aC5yYW5kb20oKTtcbiAgICBpZiAoZS5raW5kID09PSAnZ2x1dHRvbicpIHtcbiAgICAgIHRoaXMuc3Bhd25QaWNrdXAoZXgsIGV5IC0gMTAsIHRoaXMuaHAgPCB0aGlzLm1heEhwID8gJ2JvYmEnIDogJ2NoaWxpJyk7XG4gICAgfSBlbHNlIGlmIChyb2xsIDwgMC4xNyAmJiB0aGlzLmhwIDwgdGhpcy5tYXhIcCkge1xuICAgICAgdGhpcy5zcGF3blBpY2t1cChleCwgZXkgLSAxMCwgJ2JvYmEnKTtcbiAgICB9IGVsc2UgaWYgKHJvbGwgPCAwLjMwKSB7XG4gICAgICB0aGlzLnNwYXduUGlja3VwKGV4LCBleSAtIDEwLCAnY2hpbGknKTtcbiAgICB9IGVsc2UgaWYgKHJvbGwgPCAwLjc0KSB7XG4gICAgICB0aGlzLnNwYXduUGlja3VwKGV4LCBleSAtIDEwLCAnY29pbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25QaWNrdXAoeDogbnVtYmVyLCB5OiBudW1iZXIsIGtpbmQ6IFBpY2t1cEtpbmQpOiB2b2lkIHtcbiAgICBjb25zdCB0ZXggPVxuICAgICAga2luZCA9PT0gJ2JvYmEnID8gJ3BpY2t1cF9ib2JhJyA6IGtpbmQgPT09ICdjaGlsaScgPyAncGlja3VwX2NoaWxpJyA6ICdwYXJ0aWNsZV9jb2luJztcbiAgICBjb25zdCBzY2FsZSA9IGtpbmQgPT09ICdjb2luJyA/IDEuMDUgOiAwLjE5O1xuICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKHgsIHksIHRleCkuc2V0U2NhbGUoc2NhbGUpLnNldERlcHRoKHkpO1xuICAgIHRoaXMucGlja3Vwcy5wdXNoKHtcbiAgICAgIGtpbmQsXG4gICAgICBzcHJpdGUsXG4gICAgICBiYXNlWTogeSxcbiAgICAgIGJvYlBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICBsaWZlTXM6IDE0MDAwLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQaWNrdXBzKGR0TXM6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnBpY2t1cHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHBrID0gdGhpcy5waWNrdXBzW2ldO1xuICAgICAgcGsubGlmZU1zIC09IGR0TXM7XG4gICAgICBway5ib2JQaGFzZSArPSBkdE1zICogMC4wMDY7XG4gICAgICBway5zcHJpdGUueSA9IHBrLmJhc2VZICsgTWF0aC5zaW4ocGsuYm9iUGhhc2UpICogNTtcbiAgICAgIHBrLnNwcml0ZS5zZXREZXB0aChway5iYXNlWSk7XG5cbiAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKFxuICAgICAgICB0aGlzLnBsYXllci54LFxuICAgICAgICB0aGlzLnBsYXllci55IC0gMTYsXG4gICAgICAgIHBrLnNwcml0ZS54LFxuICAgICAgICBway5zcHJpdGUueVxuICAgICAgKTtcbiAgICAgIGlmIChkIDw9IDQ2KSB7XG4gICAgICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCdwaWNrdXAnLCAwLjcyLCAwLjA1KTtcbiAgICAgICAgdGhpcy5zcGF3blNwYXJrcyhway5zcHJpdGUueCwgcGsuc3ByaXRlLnksIDYsIDB4NjlmMGFlKTtcbiAgICAgICAgaWYgKHBrLmtpbmQgPT09ICdib2JhJykge1xuICAgICAgICAgIHRoaXMuaHAgPSBNYXRoLm1pbih0aGlzLm1heEhwLCB0aGlzLmhwICsgMik7XG4gICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChway5zcHJpdGUueCwgcGsuc3ByaXRlLnkgLSAzMCwgJ1x1NzNDRFx1NzNFMFx1NTk3Nlx1ODMzNlx1RkYwMVx1OThGRFx1NkVGRlx1NUVBNiArMicsICcjNjlmMGFlJywgMTYpO1xuICAgICAgICB9IGVsc2UgaWYgKHBrLmtpbmQgPT09ICdjaGlsaScpIHtcbiAgICAgICAgICB0aGlzLmNoaWxpQm9vc3RUaW1lciA9IFBMQVlFUl9DT05GSUcuY2hpbGlEdXJhdGlvbk1zO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQocGsuc3ByaXRlLngsIHBrLnNwcml0ZS55IC0gMzAsICdcdTU5MUNcdTVFMDJcdThGQTNcdTkxQUNcdUZGMDFcdTcwNkJcdTUyOUJcdTcyMDZcdTg4NURcdUZGMDEnLCAnI2ZmNTI1MicsIDE3KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDUwO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQocGsuc3ByaXRlLngsIHBrLnNwcml0ZS55IC0gMjQsICcrNTAgXHU1OTFDXHU1RTAyXHU5MUQxXHU1RTYzJywgJyNmZmQ1NGYnLCAxNCk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRoaXMuZ3JhYlN0YXRlLmNhdWdodFBpY2t1cCA9PT0gcGspIHtcbiAgICAgICAgICB0aGlzLmdyYWJTdGF0ZS5jYXVnaHRQaWNrdXAgPSBudWxsO1xuICAgICAgICB9XG4gICAgICAgIHBrLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMucGlja3Vwcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAocGsubGlmZU1zIDw9IDApIHtcbiAgICAgICAgaWYgKHRoaXMuZ3JhYlN0YXRlLmNhdWdodFBpY2t1cCA9PT0gcGspIHtcbiAgICAgICAgICB0aGlzLmdyYWJTdGF0ZS5jYXVnaHRQaWNrdXAgPSBudWxsO1xuICAgICAgICB9XG4gICAgICAgIHBrLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMucGlja3Vwcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkYW1hZ2VQbGF5ZXIoYW1vdW50OiBudW1iZXIsIGtiWDogbnVtYmVyLCBrYlk6IG51bWJlciwgbXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmhwID0gTWF0aC5tYXgoMCwgdGhpcy5ocCAtIGFtb3VudCk7XG4gICAgdGhpcy5pbnZ1bG5UaW1lciA9IFBMQVlFUl9DT05GSUcuaW52dWxuRHVyYXRpb25NcztcbiAgICB0aGlzLmNvbWJvID0gMDtcblxuICAgIGF1ZGlvTWFuYWdlci5wbGF5U2Z4KCdodXJ0JywgMC44LCAwLjA2KTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxOTAsIDAuMDA5KTtcbiAgICB0aGlzLmhpdFN0b3BUaW1lciA9IE1hdGgubWF4KHRoaXMuaGl0U3RvcFRpbWVyLCA0NSk7XG4gICAgdGhpcy5zcGF3bkltcGFjdFJpbmcodGhpcy5wbGF5ZXIueCwgdGhpcy5wbGF5ZXIueSAtIDIwLCAweGZmNTI1MiwgMS4xKTtcblxuICAgIGNvbnN0IGJvZHkgPSB0aGlzLnBsYXllci5ib2R5IGFzIFBoYXNlci5QaHlzaWNzLkFyY2FkZS5Cb2R5O1xuICAgIGJvZHkuc2V0VmVsb2NpdHkoa2JYLCBrYlkpO1xuXG4gICAgdGhpcy5wbGF5ZXIuc2V0VGludCgweGZmNTI1Mikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcbiAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoMTIwLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5wbGF5ZXIgJiYgdGhpcy5wbGF5ZXIuYWN0aXZlKSB7XG4gICAgICAgIHRoaXMucGxheWVyLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55IC0gNjIsIG1zZywgJyNmZjUyNTInLCAxNik7XG5cbiAgICBpZiAodGhpcy5ocCA8PSAwKSB7XG4gICAgICB0aGlzLmhhbmRsZUdhbWVPdmVyKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVHYW1lT3ZlcigpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5sZWZ0TW91c2VIZWxkID0gZmFsc2U7XG4gICAgdGhpcy5wbGF5ZXIuc2V0VmVsb2NpdHkoMCwgMCk7XG4gICAgc2V0VG91Y2hHYW1lcGxheUNvbnRyb2xzKGZhbHNlKTtcblxuICAgIGlmICh0aGlzLnNjb3JlID4gdGhpcy5zYXZlRGF0YS5oaWdoU2NvcmUpIHtcbiAgICAgIHRoaXMuc2F2ZURhdGEuaGlnaFNjb3JlID0gdGhpcy5zY29yZTtcbiAgICB9XG4gICAgaWYgKHRoaXMud2F2ZUluZGV4ICsgMSA+IHRoaXMuc2F2ZURhdGEuYmVzdFdhdmUpIHtcbiAgICAgIHRoaXMuc2F2ZURhdGEuYmVzdFdhdmUgPSB0aGlzLndhdmVJbmRleCArIDE7XG4gICAgfVxuICAgIHNhdmVQcm9ncmVzcyh0aGlzLnNhdmVEYXRhKTtcbiAgICB0aGlzLmVtaXRIdWRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVWaWN0b3J5KCk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgIHRoaXMubGVmdE1vdXNlSGVsZCA9IGZhbHNlO1xuICAgIHRoaXMucGxheWVyLnNldFZlbG9jaXR5KDAsIDApO1xuICAgIHRoaXMuc2NvcmUgKz0gMTAwMDtcbiAgICBzZXRUb3VjaEdhbWVwbGF5Q29udHJvbHMoZmFsc2UpO1xuXG4gICAgaWYgKHRoaXMuc2NvcmUgPiB0aGlzLnNhdmVEYXRhLmhpZ2hTY29yZSkge1xuICAgICAgdGhpcy5zYXZlRGF0YS5oaWdoU2NvcmUgPSB0aGlzLnNjb3JlO1xuICAgIH1cbiAgICB0aGlzLnNhdmVEYXRhLmJlc3RXYXZlID0gTUFYX1dBVkVTO1xuICAgIHNhdmVQcm9ncmVzcyh0aGlzLnNhdmVEYXRhKTtcbiAgICBhdWRpb01hbmFnZXIucGxheVNmeCgnd2F2ZV9jbGVhcicsIDAuODUsIDApO1xuICAgIHRoaXMuZW1pdEh1ZFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdBaW1SZXRpY2xlKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmFpbVJldGljbGU7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgY29uc3QgYWltQW5nbGUgPSB0aGlzLmdldEFpbUFuZ2xlKCF0aGlzLnVzZWRNb3VzZVJlY2VudGx5KTtcbiAgICBjb25zdCBncmFiQ2FuZGlkYXRlID1cbiAgICAgIHRoaXMuZ3JhYkNvb2xkb3duIDw9IDAgJiYgIXRoaXMuZ3JhYlN0YXRlLmFjdGl2ZSA/IHRoaXMuZmluZEdyYWJUYXJnZXQoYWltQW5nbGUpIDogbnVsbDtcblxuICAgIC8vIDEuIEhpZ2hsaWdodCBncmFiLWluLXJhbmdlIHRhcmdldCB3aXRoIHB1bHNpbmcgbG9jay1vbiBicmFja2V0cyAmIGRvdHRlZCBwcmV2aWV3IGxpbmUhXG4gICAgaWYgKGdyYWJDYW5kaWRhdGUpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMSArIE1hdGguc2luKHRoaXMuZWxhcHNlZE1zICogMC4wMTgpICogMC4xO1xuICAgICAgY29uc3QgciA9IGdyYWJDYW5kaWRhdGUucmFkaXVzICogcHVsc2U7XG4gICAgICBjb25zdCB0eCA9IGdyYWJDYW5kaWRhdGUueDtcbiAgICAgIGNvbnN0IHR5ID0gZ3JhYkNhbmRpZGF0ZS55O1xuXG4gICAgICAvLyBTdWJ0bGUgZG90dGVkIGJyYWlkIHRyYWplY3RvcnkgcHJldmlldyBmcm9tIHBsYXllciB0byBsb2NrZWQgdGFyZ2V0XG4gICAgICBjb25zdCBveCA9IHRoaXMucGxheWVyLng7XG4gICAgICBjb25zdCBveSA9IHRoaXMucGxheWVyLnkgLSA0MjtcbiAgICAgIGNvbnN0IHN0ZXBzID0gODtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmY4MGFiLCAwLjU1KTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBjb25zdCB0ID0gaSAvIHN0ZXBzO1xuICAgICAgICBnLmZpbGxDaXJjbGUob3ggKyAodHggLSBveCkgKiB0LCBveSArICh0eSAtIG95KSAqIHQsIDIuNSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFB1bHNpbmcgbG9jay1vbiByaW5nICsgNCBjb3JuZXIgdGlja3NcbiAgICAgIGcubGluZVN0eWxlKDIuNSwgMHhmZjQwODEsIDAuOTIpO1xuICAgICAgZy5zdHJva2VDaXJjbGUodHgsIHR5LCByKTtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4ZmZlMDgyLCAwLjk1KTtcbiAgICAgIGNvbnN0IHRpY2sgPSA3O1xuICAgICAgZy5saW5lQmV0d2Vlbih0eCAtIHIgLSA0LCB0eSwgdHggLSByICsgdGljaywgdHkpO1xuICAgICAgZy5saW5lQmV0d2Vlbih0eCArIHIgLSB0aWNrLCB0eSwgdHggKyByICsgNCwgdHkpO1xuICAgICAgZy5saW5lQmV0d2Vlbih0eCwgdHkgLSByIC0gNCwgdHgsIHR5IC0gciArIHRpY2spO1xuICAgICAgZy5saW5lQmV0d2Vlbih0eCwgdHkgKyByIC0gdGljaywgdHgsIHR5ICsgciArIDQpO1xuICAgIH1cblxuICAgIC8vIDIuIENyaXNwIG1vdXNlIGNyb3NzaGFpciByZXRpY2xlXG4gICAgaWYgKCF0aGlzLnVzZWRNb3VzZVJlY2VudGx5KSByZXR1cm47XG5cbiAgICBjb25zdCB3eCA9IHRoaXMucG9pbnRlcldvcmxkWDtcbiAgICBjb25zdCB3eSA9IHRoaXMucG9pbnRlcldvcmxkWTtcbiAgICBjb25zdCByZXRpY2xlQ29sb3IgPSBncmFiQ2FuZGlkYXRlID8gMHhmZjQwODEgOiAweGZmZDU0ZjtcbiAgICBnLmxpbmVTdHlsZSgyLjUsIHJldGljbGVDb2xvciwgMC45KTtcbiAgICBnLnN0cm9rZUNpcmNsZSh3eCwgd3ksIGdyYWJDYW5kaWRhdGUgPyAxNCA6IDExKTtcbiAgICBnLmxpbmVTdHlsZSgyLCAweGZmZmZmZiwgMC43NSk7XG4gICAgZy5saW5lQmV0d2Vlbih3eCAtIDE2LCB3eSwgd3ggLSA4LCB3eSk7XG4gICAgZy5saW5lQmV0d2Vlbih3eCArIDgsIHd5LCB3eCArIDE2LCB3eSk7XG4gICAgZy5saW5lQmV0d2Vlbih3eCwgd3kgLSAxNiwgd3gsIHd5IC0gOCk7XG4gICAgZy5saW5lQmV0d2Vlbih3eCwgd3kgKyA4LCB3eCwgd3kgKyAxNik7XG4gICAgZy5maWxsU3R5bGUoZ3JhYkNhbmRpZGF0ZSA/IDB4ZmZlYjNiIDogMHhmZjUyNTIsIDAuOTUpO1xuICAgIGcuZmlsbENpcmNsZSh3eCwgd3ksIDMpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dChcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHRleHQ6IHN0cmluZyxcbiAgICBjb2xvcjogc3RyaW5nLFxuICAgIHNpemUgPSAxNVxuICApOiB2b2lkIHtcbiAgICBjb25zdCB0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9ESVNQTEFZLFxuICAgICAgICBmb250U2l6ZTogYCR7c2l6ZX1weGAsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzI0MTAwOCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgzMDAwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0LFxuICAgICAgeTogeSAtIDM0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogNzgwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U3RhdGVTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgY29uc3QgYm9keSA9IHRoaXMucGxheWVyPy5ib2R5IGFzIFBoYXNlci5QaHlzaWNzLkFyY2FkZS5Cb2R5IHwgdW5kZWZpbmVkO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBoaWdoU2NvcmU6IE1hdGgubWF4KHRoaXMuc2F2ZURhdGEuaGlnaFNjb3JlLCB0aGlzLnNjb3JlKSxcbiAgICAgIGxpdmVzOiB0aGlzLmhwLFxuICAgICAgaHA6IHRoaXMuaHAsXG4gICAgICBtYXhIcDogdGhpcy5tYXhIcCxcbiAgICAgIHdhdmU6IHRoaXMud2F2ZUluZGV4ICsgMSxcbiAgICAgIG1heFdhdmVzOiBNQVhfV0FWRVMsXG4gICAgICBjb21ibzogdGhpcy5jb21ibyxcbiAgICAgIGVuZW1pZXNSZW1haW5pbmc6IHRoaXMuZW5lbWllcy5sZW5ndGggKyB0aGlzLnBlbmRpbmdTcGF3bnMubGVuZ3RoLFxuICAgICAgY2hpbGlCb29zdFJlbWFpbmluZzogTWF0aC5jZWlsKHRoaXMuY2hpbGlCb29zdFRpbWVyIC8gMTAwMCksXG4gICAgICBicmFpZFByYWN0aWNlRG9uZTogdGhpcy5icmFpZFByYWN0aWNlRG9uZSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBNYXRoLnJvdW5kKHRoaXMucGxheWVyPy54ID8/IDApLFxuICAgICAgICB5OiBNYXRoLnJvdW5kKHRoaXMucGxheWVyPy55ID8/IDApLFxuICAgICAgICB2eDogTWF0aC5yb3VuZChib2R5Py52ZWxvY2l0eS54ID8/IDApLFxuICAgICAgICB2eTogTWF0aC5yb3VuZChib2R5Py52ZWxvY2l0eS55ID8/IDApLFxuICAgICAgICBkYXNoaW5nOiB0aGlzLmRhc2hUaW1lciA+IDAsXG4gICAgICAgIGdyYWJiaW5nOiB0aGlzLmdyYWJTdGF0ZS5hY3RpdmUsXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGVtaXRIdWRTdGF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmdhbWUuZXZlbnRzLmVtaXQoJ2h1ZDpzdGF0ZScsIHtcbiAgICAgIC4uLnRoaXMuZ2V0U3RhdGVTbmFwc2hvdCgpLFxuICAgICAgbXV0ZWQ6IGF1ZGlvTWFuYWdlci5pc011dGVkKCksXG4gICAgICBncmFiUmVhZHk6IHRoaXMuZ3JhYkNvb2xkb3duIDw9IDAsXG4gICAgICBkYXNoUmVhZHk6IHRoaXMuZGFzaENvb2xkb3duIDw9IDAsXG4gICAgICBza2V3ZXJSZWFkeTogdGhpcy5za2V3ZXJDb29sZG93biA8PSAwLFxuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgRW5lbXlLaW5kLCBQdWRkbGVDb25maWcsIFN0YWxsQ29uZmlnIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBXT1JMRF9XID0gMTkyMDtcbmV4cG9ydCBjb25zdCBXT1JMRF9IID0gMTI4MDtcbmV4cG9ydCBjb25zdCBXQUxMX01BUkdJTiA9IDY0O1xuXG5leHBvcnQgY29uc3QgTUFYX1dBVkVTID0gNjtcblxuZXhwb3J0IGNvbnN0IEZPTlRfRElTUExBWSA9IFwiJ0xpbGl0YU9uZScsICdOb3RvIFNhbnMgVEMnLCAnUGluZ0ZhbmcgVEMnLCAnTWljcm9zb2Z0IEpoZW5nSGVpJywgc2Fucy1zZXJpZlwiO1xuZXhwb3J0IGNvbnN0IEZPTlRfQk9EWSA9IFwiJ1ZhcmVsYVJvdW5kJywgJ05vdG8gU2FucyBUQycsICdQaW5nRmFuZyBUQycsICdNaWNyb3NvZnQgSmhlbmdIZWknLCBzYW5zLXNlcmlmXCI7XG5cbmV4cG9ydCBjb25zdCBTVEFMTFM6IFN0YWxsQ29uZmlnW10gPSBbXG4gIHsgeDogNDIwLCB5OiAzNDAsIGtpbmQ6ICdmb29kJywgdGV4dHVyZUtleTogJ3N0YWxsX3N3ZWV0X3BvdGF0bycsIHNpZ25UZXh0OiAnXHU1NzMwXHU3NERDXHU3NDAzJywgbmVvbkNvbG9yOiAweGZmYjMwMCwgbmVvbkhleDogJyNmZmIzMDAnIH0sXG4gIHsgeDogOTYwLCB5OiAzMTAsIGtpbmQ6ICdzdGlua3lfdG9mdScsIHRleHR1cmVLZXk6ICdzdGFsbF9zdGlua3lfdG9mdScsIHNpZ25UZXh0OiAnXHU4MUVEXHU4QzQ2XHU4MTUwJywgbmVvbkNvbG9yOiAweDc2ZmYwMywgbmVvbkhleDogJyM3NmZmMDMnIH0sXG4gIHsgeDogMTUwMCwgeTogMzQwLCBraW5kOiAnYm9iYV9nYW1lJywgdGV4dHVyZUtleTogJ3N0YWxsX2JvYmFfdGVhJywgc2lnblRleHQ6ICdcdTczQ0RcdTczRTBcdTU5NzZcdTgzMzYnLCBuZW9uQ29sb3I6IDB4ZmY0MDgxLCBuZW9uSGV4OiAnI2ZmNDA4MScgfSxcbiAgeyB4OiA1MDAsIHk6IDY5NSwga2luZDogJ2Zvb2QnLCB0ZXh0dXJlS2V5OiAnc3RhbGxfc2F1c2FnZScsIHNpZ25UZXh0OiAnXHU1OTI3XHU4MTc4XHU1MzA1XHU1QzBGXHU4MTc4JywgbmVvbkNvbG9yOiAweGZmNTI1MiwgbmVvbkhleDogJyNmZjUyNTInIH0sXG4gIHsgeDogMTQyMCwgeTogNjk1LCBraW5kOiAnYm9iYV9nYW1lJywgdGV4dHVyZUtleTogJ3N0YWxsX2JhbGxvb25fZGFydCcsIHNpZ25UZXh0OiAnXHU1QzA0XHU2QzIzXHU3NDAzJywgbmVvbkNvbG9yOiAweDAwZTVmZiwgbmVvbkhleDogJyMwMGU1ZmYnIH0sXG4gIHsgeDogNDIwLCB5OiA5NzAsIGtpbmQ6ICdib2JhX2dhbWUnLCB0ZXh0dXJlS2V5OiAnc3RhbGxfYmxhY2tfdGVhJywgc2lnblRleHQ6ICdcdTUzRTRcdTY1RTlcdTU0NzNcdTdEMDVcdTgzMzYnLCBuZW9uQ29sb3I6IDB4ZTA0MGZiLCBuZW9uSGV4OiAnI2UwNDBmYicgfSxcbiAgeyB4OiA5NjAsIHk6IDk5MCwga2luZDogJ3N0aW5reV90b2Z1JywgdGV4dHVyZUtleTogJ3N0YWxsX3N0aW5reV90b2Z1X2NyaXNweScsIHNpZ25UZXh0OiAnXHU5MTY1XHU3MEI4XHU4MUVEXHU4QzQ2XHU4MTUwJywgbmVvbkNvbG9yOiAweGFlZWEwMCwgbmVvbkhleDogJyNhZWVhMDAnIH0sXG4gIHsgeDogMTUwMCwgeTogOTcwLCBraW5kOiAnZm9vZCcsIHRleHR1cmVLZXk6ICdzdGFsbF9wb3Bjb3JuX2NoaWNrZW4nLCBzaWduVGV4dDogJ1x1OUU3RFx1OTE2NVx1OTZERScsIG5lb25Db2xvcjogMHhmZjkxMDAsIG5lb25IZXg6ICcjZmY5MTAwJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFBVRERMRVM6IFB1ZGRsZUNvbmZpZ1tdID0gW1xuICB7IHg6IDc0MCwgeTogNDcwLCBzY2FsZTogMC40Miwgcm90YXRpb246IDAuMiB9LFxuICB7IHg6IDExODAsIHk6IDQ5MCwgc2NhbGU6IDAuMzgsIHJvdGF0aW9uOiAtMC40IH0sXG4gIHsgeDogNzYwLCB5OiA4MzAsIHNjYWxlOiAwLjQ0LCByb3RhdGlvbjogMC44IH0sXG4gIHsgeDogMTIwMCwgeTogODEwLCBzY2FsZTogMC40MCwgcm90YXRpb246IC0wLjYgfSxcbiAgeyB4OiA5NjAsIHk6IDU4MCwgc2NhbGU6IDAuMzQsIHJvdGF0aW9uOiAwLjEgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgV2F2ZURlZiB7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIHN1YnRpdGxlOiBzdHJpbmc7XG4gIHNwYXduczogQXJyYXk8eyBraW5kOiBFbmVteUtpbmQ7IGNvdW50OiBudW1iZXIgfT47XG4gIHNwYXduSW50ZXJ2YWxNczogbnVtYmVyO1xuICBlbmVteVNwZWVkTXVsdD86IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IFdBVkVTOiBXYXZlRGVmW10gPSBbXG4gIHtcbiAgICB0aXRsZTogJ1x1N0IyQyAxIFx1NkNFMlx1RkYxQVx1NTkxQ1x1NUUwMlx1OTU4Qlx1NUYzNVx1RkYwMScsXG4gICAgc3VidGl0bGU6ICdcdTUxNDhcdTc1MjhcdTVDMEZcdThGQUVcdTVCNTBcdTYyOEFcdThDQUFcdTU0MDNcdTVDMEZcdTk5NTVcdTVCQTJcdTYyQzlcdTkwNEVcdTRGODZcdTU0MjdcdUZGMDEnLFxuICAgIHNwYXduczogW3sga2luZDogJ2Zvb2RpZScsIGNvdW50OiAzIH1dLFxuICAgIHNwYXduSW50ZXJ2YWxNczogMTM1MCxcbiAgICBlbmVteVNwZWVkTXVsdDogMC42MixcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnXHU3QjJDIDIgXHU2Q0UyXHVGRjFBXHU4MUVEXHU5OTk5XHU1NkRCXHU2RUEyXHVGRjAxJyxcbiAgICBzdWJ0aXRsZTogJ1x1NUMwRlx1NUZDM1x1OTE2NVx1NzBCOFx1ODFFRFx1OEM0Nlx1ODE1MFx1NjAyQVx1NEUxRlx1OEM0Nlx1ODE1MFx1RkYwMScsXG4gICAgc3Bhd25zOiBbXG4gICAgICB7IGtpbmQ6ICdmb29kaWUnLCBjb3VudDogNCB9LFxuICAgICAgeyBraW5kOiAndG9mdScsIGNvdW50OiAzIH0sXG4gICAgXSxcbiAgICBzcGF3bkludGVydmFsTXM6IDEwMDAsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1x1N0IyQyAzIFx1NkNFMlx1RkYxQVx1NjI0Qlx1NjQxNlx1OThGMlx1NjZCNFx1OEQ3MFx1RkYwMScsXG4gICAgc3VidGl0bGU6ICdcdTczQ0RcdTczRTBcdTU5NzZcdTgzMzZcdTYwMkFcdTlBRDhcdTkwMUZcdTkwMjNcdTVDMDRcdTczQ0RcdTczRTBcdUZGMDEnLFxuICAgIHNwYXduczogW1xuICAgICAgeyBraW5kOiAnZm9vZGllJywgY291bnQ6IDQgfSxcbiAgICAgIHsga2luZDogJ3RvZnUnLCBjb3VudDogMiB9LFxuICAgICAgeyBraW5kOiAnYm9iYScsIGNvdW50OiAzIH0sXG4gICAgXSxcbiAgICBzcGF3bkludGVydmFsTXM6IDk1MCxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnXHU3QjJDIDQgXHU2Q0UyXHVGRjFBXHU1OTI3XHU4MEMzXHU3MzhCXHU3NjdCXHU1ODM0XHVGRjAxJyxcbiAgICBzdWJ0aXRsZTogJ1x1NzUyOFx1NUMwRlx1OEZBRVx1NUI1MFx1NjJDOVx1NEY0Rlx1OTA2MFx1N0EwQlx1NjAyQVx1RkYwQ1x1N0U1RVx1OTU4Qlx1NTkyN1x1ODBDM1x1NzM4Qlx1RkYwMScsXG4gICAgc3Bhd25zOiBbXG4gICAgICB7IGtpbmQ6ICdmb29kaWUnLCBjb3VudDogNCB9LFxuICAgICAgeyBraW5kOiAndG9mdScsIGNvdW50OiAzIH0sXG4gICAgICB7IGtpbmQ6ICdib2JhJywgY291bnQ6IDMgfSxcbiAgICAgIHsga2luZDogJ2dsdXR0b24nLCBjb3VudDogMiB9LFxuICAgIF0sXG4gICAgc3Bhd25JbnRlcnZhbE1zOiA4ODAsXG4gIH0sXG4gIHtcbiAgICB0aXRsZTogJ1x1N0IyQyA1IFx1NkNFMlx1RkYxQVx1NjM5Mlx1OTY4QVx1NTQwRFx1NUU5N1x1NTkyN1x1NEU4Mlx1OUIyNVx1RkYwMScsXG4gICAgc3VidGl0bGU6ICdcdTU1ODRcdTc1MjhcdTgxRURcdThDNDZcdTgxNTBcdTY1MjRcdTZCRDJcdTZDMjNcdTU0OENcdThGQTNcdTkxQUNcdTcyMDZcdTg4NURcdUZGMDEnLFxuICAgIHNwYXduczogW1xuICAgICAgeyBraW5kOiAnZm9vZGllJywgY291bnQ6IDUgfSxcbiAgICAgIHsga2luZDogJ3RvZnUnLCBjb3VudDogNCB9LFxuICAgICAgeyBraW5kOiAnYm9iYScsIGNvdW50OiA0IH0sXG4gICAgICB7IGtpbmQ6ICdnbHV0dG9uJywgY291bnQ6IDMgfSxcbiAgICBdLFxuICAgIHNwYXduSW50ZXJ2YWxNczogODAwLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdcdTY3MDBcdTdENDJcdTZDRTJcdUZGMUFcdTU5MUNcdTVFMDJcdTk5NTVcdTVCQTJcdTdFM0RcdTUyRDVcdTU0RTFcdUZGMDEnLFxuICAgIHN1YnRpdGxlOiAnXHU1Qjg4XHU0RjRGXHU1NzMwXHU3NERDXHU3NDAzXHU3Njg0XHU1QzBBXHU1NkI0XHVGRjAxJyxcbiAgICBzcGF3bnM6IFtcbiAgICAgIHsga2luZDogJ2Zvb2RpZScsIGNvdW50OiA2IH0sXG4gICAgICB7IGtpbmQ6ICd0b2Z1JywgY291bnQ6IDUgfSxcbiAgICAgIHsga2luZDogJ2JvYmEnLCBjb3VudDogNSB9LFxuICAgICAgeyBraW5kOiAnZ2x1dHRvbicsIGNvdW50OiA0IH0sXG4gICAgXSxcbiAgICBzcGF3bkludGVydmFsTXM6IDcyMCxcbiAgfSxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgRW5lbXlTdGF0cyB7XG4gIG5hbWU6IHN0cmluZztcbiAgaHA6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgc2NvcmU6IG51bWJlcjtcbiAgYmFzZVRleHR1cmU6IHN0cmluZztcbiAgYW5pbUtleTogc3RyaW5nO1xuICBzY2FsZTogbnVtYmVyO1xuICBrbm9ja2JhY2tNdWx0OiBudW1iZXI7XG4gIGJvZHlXOiBudW1iZXI7XG4gIGJvZHlIOiBudW1iZXI7XG4gIGJvZHlPZmZzZXRYOiBudW1iZXI7XG4gIGJvZHlPZmZzZXRZOiBudW1iZXI7XG4gIGhwQmFyT2Zmc2V0WTogbnVtYmVyO1xuICBiYXJrczogc3RyaW5nW107XG59XG5cbmV4cG9ydCBjb25zdCBFTkVNWV9TVEFUUzogUmVjb3JkPEVuZW15S2luZCwgRW5lbXlTdGF0cz4gPSB7XG4gIGZvb2RpZToge1xuICAgIG5hbWU6ICdcdThDQUFcdTU0MDNcdTVDMEZcdTk5NTVcdTVCQTInLFxuICAgIGhwOiA0MCxcbiAgICBzcGVlZDogMTQyLFxuICAgIHNjb3JlOiAxMDAsXG4gICAgYmFzZVRleHR1cmU6ICdweF9lbmVteV9mb29kaWUnLFxuICAgIGFuaW1LZXk6ICdweF9mb29kaWVfcnVuJyxcbiAgICBzY2FsZTogMC4zMCxcbiAgICBrbm9ja2JhY2tNdWx0OiAxLjA1LFxuICAgIGJvZHlXOiAxNjAsXG4gICAgYm9keUg6IDE1MCxcbiAgICBib2R5T2Zmc2V0WDogMTc2LFxuICAgIGJvZHlPZmZzZXRZOiAzNTQsXG4gICAgaHBCYXJPZmZzZXRZOiA4NCxcbiAgICBiYXJrczogWydcdTU5N0RcdTk5OTlcdTU1OTRcdUZGMDEnLCAnXHU2MjExXHU4OTgxXHU1NDAzXHU1NzMwXHU3NERDXHU3NDAzXHVGRjAxJywgJ1x1NkQ0MVx1NTNFM1x1NkMzNFx1NEU4Nlx1RkYwMScsICdcdTUzQzlcdTVCNTBcdTZFOTZcdTUwOTlcdTU5N0RcdTRFODZcdUZGMDEnXSxcbiAgfSxcbiAgdG9mdToge1xuICAgIG5hbWU6ICdcdTkxNjVcdTcwQjhcdTgxRURcdThDNDZcdTgxNTBcdTYwMkEnLFxuICAgIGhwOiA1NCxcbiAgICBzcGVlZDogMTA0LFxuICAgIHNjb3JlOiAxNTAsXG4gICAgYmFzZVRleHR1cmU6ICdweF9lbmVteV90b2Z1JyxcbiAgICBhbmltS2V5OiAncHhfdG9mdV93YWxrJyxcbiAgICBzY2FsZTogMC4zMSxcbiAgICBrbm9ja2JhY2tNdWx0OiAwLjksXG4gICAgYm9keVc6IDE2NSxcbiAgICBib2R5SDogMTU1LFxuICAgIGJvZHlPZmZzZXRYOiAxNzQsXG4gICAgYm9keU9mZnNldFk6IDM1MCxcbiAgICBocEJhck9mZnNldFk6IDg4LFxuICAgIGJhcmtzOiBbJ1x1NTI1Qlx1NzBCOFx1NTk3RFx1NzY4NFx1RkYwMScsICdcdTUyQTBcdTZDRTFcdTgzRENcdTUyQTBcdThGQTNcdUZGMDEnLCAnXHU4MUVEXHU5OTk5XHU2NTNCXHU2NENBXHVGRjAxJywgJ1x1NTIyNVx1OEREMVx1NTU0QVx1RkYwMSddLFxuICB9LFxuICBib2JhOiB7XG4gICAgbmFtZTogJ1x1NzNDRFx1NzNFMFx1NTk3Nlx1ODMzNlx1NjAyQScsXG4gICAgaHA6IDM0LFxuICAgIHNwZWVkOiAxODUsXG4gICAgc2NvcmU6IDE0MCxcbiAgICBiYXNlVGV4dHVyZTogJ3B4X2VuZW15X2JvYmEnLFxuICAgIGFuaW1LZXk6ICdweF9ib2JhX2Rhc2gnLFxuICAgIHNjYWxlOiAwLjMwLFxuICAgIGtub2NrYmFja011bHQ6IDEuMixcbiAgICBib2R5VzogMTEwLFxuICAgIGJvZHlIOiAxMzAsXG4gICAgYm9keU9mZnNldFg6IDczLFxuICAgIGJvZHlPZmZzZXRZOiAxMjAsXG4gICAgaHBCYXJPZmZzZXRZOiA4MixcbiAgICBiYXJrczogWydcdTVGQUVcdTdDRDZcdTUzQkJcdTUxQjBcdUZGMDEnLCAnXHU3M0NEXHU3M0UwXHU1MkEwXHU1MDBEXHVGRjAxJywgJ1x1NTQzOFx1NzIwNlx1NEY2MFx1RkYwMScsICdcdTYyNEJcdTY0MTZcdTk4RjJcdTg0MkNcdTZCNzJcdUZGMDEnXSxcbiAgfSxcbiAgZ2x1dHRvbjoge1xuICAgIG5hbWU6ICdcdTU5MUNcdTVFMDJcdTU5MjdcdTgwQzNcdTczOEInLFxuICAgIGhwOiA5NSxcbiAgICBzcGVlZDogOTIsXG4gICAgc2NvcmU6IDI2MCxcbiAgICBiYXNlVGV4dHVyZTogJ3B4X2VuZW15X2dsdXR0b24nLFxuICAgIGFuaW1LZXk6ICdweF9nbHV0dG9uX3dhbGsnLFxuICAgIHNjYWxlOiAwLjM3LFxuICAgIGtub2NrYmFja011bHQ6IDAuNTUsXG4gICAgYm9keVc6IDE3NSxcbiAgICBib2R5SDogMTYwLFxuICAgIGJvZHlPZmZzZXRYOiAxNjgsXG4gICAgYm9keU9mZnNldFk6IDM0NCxcbiAgICBocEJhck9mZnNldFk6IDEwMCxcbiAgICBiYXJrczogWydcdTkwMUFcdTkwMUFcdTU0MDNcdTUxNDlcdUZGMDEnLCAnXHU1MThEXHU0Rjg2XHU1MzQxXHU0RUZEXHVGRjAxJywgJ1x1OTkxM1x1NkI3Qlx1NTU2Nlx1RkYwMScsICdcdTU5MjdcdTZFNkZcdTUzMTlcdTRGODZcdTU2QzlcdUZGMDEnXSxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBQTEFZRVJfQ09ORklHID0ge1xuICBtYXhIcDogOCxcbiAgYmFzZVNwZWVkOiAyODAsXG4gIGRhc2hTcGVlZDogNjgwLFxuICBkYXNoRHVyYXRpb25NczogMjMwLFxuICBkYXNoSUZyYW1lVGFpbE1zOiAxMzAsXG4gIGRhc2hDb29sZG93bk1zOiA2NDAsXG4gIGludnVsbkR1cmF0aW9uTXM6IDkwMCxcbiAgZ3JhYlJhbmdlOiA0MTAsXG4gIGdyYWJTcGVlZDogMTE4MCxcbiAgZ3JhYkNvb2xkb3duTXM6IDgyMCxcbiAgZ3JhYlN0dW5NczogMjQwMCxcbiAgZ3JhYkFpbUFzc2lzdFJhZDogMC40NiwgLy8gfjI2IGRlZ3JlZXMgZ2VuZXJvdXMgc25hcCBjb25lXG4gIHNrZXdlckNvb2xkb3duTXM6IDMzMCxcbiAgc2tld2VyU3BlZWQ6IDY2MCxcbiAgc2tld2VyUmFuZ2U6IDM2MCxcbiAgc2tld2VyRGFtYWdlOiAxOCxcbiAgbWVsZWVSYW5nZTogMTI0LFxuICBtZWxlZURhbWFnZTogMjYsXG4gIGNoaWxpRHVyYXRpb25NczogODAwMCxcbiAgaW5wdXRCdWZmZXJNczogMTUwLFxuICBzY2FsZTogMC4yNyxcbn07XG4iLCAiZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnZGFzaCdcbiAgfCAnZ3JhYl9zaG9vdCdcbiAgfCAnZ3JhYl9oaXQnXG4gIHwgJ3NrZXdlcl90aHJvdydcbiAgfCAnc2tld2VyX3Bva2UnXG4gIHwgJ2hpdCdcbiAgfCAnZW5lbXlfa28nXG4gIHwgJ2h1cnQnXG4gIHwgJ3BpY2t1cCdcbiAgfCAnc3Rpbmt5J1xuICB8ICd3YXZlJ1xuICB8ICd3YXZlX2NsZWFyJ1xuICB8ICdzdHVuJ1xuICB8ICdjbGljayc7XG5cbmNvbnN0IEJHTV9GSUxFID0gJ2Fzc2V0cy9hdWRpby9uaWdodF9tYXJrZXRfYmdtLm1wMyc7XG5cbmNsYXNzIEF1ZGlvTWFuYWdlciB7XG4gIHByaXZhdGUgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG5vaXNlQnVmZmVyOiBBdWRpb0J1ZmZlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJnbUVsOiBIVE1MQXVkaW9FbGVtZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RQbGF5ZWRBdCA9IG5ldyBNYXA8U2Z4S2V5LCBudW1iZXI+KCk7XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobXV0ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMubXV0ZWQgPSBtdXRlO1xuICAgIGlmICh0aGlzLm1hc3RlckdhaW4gJiYgdGhpcy5jdHgpIHtcbiAgICAgIHRoaXMubWFzdGVyR2Fpbi5nYWluLnNldFRhcmdldEF0VGltZShtdXRlID8gMCA6IDAuODUsIHRoaXMuY3R4LmN1cnJlbnRUaW1lLCAwLjAxNSk7XG4gICAgfVxuICAgIGlmICh0aGlzLmJnbUVsKSB7XG4gICAgICB0aGlzLmJnbUVsLm11dGVkID0gbXV0ZTtcbiAgICAgIGlmICghbXV0ZSAmJiB0aGlzLnVubG9ja2VkICYmIHRoaXMuYmdtRWwucGF1c2VkKSB7XG4gICAgICAgIHRoaXMuYmdtRWwucGxheSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLnNldE11dGVkKCF0aGlzLm11dGVkKTtcbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2soKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCkge1xuICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICB3aW5kb3cuQXVkaW9Db250ZXh0IHx8XG4gICAgICAgICh3aW5kb3cgYXMgdW5rbm93biBhcyB7IHdlYmtpdEF1ZGlvQ29udGV4dDogdHlwZW9mIEF1ZGlvQ29udGV4dCB9KS53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICBpZiAoQXVkaW9DdHgpIHtcbiAgICAgICAgdGhpcy5jdHggPSBuZXcgQXVkaW9DdHgoKTtcbiAgICAgICAgY29uc3QgY29tcCA9IHRoaXMuY3R4LmNyZWF0ZUR5bmFtaWNzQ29tcHJlc3NvcigpO1xuICAgICAgICBjb21wLnRocmVzaG9sZC52YWx1ZSA9IC0xNDtcbiAgICAgICAgY29tcC5rbmVlLnZhbHVlID0gMTg7XG4gICAgICAgIGNvbXAucmF0aW8udmFsdWUgPSA2O1xuICAgICAgICBjb21wLmF0dGFjay52YWx1ZSA9IDAuMDAzO1xuICAgICAgICBjb21wLnJlbGVhc2UudmFsdWUgPSAwLjEyO1xuXG4gICAgICAgIHRoaXMubWFzdGVyR2FpbiA9IHRoaXMuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgdGhpcy5tYXN0ZXJHYWluLmdhaW4udmFsdWUgPSB0aGlzLm11dGVkID8gMCA6IDAuODU7XG4gICAgICAgIHRoaXMubWFzdGVyR2Fpbi5jb25uZWN0KGNvbXApO1xuICAgICAgICBjb21wLmNvbm5lY3QodGhpcy5jdHguZGVzdGluYXRpb24pO1xuXG4gICAgICAgIHRoaXMubm9pc2VCdWZmZXIgPSB0aGlzLmNyZWF0ZU5vaXNlQnVmZmVyKHRoaXMuY3R4KTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuY3R4ICYmIHRoaXMuY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdGhpcy5jdHgucmVzdW1lKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH1cbiAgICB0aGlzLnVubG9ja2VkID0gdHJ1ZTtcblxuICAgIGlmICghdGhpcy5iZ21FbCkge1xuICAgICAgdGhpcy5iZ21FbCA9IG5ldyBBdWRpbyhCR01fRklMRSk7XG4gICAgICB0aGlzLmJnbUVsLmxvb3AgPSB0cnVlO1xuICAgICAgdGhpcy5iZ21FbC52b2x1bWUgPSAwLjM7XG4gICAgICB0aGlzLmJnbUVsLm11dGVkID0gdGhpcy5tdXRlZDtcbiAgICB9XG4gICAgaWYgKCF0aGlzLm11dGVkICYmIHRoaXMuYmdtRWwucGF1c2VkKSB7XG4gICAgICB0aGlzLmJnbUVsLnBsYXkoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVOb2lzZUJ1ZmZlcihjdHg6IEF1ZGlvQ29udGV4dCk6IEF1ZGlvQnVmZmVyIHtcbiAgICBjb25zdCBsZW5ndGggPSBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogMC42KTtcbiAgICBjb25zdCBidWZmZXIgPSBjdHguY3JlYXRlQnVmZmVyKDEsIGxlbmd0aCwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWZmZXIuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgZGF0YVtpXSA9IE1hdGgucmFuZG9tKCkgKiAyIC0gMTtcbiAgICB9XG4gICAgcmV0dXJuIGJ1ZmZlcjtcbiAgfVxuXG4gIC8qKlxuICAgKiBQbGF5IGEgcmVkZXNpZ25lZCwgcHVuY2h5LCBjb21pY2FsIGFyY2FkZSBwcm9jZWR1cmFsIFdlYiBBdWRpbyBTRlguXG4gICAqIEBwYXJhbSBrZXkgU0ZYIGlkZW50aWZpZXJcbiAgICogQHBhcmFtIHZvbHVtZSBHYWluIG11bHRpcGxpZXIgKDAuLjEpXG4gICAqIEBwYXJhbSBwaXRjaEppdHRlciBSYW5kb20gcGl0Y2ggdmFyaWF0aW9uXG4gICAqIEBwYXJhbSBjb21ib1N0ZXAgT3B0aW9uYWwgY29tYm8gY291bnRlciBmb3IgcmlzaW5nLXBpdGNoIGhpdCBmZWVkYmFja1xuICAgKi9cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNywgcGl0Y2hKaXR0ZXIgPSAwLjA2LCBjb21ib1N0ZXAgPSAwKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubXV0ZWQgfHwgIXRoaXMudW5sb2NrZWQgfHwgIXRoaXMuY3R4IHx8ICF0aGlzLm1hc3RlckdhaW4pIHJldHVybjtcblxuICAgIGNvbnN0IG5vd01zID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgY29uc3QgbWluR2FwID0ga2V5ID09PSAnaGl0JyA/IDMyIDogNDI7XG4gICAgY29uc3QgcHJldiA9IHRoaXMubGFzdFBsYXllZEF0LmdldChrZXkpID8/IDA7XG4gICAgaWYgKG5vd01zIC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgIHRoaXMubGFzdFBsYXllZEF0LnNldChrZXksIG5vd01zKTtcblxuICAgIHRyeSB7XG4gICAgICBpZiAodGhpcy5jdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHRoaXMuY3R4LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHQgPSB0aGlzLmN0eC5jdXJyZW50VGltZTtcbiAgICAgIGNvbnN0IGppdHRlciA9IHBpdGNoSml0dGVyID4gMCA/IDEgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIHBpdGNoSml0dGVyIDogMTtcbiAgICAgIGNvbnN0IHZvbCA9IE1hdGgubWF4KDAuMDUsIE1hdGgubWluKDEuMiwgdm9sdW1lKSk7XG5cbiAgICAgIHN3aXRjaCAoa2V5KSB7XG4gICAgICAgIGNhc2UgJ2Rhc2gnOlxuICAgICAgICAgIHRoaXMuc3ludGhEYXNoQm9pbmcodCwgdm9sLCBqaXR0ZXIpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdncmFiX3Nob290JzpcbiAgICAgICAgICB0aGlzLnN5bnRoQnJhaWRMYXVuY2godCwgdm9sLCBqaXR0ZXIpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdncmFiX2hpdCc6XG4gICAgICAgICAgdGhpcy5zeW50aEJyYWlkU2x1cnBTbmFwKHQsIHZvbCwgaml0dGVyKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnc2tld2VyX3Rocm93JzpcbiAgICAgICAgICB0aGlzLnN5bnRoU2tld2VyV2hvb3NoKHQsIHZvbCwgaml0dGVyKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnc2tld2VyX3Bva2UnOlxuICAgICAgICAgIHRoaXMuc3ludGhTa2V3ZXJQb2tlKHQsIHZvbCwgaml0dGVyLCBjb21ib1N0ZXApO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdoaXQnOlxuICAgICAgICAgIHRoaXMuc3ludGhIaXRUaHdhY2tDcnVuY2godCwgdm9sLCBqaXR0ZXIsIGNvbWJvU3RlcCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ2VuZW15X2tvJzpcbiAgICAgICAgICB0aGlzLnN5bnRoRW5lbXlLbyh0LCB2b2wsIGppdHRlcik7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ2h1cnQnOlxuICAgICAgICAgIHRoaXMuc3ludGhQbGF5ZXJIdXJ0KHQsIHZvbCwgaml0dGVyKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAncGlja3VwJzpcbiAgICAgICAgICB0aGlzLnN5bnRoUGlja3VwQ2hpbWUodCwgdm9sLCBqaXR0ZXIpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdzdGlua3knOlxuICAgICAgICAgIHRoaXMuc3ludGhTdGlua3lTaXp6bGVQb3AodCwgdm9sLCBqaXR0ZXIpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICd3YXZlJzpcbiAgICAgICAgICB0aGlzLnN5bnRoV2F2ZUZhbmZhcmUodCwgdm9sLCBmYWxzZSk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ3dhdmVfY2xlYXInOlxuICAgICAgICAgIHRoaXMuc3ludGhXYXZlRmFuZmFyZSh0LCB2b2wsIHRydWUpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdzdHVuJzpcbiAgICAgICAgICB0aGlzLnN5bnRoU3R1bkRpenp5KHQsIHZvbCwgaml0dGVyKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnY2xpY2snOlxuICAgICAgICAgIHRoaXMuc3ludGhVaUNsaWNrKHQsIHZvbCk7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgYXVkaW8gc2NoZWR1bGluZyBlcnJvcnMgaW4gaGVhZGxlc3MgZW52aXJvbm1lbnRzXG4gICAgfVxuICB9XG5cbiAgLyoqIEJvdW5jeSBzcHJpbmd5IFEtXHU1RjQ4IFwiYm9pbmchXCIgZm9yIHN3ZWV0IHBvdGF0byBiYWxsIGRhc2ggKi9cbiAgcHJpdmF0ZSBzeW50aERhc2hCb2luZyh0OiBudW1iZXIsIHZvbDogbnVtYmVyLCBqaXR0ZXI6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4ITtcbiAgICBjb25zdCBvdXQgPSB0aGlzLm1hc3RlckdhaW4hO1xuXG4gICAgLy8gRWxhc3RpYyByaXNpbmcgcGl0Y2ggYm9pbmdcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE5MCAqIGppdHRlciwgdCk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDU0MCAqIGppdHRlciwgdCArIDAuMDg1KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMzQwICogaml0dGVyLCB0ICsgMC4xNik7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDQ2MCAqIGppdHRlciwgdCArIDAuMjIpO1xuXG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCB0KTtcbiAgICBnLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC40NSAqIHZvbCwgdCArIDAuMDE0KTtcbiAgICBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMjQpO1xuICAgIG9zYy5jb25uZWN0KGcpLmNvbm5lY3Qob3V0KTtcbiAgICBvc2Muc3RhcnQodCk7XG4gICAgb3NjLnN0b3AodCArIDAuMjUpO1xuXG4gICAgLy8gQ3V0ZSBydWJiZXJ5IHNpbmUgc3ViLXBvcFxuICAgIGNvbnN0IHBvcCA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgcGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIHBvcC50eXBlID0gJ3NpbmUnO1xuICAgIHBvcC5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTMwICogaml0dGVyLCB0KTtcbiAgICBwb3AuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMzEwICogaml0dGVyLCB0ICsgMC4wNik7XG4gICAgcGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjMyICogdm9sLCB0KTtcbiAgICBwZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjA4KTtcbiAgICBwb3AuY29ubmVjdChwZykuY29ubmVjdChvdXQpO1xuICAgIHBvcC5zdGFydCh0KTtcbiAgICBwb3Auc3RvcCh0ICsgMC4wOSk7XG5cbiAgICAvLyBTb2Z0IGFpciB3aG9vc2hcbiAgICB0aGlzLnBsYXlGaWx0ZXJlZE5vaXNlKHQsIDAuMTEsIDEyMDAgKiBqaXR0ZXIsIDIuMCwgMC4xNiAqIHZvbCwgJ2JhbmRwYXNzJywgMjQwMCAqIGppdHRlcik7XG4gIH1cblxuICAvKiogU3RpY2t5IGJyYWlkIGVsYXN0aWMgd2hpcC16aXAgbGF1bmNoICovXG4gIHByaXZhdGUgc3ludGhCcmFpZExhdW5jaCh0OiBudW1iZXIsIHZvbDogbnVtYmVyLCBqaXR0ZXI6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuY3R4ITtcbiAgICBjb25zdCBvdXQgPSB0aGlzLm1hc3RlckdhaW4hO1xuXG4gICAgLy8gV2hpcCBub2lzZSBzd2VlcFxuICAgIHRoaXMucGxheUZpbHRlcmVkTm9pc2UodCwgMC4xNCwgOTAwICogaml0dGVyLCAzLjIsIDAuMjggKiB2b2wsICdiYW5kcGFzcycsIDMyMDAgKiBqaXR0ZXIpO1xuXG4gICAgLy8gU3RyZXRjaHkgcnViYmVyIGJhbmQgemlwXG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICdzYXd0b290aCc7XG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTgwMCwgdCk7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyNjAgKiBqaXR0ZXIsIHQpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg3ODAgKiBqaXR0ZXIsIHQgKyAwLjExKTtcblxuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgdCk7XG4gICAgZy5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMjIgKiB2b2wsIHQgKyAwLjAxNSk7XG4gICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjEzKTtcbiAgICBvc2MuY29ubmVjdChmaWx0ZXIpLmNvbm5lY3QoZykuY29ubmVjdChvdXQpO1xuICAgIG9zYy5zdGFydCh0KTtcbiAgICBvc2Muc3RvcCh0ICsgMC4xNCk7XG4gIH1cblxuICAvKiogQ29taWNhbCBzdGlja3kgXCJzbHVycCArIHNuYXAhXCIgd2hlbiBicmFpZCBsYXRjaGVzIG9udG8gYW4gZW5lbXkgb3Igc25hY2sgKi9cbiAgcHJpdmF0ZSBzeW50aEJyYWlkU2x1cnBTbmFwKHQ6IG51bWJlciwgdm9sOiBudW1iZXIsIGppdHRlcjogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHghO1xuICAgIGNvbnN0IG91dCA9IHRoaXMubWFzdGVyR2FpbiE7XG5cbiAgICAvLyBXZXQgc2x1cnAgdXB3YXJkIGNoaXJwXG4gICAgY29uc3Qgc2x1cnAgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IHNnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBzbHVycC50eXBlID0gJ3NpbmUnO1xuICAgIHNsdXJwLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyNDAgKiBqaXR0ZXIsIHQpO1xuICAgIHNsdXJwLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDk4MCAqIGppdHRlciwgdCArIDAuMDc1KTtcbiAgICBzZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCB0KTtcbiAgICBzZy5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuNDUgKiB2b2wsIHQgKyAwLjAxNSk7XG4gICAgc2cuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4wOSk7XG4gICAgc2x1cnAuY29ubmVjdChzZykuY29ubmVjdChvdXQpO1xuICAgIHNsdXJwLnN0YXJ0KHQpO1xuICAgIHNsdXJwLnN0b3AodCArIDAuMDk1KTtcblxuICAgIC8vIENyaXNwIGVsYXN0aWMgc25hcCBwb3AgcmlnaHQgYWZ0ZXIgc2x1cnBcbiAgICBjb25zdCBzbmFwID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBuZyA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgc25hcC50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBzbmFwLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSg3MjAgKiBqaXR0ZXIsIHQgKyAwLjA2NSk7XG4gICAgc25hcC5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgxOTAgKiBqaXR0ZXIsIHQgKyAwLjE0KTtcbiAgICBuZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4wNjUpO1xuICAgIG5nLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC40MiAqIHZvbCwgdCArIDAuMDcyKTtcbiAgICBuZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjE1KTtcbiAgICBzbmFwLmNvbm5lY3QobmcpLmNvbm5lY3Qob3V0KTtcbiAgICBzbmFwLnN0YXJ0KHQgKyAwLjA2NSk7XG4gICAgc25hcC5zdG9wKHQgKyAwLjE2KTtcblxuICAgIC8vIENyaXNwIHBlcmN1c3NpdmUgc2xhcCB0cmFuc2llbnRcbiAgICB0aGlzLnBsYXlGaWx0ZXJlZE5vaXNlKHQgKyAwLjA2NSwgMC4wNDUsIDIyMDAgKiBqaXR0ZXIsIDEuNSwgMC4zNCAqIHZvbCwgJ2JhbmRwYXNzJywgMTEwMCAqIGppdHRlcik7XG4gIH1cblxuICAvKiogU3Bpbm5pbmcgYmFtYm9vIHNrZXdlciBib29tZXJhbmcgd2hvb3NoICovXG4gIHByaXZhdGUgc3ludGhTa2V3ZXJXaG9vc2godDogbnVtYmVyLCB2b2w6IG51bWJlciwgaml0dGVyOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eCE7XG4gICAgY29uc3Qgb3V0ID0gdGhpcy5tYXN0ZXJHYWluITtcblxuICAgIC8vIER1YWwgc3Bpbm5pbmcgYWlyIHdob29zaFxuICAgIHRoaXMucGxheUZpbHRlcmVkTm9pc2UodCwgMC4xNSwgNzAwICogaml0dGVyLCAyLjgsIDAuMjggKiB2b2wsICdiYW5kcGFzcycsIDI0MDAgKiBqaXR0ZXIpO1xuXG4gICAgLy8gTGlnaHQgYmFtYm9vIGNsYWNrIHRvbmVcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNTIwICogaml0dGVyLCB0KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMjgwICogaml0dGVyLCB0ICsgMC4wOCk7XG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMiAqIHZvbCwgdCk7XG4gICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjA5KTtcbiAgICBvc2MuY29ubmVjdChnKS5jb25uZWN0KG91dCk7XG4gICAgb3NjLnN0YXJ0KHQpO1xuICAgIG9zYy5zdG9wKHQgKyAwLjEpO1xuICB9XG5cbiAgLyoqIEhlYXZ5IG1lbGVlIHNrZXdlciBzcGluL3Bva2Ugd2l0aCByaXNpbmcgY29tYm8gcGl0Y2ggKi9cbiAgcHJpdmF0ZSBzeW50aFNrZXdlclBva2UodDogbnVtYmVyLCB2b2w6IG51bWJlciwgaml0dGVyOiBudW1iZXIsIGNvbWJvU3RlcDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHghO1xuICAgIGNvbnN0IG91dCA9IHRoaXMubWFzdGVyR2FpbiE7XG4gICAgY29uc3QgY29tYm9NdWx0ID0gTWF0aC5wb3coMS4wNTUsIE1hdGgubWluKGNvbWJvU3RlcCwgMTIpKTtcblxuICAgIC8vIFB1bmNoeSBsb3ctbWlkIGJvZHkgdGh1bXBcbiAgICBjb25zdCBib2R5ID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBiZyA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgYm9keS50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBib2R5LmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyMjAgKiBqaXR0ZXIgKiBjb21ib011bHQsIHQpO1xuICAgIGJvZHkuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNjggKiBqaXR0ZXIsIHQgKyAwLjExKTtcbiAgICBiZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuNTUgKiB2b2wsIHQpO1xuICAgIGJnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMTMpO1xuICAgIGJvZHkuY29ubmVjdChiZykuY29ubmVjdChvdXQpO1xuICAgIGJvZHkuc3RhcnQodCk7XG4gICAgYm9keS5zdG9wKHQgKyAwLjE0KTtcblxuICAgIC8vIENyaXNwIGJhbWJvbyBzbmFwICsgYnJpZ2h0IGNoaW1lIGhhcm1vbmljXG4gICAgY29uc3QgcGluZyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgcGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIHBpbmcudHlwZSA9ICdzcXVhcmUnO1xuICAgIGNvbnN0IGxwID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGxwLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgbHAuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDI2MDAsIHQpO1xuICAgIHBpbmcuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDU4MCAqIGppdHRlciAqIGNvbWJvTXVsdCwgdCk7XG4gICAgcGluZy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg4NjAgKiBqaXR0ZXIgKiBjb21ib011bHQsIHQgKyAwLjA1NSk7XG4gICAgcGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE4ICogdm9sLCB0KTtcbiAgICBwZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjA4KTtcbiAgICBwaW5nLmNvbm5lY3QobHApLmNvbm5lY3QocGcpLmNvbm5lY3Qob3V0KTtcbiAgICBwaW5nLnN0YXJ0KHQpO1xuICAgIHBpbmcuc3RvcCh0ICsgMC4wOSk7XG5cbiAgICAvLyBQZWFudXQtY3J1bmNoIG5vaXNlIGJ1cnN0XG4gICAgdGhpcy5wbGF5RmlsdGVyZWROb2lzZSh0LCAwLjA3NSwgMjQwMCAqIGNvbWJvTXVsdCwgMS40LCAwLjM2ICogdm9sLCAnYmFuZHBhc3MnLCA5MDApO1xuICB9XG5cbiAgLyoqIENyaXNwIHRod2FjayArIHBlYW51dCBwb3dkZXIgY3J1bmNoIG9uIGhpdCwgd2l0aCByaXNpbmcgY29tYm8gcGl0Y2ghICovXG4gIHByaXZhdGUgc3ludGhIaXRUaHdhY2tDcnVuY2godDogbnVtYmVyLCB2b2w6IG51bWJlciwgaml0dGVyOiBudW1iZXIsIGNvbWJvU3RlcDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHghO1xuICAgIGNvbnN0IG91dCA9IHRoaXMubWFzdGVyR2FpbiE7XG4gICAgLy8gUGVudGF0b25pYy1pc2ggcmlzaW5nIHBpdGNoIHBlciBjb21ibyBoaXQhXG4gICAgY29uc3QgY29tYm9NdWx0ID0gTWF0aC5wb3coMS4wNiwgTWF0aC5taW4oY29tYm9TdGVwLCAxNCkpO1xuXG4gICAgLy8gMS4gUHVuY2h5IGFyY2FkZSB0aHdhY2tcbiAgICBjb25zdCB0aHdhY2sgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IHRnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICB0aHdhY2sudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgdGh3YWNrLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyODAgKiBqaXR0ZXIgKiBjb21ib011bHQsIHQpO1xuICAgIHRod2Fjay5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg4MiAqIGppdHRlciwgdCArIDAuMDg1KTtcbiAgICB0Zy5nYWluLnNldFZhbHVlQXRUaW1lKDAuNDggKiB2b2wsIHQpO1xuICAgIHRnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMDk1KTtcbiAgICB0aHdhY2suY29ubmVjdCh0ZykuY29ubmVjdChvdXQpO1xuICAgIHRod2Fjay5zdGFydCh0KTtcbiAgICB0aHdhY2suc3RvcCh0ICsgMC4xKTtcblxuICAgIC8vIDIuIENyaXNweSBjcnVuY2ggbm9pc2UgdHJhbnNpZW50XG4gICAgdGhpcy5wbGF5RmlsdGVyZWROb2lzZSh0LCAwLjA2LCAyODAwICogaml0dGVyICogY29tYm9NdWx0LCAxLjgsIDAuMzIgKiB2b2wsICdiYW5kcGFzcycsIDEyMDApO1xuXG4gICAgLy8gMy4gU3VidGxlIHJpc2luZyBjb21ibyBzcGFya2xlIHBpbmcgd2hlbiBjb21ibyA+PSAyXG4gICAgaWYgKGNvbWJvU3RlcCA+PSAyKSB7XG4gICAgICBjb25zdCBzcGFya2xlID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IHNnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNwYXJrbGUudHlwZSA9ICdzaW5lJztcbiAgICAgIHNwYXJrbGUuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDUyMCAqIGNvbWJvTXVsdCwgdCArIDAuMDEpO1xuICAgICAgc3BhcmtsZS5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg3ODAgKiBjb21ib011bHQsIHQgKyAwLjA3KTtcbiAgICAgIHNnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNiAqIHZvbCwgdCArIDAuMDEpO1xuICAgICAgc2cuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4wODUpO1xuICAgICAgc3BhcmtsZS5jb25uZWN0KHNnKS5jb25uZWN0KG91dCk7XG4gICAgICBzcGFya2xlLnN0YXJ0KHQgKyAwLjAxKTtcbiAgICAgIHNwYXJrbGUuc3RvcCh0ICsgMC4wOSk7XG4gICAgfVxuICB9XG5cbiAgLyoqIENvbWljYWwgYXJjYWRlIHBvcCArIGNlbGVicmF0b3J5IGNoaW1lIG9uIGVuZW15IEtPICovXG4gIHByaXZhdGUgc3ludGhFbmVteUtvKHQ6IG51bWJlciwgdm9sOiBudW1iZXIsIGppdHRlcjogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHghO1xuICAgIGNvbnN0IG91dCA9IHRoaXMubWFzdGVyR2FpbiE7XG5cbiAgICAvLyBCaWcgYnViYmxlLXBvcCBkcm9wIHRoZW4gcmlzZVxuICAgIGNvbnN0IHBvcCA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgcGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIHBvcC50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBwb3AuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDIyMCAqIGppdHRlciwgdCk7XG4gICAgcG9wLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDY2MCAqIGppdHRlciwgdCArIDAuMDkpO1xuICAgIHBvcC5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgxNDAgKiBqaXR0ZXIsIHQgKyAwLjE5KTtcbiAgICBwZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuNDggKiB2b2wsIHQpO1xuICAgIHBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMjEpO1xuICAgIHBvcC5jb25uZWN0KHBnKS5jb25uZWN0KG91dCk7XG4gICAgcG9wLnN0YXJ0KHQpO1xuICAgIHBvcC5zdG9wKHQgKyAwLjIyKTtcblxuICAgIC8vIENyaXNweSBidXJzdFxuICAgIHRoaXMucGxheUZpbHRlcmVkTm9pc2UodCwgMC4wOSwgMTkwMCwgMS4yLCAwLjMyICogdm9sLCAnYmFuZHBhc3MnLCA2MDApO1xuXG4gICAgLy8gQ3V0ZSAyLW5vdGUgcmV0cm8gY29pbiBzcGFya2xlXG4gICAgWzc4NCwgMTA0Ni41XS5mb3JFYWNoKChmcmVxLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IG8gPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZyA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvLnR5cGUgPSAnc2luZSc7XG4gICAgICBvLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxICogaml0dGVyLCB0ICsgMC4wNSArIGlkeCAqIDAuMDU1KTtcbiAgICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjIgKiB2b2wsIHQgKyAwLjA1ICsgaWR4ICogMC4wNTUpO1xuICAgICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjE4ICsgaWR4ICogMC4wNTUpO1xuICAgICAgby5jb25uZWN0KGcpLmNvbm5lY3Qob3V0KTtcbiAgICAgIG8uc3RhcnQodCArIDAuMDUgKyBpZHggKiAwLjA1NSk7XG4gICAgICBvLnN0b3AodCArIDAuMTkgKyBpZHggKiAwLjA1NSk7XG4gICAgfSk7XG4gIH1cblxuICAvKiogQ29taWNhbCBzcXVpc2h5IGJvbmsgd2hlbiBzd2VldCBwb3RhdG8gYmFsbCB0YWtlcyBkYW1hZ2UgKi9cbiAgcHJpdmF0ZSBzeW50aFBsYXllckh1cnQodDogbnVtYmVyLCB2b2w6IG51bWJlciwgaml0dGVyOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eCE7XG4gICAgY29uc3Qgb3V0ID0gdGhpcy5tYXN0ZXJHYWluITtcblxuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZyA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgIGNvbnN0IGxwID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGxwLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgbHAuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDExMDAsIHQpO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMjgwICogaml0dGVyLCB0KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoOTIgKiBqaXR0ZXIsIHQgKyAwLjIyKTtcbiAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC40MiAqIHZvbCwgdCk7XG4gICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjI0KTtcbiAgICBvc2MuY29ubmVjdChscCkuY29ubmVjdChnKS5jb25uZWN0KG91dCk7XG4gICAgb3NjLnN0YXJ0KHQpO1xuICAgIG9zYy5zdG9wKHQgKyAwLjI1KTtcblxuICAgIC8vIFNvZnQgdGh1ZFxuICAgIHRoaXMucGxheUZpbHRlcmVkTm9pc2UodCwgMC4wOCwgNDUwLCAxLjAsIDAuMzUgKiB2b2wsICdsb3dwYXNzJywgMTgwKTtcbiAgfVxuXG4gIC8qKiBQbGVhc2FudCBzcGFya2x5IHBlbnRhdG9uaWMgY2hpbWUgZm9yIHBpY2t1cHMgKi9cbiAgcHJpdmF0ZSBzeW50aFBpY2t1cENoaW1lKHQ6IG51bWJlciwgdm9sOiBudW1iZXIsIGppdHRlcjogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHghO1xuICAgIGNvbnN0IG91dCA9IHRoaXMubWFzdGVyR2FpbiE7XG4gICAgY29uc3Qgbm90ZXMgPSBbNTg3LjMzLCA3ODMuOTksIDEwNDYuNSwgMTE3NC42Nl07IC8vIEQ1IEc1IEM2IEQ2XG4gICAgbm90ZXMuZm9yRWFjaCgoZnJlcSwgaSkgPT4ge1xuICAgICAgY29uc3Qgc3RhcnQgPSB0ICsgaSAqIDAuMDQ4O1xuICAgICAgY29uc3QgbyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG8udHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICBvLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxICogaml0dGVyLCBzdGFydCk7XG4gICAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIHN0YXJ0KTtcbiAgICAgIGcuZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjI4ICogdm9sLCBzdGFydCArIDAuMDEpO1xuICAgICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHN0YXJ0ICsgMC4xOSk7XG4gICAgICBvLmNvbm5lY3QoZykuY29ubmVjdChvdXQpO1xuICAgICAgby5zdGFydChzdGFydCk7XG4gICAgICBvLnN0b3Aoc3RhcnQgKyAwLjIpO1xuICAgIH0pO1xuICB9XG5cbiAgLyoqIE9pbCBzaXp6bGUgKyBjb21pY2FsIGJ1YmJsZSBwb3AgZm9yIHN0aW5reSB0b2Z1IHRyYXBzICYgZ2FzIGNsb3VkcyAqL1xuICBwcml2YXRlIHN5bnRoU3Rpbmt5U2l6emxlUG9wKHQ6IG51bWJlciwgdm9sOiBudW1iZXIsIGppdHRlcjogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHghO1xuICAgIGNvbnN0IG91dCA9IHRoaXMubWFzdGVyR2FpbiE7XG5cbiAgICAvLyBIb3QgZnJ5aW5nIG9pbCBzaXp6bGVcbiAgICB0aGlzLnBsYXlGaWx0ZXJlZE5vaXNlKHQsIDAuMjYsIDM2MDAgKiBqaXR0ZXIsIDEuNCwgMC4yMiAqIHZvbCwgJ2hpZ2hwYXNzJywgMjYwMCk7XG5cbiAgICAvLyBUd28gY29taWNhbCBnYXMgYnViYmxlIHBvcHNcbiAgICBbMCwgMC4wOV0uZm9yRWFjaCgob2Zmc2V0LCBpKSA9PiB7XG4gICAgICBjb25zdCBwb3AgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZyA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBwb3AudHlwZSA9ICdzaW5lJztcbiAgICAgIGNvbnN0IGJhc2UgPSAoaSA9PT0gMCA/IDE4MCA6IDI1MCkgKiBqaXR0ZXI7XG4gICAgICBwb3AuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGJhc2UsIHQgKyBvZmZzZXQpO1xuICAgICAgcG9wLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKGJhc2UgKiAyLjQsIHQgKyBvZmZzZXQgKyAwLjA2NSk7XG4gICAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIHQgKyBvZmZzZXQpO1xuICAgICAgZy5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMyAqIHZvbCwgdCArIG9mZnNldCArIDAuMDEyKTtcbiAgICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgb2Zmc2V0ICsgMC4wOCk7XG4gICAgICBwb3AuY29ubmVjdChnKS5jb25uZWN0KG91dCk7XG4gICAgICBwb3Auc3RhcnQodCArIG9mZnNldCk7XG4gICAgICBwb3Auc3RvcCh0ICsgb2Zmc2V0ICsgMC4wOSk7XG4gICAgfSk7XG4gIH1cblxuICAvKiogVXBiZWF0IG5pZ2h0LW1hcmtldCBhcmNhZGUgZmFuZmFyZSBmb3Igd2F2ZSBzdGFydCAvIHdhdmUgY2xlYXIgKi9cbiAgcHJpdmF0ZSBzeW50aFdhdmVGYW5mYXJlKHQ6IG51bWJlciwgdm9sOiBudW1iZXIsIGlzQ2xlYXI6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eCE7XG4gICAgY29uc3Qgb3V0ID0gdGhpcy5tYXN0ZXJHYWluITtcbiAgICBjb25zdCBub3RlcyA9IGlzQ2xlYXJcbiAgICAgID8gWzUyMy4yNSwgNjU5LjI1LCA3ODMuOTksIDEwNDYuNSwgMTMxOC41XSAvLyBDNSBFNSBHNSBDNiBFNlxuICAgICAgOiBbMzkyLjAsIDUyMy4yNSwgNjU5LjI1LCA3ODMuOTldOyAvLyBHNCBDNSBFNSBHNVxuICAgIGNvbnN0IHN0ZXAgPSBpc0NsZWFyID8gMC4wOCA6IDAuMDk7XG5cbiAgICBub3Rlcy5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBjb25zdCBzdGFydCA9IHQgKyBpICogc3RlcDtcbiAgICAgIGNvbnN0IGlzTGFzdCA9IGkgPT09IG5vdGVzLmxlbmd0aCAtIDE7XG4gICAgICBjb25zdCBkdXIgPSBpc0xhc3QgPyAwLjM2IDogMC4xNDtcblxuICAgICAgY29uc3QgbyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG8udHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICBvLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBzdGFydCk7XG4gICAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIHN0YXJ0KTtcbiAgICAgIGcuZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjMyICogdm9sLCBzdGFydCArIDAuMDE1KTtcbiAgICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBzdGFydCArIGR1cik7XG4gICAgICBvLmNvbm5lY3QoZykuY29ubmVjdChvdXQpO1xuICAgICAgby5zdGFydChzdGFydCk7XG4gICAgICBvLnN0b3Aoc3RhcnQgKyBkdXIgKyAwLjAyKTtcblxuICAgICAgLy8gV2FybSBvY3RhdmUgc2hpbW1lclxuICAgICAgY29uc3QgaGkgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgaGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgaGkudHlwZSA9ICdzaW5lJztcbiAgICAgIGhpLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxICogMiwgc3RhcnQpO1xuICAgICAgaGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjA5ICogdm9sLCBzdGFydCk7XG4gICAgICBoZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHN0YXJ0ICsgZHVyICogMC44KTtcbiAgICAgIGhpLmNvbm5lY3QoaGcpLmNvbm5lY3Qob3V0KTtcbiAgICAgIGhpLnN0YXJ0KHN0YXJ0KTtcbiAgICAgIGhpLnN0b3Aoc3RhcnQgKyBkdXIpO1xuICAgIH0pO1xuICB9XG5cbiAgLyoqIENvbWljYWwgYXJjYWRlIGJvbmsgKyB3YXJibGluZyBjYXJ0b29uIGRpenp5IHN0YXJzIFNGWCB3aGVuIHB1bGxlZCBlbmVteSBpcyBzdHVubmVkICovXG4gIHByaXZhdGUgc3ludGhTdHVuRGl6enkodDogbnVtYmVyLCB2b2w6IG51bWJlciwgaml0dGVyOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eCE7XG4gICAgY29uc3Qgb3V0ID0gdGhpcy5tYXN0ZXJHYWluITtcblxuICAgIC8vIDEuIEhvbGxvdyBjYXJ0b29uIFwiYm9uayFcIiB0aHVkXG4gICAgY29uc3QgYm9uayA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgYmcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGJvbmsudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgYm9uay5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMzQwICogaml0dGVyLCB0KTtcbiAgICBib25rLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDExNSAqIGppdHRlciwgdCArIDAuMDkpO1xuICAgIGJnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIHQpO1xuICAgIGJnLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMC41ICogdm9sLCB0ICsgMC4wMDgpO1xuICAgIGJnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMTEpO1xuICAgIGJvbmsuY29ubmVjdChiZykuY29ubmVjdChvdXQpO1xuICAgIGJvbmsuc3RhcnQodCk7XG4gICAgYm9uay5zdG9wKHQgKyAwLjEyKTtcblxuICAgIC8vIDIuIFNwYXJrbHkgZGl6enkgb3JiaXRpbmcgc3RhciBjaGltZXMgKDMgcmFwaWQgaGlnaCB3YXJibGluZyBub3RlcylcbiAgICBjb25zdCBub3RlcyA9IFs4ODAsIDExNzQuNjYsIDk4Ny43NywgMTMxOC41XTtcbiAgICBub3Rlcy5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBjb25zdCBzdGFydCA9IHQgKyAwLjA0ICsgaSAqIDAuMDU1O1xuICAgICAgY29uc3QgbyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG8udHlwZSA9ICdzaW5lJztcbiAgICAgIG8uZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEgKiBqaXR0ZXIsIHN0YXJ0KTtcbiAgICAgIG8uZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoZnJlcSAqIDEuMTIgKiBqaXR0ZXIsIHN0YXJ0ICsgMC4wNSk7XG4gICAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIHN0YXJ0KTtcbiAgICAgIGcuZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjIyICogdm9sLCBzdGFydCArIDAuMDEpO1xuICAgICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHN0YXJ0ICsgMC4xNCk7XG4gICAgICBvLmNvbm5lY3QoZykuY29ubmVjdChvdXQpO1xuICAgICAgby5zdGFydChzdGFydCk7XG4gICAgICBvLnN0b3Aoc3RhcnQgKyAwLjE1KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3ludGhVaUNsaWNrKHQ6IG51bWJlciwgdm9sOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmN0eCE7XG4gICAgY29uc3Qgb3V0ID0gdGhpcy5tYXN0ZXJHYWluITtcbiAgICBjb25zdCBvID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvLnR5cGUgPSAnc2luZSc7XG4gICAgby5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNjIwLCB0KTtcbiAgICBvLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDkyMCwgdCArIDAuMDQ1KTtcbiAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4yOCAqIHZvbCwgdCk7XG4gICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjA2KTtcbiAgICBvLmNvbm5lY3QoZykuY29ubmVjdChvdXQpO1xuICAgIG8uc3RhcnQodCk7XG4gICAgby5zdG9wKHQgKyAwLjA3KTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheUZpbHRlcmVkTm9pc2UoXG4gICAgdDogbnVtYmVyLFxuICAgIGR1cmF0aW9uOiBudW1iZXIsXG4gICAgc3RhcnRGcmVxOiBudW1iZXIsXG4gICAgcTogbnVtYmVyLFxuICAgIHBlYWtHYWluOiBudW1iZXIsXG4gICAgZmlsdGVyVHlwZTogQmlxdWFkRmlsdGVyVHlwZSxcbiAgICBlbmRGcmVxOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmN0eCB8fCAhdGhpcy5tYXN0ZXJHYWluIHx8ICF0aGlzLm5vaXNlQnVmZmVyKSByZXR1cm47XG4gICAgY29uc3Qgc3JjID0gdGhpcy5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgc3JjLmJ1ZmZlciA9IHRoaXMubm9pc2VCdWZmZXI7XG5cbiAgICBjb25zdCBmaWx0ZXIgPSB0aGlzLmN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9IGZpbHRlclR5cGU7XG4gICAgZmlsdGVyLlEudmFsdWUgPSBxO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoTWF0aC5tYXgoODAsIHN0YXJ0RnJlcSksIHQpO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZShNYXRoLm1heCg4MCwgZW5kRnJlcSksIHQgKyBkdXJhdGlvbik7XG5cbiAgICBjb25zdCBnID0gdGhpcy5jdHguY3JlYXRlR2FpbigpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgdCk7XG4gICAgZy5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHBlYWtHYWluLCB0ICsgMC4wMDgpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgZHVyYXRpb24pO1xuXG4gICAgc3JjLmNvbm5lY3QoZmlsdGVyKS5jb25uZWN0KGcpLmNvbm5lY3QodGhpcy5tYXN0ZXJHYWluKTtcbiAgICBzcmMuc3RhcnQodCk7XG4gICAgc3JjLnN0b3AodCArIGR1cmF0aW9uICsgMC4wMSk7XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IGF1ZGlvTWFuYWdlciA9IG5ldyBBdWRpb01hbmFnZXIoKTtcbiIsICJpbXBvcnQgeyBTYXZlRGF0YSB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTVE9SQUdFX0tFWSA9ICdzd2VldF9wb3RhdG9fY291bnRlcmF0dGFja19zYXZlX3YxJztcblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZURhdGEgPSB7XG4gIHNjaGVtYVZlcnNpb246IDEsXG4gIGhpZ2hTY29yZTogMCxcbiAgYmVzdFdhdmU6IDEsXG4gIG11dGVkOiBmYWxzZSxcbn07XG5cbmNvbnN0IG1lbW9yeUZhbGxiYWNrID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcblxuZnVuY3Rpb24gcmVhZExvY2FsRmFsbGJhY2soKTogU2F2ZURhdGEgfCBudWxsIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oU1RPUkFHRV9LRVkpO1xuICAgIHJldHVybiByYXcgPyAoSlNPTi5wYXJzZShyYXcpIGFzIFNhdmVEYXRhKSA6IG51bGw7XG4gIH0gY2F0Y2gge1xuICAgIGNvbnN0IG1lbSA9IG1lbW9yeUZhbGxiYWNrLmdldChTVE9SQUdFX0tFWSk7XG4gICAgcmV0dXJuIG1lbSA/IChKU09OLnBhcnNlKG1lbSkgYXMgU2F2ZURhdGEpIDogbnVsbDtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsRmFsbGJhY2soZGF0YTogU2F2ZURhdGEpOiB2b2lkIHtcbiAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KGRhdGEpO1xuICB0cnkge1xuICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShTVE9SQUdFX0tFWSwgc2VyaWFsaXplZCk7XG4gIH0gY2F0Y2gge1xuICAgIG1lbW9yeUZhbGxiYWNrLnNldChTVE9SQUdFX0tFWSwgc2VyaWFsaXplZCk7XG4gIH1cbn1cblxuZnVuY3Rpb24gc2FuaXRpemVTYXZlKHJhdzogdW5rbm93bik6IFNhdmVEYXRhIHtcbiAgaWYgKCFyYXcgfHwgdHlwZW9mIHJhdyAhPT0gJ29iamVjdCcpIHtcbiAgICByZXR1cm4geyAuLi5ERUZBVUxUX1NBVkUgfTtcbiAgfVxuICBjb25zdCBvYmogPSByYXcgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG4gIHJldHVybiB7XG4gICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICBoaWdoU2NvcmU6IHR5cGVvZiBvYmouaGlnaFNjb3JlID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUob2JqLmhpZ2hTY29yZSlcbiAgICAgID8gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihvYmouaGlnaFNjb3JlKSlcbiAgICAgIDogREVGQVVMVF9TQVZFLmhpZ2hTY29yZSxcbiAgICBiZXN0V2F2ZTogdHlwZW9mIG9iai5iZXN0V2F2ZSA9PT0gJ251bWJlcicgJiYgTnVtYmVyLmlzRmluaXRlKG9iai5iZXN0V2F2ZSlcbiAgICAgID8gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcihvYmouYmVzdFdhdmUpKVxuICAgICAgOiBERUZBVUxUX1NBVkUuYmVzdFdhdmUsXG4gICAgbXV0ZWQ6IHR5cGVvZiBvYmoubXV0ZWQgPT09ICdib29sZWFuJyA/IG9iai5tdXRlZCA6IERFRkFVTFRfU0FWRS5tdXRlZCxcbiAgfTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTYXZlRGF0YSgpOiBQcm9taXNlPFNhdmVEYXRhPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2UpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzdWx0ID0gYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgc3RvcmFnZS5nZXQ8U2F2ZURhdGE+KFNUT1JBR0VfS0VZLCBERUZBVUxUX1NBVkUpLFxuICAgICAgICBuZXcgUHJvbWlzZTxudWxsPigocmVzb2x2ZSkgPT4gc2V0VGltZW91dCgoKSA9PiByZXNvbHZlKG51bGwpLCA2MDApKSxcbiAgICAgIF0pO1xuICAgICAgaWYgKHJlc3VsdCkge1xuICAgICAgICByZXR1cm4gc2FuaXRpemVTYXZlKHJlc3VsdCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIGJhY2sgdG8gZGVmYXVsdCBzYXZlIGlmIHN0b3JhZ2UgY2FsbCBmYWlsc1xuICAgIH1cbiAgICByZXR1cm4geyAuLi5ERUZBVUxUX1NBVkUgfTtcbiAgfVxuICByZXR1cm4gc2FuaXRpemVTYXZlKHJlYWRMb2NhbEZhbGxiYWNrKCkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2F2ZVByb2dyZXNzKGRhdGE6IFNhdmVEYXRhKTogdm9pZCB7XG4gIGNvbnN0IGNsZWFuID0gc2FuaXRpemVTYXZlKGRhdGEpO1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlKSB7XG4gICAgc3RvcmFnZS5zZXQoU1RPUkFHRV9LRVksIGNsZWFuKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgcmV0dXJuO1xuICB9XG4gIHdyaXRlTG9jYWxGYWxsYmFjayhjbGVhbik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKGdldFNuYXBzaG90OiAoKSA9PiBTYXZlRGF0YSk6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShcbiAgICAgICgpID0+ICh7IFtTVE9SQUdFX0tFWV06IHNhbml0aXplU2F2ZShnZXRTbmFwc2hvdCgpKSB9KSxcbiAgICAgIHsgaW50ZXJ2YWxNczogMTAwMDAgfVxuICAgICk7XG4gIH1cbiAgcmV0dXJuICgpID0+IHt9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hHYW1lcGxheUNvbnRyb2xzKGFjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICBjb25zdCBncCA9IHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkO1xuICBpZiAoIWdwKSByZXR1cm47XG4gIGlmICghYWN0aXZlKSB7XG4gICAgZ3Auc2V0Q29udHJvbHMobnVsbCk7XG4gICAgcmV0dXJuO1xuICB9XG4gIGdwLnNldENvbnRyb2xzKHtcbiAgICBkcGFkOiAnd2FzZCcsXG4gICAgYTogeyBsYWJlbDogJ1x1N0FGOVx1N0M2NCcsIGtleTogJ0onIH0sXG4gICAgYjogeyBsYWJlbDogJ1x1OEZBRVx1NUI1MCcsIGtleTogJ0UnIH0sXG4gICAgeDogeyBsYWJlbDogJ1x1N0ZGQlx1NkVGRScsIGtleTogJ1NwYWNlJyB9LFxuICB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzVG91Y2hEZXZpY2UoKTogYm9vbGVhbiB7XG4gIHJldHVybiAoXG4gICAgdHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiZcbiAgICAod2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzIHx8ICdvbnRvdWNoc3RhcnQnIGluIHdpbmRvdylcbiAgKTtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBGT05UX0JPRFksIEZPTlRfRElTUExBWSwgTUFYX1dBVkVTIH0gZnJvbSAnLi4vY29uZmlnJztcbmltcG9ydCB7IGlzVG91Y2hEZXZpY2UgfSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBHYW1lU2NyZWVuIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgSHVkUGF5bG9hZCB7XG4gIHNjcmVlbjogR2FtZVNjcmVlbjtcbiAgc2NvcmU6IG51bWJlcjtcbiAgaGlnaFNjb3JlOiBudW1iZXI7XG4gIGhwOiBudW1iZXI7XG4gIG1heEhwOiBudW1iZXI7XG4gIHdhdmU6IG51bWJlcjtcbiAgbWF4V2F2ZXM6IG51bWJlcjtcbiAgY29tYm86IG51bWJlcjtcbiAgZW5lbWllc1JlbWFpbmluZzogbnVtYmVyO1xuICBjaGlsaUJvb3N0UmVtYWluaW5nOiBudW1iZXI7XG4gIGJyYWlkUHJhY3RpY2VEb25lOiBib29sZWFuO1xuICBtdXRlZDogYm9vbGVhbjtcbiAgZ3JhYlJlYWR5OiBib29sZWFuO1xuICBkYXNoUmVhZHk6IGJvb2xlYW47XG4gIHNrZXdlclJlYWR5OiBib29sZWFuO1xufVxuXG5leHBvcnQgY2xhc3MgVUlTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgY3VycmVudFN0YXRlOiBIdWRQYXlsb2FkID0ge1xuICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICBzY29yZTogMCxcbiAgICBoaWdoU2NvcmU6IDAsXG4gICAgaHA6IDgsXG4gICAgbWF4SHA6IDgsXG4gICAgd2F2ZTogMSxcbiAgICBtYXhXYXZlczogTUFYX1dBVkVTLFxuICAgIGNvbWJvOiAwLFxuICAgIGVuZW1pZXNSZW1haW5pbmc6IDAsXG4gICAgY2hpbGlCb29zdFJlbWFpbmluZzogMCxcbiAgICBicmFpZFByYWN0aWNlRG9uZTogZmFsc2UsXG4gICAgbXV0ZWQ6IGZhbHNlLFxuICAgIGdyYWJSZWFkeTogdHJ1ZSxcbiAgICBkYXNoUmVhZHk6IHRydWUsXG4gICAgc2tld2VyUmVhZHk6IHRydWUsXG4gIH07XG5cbiAgLy8gR2FtZXBsYXkgSFVEIGVsZW1lbnRzXG4gIHByaXZhdGUgaHVkQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBocFBhbmVsQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaHBMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGhwUGlwczogUGhhc2VyLkdhbWVPYmplY3RzLkFyY1tdID0gW107XG4gIHByaXZhdGUgY2hpbGlCYWRnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIHByaXZhdGUgc2NvcmVQYW5lbEJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNjb3JlVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHdhdmVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgY29tYm9UZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgcHJpdmF0ZSBtdXRlQnRuQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbXV0ZUJ0blRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBtdXRlSGl0Wm9uZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5ab25lO1xuXG4gIHByaXZhdGUgY29udHJvbHNIaW50QmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgY29udHJvbHNIaW50VGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIE9wZW5pbmcgV2F2ZSAxIGJyYWlkLXB1bGwgcHJhY3RpY2UgcHJvbXB0XG4gIHByaXZhdGUgcHJhY3RpY2VDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHByYWN0aWNlQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcHJhY3RpY2VUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcHJhY3RpY2VTdGF0ZTogJ2hpZGRlbicgfCAnYWN0aXZlJyB8ICdjZWxlYnJhdGluZycgPSAnaGlkZGVuJztcbiAgcHJpdmF0ZSBwcmFjdGljZUhpZGVUaW1lcj86IFBoYXNlci5UaW1lLlRpbWVyRXZlbnQ7XG5cbiAgLy8gV2F2ZSBiYW5uZXJcbiAgcHJpdmF0ZSBiYW5uZXJDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGJhbm5lckJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGJhbm5lclRpdGxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgYmFubmVyU3ViITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgLy8gVGl0bGUgb3ZlcmxheVxuICBwcml2YXRlIHRpdGxlQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSB0aXRsZUJhY2tkcm9wITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSB0aXRsZUJvYXJkQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdGl0bGVIZXJvSWNvbiE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB0aXRsZU1haW5UZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgdGl0bGVTdWJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgdGl0bGVIaWdoU2NvcmVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgdGl0bGVUaXBzVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHN0YXJ0QnRuQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc3RhcnRCdG5UZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc3RhcnRCdG5ab25lITogUGhhc2VyLkdhbWVPYmplY3RzLlpvbmU7XG5cbiAgLy8gRW5kIHNjcmVlbiBvdmVybGF5IChHYW1lIE92ZXIgLyBWaWN0b3J5KVxuICBwcml2YXRlIGVuZENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgZW5kQmFja2Ryb3AhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIGVuZFBhbmVsQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZW5kVGl0bGVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgZW5kU3RhdHNUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcmV0cnlCdG5CZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSByZXRyeUJ0blRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSByZXRyeUJ0blpvbmUhOiBQaGFzZXIuR2FtZU9iamVjdHMuWm9uZTtcblxuICAvLyBQYXVzZSBtZW51IG92ZXJsYXkgKEVzYylcbiAgcHJpdmF0ZSBwYXVzZUNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgcGF1c2VCYWNrZHJvcCE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgcGF1c2VQYW5lbEJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBhdXNlVGl0bGVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcGF1c2VTdWJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcGF1c2VSZXN1bWVCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwYXVzZVJlc3VtZVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBwYXVzZVJlc3VtZVpvbmUhOiBQaGFzZXIuR2FtZU9iamVjdHMuWm9uZTtcbiAgcHJpdmF0ZSBwYXVzZVJlc3RhcnRCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwYXVzZVJlc3RhcnRUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcGF1c2VSZXN0YXJ0Wm9uZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5ab25lO1xuICBwcml2YXRlIHBhdXNlTWVudUJnITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBhdXNlTWVudVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBwYXVzZU1lbnVab25lITogUGhhc2VyLkdhbWVPYmplY3RzLlpvbmU7XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1VJU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnByYWN0aWNlU3RhdGUgPSAnaGlkZGVuJztcbiAgICB0aGlzLnByYWN0aWNlSGlkZVRpbWVyID0gdW5kZWZpbmVkO1xuXG4gICAgdGhpcy5idWlsZEdhbWVwbGF5SHVkKCk7XG4gICAgdGhpcy5idWlsZFByYWN0aWNlUHJvbXB0KCk7XG4gICAgdGhpcy5idWlsZFdhdmVCYW5uZXIoKTtcbiAgICB0aGlzLmJ1aWxkVGl0bGVPdmVybGF5KCk7XG4gICAgdGhpcy5idWlsZEVuZE92ZXJsYXkoKTtcbiAgICB0aGlzLmJ1aWxkUGF1c2VPdmVybGF5KCk7XG5cbiAgICB0aGlzLmxheW91dFVJKCk7XG5cbiAgICB0aGlzLmdhbWUuZXZlbnRzLm9uKCdodWQ6c3RhdGUnLCB0aGlzLm9uSHVkU3RhdGUsIHRoaXMpO1xuICAgIHRoaXMuZ2FtZS5ldmVudHMub24oJ2h1ZDpiYW5uZXInLCB0aGlzLnNob3dXYXZlQmFubmVyLCB0aGlzKTtcbiAgICB0aGlzLmdhbWUuZXZlbnRzLm9uKCdodWQ6cHJhY3RpY2VDb21wbGV0ZScsIHRoaXMub25QcmFjdGljZUNvbXBsZXRlLCB0aGlzKTtcblxuICAgIHRoaXMucmVzaXplSGFuZGxlciA9ICgpID0+IHRoaXMubGF5b3V0VUkoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzIGZvciBTdGFydCAvIFJldHJ5XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tRU5URVInLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5jdXJyZW50U3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgIHRoaXMuZ2FtZS5ldmVudHMuZW1pdCgndWk6c3RhcnQnKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5jdXJyZW50U3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInIHx8IHRoaXMuY3VycmVudFN0YXRlLnNjcmVlbiA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICAgIHRoaXMuZ2FtZS5ldmVudHMuZW1pdCgndWk6cmVzdGFydCcpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLmdhbWUuZXZlbnRzLm9mZignaHVkOnN0YXRlJywgdGhpcy5vbkh1ZFN0YXRlLCB0aGlzKTtcbiAgICAgIHRoaXMuZ2FtZS5ldmVudHMub2ZmKCdodWQ6YmFubmVyJywgdGhpcy5zaG93V2F2ZUJhbm5lciwgdGhpcyk7XG4gICAgICB0aGlzLmdhbWUuZXZlbnRzLm9mZignaHVkOnByYWN0aWNlQ29tcGxldGUnLCB0aGlzLm9uUHJhY3RpY2VDb21wbGV0ZSwgdGhpcyk7XG4gICAgICBpZiAodGhpcy5wcmFjdGljZUhpZGVUaW1lcikge1xuICAgICAgICB0aGlzLnByYWN0aWNlSGlkZVRpbWVyLnJlbW92ZShmYWxzZSk7XG4gICAgICAgIHRoaXMucHJhY3RpY2VIaWRlVGltZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5yZWZyZXNoVmlzaWJpbGl0eSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEdhbWVwbGF5SHVkKCk6IHZvaWQge1xuICAgIHRoaXMuaHVkQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEwMCk7XG5cbiAgICB0aGlzLmhwUGFuZWxCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5ocExhYmVsID0gdGhpcy5hZGQudGV4dCgwLCAwLCAnXHU5OEZEXHU2RUZGXHU1RUE2Jywge1xuICAgICAgZm9udEZhbWlseTogRk9OVF9CT0RZLFxuICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgY29sb3I6ICcjZmZlMDgyJyxcbiAgICAgIHN0cm9rZTogJyMyYjEyMDAnLFxuICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgIH0pO1xuXG4gICAgdGhpcy5ocFBpcHMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDg7IGkrKykge1xuICAgICAgY29uc3QgcGlwID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDgsIDB4ZmZiMzAwLCAxKTtcbiAgICAgIHBpcC5zZXRTdHJva2VTdHlsZSgyLjUsIDB4NGUyNjBlLCAxKTtcbiAgICAgIHRoaXMuaHBQaXBzLnB1c2gocGlwKTtcbiAgICB9XG5cbiAgICB0aGlzLmNoaWxpQmFkZ2UgPSB0aGlzLmFkZC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICBmb250RmFtaWx5OiBGT05UX0JPRFksXG4gICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICBjb2xvcjogJyNmZjhhNjUnLFxuICAgICAgc3Ryb2tlOiAnIzJiMDkwMCcsXG4gICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgfSk7XG5cbiAgICB0aGlzLnNjb3JlUGFuZWxCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5zY29yZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1NTIwNlx1NjU3OCAwJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnMjBweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDU0ZicsXG4gICAgICAgIHN0cm9rZTogJyMyNDBmMDgnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigxLCAwKTtcblxuICAgIHRoaXMud2F2ZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgYFx1N0IyQyAxIC8gJHtNQVhfV0FWRVN9IFx1NkNFMiAgXHU1MjY5XHU5OTE4IDBgLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfQk9EWSxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgIHN0cm9rZTogJyMxZjBiMmUnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigxLCAwKTtcblxuICAgIHRoaXMuY29tYm9UZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRElTUExBWSxcbiAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgY29sb3I6ICcjZmY4MGFiJyxcbiAgICAgICAgc3Ryb2tlOiAnIzI0MDgxOCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDEsIDApO1xuXG4gICAgdGhpcy5tdXRlQnRuQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMubXV0ZUJ0blRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1OTdGM1x1NjU0OCBcdTk1OEInLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfQk9EWSxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMubXV0ZUhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgLnpvbmUoMCwgMCwgNjgsIDM2KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KVxuICAgICAgLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5nYW1lLmV2ZW50cy5lbWl0KCd1aTp0b2dnbGVNdXRlJyk7XG4gICAgICB9KTtcblxuICAgIHRoaXMuY29udHJvbHNIaW50QmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuY29udHJvbHNIaW50VGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnV0FTRCBcdTc5RkJcdTUyRDUgIHwgIFx1NURFNlx1OTM3NSBcdTdBRjlcdTdDNjRcdThGRjRcdTY1Q0IgIHwgIFx1NTNGM1x1OTM3NSAvIEUgXHU1QzBGXHU4RkFFXHU1QjUwXHU2MkM5XHU0RUJBICB8ICBcdTdBN0FcdTc2N0RcdTkzNzUgXHU3RkZCXHU2RUZFICB8ICBFc2MgXHU2NkFCXHU1MDVDJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0JPRFksXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTEnLFxuICAgICAgICBzdHJva2U6ICcjMWEwYzI2JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMuaHVkQ29udGFpbmVyLmFkZChbXG4gICAgICB0aGlzLmhwUGFuZWxCZyxcbiAgICAgIHRoaXMuaHBMYWJlbCxcbiAgICAgIC4uLnRoaXMuaHBQaXBzLFxuICAgICAgdGhpcy5jaGlsaUJhZGdlLFxuICAgICAgdGhpcy5zY29yZVBhbmVsQmcsXG4gICAgICB0aGlzLnNjb3JlVGV4dCxcbiAgICAgIHRoaXMud2F2ZVRleHQsXG4gICAgICB0aGlzLmNvbWJvVGV4dCxcbiAgICAgIHRoaXMubXV0ZUJ0bkJnLFxuICAgICAgdGhpcy5tdXRlQnRuVGV4dCxcbiAgICAgIHRoaXMubXV0ZUhpdFpvbmUsXG4gICAgICB0aGlzLmNvbnRyb2xzSGludEJnLFxuICAgICAgdGhpcy5jb250cm9sc0hpbnRUZXh0LFxuICAgIF0pO1xuICAgIHRoaXMuaHVkQ29udGFpbmVyLnNldFNjcm9sbEZhY3RvcigwLCAwLCB0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRQcmFjdGljZVByb21wdCgpOiB2b2lkIHtcbiAgICB0aGlzLnByYWN0aWNlQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDE0NSkuc2V0QWxwaGEoMCkuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5wcmFjdGljZUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCBwcm9tcHRDb3B5ID0gaXNUb3VjaERldmljZSgpXG4gICAgICA/ICdcdUQ4M0NcdURGODAgXHU3REY0XHU3RkQyXHVGRjFBXHU2MzA5XHUzMDEwXHU4RkFFXHU1QjUwXHUzMDExXHU2MjhBXHU2NTc1XHU0RUJBXHU2MkM5XHU5MDRFXHU0Rjg2XHVGRjAxJ1xuICAgICAgOiAnXHVEODNDXHVERjgwIFx1N0RGNFx1N0ZEMlx1RkYxQVx1NzUyOFx1NTNGM1x1OTM3NVx1NjIxNiBFIFx1NEYzOFx1NTFGQVx1NUMwRlx1OEZBRVx1NUI1MFx1NjI4QVx1NjU3NVx1NEVCQVx1NjJDOVx1OTA0RVx1NEY4Nlx1RkYwMSc7XG4gICAgdGhpcy5wcmFjdGljZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgcHJvbXB0Q29weSwge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0JPRFksXG4gICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTEnLFxuICAgICAgICBzdHJva2U6ICcjMmIwZDFmJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5wcmFjdGljZUNvbnRhaW5lci5hZGQoW3RoaXMucHJhY3RpY2VCZywgdGhpcy5wcmFjdGljZVRleHRdKTtcbiAgICB0aGlzLnByYWN0aWNlQ29udGFpbmVyLnNldFNjcm9sbEZhY3RvcigwLCAwLCB0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1ByYWN0aWNlUGlsbChjZWxlYnJhdGluZzogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGNvbXBhY3QgPSB0aGlzLnNjYWxlLmhlaWdodCA8IDQ4MCB8fCB0aGlzLnNjYWxlLndpZHRoIDwgNzAwO1xuICAgIGNvbnN0IHBhZFggPSBjb21wYWN0ID8gMTggOiAyNjtcbiAgICBjb25zdCBwaWxsSCA9IGNvbXBhY3QgPyAzOCA6IDQ0O1xuICAgIGNvbnN0IG1heFcgPSBjb21wYWN0ID8gTWF0aC5taW4odGhpcy5zY2FsZS53aWR0aCAtIDE3MCwgNDIwKSA6IE1hdGgubWluKHRoaXMuc2NhbGUud2lkdGggLSA0OCwgNTYwKTtcbiAgICBjb25zdCB0ZXh0VyA9IE1hdGguY2VpbCh0aGlzLnByYWN0aWNlVGV4dC53aWR0aCk7XG4gICAgY29uc3QgcGlsbFcgPSBNYXRoLm1pbihtYXhXLCBNYXRoLm1heCgyNDAsIHRleHRXICsgcGFkWCAqIDIpKTtcblxuICAgIGNvbnN0IGZpbGxDb2wgPSBjZWxlYnJhdGluZyA/IDB4MGYyZTIyIDogMHgyNjBjMmU7XG4gICAgY29uc3QgYm9yZGVyQ29sID0gY2VsZWJyYXRpbmcgPyAweDY5ZjBhZSA6IDB4ZmY0MDgxO1xuICAgIGNvbnN0IGlubmVyQ29sID0gY2VsZWJyYXRpbmcgPyAweGZmZTA4MiA6IDB4ZmZkNTRmO1xuXG4gICAgdGhpcy5wcmFjdGljZUJnLmNsZWFyKCk7XG4gICAgdGhpcy5wcmFjdGljZUJnLmZpbGxTdHlsZShmaWxsQ29sLCAwLjkyKTtcbiAgICB0aGlzLnByYWN0aWNlQmcuZmlsbFJvdW5kZWRSZWN0KC1waWxsVyAvIDIsIC1waWxsSCAvIDIsIHBpbGxXLCBwaWxsSCwgMTQpO1xuICAgIHRoaXMucHJhY3RpY2VCZy5saW5lU3R5bGUoMywgYm9yZGVyQ29sLCAxKTtcbiAgICB0aGlzLnByYWN0aWNlQmcuc3Ryb2tlUm91bmRlZFJlY3QoLXBpbGxXIC8gMiwgLXBpbGxIIC8gMiwgcGlsbFcsIHBpbGxILCAxNCk7XG4gICAgdGhpcy5wcmFjdGljZUJnLmxpbmVTdHlsZSgxLjUsIGlubmVyQ29sLCAwLjgpO1xuICAgIHRoaXMucHJhY3RpY2VCZy5zdHJva2VSb3VuZGVkUmVjdCgtcGlsbFcgLyAyICsgNCwgLXBpbGxIIC8gMiArIDQsIHBpbGxXIC0gOCwgcGlsbEggLSA4LCAxMCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkV2F2ZUJhbm5lcigpOiB2b2lkIHtcbiAgICB0aGlzLmJhbm5lckNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxNTApLnNldEFscGhhKDApO1xuICAgIHRoaXMuYmFubmVyQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuYmFubmVyVGl0bGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTEwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnMjZweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTA4MicsXG4gICAgICAgIHN0cm9rZTogJyMzZTE0MDAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDUsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMuYmFubmVyU3ViID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDE4LCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0JPRFksXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICBzdHJva2U6ICcjMWYwYjJlJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMuYmFubmVyQ29udGFpbmVyLmFkZChbdGhpcy5iYW5uZXJCZywgdGhpcy5iYW5uZXJUaXRsZSwgdGhpcy5iYW5uZXJTdWJdKTtcbiAgICB0aGlzLmJhbm5lckNvbnRhaW5lci5zZXRTY3JvbGxGYWN0b3IoMCwgMCwgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkVGl0bGVPdmVybGF5KCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMjAwKTtcbiAgICB0aGlzLnRpdGxlQmFja2Ryb3AgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgMTAwLCAxMDAsIDB4MTIwODFmLCAwLjU2KS5zZXRPcmlnaW4oMCk7XG4gICAgdGhpcy50aXRsZUJvYXJkQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuXG4gICAgdGhpcy50aXRsZUhlcm9JY29uID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2hlcm9fYmFzZScpLnNldFNjYWxlKDAuMzIpLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnRpdGxlSGVyb0ljb24sXG4gICAgICBzY2FsZVk6IDAuMjksXG4gICAgICBzY2FsZVg6IDAuMzQsXG4gICAgICBkdXJhdGlvbjogNTIwLFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIHJlcGVhdDogLTEsXG4gICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgIH0pO1xuXG4gICAgdGhpcy50aXRsZU1haW5UZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdTU3MzBcdTc0RENcdTc0MDNcdTU5MjdcdTUzQ0RcdTY0Q0EnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRElTUExBWSxcbiAgICAgICAgZm9udFNpemU6ICc0OHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDU0ZicsXG4gICAgICAgIHN0cm9rZTogJyM0ZTE5MDAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDksXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy50aXRsZVN1YlRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1NTNGMFx1NzA2M1x1NTkxQ1x1NUUwMlx1NzUxRlx1NUI1OFx1NTJENVx1NEY1Q1x1NTkyN1x1NEY1Q1x1NjIzMCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9CT0RZLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmY4MGFiJyxcbiAgICAgICAgc3Ryb2tlOiAnIzFkMDcyNCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLnRpdGxlSGlnaFNjb3JlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnXHU2NzAwXHU5QUQ4XHU3RDAwXHU5MzA0XHVGRjFBMCBcdTUyMDYnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfQk9EWSxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTA4MicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgdGlwQ29weSA9IGlzVG91Y2hEZXZpY2UoKVxuICAgICAgPyAnXHU2NDE2XHU2ODdGXHU3OUZCXHU1MkQ1IFx1MjAyMiBcdTMwMTBcdThGQUVcdTVCNTBcdTMwMTFcdTYyOEFcdTY1NzVcdTRFQkFcdTYyQzlcdThGRDFcdTY2ODhcdTc3MjlcXG5cdTMwMTBcdTdBRjlcdTdDNjRcdTMwMTFcdThGRjRcdTY1Q0JcdTcwNTFcdTgyQjFcdTc1MUZcdTdDODkgXHUyMDIyIFx1MzAxMFx1N0ZGQlx1NkVGRVx1MzAxMVx1OTU4M1x1OTA3Rlx1RkYwMSdcbiAgICAgIDogJ1dBU0QgXHU3OUZCXHU1MkQ1IFx1MjAyMiBcdTUzRjNcdTkzNzUgLyBFIFx1NUMwRlx1OEZBRVx1NUI1MFx1NjJDOVx1NEVCQVx1NjY4OFx1NzcyOVxcblx1NURFNlx1OTM3NSBcdTk1NzdcdTdBRjlcdTdDNjRcdThGRjRcdTY1Q0JcdTcwNTFcdTgyQjFcdTc1MUZcdTdDODkgXHUyMDIyIFx1N0E3QVx1NzY3RFx1OTM3NSBRXHU1RjQ4XHU3RkZCXHU2RUZFJztcbiAgICB0aGlzLnRpdGxlVGlwc1RleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgdGlwQ29weSwge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0JPRFksXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmM2U1ZjUnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIGxpbmVTcGFjaW5nOiA2LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMuc3RhcnRCdG5CZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5zdGFydEJ0blRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1OTU4Qlx1NTlDQlx1NTNDRFx1NjRDQVx1RkYwMScsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9ESVNQTEFZLFxuICAgICAgICBmb250U2l6ZTogJzI2cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgc3Ryb2tlOiAnIzVlMTQwMCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLnN0YXJ0QnRuWm9uZSA9IHRoaXMuYWRkXG4gICAgICAuem9uZSgwLCAwLCAyMzAsIDU4KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KVxuICAgICAgLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5nYW1lLmV2ZW50cy5lbWl0KCd1aTpzdGFydCcpO1xuICAgICAgfSk7XG5cbiAgICB0aGlzLnRpdGxlQ29udGFpbmVyLmFkZChbXG4gICAgICB0aGlzLnRpdGxlQmFja2Ryb3AsXG4gICAgICB0aGlzLnRpdGxlQm9hcmRCZyxcbiAgICAgIHRoaXMudGl0bGVIZXJvSWNvbixcbiAgICAgIHRoaXMudGl0bGVNYWluVGV4dCxcbiAgICAgIHRoaXMudGl0bGVTdWJUZXh0LFxuICAgICAgdGhpcy50aXRsZUhpZ2hTY29yZVRleHQsXG4gICAgICB0aGlzLnRpdGxlVGlwc1RleHQsXG4gICAgICB0aGlzLnN0YXJ0QnRuQmcsXG4gICAgICB0aGlzLnN0YXJ0QnRuVGV4dCxcbiAgICAgIHRoaXMuc3RhcnRCdG5ab25lLFxuICAgIF0pO1xuICAgIHRoaXMudGl0bGVDb250YWluZXIuc2V0U2Nyb2xsRmFjdG9yKDAsIDAsIHRydWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEVuZE92ZXJsYXkoKTogdm9pZCB7XG4gICAgdGhpcy5lbmRDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMjEwKTtcbiAgICB0aGlzLmVuZEJhY2tkcm9wID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIDEwMCwgMTAwLCAweDEyMDgxZiwgMC43Mikuc2V0T3JpZ2luKDApO1xuICAgIHRoaXMuZW5kUGFuZWxCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG5cbiAgICB0aGlzLmVuZFRpdGxlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnXHU1NzMwXHU3NERDXHU3NDAzXHU4OEFCXHU1NDAzXHU2Mzg5XHU0RTg2Li4uJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnMzhweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZjhhODAnLFxuICAgICAgICBzdHJva2U6ICcjM2IwYTBhJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA3LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMuZW5kU3RhdHNUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfQk9EWSxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjhlMScsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgbGluZVNwYWNpbmc6IDgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5yZXRyeUJ0bkJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLnJldHJ5QnRuVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnXHU1MThEXHU2MjMwXHU1OTFDXHU1RTAyXHVGRjAxJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0RJU1BMQVksXG4gICAgICAgIGZvbnRTaXplOiAnMjRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICBzdHJva2U6ICcjNWUxNDAwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMucmV0cnlCdG5ab25lID0gdGhpcy5hZGRcbiAgICAgIC56b25lKDAsIDAsIDIxMCwgNTQpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pXG4gICAgICAub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmdhbWUuZXZlbnRzLmVtaXQoJ3VpOnJlc3RhcnQnKTtcbiAgICAgIH0pO1xuXG4gICAgdGhpcy5lbmRDb250YWluZXIuYWRkKFtcbiAgICAgIHRoaXMuZW5kQmFja2Ryb3AsXG4gICAgICB0aGlzLmVuZFBhbmVsQmcsXG4gICAgICB0aGlzLmVuZFRpdGxlVGV4dCxcbiAgICAgIHRoaXMuZW5kU3RhdHNUZXh0LFxuICAgICAgdGhpcy5yZXRyeUJ0bkJnLFxuICAgICAgdGhpcy5yZXRyeUJ0blRleHQsXG4gICAgICB0aGlzLnJldHJ5QnRuWm9uZSxcbiAgICBdKTtcbiAgICB0aGlzLmVuZENvbnRhaW5lci5zZXRTY3JvbGxGYWN0b3IoMCwgMCwgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkUGF1c2VPdmVybGF5KCk6IHZvaWQge1xuICAgIHRoaXMucGF1c2VDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMjIwKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLnBhdXNlQmFja2Ryb3AgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCAxMDAsIDEwMCwgMHgxMjA4MWYsIDAuNzIpXG4gICAgICAuc2V0T3JpZ2luKDApXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoKTtcbiAgICB0aGlzLnBhdXNlUGFuZWxCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG5cbiAgICB0aGlzLnBhdXNlVGl0bGVUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdTkwNEFcdTYyMzJcdTY2QUJcdTUwNUMnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRElTUExBWSxcbiAgICAgICAgZm9udFNpemU6ICczOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZDU0ZicsXG4gICAgICAgIHN0cm9rZTogJyM0ZTE5MDAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgdGhpcy5wYXVzZVN1YlRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1NjMwOSBFc2MgXHU5Mzc1XHU1M0VGXHU1RkVCXHU5MDFGXHU3RTdDXHU3RThDXHU5MDRBXHU2MjMyJywge1xuICAgICAgICBmb250RmFtaWx5OiBGT05UX0JPRFksXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmM2U1ZjUnLFxuICAgICAgICBzdHJva2U6ICcjMWQwNzI0JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMucGF1c2VSZXN1bWVCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5wYXVzZVJlc3VtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1N0U3Q1x1N0U4QycsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9ESVNQTEFZLFxuICAgICAgICBmb250U2l6ZTogJzIzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmZmZmJyxcbiAgICAgICAgc3Ryb2tlOiAnIzVlMTQwMCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5wYXVzZVJlc3VtZVpvbmUgPSB0aGlzLmFkZFxuICAgICAgLnpvbmUoMCwgMCwgMjIwLCA0OClcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSlcbiAgICAgIC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZ2FtZS5ldmVudHMuZW1pdCgndWk6cmVzdW1lJyk7XG4gICAgICB9KVxuICAgICAgLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHRoaXMucGF1c2VSZXN1bWVUZXh0LnNldFNjYWxlKDEuMDYpKVxuICAgICAgLm9uKCdwb2ludGVyb3V0JywgKCkgPT4gdGhpcy5wYXVzZVJlc3VtZVRleHQuc2V0U2NhbGUoMSkpO1xuXG4gICAgdGhpcy5wYXVzZVJlc3RhcnRCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgdGhpcy5wYXVzZVJlc3RhcnRUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdcdTkxQ0RcdTY1QjBcdTk1OEJcdTU5Q0InLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6IEZPTlRfRElTUExBWSxcbiAgICAgICAgZm9udFNpemU6ICcyM3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgIHN0cm9rZTogJyM0YTA3MjgnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDUsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMucGF1c2VSZXN0YXJ0Wm9uZSA9IHRoaXMuYWRkXG4gICAgICAuem9uZSgwLCAwLCAyMjAsIDQ4KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KVxuICAgICAgLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5nYW1lLmV2ZW50cy5lbWl0KCd1aTpyZXN0YXJ0Jyk7XG4gICAgICB9KVxuICAgICAgLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHRoaXMucGF1c2VSZXN0YXJ0VGV4dC5zZXRTY2FsZSgxLjA2KSlcbiAgICAgIC5vbigncG9pbnRlcm91dCcsICgpID0+IHRoaXMucGF1c2VSZXN0YXJ0VGV4dC5zZXRTY2FsZSgxKSk7XG5cbiAgICB0aGlzLnBhdXNlTWVudUJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLnBhdXNlTWVudVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1x1NTZERVx1NEUzQlx1NzU2Qlx1OTc2MicsIHtcbiAgICAgICAgZm9udEZhbWlseTogRk9OVF9ESVNQTEFZLFxuICAgICAgICBmb250U2l6ZTogJzIzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmOGUxJyxcbiAgICAgICAgc3Ryb2tlOiAnIzFhMGMyNicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy5wYXVzZU1lbnVab25lID0gdGhpcy5hZGRcbiAgICAgIC56b25lKDAsIDAsIDIyMCwgNDgpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pXG4gICAgICAub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmdhbWUuZXZlbnRzLmVtaXQoJ3VpOm1haW5NZW51Jyk7XG4gICAgICB9KVxuICAgICAgLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHRoaXMucGF1c2VNZW51VGV4dC5zZXRTY2FsZSgxLjA2KSlcbiAgICAgIC5vbigncG9pbnRlcm91dCcsICgpID0+IHRoaXMucGF1c2VNZW51VGV4dC5zZXRTY2FsZSgxKSk7XG5cbiAgICB0aGlzLnBhdXNlQ29udGFpbmVyLmFkZChbXG4gICAgICB0aGlzLnBhdXNlQmFja2Ryb3AsXG4gICAgICB0aGlzLnBhdXNlUGFuZWxCZyxcbiAgICAgIHRoaXMucGF1c2VUaXRsZVRleHQsXG4gICAgICB0aGlzLnBhdXNlU3ViVGV4dCxcbiAgICAgIHRoaXMucGF1c2VSZXN1bWVCZyxcbiAgICAgIHRoaXMucGF1c2VSZXN1bWVUZXh0LFxuICAgICAgdGhpcy5wYXVzZVJlc3VtZVpvbmUsXG4gICAgICB0aGlzLnBhdXNlUmVzdGFydEJnLFxuICAgICAgdGhpcy5wYXVzZVJlc3RhcnRUZXh0LFxuICAgICAgdGhpcy5wYXVzZVJlc3RhcnRab25lLFxuICAgICAgdGhpcy5wYXVzZU1lbnVCZyxcbiAgICAgIHRoaXMucGF1c2VNZW51VGV4dCxcbiAgICAgIHRoaXMucGF1c2VNZW51Wm9uZSxcbiAgICBdKTtcbiAgICB0aGlzLnBhdXNlQ29udGFpbmVyLnNldFNjcm9sbEZhY3RvcigwLCAwLCB0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0VUkoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGNvbnN0IGNvbXBhY3QgPSBoIDwgNDgwIHx8IHcgPCA3MDA7XG4gICAgY29uc3QgdG91Y2ggPSBpc1RvdWNoRGV2aWNlKCk7XG5cbiAgICAvLyBTYWZlIHRvcC1sZWZ0IG1hcmdpbiAobGVhdmUgc3BhY2UgZm9yIGhvc3QgbWVudSBvbiBtb2JpbGUpXG4gICAgY29uc3QgbGVmdFNhZmVYID0gdG91Y2ggfHwgY29tcGFjdCA/IDY0IDogMTg7XG4gICAgY29uc3QgdG9wU2FmZVkgPSBjb21wYWN0ID8gMTIgOiAxNjtcblxuICAgIC8vIDEuIEhQIHBhbmVsICh0b3AtbGVmdClcbiAgICBjb25zdCBocFBhbmVsVyA9IDI0ODtcbiAgICBjb25zdCBocFBhbmVsSCA9IDQ0O1xuICAgIHRoaXMuaHBQYW5lbEJnLmNsZWFyKCk7XG4gICAgdGhpcy5ocFBhbmVsQmcuZmlsbFN0eWxlKDB4MWEwYzI2LCAwLjg0KTtcbiAgICB0aGlzLmhwUGFuZWxCZy5maWxsUm91bmRlZFJlY3QobGVmdFNhZmVYLCB0b3BTYWZlWSwgaHBQYW5lbFcsIGhwUGFuZWxILCAxMik7XG4gICAgdGhpcy5ocFBhbmVsQmcubGluZVN0eWxlKDIuNSwgMHhmZmIzMDAsIDAuOTUpO1xuICAgIHRoaXMuaHBQYW5lbEJnLnN0cm9rZVJvdW5kZWRSZWN0KGxlZnRTYWZlWCwgdG9wU2FmZVksIGhwUGFuZWxXLCBocFBhbmVsSCwgMTIpO1xuXG4gICAgdGhpcy5ocExhYmVsLnNldFBvc2l0aW9uKGxlZnRTYWZlWCArIDEyLCB0b3BTYWZlWSArIDEzKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuaHBQaXBzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB0aGlzLmhwUGlwc1tpXS5zZXRQb3NpdGlvbihsZWZ0U2FmZVggKyA3NiArIGkgKiAyMSwgdG9wU2FmZVkgKyAyMik7XG4gICAgfVxuICAgIHRoaXMuY2hpbGlCYWRnZS5zZXRQb3NpdGlvbihsZWZ0U2FmZVggKyA4LCB0b3BTYWZlWSArIGhwUGFuZWxIICsgNik7XG5cbiAgICAvLyAyLiBTY29yZSAmIFdhdmUgcGFuZWwgKHRvcC1yaWdodClcbiAgICBjb25zdCByaWdodFNhZmVYID0gdyAtIDE2O1xuICAgIGNvbnN0IHNjb3JlVyA9IDIyODtcbiAgICBjb25zdCBzY29yZUggPSA1NjtcbiAgICB0aGlzLnNjb3JlUGFuZWxCZy5jbGVhcigpO1xuICAgIHRoaXMuc2NvcmVQYW5lbEJnLmZpbGxTdHlsZSgweDFhMGMyNiwgMC44NCk7XG4gICAgdGhpcy5zY29yZVBhbmVsQmcuZmlsbFJvdW5kZWRSZWN0KHJpZ2h0U2FmZVggLSBzY29yZVcsIHRvcFNhZmVZLCBzY29yZVcsIHNjb3JlSCwgMTIpO1xuICAgIHRoaXMuc2NvcmVQYW5lbEJnLmxpbmVTdHlsZSgyLjUsIDB4ZmY0MDgxLCAwLjk1KTtcbiAgICB0aGlzLnNjb3JlUGFuZWxCZy5zdHJva2VSb3VuZGVkUmVjdChyaWdodFNhZmVYIC0gc2NvcmVXLCB0b3BTYWZlWSwgc2NvcmVXLCBzY29yZUgsIDEyKTtcblxuICAgIHRoaXMuc2NvcmVUZXh0LnNldFBvc2l0aW9uKHJpZ2h0U2FmZVggLSAxMiwgdG9wU2FmZVkgKyA2KTtcbiAgICB0aGlzLndhdmVUZXh0LnNldFBvc2l0aW9uKHJpZ2h0U2FmZVggLSAxMiwgdG9wU2FmZVkgKyAzMik7XG4gICAgdGhpcy5jb21ib1RleHQuc2V0UG9zaXRpb24ocmlnaHRTYWZlWCAtIDEwLCB0b3BTYWZlWSArIHNjb3JlSCArIDYpO1xuXG4gICAgLy8gTXV0ZSBidXR0b24gdG8gdGhlIGxlZnQgb2Ygc2NvcmUgcGFuZWxcbiAgICBjb25zdCBtdXRlWCA9IHJpZ2h0U2FmZVggLSBzY29yZVcgLSA0NDtcbiAgICBjb25zdCBtdXRlWSA9IHRvcFNhZmVZICsgMjI7XG4gICAgdGhpcy5tdXRlQnRuQmcuY2xlYXIoKTtcbiAgICB0aGlzLm11dGVCdG5CZy5maWxsU3R5bGUoMHgyODEzM2IsIDAuODgpO1xuICAgIHRoaXMubXV0ZUJ0bkJnLmZpbGxSb3VuZGVkUmVjdChtdXRlWCAtIDM0LCBtdXRlWSAtIDE4LCA2OCwgMzYsIDEwKTtcbiAgICB0aGlzLm11dGVCdG5CZy5saW5lU3R5bGUoMiwgMHgwMGU1ZmYsIDAuOSk7XG4gICAgdGhpcy5tdXRlQnRuQmcuc3Ryb2tlUm91bmRlZFJlY3QobXV0ZVggLSAzNCwgbXV0ZVkgLSAxOCwgNjgsIDM2LCAxMCk7XG4gICAgdGhpcy5tdXRlQnRuVGV4dC5zZXRQb3NpdGlvbihtdXRlWCwgbXV0ZVkpO1xuICAgIHRoaXMubXV0ZUhpdFpvbmUuc2V0UG9zaXRpb24obXV0ZVgsIG11dGVZKTtcblxuICAgIC8vIDMuIEJvdHRvbSBjb250cm9scyBoaW50IChkZXNrdG9wIG9ubHksIGhpZGRlbiBvbiBjb2Fyc2UgdG91Y2ggZGV2aWNlcylcbiAgICBjb25zdCBzaG93SGludCA9ICF0b3VjaCAmJiAhY29tcGFjdDtcbiAgICB0aGlzLmNvbnRyb2xzSGludEJnLnNldFZpc2libGUoc2hvd0hpbnQpO1xuICAgIHRoaXMuY29udHJvbHNIaW50VGV4dC5zZXRWaXNpYmxlKHNob3dIaW50KTtcbiAgICBpZiAoc2hvd0hpbnQpIHtcbiAgICAgIGNvbnN0IGhpbnRXID0gTWF0aC5taW4odyAtIDQwLCA2NjApO1xuICAgICAgY29uc3QgaGludEggPSAzMjtcbiAgICAgIGNvbnN0IGhpbnRZID0gaCAtIDI4O1xuICAgICAgdGhpcy5jb250cm9sc0hpbnRCZy5jbGVhcigpO1xuICAgICAgdGhpcy5jb250cm9sc0hpbnRCZy5maWxsU3R5bGUoMHgxNDA5MWYsIDAuNzgpO1xuICAgICAgdGhpcy5jb250cm9sc0hpbnRCZy5maWxsUm91bmRlZFJlY3QodyAvIDIgLSBoaW50VyAvIDIsIGhpbnRZIC0gaGludEggLyAyLCBoaW50VywgaGludEgsIDEwKTtcbiAgICAgIHRoaXMuY29udHJvbHNIaW50QmcubGluZVN0eWxlKDEuNSwgMHhmZmQ1NGYsIDAuNTUpO1xuICAgICAgdGhpcy5jb250cm9sc0hpbnRCZy5zdHJva2VSb3VuZGVkUmVjdCh3IC8gMiAtIGhpbnRXIC8gMiwgaGludFkgLSBoaW50SCAvIDIsIGhpbnRXLCBoaW50SCwgMTApO1xuICAgICAgdGhpcy5jb250cm9sc0hpbnRUZXh0LnNldFBvc2l0aW9uKHcgLyAyLCBoaW50WSk7XG4gICAgfVxuXG4gICAgLy8gM2IuIE9wZW5pbmcgV2F2ZSAxIGJyYWlkLXB1bGwgcHJhY3RpY2UgcHJvbXB0IChhYm92ZSBkZXNrdG9wIGNvbnRyb2xzIGhpbnQsIG9yIGJvdHRvbS1jZW50ZXIgb24gbW9iaWxlKVxuICAgIGNvbnN0IHByYWN0aWNlWSA9IHNob3dIaW50ID8gaCAtIDc2IDogaCAtIDM4O1xuICAgIHRoaXMucHJhY3RpY2VDb250YWluZXIuc2V0UG9zaXRpb24odyAvIDIsIHByYWN0aWNlWSk7XG4gICAgdGhpcy5wcmFjdGljZVRleHQuc2V0Rm9udFNpemUoY29tcGFjdCA/ICcxNHB4JyA6ICcxNnB4Jyk7XG4gICAgdGhpcy5kcmF3UHJhY3RpY2VQaWxsKHRoaXMucHJhY3RpY2VTdGF0ZSA9PT0gJ2NlbGVicmF0aW5nJyk7XG5cbiAgICAvLyA0LiBXYXZlIGJhbm5lciAodXBwZXIgY2VudGVyLCBiZWxvdyB0b3AgSFVEKVxuICAgIHRoaXMuYmFubmVyQ29udGFpbmVyLnNldFBvc2l0aW9uKHcgLyAyLCBjb21wYWN0ID8gMTEyIDogMTE0KTtcbiAgICB0aGlzLmJhbm5lckJnLmNsZWFyKCk7XG4gICAgdGhpcy5iYW5uZXJCZy5maWxsU3R5bGUoMHgxZjBiMmUsIDAuOSk7XG4gICAgdGhpcy5iYW5uZXJCZy5maWxsUm91bmRlZFJlY3QoLTIxMCwgLTM0LCA0MjAsIDcyLCAxNik7XG4gICAgdGhpcy5iYW5uZXJCZy5saW5lU3R5bGUoMywgMHhmZmIzMDAsIDEpO1xuICAgIHRoaXMuYmFubmVyQmcuc3Ryb2tlUm91bmRlZFJlY3QoLTIxMCwgLTM0LCA0MjAsIDcyLCAxNik7XG5cbiAgICAvLyA1LiBUaXRsZSBvdmVybGF5XG4gICAgdGhpcy50aXRsZUJhY2tkcm9wLnNldFNpemUodywgaCk7XG4gICAgY29uc3QgYm9hcmRXID0gTWF0aC5taW4odyAtIDM2LCA1NjApO1xuICAgIGNvbnN0IGJvYXJkSCA9IGNvbXBhY3QgPyBNYXRoLm1pbihoIC0gMjQsIDMyNikgOiAzOTU7XG4gICAgY29uc3QgYnggPSB3IC8gMiAtIGJvYXJkVyAvIDI7XG4gICAgY29uc3QgYnkgPSBoIC8gMiAtIGJvYXJkSCAvIDI7XG5cbiAgICB0aGlzLnRpdGxlQm9hcmRCZy5jbGVhcigpO1xuICAgIHRoaXMudGl0bGVCb2FyZEJnLmZpbGxTdHlsZSgweDFkMGIyYiwgMC45Mik7XG4gICAgdGhpcy50aXRsZUJvYXJkQmcuZmlsbFJvdW5kZWRSZWN0KGJ4LCBieSwgYm9hcmRXLCBib2FyZEgsIDIyKTtcbiAgICB0aGlzLnRpdGxlQm9hcmRCZy5saW5lU3R5bGUoNCwgMHhmZmIzMDAsIDEpO1xuICAgIHRoaXMudGl0bGVCb2FyZEJnLnN0cm9rZVJvdW5kZWRSZWN0KGJ4LCBieSwgYm9hcmRXLCBib2FyZEgsIDIyKTtcbiAgICB0aGlzLnRpdGxlQm9hcmRCZy5saW5lU3R5bGUoMiwgMHhmZjQwODEsIDAuODUpO1xuICAgIHRoaXMudGl0bGVCb2FyZEJnLnN0cm9rZVJvdW5kZWRSZWN0KGJ4ICsgOCwgYnkgKyA4LCBib2FyZFcgLSAxNiwgYm9hcmRIIC0gMTYsIDE2KTtcblxuICAgIGlmIChjb21wYWN0KSB7XG4gICAgICB0aGlzLnRpdGxlSGVyb0ljb24uc2V0UG9zaXRpb24oYnggKyA2MiwgYnkgKyA2NCkuc2V0U2NhbGUoMC4yNCk7XG4gICAgICB0aGlzLnRpdGxlTWFpblRleHQuc2V0Rm9udFNpemUoJzM0cHgnKS5zZXRQb3NpdGlvbih3IC8gMiArIDI0LCBieSArIDU2KTtcbiAgICAgIHRoaXMudGl0bGVTdWJUZXh0LnNldEZvbnRTaXplKCcxNXB4Jykuc2V0UG9zaXRpb24odyAvIDIgKyAyNCwgYnkgKyA5NCk7XG4gICAgICB0aGlzLnRpdGxlSGlnaFNjb3JlVGV4dC5zZXRQb3NpdGlvbih3IC8gMiwgYnkgKyAxMzApO1xuICAgICAgdGhpcy50aXRsZVRpcHNUZXh0LnNldFBvc2l0aW9uKHcgLyAyLCBieSArIDE3OCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVIZXJvSWNvbi5zZXRQb3NpdGlvbih3IC8gMiwgYnkgKyA1OCkuc2V0U2NhbGUoMC4zMik7XG4gICAgICB0aGlzLnRpdGxlTWFpblRleHQuc2V0Rm9udFNpemUoJzQ4cHgnKS5zZXRQb3NpdGlvbih3IC8gMiwgYnkgKyAxMzIpO1xuICAgICAgdGhpcy50aXRsZVN1YlRleHQuc2V0Rm9udFNpemUoJzE4cHgnKS5zZXRQb3NpdGlvbih3IC8gMiwgYnkgKyAxNzgpO1xuICAgICAgdGhpcy50aXRsZUhpZ2hTY29yZVRleHQuc2V0UG9zaXRpb24odyAvIDIsIGJ5ICsgMjEwKTtcbiAgICAgIHRoaXMudGl0bGVUaXBzVGV4dC5zZXRQb3NpdGlvbih3IC8gMiwgYnkgKyAyNTgpO1xuICAgIH1cblxuICAgIGNvbnN0IHN0YXJ0QnRuWSA9IGJ5ICsgYm9hcmRIIC0gKGNvbXBhY3QgPyA0NiA6IDU2KTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcuY2xlYXIoKTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcuZmlsbFN0eWxlKDB4ZmY2ZDAwLCAxKTtcbiAgICB0aGlzLnN0YXJ0QnRuQmcuZmlsbFJvdW5kZWRSZWN0KHcgLyAyIC0gMTE1LCBzdGFydEJ0blkgLSAyOCwgMjMwLCA1NiwgMTYpO1xuICAgIHRoaXMuc3RhcnRCdG5CZy5saW5lU3R5bGUoMywgMHhmZmUwODIsIDEpO1xuICAgIHRoaXMuc3RhcnRCdG5CZy5zdHJva2VSb3VuZGVkUmVjdCh3IC8gMiAtIDExNSwgc3RhcnRCdG5ZIC0gMjgsIDIzMCwgNTYsIDE2KTtcbiAgICB0aGlzLnN0YXJ0QnRuVGV4dC5zZXRQb3NpdGlvbih3IC8gMiwgc3RhcnRCdG5ZKTtcbiAgICB0aGlzLnN0YXJ0QnRuWm9uZS5zZXRQb3NpdGlvbih3IC8gMiwgc3RhcnRCdG5ZKTtcblxuICAgIC8vIDYuIEVuZCBvdmVybGF5XG4gICAgdGhpcy5lbmRCYWNrZHJvcC5zZXRTaXplKHcsIGgpO1xuICAgIGNvbnN0IGVuZFcgPSBNYXRoLm1pbih3IC0gMzYsIDQ2MCk7XG4gICAgY29uc3QgZW5kSCA9IGNvbXBhY3QgPyBNYXRoLm1pbihoIC0gMjgsIDI3MCkgOiAyOTA7XG4gICAgY29uc3QgZXggPSB3IC8gMiAtIGVuZFcgLyAyO1xuICAgIGNvbnN0IGV5ID0gaCAvIDIgLSBlbmRIIC8gMjtcblxuICAgIHRoaXMuZW5kUGFuZWxCZy5jbGVhcigpO1xuICAgIHRoaXMuZW5kUGFuZWxCZy5maWxsU3R5bGUoMHgxZDBiMmIsIDAuOTQpO1xuICAgIHRoaXMuZW5kUGFuZWxCZy5maWxsUm91bmRlZFJlY3QoZXgsIGV5LCBlbmRXLCBlbmRILCAyMCk7XG4gICAgdGhpcy5lbmRQYW5lbEJnLmxpbmVTdHlsZSg0LCAweGZmNDA4MSwgMSk7XG4gICAgdGhpcy5lbmRQYW5lbEJnLnN0cm9rZVJvdW5kZWRSZWN0KGV4LCBleSwgZW5kVywgZW5kSCwgMjApO1xuXG4gICAgdGhpcy5lbmRUaXRsZVRleHRcbiAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzMwcHgnIDogJzM4cHgnKVxuICAgICAgLnNldFBvc2l0aW9uKHcgLyAyLCBleSArIDU2KTtcbiAgICB0aGlzLmVuZFN0YXRzVGV4dC5zZXRQb3NpdGlvbih3IC8gMiwgZXkgKyAoY29tcGFjdCA/IDEzMiA6IDE0NCkpO1xuXG4gICAgY29uc3QgcmV0cnlZID0gZXkgKyBlbmRIIC0gNDg7XG4gICAgdGhpcy5yZXRyeUJ0bkJnLmNsZWFyKCk7XG4gICAgdGhpcy5yZXRyeUJ0bkJnLmZpbGxTdHlsZSgweGZmNmQwMCwgMSk7XG4gICAgdGhpcy5yZXRyeUJ0bkJnLmZpbGxSb3VuZGVkUmVjdCh3IC8gMiAtIDEwNSwgcmV0cnlZIC0gMjYsIDIxMCwgNTIsIDE0KTtcbiAgICB0aGlzLnJldHJ5QnRuQmcubGluZVN0eWxlKDMsIDB4ZmZlMDgyLCAxKTtcbiAgICB0aGlzLnJldHJ5QnRuQmcuc3Ryb2tlUm91bmRlZFJlY3QodyAvIDIgLSAxMDUsIHJldHJ5WSAtIDI2LCAyMTAsIDUyLCAxNCk7XG4gICAgdGhpcy5yZXRyeUJ0blRleHQuc2V0UG9zaXRpb24odyAvIDIsIHJldHJ5WSk7XG4gICAgdGhpcy5yZXRyeUJ0blpvbmUuc2V0UG9zaXRpb24odyAvIDIsIHJldHJ5WSk7XG5cbiAgICAvLyA3LiBQYXVzZSBvdmVybGF5IChFc2MpXG4gICAgdGhpcy5wYXVzZUJhY2tkcm9wLnNldFNpemUodywgaCk7XG4gICAgY29uc3QgcGF1c2VXID0gTWF0aC5taW4odyAtIDQwLCAzNjApO1xuICAgIGNvbnN0IHBhdXNlSCA9IGNvbXBhY3QgPyBNYXRoLm1pbihoIC0gMjQsIDMwMCkgOiAzNDA7XG4gICAgY29uc3QgcHggPSB3IC8gMiAtIHBhdXNlVyAvIDI7XG4gICAgY29uc3QgcHkgPSBoIC8gMiAtIHBhdXNlSCAvIDI7XG5cbiAgICB0aGlzLnBhdXNlUGFuZWxCZy5jbGVhcigpO1xuICAgIHRoaXMucGF1c2VQYW5lbEJnLmZpbGxTdHlsZSgweDFkMGIyYiwgMC45NSk7XG4gICAgdGhpcy5wYXVzZVBhbmVsQmcuZmlsbFJvdW5kZWRSZWN0KHB4LCBweSwgcGF1c2VXLCBwYXVzZUgsIDIyKTtcbiAgICB0aGlzLnBhdXNlUGFuZWxCZy5saW5lU3R5bGUoNCwgMHhmZmIzMDAsIDEpO1xuICAgIHRoaXMucGF1c2VQYW5lbEJnLnN0cm9rZVJvdW5kZWRSZWN0KHB4LCBweSwgcGF1c2VXLCBwYXVzZUgsIDIyKTtcbiAgICB0aGlzLnBhdXNlUGFuZWxCZy5saW5lU3R5bGUoMiwgMHhmZjQwODEsIDAuODUpO1xuICAgIHRoaXMucGF1c2VQYW5lbEJnLnN0cm9rZVJvdW5kZWRSZWN0KHB4ICsgOCwgcHkgKyA4LCBwYXVzZVcgLSAxNiwgcGF1c2VIIC0gMTYsIDE2KTtcblxuICAgIHRoaXMucGF1c2VUaXRsZVRleHRcbiAgICAgIC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzMwcHgnIDogJzM2cHgnKVxuICAgICAgLnNldFBvc2l0aW9uKHcgLyAyLCBweSArIChjb21wYWN0ID8gNDIgOiA1MCkpO1xuICAgIHRoaXMucGF1c2VTdWJUZXh0LnNldFBvc2l0aW9uKHcgLyAyLCBweSArIChjb21wYWN0ID8gNzQgOiA4OCkpO1xuXG4gICAgY29uc3QgYnRuVyA9IE1hdGgubWluKHBhdXNlVyAtIDYwLCAyMjgpO1xuICAgIGNvbnN0IGJ0bkggPSBjb21wYWN0ID8gNDQgOiA0ODtcbiAgICBjb25zdCBidG5HYXAgPSBjb21wYWN0ID8gMTIgOiAxNjtcbiAgICBjb25zdCBmaXJzdEJ0blkgPSBweSArIChjb21wYWN0ID8gMTI0IDogMTQ0KTtcblxuICAgIGNvbnN0IGRyYXdQYXVzZUJ0biA9IChcbiAgICAgIGJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgICB0eHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0LFxuICAgICAgem9uZTogUGhhc2VyLkdhbWVPYmplY3RzLlpvbmUsXG4gICAgICBjeTogbnVtYmVyLFxuICAgICAgZmlsbENvbG9yOiBudW1iZXIsXG4gICAgICBib3JkZXJDb2xvcjogbnVtYmVyXG4gICAgKSA9PiB7XG4gICAgICBiZy5jbGVhcigpO1xuICAgICAgYmcuZmlsbFN0eWxlKGZpbGxDb2xvciwgMSk7XG4gICAgICBiZy5maWxsUm91bmRlZFJlY3QodyAvIDIgLSBidG5XIC8gMiwgY3kgLSBidG5IIC8gMiwgYnRuVywgYnRuSCwgMTQpO1xuICAgICAgYmcubGluZVN0eWxlKDMsIGJvcmRlckNvbG9yLCAxKTtcbiAgICAgIGJnLnN0cm9rZVJvdW5kZWRSZWN0KHcgLyAyIC0gYnRuVyAvIDIsIGN5IC0gYnRuSCAvIDIsIGJ0blcsIGJ0bkgsIDE0KTtcbiAgICAgIHR4dC5zZXRGb250U2l6ZShjb21wYWN0ID8gJzIwcHgnIDogJzIzcHgnKS5zZXRQb3NpdGlvbih3IC8gMiwgY3kpO1xuICAgICAgem9uZS5zZXRTaXplKGJ0blcsIGJ0bkgpLnNldFBvc2l0aW9uKHcgLyAyLCBjeSk7XG4gICAgfTtcblxuICAgIGRyYXdQYXVzZUJ0bih0aGlzLnBhdXNlUmVzdW1lQmcsIHRoaXMucGF1c2VSZXN1bWVUZXh0LCB0aGlzLnBhdXNlUmVzdW1lWm9uZSwgZmlyc3RCdG5ZLCAweGZmNmQwMCwgMHhmZmUwODIpO1xuICAgIGRyYXdQYXVzZUJ0bihcbiAgICAgIHRoaXMucGF1c2VSZXN0YXJ0QmcsXG4gICAgICB0aGlzLnBhdXNlUmVzdGFydFRleHQsXG4gICAgICB0aGlzLnBhdXNlUmVzdGFydFpvbmUsXG4gICAgICBmaXJzdEJ0blkgKyBidG5IICsgYnRuR2FwLFxuICAgICAgMHhjMjE4NWIsXG4gICAgICAweGZmODBhYlxuICAgICk7XG4gICAgZHJhd1BhdXNlQnRuKFxuICAgICAgdGhpcy5wYXVzZU1lbnVCZyxcbiAgICAgIHRoaXMucGF1c2VNZW51VGV4dCxcbiAgICAgIHRoaXMucGF1c2VNZW51Wm9uZSxcbiAgICAgIGZpcnN0QnRuWSArIChidG5IICsgYnRuR2FwKSAqIDIsXG4gICAgICAweDM5MjA1NCxcbiAgICAgIDB4MDBlNWZmXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgb25IdWRTdGF0ZShwYXlsb2FkOiBIdWRQYXlsb2FkKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50U3RhdGUgPSBwYXlsb2FkO1xuXG4gICAgLy8gVXBkYXRlIEhQIHBpcHNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuaHBQaXBzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBmaWxsZWQgPSBpIDwgcGF5bG9hZC5ocDtcbiAgICAgIHRoaXMuaHBQaXBzW2ldLnNldEZpbGxTdHlsZShmaWxsZWQgPyAweGZmYjMwMCA6IDB4M2EyNDNkLCBmaWxsZWQgPyAxIDogMC43KTtcbiAgICB9XG5cbiAgICB0aGlzLmNoaWxpQmFkZ2Uuc2V0VGV4dChcbiAgICAgIHBheWxvYWQuY2hpbGlCb29zdFJlbWFpbmluZyA+IDAgPyBgXHVEODNEXHVERDI1IFx1OEZBM1x1OTFBQ1x1NzIwNlx1ODg1RCAke3BheWxvYWQuY2hpbGlCb29zdFJlbWFpbmluZ31zYCA6ICcnXG4gICAgKTtcblxuICAgIHRoaXMuc2NvcmVUZXh0LnNldFRleHQoYFx1NTIwNlx1NjU3OCAke3BheWxvYWQuc2NvcmV9YCk7XG4gICAgdGhpcy53YXZlVGV4dC5zZXRUZXh0KGBcdTdCMkMgJHtwYXlsb2FkLndhdmV9LyR7cGF5bG9hZC5tYXhXYXZlc30gXHU2Q0UyICBcdTUyNjlcdTk5MTggJHtwYXlsb2FkLmVuZW1pZXNSZW1haW5pbmd9YCk7XG4gICAgdGhpcy5jb21ib1RleHQuc2V0VGV4dChwYXlsb2FkLmNvbWJvID49IDIgPyBgJHtwYXlsb2FkLmNvbWJvfSBcdTkwMjNcdTY0Q0FcdUZGMDFgIDogJycpO1xuICAgIHRoaXMubXV0ZUJ0blRleHQuc2V0VGV4dChwYXlsb2FkLm11dGVkID8gJ1x1OTdGM1x1NjU0OCBcdTk1REMnIDogJ1x1OTdGM1x1NjU0OCBcdTk1OEInKTtcbiAgICB0aGlzLnRpdGxlSGlnaFNjb3JlVGV4dC5zZXRUZXh0KGBcdTY3MDBcdTlBRDhcdTdEMDBcdTkzMDRcdUZGMUEke3BheWxvYWQuaGlnaFNjb3JlfSBcdTUyMDZgKTtcblxuICAgIGlmIChwYXlsb2FkLnNjcmVlbiA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICB0aGlzLmVuZFRpdGxlVGV4dC5zZXRUZXh0KCdcdTU5MUNcdTVFMDJcdTk3MzhcdTRFM0JcdTU3MzBcdTc0RENcdTc0MDNcdUZGMDEnKS5zZXRDb2xvcignI2ZmZDU0ZicpO1xuICAgIH0gZWxzZSBpZiAocGF5bG9hZC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMuZW5kVGl0bGVUZXh0LnNldFRleHQoJ1x1NTczMFx1NzREQ1x1NzQwM1x1ODhBQlx1NTQwM1x1NjM4OVx1NEU4Ni4uLicpLnNldENvbG9yKCcjZmY4YTgwJyk7XG4gICAgfVxuICAgIHRoaXMuZW5kU3RhdHNUZXh0LnNldFRleHQoXG4gICAgICBgXHU2NzAwXHU3RDQyXHU1MjA2XHU2NTc4XHVGRjFBJHtwYXlsb2FkLnNjb3JlfVxcblx1NjcwMFx1OUFEOFx1N0QwMFx1OTMwNFx1RkYxQSR7cGF5bG9hZC5oaWdoU2NvcmV9XFxuXHU2MzExXHU2MjMwXHU5MDMyXHU1RUE2XHVGRjFBXHU3QjJDICR7cGF5bG9hZC53YXZlfSAvICR7cGF5bG9hZC5tYXhXYXZlc30gXHU2Q0UyYFxuICAgICk7XG5cbiAgICB0aGlzLnJlZnJlc2hWaXNpYmlsaXR5KCk7XG4gICAgdGhpcy5zeW5jUHJhY3RpY2VQcm9tcHQocGF5bG9hZCk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hWaXNpYmlsaXR5KCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLmN1cnJlbnRTdGF0ZS5zY3JlZW47XG4gICAgdGhpcy50aXRsZUNvbnRhaW5lci5zZXRWaXNpYmxlKHMgPT09ICd0aXRsZScpO1xuICAgIHRoaXMuaHVkQ29udGFpbmVyLnNldFZpc2libGUocyA9PT0gJ3BsYXlpbmcnIHx8IHMgPT09ICdwYXVzZWQnKTtcbiAgICB0aGlzLnBhdXNlQ29udGFpbmVyLnNldFZpc2libGUocyA9PT0gJ3BhdXNlZCcpO1xuICAgIHRoaXMuZW5kQ29udGFpbmVyLnNldFZpc2libGUocyA9PT0gJ2dhbWVvdmVyJyB8fCBzID09PSAndmljdG9yeScpO1xuICAgIGlmIChzICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuaGlkZVByYWN0aWNlUHJvbXB0SW1tZWRpYXRlKCk7XG4gICAgfVxuICAgIGlmIChzICE9PSAncGxheWluZycgJiYgcyAhPT0gJ3BhdXNlZCcpIHtcbiAgICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLmJhbm5lckNvbnRhaW5lcik7XG4gICAgICB0aGlzLmJhbm5lckNvbnRhaW5lci5zZXRBbHBoYSgwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNQcmFjdGljZVByb21wdChwYXlsb2FkOiBIdWRQYXlsb2FkKTogdm9pZCB7XG4gICAgaWYgKHBheWxvYWQuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuaGlkZVByYWN0aWNlUHJvbXB0SW1tZWRpYXRlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHBheWxvYWQud2F2ZSA9PT0gMSAmJiAhcGF5bG9hZC5icmFpZFByYWN0aWNlRG9uZSkge1xuICAgICAgaWYgKHRoaXMucHJhY3RpY2VTdGF0ZSAhPT0gJ2FjdGl2ZScpIHtcbiAgICAgICAgdGhpcy5wcmFjdGljZVN0YXRlID0gJ2FjdGl2ZSc7XG4gICAgICAgIGlmICh0aGlzLnByYWN0aWNlSGlkZVRpbWVyKSB7XG4gICAgICAgICAgdGhpcy5wcmFjdGljZUhpZGVUaW1lci5yZW1vdmUoZmFsc2UpO1xuICAgICAgICAgIHRoaXMucHJhY3RpY2VIaWRlVGltZXIgPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy50d2VlbnMua2lsbFR3ZWVuc09mKHRoaXMucHJhY3RpY2VDb250YWluZXIpO1xuICAgICAgICBjb25zdCBwcm9tcHRDb3B5ID0gaXNUb3VjaERldmljZSgpXG4gICAgICAgICAgPyAnXHVEODNDXHVERjgwIFx1N0RGNFx1N0ZEMlx1RkYxQVx1NjMwOVx1MzAxMFx1OEZBRVx1NUI1MFx1MzAxMVx1NjI4QVx1NjU3NVx1NEVCQVx1NjJDOVx1OTA0RVx1NEY4Nlx1RkYwMSdcbiAgICAgICAgICA6ICdcdUQ4M0NcdURGODAgXHU3REY0XHU3RkQyXHVGRjFBXHU3NTI4XHU1M0YzXHU5Mzc1XHU2MjE2IEUgXHU0RjM4XHU1MUZBXHU1QzBGXHU4RkFFXHU1QjUwXHU2MjhBXHU2NTc1XHU0RUJBXHU2MkM5XHU5MDRFXHU0Rjg2XHVGRjAxJztcbiAgICAgICAgdGhpcy5wcmFjdGljZVRleHQuc2V0VGV4dChwcm9tcHRDb3B5KS5zZXRDb2xvcignI2ZmZjhlMScpO1xuICAgICAgICB0aGlzLmRyYXdQcmFjdGljZVBpbGwoZmFsc2UpO1xuICAgICAgICB0aGlzLnByYWN0aWNlQ29udGFpbmVyLnNldFZpc2libGUodHJ1ZSkuc2V0QWxwaGEoMCkuc2V0U2NhbGUoMC45Mik7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogdGhpcy5wcmFjdGljZUNvbnRhaW5lcixcbiAgICAgICAgICBhbHBoYTogMSxcbiAgICAgICAgICBzY2FsZTogMSxcbiAgICAgICAgICBkdXJhdGlvbjogMjYwLFxuICAgICAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICAgIGlmICh0aGlzLnByYWN0aWNlU3RhdGUgIT09ICdhY3RpdmUnKSByZXR1cm47XG4gICAgICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgICAgICB0YXJnZXRzOiB0aGlzLnByYWN0aWNlQ29udGFpbmVyLFxuICAgICAgICAgICAgICBzY2FsZTogMS4wMyxcbiAgICAgICAgICAgICAgZHVyYXRpb246IDcyMCxcbiAgICAgICAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgICAgICAgICAgcmVwZWF0OiAtMSxcbiAgICAgICAgICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAocGF5bG9hZC53YXZlID4gMSAmJiB0aGlzLnByYWN0aWNlU3RhdGUgPT09ICdhY3RpdmUnKSB7XG4gICAgICB0aGlzLmhpZGVQcmFjdGljZVByb21wdEltbWVkaWF0ZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25QcmFjdGljZUNvbXBsZXRlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmN1cnJlbnRTdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMucHJhY3RpY2VTdGF0ZSA9ICdjZWxlYnJhdGluZyc7XG4gICAgaWYgKHRoaXMucHJhY3RpY2VIaWRlVGltZXIpIHtcbiAgICAgIHRoaXMucHJhY3RpY2VIaWRlVGltZXIucmVtb3ZlKGZhbHNlKTtcbiAgICAgIHRoaXMucHJhY3RpY2VIaWRlVGltZXIgPSB1bmRlZmluZWQ7XG4gICAgfVxuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLnByYWN0aWNlQ29udGFpbmVyKTtcblxuICAgIGNvbnN0IGNlbGVicmF0ZUNvcHkgPSBpc1RvdWNoRGV2aWNlKClcbiAgICAgID8gJ1x1MjcyOCBcdTU5MkFcdTY4RDJcdTRFODZcdUZGMDFcdTY1NzVcdTRFQkFcdTY2ODhcdTc3MjlcdTRFMkRcdUZGMENcdTVGRUJcdTYzMDlcdTMwMTBcdTdBRjlcdTdDNjRcdTMwMTFcdTkwMjNcdTY0Q0FcdUZGMDEnXG4gICAgICA6ICdcdTI3MjggXHU1OTJBXHU2OEQyXHU0RTg2XHVGRjAxXHU2NTc1XHU0RUJBXHU2Njg4XHU3NzI5XHU0RTJEXHVGRjBDXHU1RkVCXHU2MzA5XHU1REU2XHU5Mzc1XHU5MDIzXHU2NENBXHVGRjAxJztcbiAgICB0aGlzLnByYWN0aWNlVGV4dC5zZXRUZXh0KGNlbGVicmF0ZUNvcHkpLnNldENvbG9yKCcjYjlmNmNhJyk7XG4gICAgdGhpcy5kcmF3UHJhY3RpY2VQaWxsKHRydWUpO1xuXG4gICAgdGhpcy5wcmFjdGljZUNvbnRhaW5lci5zZXRWaXNpYmxlKHRydWUpLnNldEFscGhhKDEpLnNldFNjYWxlKDAuODgpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnByYWN0aWNlQ29udGFpbmVyLFxuICAgICAgc2NhbGU6IDEuMDYsXG4gICAgICBkdXJhdGlvbjogMjAwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnByYWN0aWNlQ29udGFpbmVyLnNldFNjYWxlKDEpO1xuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMucHJhY3RpY2VIaWRlVGltZXIgPSB0aGlzLnRpbWUuZGVsYXllZENhbGwoMjMwMCwgKCkgPT4ge1xuICAgICAgdGhpcy5wcmFjdGljZUhpZGVUaW1lciA9IHVuZGVmaW5lZDtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHRoaXMucHJhY3RpY2VDb250YWluZXIsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBzY2FsZTogMC45NCxcbiAgICAgICAgZHVyYXRpb246IDMyMCxcbiAgICAgICAgZWFzZTogJ1F1YWQuZWFzZUluJyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLnByYWN0aWNlU3RhdGUgPT09ICdjZWxlYnJhdGluZycpIHtcbiAgICAgICAgICAgIHRoaXMucHJhY3RpY2VTdGF0ZSA9ICdoaWRkZW4nO1xuICAgICAgICAgICAgdGhpcy5wcmFjdGljZUNvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgaGlkZVByYWN0aWNlUHJvbXB0SW1tZWRpYXRlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnByYWN0aWNlSGlkZVRpbWVyKSB7XG4gICAgICB0aGlzLnByYWN0aWNlSGlkZVRpbWVyLnJlbW92ZShmYWxzZSk7XG4gICAgICB0aGlzLnByYWN0aWNlSGlkZVRpbWVyID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5wcmFjdGljZUNvbnRhaW5lcik7XG4gICAgdGhpcy5wcmFjdGljZVN0YXRlID0gJ2hpZGRlbic7XG4gICAgdGhpcy5wcmFjdGljZUNvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKS5zZXRBbHBoYSgwKS5zZXRTY2FsZSgxKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1dhdmVCYW5uZXIoZGF0YTogeyB0aXRsZTogc3RyaW5nOyBzdWJ0aXRsZTogc3RyaW5nIH0pOiB2b2lkIHtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5iYW5uZXJDb250YWluZXIpO1xuICAgIHRoaXMuYmFubmVyVGl0bGUuc2V0VGV4dChkYXRhLnRpdGxlKTtcbiAgICB0aGlzLmJhbm5lclN1Yi5zZXRUZXh0KGRhdGEuc3VidGl0bGUpO1xuICAgIHRoaXMuYmFubmVyQ29udGFpbmVyLnNldEFscGhhKDApLnNldFNjYWxlKDAuODgpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuYmFubmVyQ29udGFpbmVyLFxuICAgICAgYWxwaGE6IDEsXG4gICAgICBzY2FsZTogMSxcbiAgICAgIGR1cmF0aW9uOiAyNDAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiB0aGlzLmJhbm5lckNvbnRhaW5lcixcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBkZWxheTogMTkwMCxcbiAgICAgICAgICBkdXJhdGlvbjogMzgwLFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDQW5CLHNCQUFtQjtBQUVaLE1BQU0sWUFBTixjQUF3QixjQUFBQyxRQUFPLE1BQU07QUFBQSxJQUMxQyxjQUFjO0FBQ1osWUFBTSxFQUFFLEtBQUssWUFBWSxDQUFDO0FBQUEsSUFDNUI7QUFBQSxJQUVPLFVBQWdCO0FBRXJCLFdBQUssS0FBSyxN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QUEsUUFDM0IsRUFBRSxNQUFNLFFBQVEsT0FBTyxFQUFFO0FBQUEsUUFDekIsRUFBRSxNQUFNLFFBQVEsT0FBTyxFQUFFO0FBQUEsTUFDM0I7QUFBQSxNQUNBLGlCQUFpQjtBQUFBLElBQ25CO0FBQUEsSUFDQTtBQUFBLE1BQ0UsT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLFVBQVUsT0FBTyxFQUFFO0FBQUEsUUFDM0IsRUFBRSxNQUFNLFFBQVEsT0FBTyxFQUFFO0FBQUEsUUFDekIsRUFBRSxNQUFNLFFBQVEsT0FBTyxFQUFFO0FBQUEsUUFDekIsRUFBRSxNQUFNLFdBQVcsT0FBTyxFQUFFO0FBQUEsTUFDOUI7QUFBQSxNQUNBLGlCQUFpQjtBQUFBLElBQ25CO0FBQUEsSUFDQTtBQUFBLE1BQ0UsT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLFVBQVUsT0FBTyxFQUFFO0FBQUEsUUFDM0IsRUFBRSxNQUFNLFFBQVEsT0FBTyxFQUFFO0FBQUEsUUFDekIsRUFBRSxNQUFNLFFBQVEsT0FBTyxFQUFFO0FBQUEsUUFDekIsRUFBRSxNQUFNLFdBQVcsT0FBTyxFQUFFO0FBQUEsTUFDOUI7QUFBQSxNQUNBLGlCQUFpQjtBQUFBLElBQ25CO0FBQUEsSUFDQTtBQUFBLE1BQ0UsT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsUUFBUTtBQUFBLFFBQ04sRUFBRSxNQUFNLFVBQVUsT0FBTyxFQUFFO0FBQUEsUUFDM0IsRUFBRSxNQUFNLFFBQVEsT0FBTyxFQUFFO0FBQUEsUUFDekIsRUFBRSxNQUFNLFFBQVEsT0FBTyxFQUFFO0FBQUEsUUFDekIsRUFBRSxNQUFNLFdBQVcsT0FBTyxFQUFFO0FBQUEsTUFDOUI7QUFBQSxNQUNBLGlCQUFpQjtBQUFBLElBQ25CO0FBQUEsRUFDRjtBQW1CTyxNQUFNLGNBQTZDO0FBQUEsSUFDeEQsUUFBUTtBQUFBLE1BQ04sTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1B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T0FBTztBQUFBLFVBQ1AsTUFBTTtBQUFBLFVBQ04sVUFBVTtBQUFBLFVBQ1YsT0FBTztBQUFBLFVBQ1Asa0JBQWtCO0FBQUEsVUFDbEIscUJBQXFCO0FBQUEsVUFDckIsbUJBQW1CO0FBQUEsVUFDbkIsUUFBUSxFQUFFLEdBQUcsR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLElBQUksR0FBRyxTQUFTLE9BQU8sVUFBVSxNQUFNO0FBQUEsUUFDdEU7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sS0FBSyxhQUFhO0FBQ3hCLFlBQUksQ0FBQyxHQUFJO0FBQ1QsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxjQUFNLE9BQVEsVUFBVSxNQUFRO0FBQ2hDLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixhQUFHLGVBQWUsSUFBSTtBQUFBLFFBQ3hCO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGNBQU0sS0FBSyxhQUFhO0FBQ3hCLFlBQUksR0FBSSxJQUFHLFVBQVU7QUFBQSxZQUNoQixZQUFXLE1BQU0sTUFBTSxXQUFXO0FBQUEsTUFDekM7QUFBQSxNQUNBLFNBQVM7QUFDUCxjQUFNLEtBQUssYUFBYTtBQUN4QixZQUFJLEdBQUksSUFBRyxXQUFXO0FBQUEsWUFDakIsWUFBVyxNQUFNLE9BQU8sV0FBVztBQUFBLE1BQzFDO0FBQUEsTUFDQSxZQUFZO0FBQ1YsY0FBTSxLQUFLLGFBQWE7QUFDeEIsWUFBSSxVQUFVO0FBQUEsTUFDaEI7QUFBQSxNQUNBLGNBQWM7QUFDWixjQUFNLEtBQUssYUFBYTtBQUN4QixZQUFJLFlBQVk7QUFBQSxNQUNsQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBR0EsTUFBTSxZQUNKLE9BQU8sYUFBYSxlQUFlLFNBQVMsT0FBTyxRQUMvQyxRQUFRLEtBQUs7QUFBQSxJQUNYLFNBQVMsTUFBTTtBQUFBLElBQ2YsSUFBSSxRQUFRLENBQUMsWUFBWSxXQUFXLFNBQVMsR0FBRyxDQUFDO0FBQUEsRUFDbkQsQ0FBQyxJQUNELFFBQVEsUUFBUTtBQUV0QixZQUFVLEtBQUssTUFBTTtBQUNuQixhQUFTO0FBQUEsRUFDWCxDQUFDOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJkeCIsICJkeSIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
