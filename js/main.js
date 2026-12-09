// Boot: canvas scaling, the main loop and scene transitions (a cartoon iris wipe).
(function () {
  'use strict';
  const HF = window.HF;
  const W = HF.W, H = HF.H;

  const Game = (HF.Game = {
    canvas: null,
    ctx: null,
    strip: null,
    stripVisible: false,
    scale: 1,
    scene: null,
    trans: null,
    last: 0,

    init() {
      this.canvas = document.getElementById('game');
      this.ctx = this.canvas.getContext('2d');
      HF.setLanguage(HF.settings.language);
      this.resize();
      window.addEventListener('resize', () => this.resize());
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          // Fingers lifted while the app was in the background never send pointerup.
          HF.Input.keys.clear();
          HF.Input.clearTouches();
          if (this.scene && this.scene.suspend) this.scene.suspend();
        }
        const ac = HF.Audio.ctx;
        if (!ac) return;
        if (document.hidden) ac.suspend();
        else ac.resume();
      });
      // Redraw cached stage art once the display font has arrived.
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => HF.STAGES.forEach((s) => (s._cache = null)));
      if (new URLSearchParams(window.location.search).has('android')) {
        this.strip = document.createElement('canvas');
        this.strip.style.display = 'none';
        document.body.style.flexDirection = 'column';
        document.body.appendChild(this.strip);
        this.showStartupSplash();
      } else this.start();
    },

    showStartupSplash() {
      const splash = document.createElement('button');
      splash.type = 'button';
      splash.className = 'startup-splash';
      const label = document.createElement('span');
      label.textContent = HF.t('TAP TO START');
      splash.appendChild(label);
      document.body.appendChild(splash);
      splash.focus();
      splash.addEventListener('click', () => {
        // Unlock inside the tap so the title can open with music and an active menu.
        HF.Audio.unlock();
        splash.remove();
        this.start();
      }, { once: true });
    },

    start() {
      HF.Input.init(this.canvas, this.strip);
      this.canvas.focus();
      this.go(new HF.TitleScene(), false);
      const tick = (ts) => {
        this.frame(ts);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },

    get wantsStrip() {
      return !!this.strip && HF.settings.controlsBelow && HF.Input.controlsVisible();
    },

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      let height = window.innerHeight;
      if (this.strip) {
        this.stripVisible = this.wantsStrip;
        if (!this.stripVisible) HF.Input.clearTouches();
        this.strip.style.display = this.stripVisible ? 'block' : 'none';
        if (this.stripVisible) {
          // Keep the row within a quarter of the screen height on wide phones.
          const width = Math.min(window.innerWidth, height * W / (4 * HF.Input.stripHeight));
          const row = Math.floor(width * HF.Input.stripHeight / W);
          this.strip.style.width = width + 'px';
          this.strip.style.height = row + 'px';
          this.strip.width = Math.round(width * dpr);
          this.strip.height = Math.round(row * dpr);
          height -= row;
        }
      }
      const s = Math.min(window.innerWidth / W, height / H) || 1;
      const cw = Math.max(16, Math.floor(W * s)), ch = Math.max(9, Math.floor(H * s));
      this.canvas.style.width = cw + 'px';
      this.canvas.style.height = ch + 'px';
      this.canvas.width = Math.round(cw * dpr);
      this.canvas.height = Math.round(ch * dpr);
      this.scale = this.canvas.width / W;
    },

    toLogical(cx, cy) {
      const r = this.canvas.getBoundingClientRect();
      return { x: ((cx - r.left) / r.width) * W, y: ((cy - r.top) / r.height) * H };
    },

    // Switch scenes. With a transition, the new scene starts once the iris has closed.
    go(scene, transition = true) {
      if (!transition || !this.scene) {
        if (this.scene && this.scene.exit) this.scene.exit();
        this.scene = scene;
        if (scene.enter) scene.enter();
        return;
      }
      this.trans = { t: 0, dur: 0.28, next: scene, swapped: false };
    },

    // One frame of input, update and drawing. Tests can call it directly to step the game.
    frame(ts) {
      const dt = Math.max(0, Math.min(0.05, (ts - (this.last || ts)) / 1000));
      this.last = ts;
      HF.Input.poll();
      const tr = this.trans;
      if (tr) {
        tr.t += dt;
        if (!tr.swapped && tr.t >= tr.dur) {
          if (this.scene && this.scene.exit) this.scene.exit();
          this.scene = tr.next;
          if (this.scene.enter) this.scene.enter();
          tr.swapped = true;
        }
        if (tr.t >= tr.dur * 2) this.trans = null;
      }
      try {
        if (!tr || tr.swapped) this.scene.update(dt);
        if (this.stripVisible !== this.wantsStrip) this.resize();
        const ctx = this.ctx;
        ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
        ctx.clearRect(0, 0, W, H);
        this.scene.draw(ctx);
        if (this.stripVisible) {
          const row = this.strip.getContext('2d');
          row.setTransform(this.strip.width / W, 0, 0, this.strip.height / HF.Input.stripHeight, 0, 0);
          row.clearRect(0, 0, W, HF.Input.stripHeight);
          HF.Input.drawTouchControls(row);
        }
        if (this.trans) this.drawIris(ctx, this.trans);
      } catch (e) {
        console.error(e);
      }
      HF.Input.endFrame();
    },

    drawIris(ctx, tr) {
      const p = tr.t < tr.dur ? tr.t / tr.dur : 1 - (tr.t - tr.dur) / tr.dur;
      const rad = (1 - HF.U.easeInOut(Math.min(1, Math.max(0, p)))) * 580;
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.arc(W / 2, H / 2, Math.max(0.1, rad), 0, HF.TAU, true);
      ctx.fillStyle = '#120f1d';
      ctx.fill('evenodd');
    },
  });

  window.addEventListener('load', () => Game.init());
})();
