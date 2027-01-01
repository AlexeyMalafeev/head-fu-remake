// Computer opponent. It presses the same virtual buttons a player would, and it sees the
// opponent with a delay ("reaction time"), so difficulty comes from skill, not from cheating.
(function () {
  'use strict';
  const HF = window.HF;
  const U = HF.U;

  // Easy and Normal retain the previous Normal and Hard profiles. Hard also
  // learns jump patterns, so its timing is tuned separately for each fighter.
  // Low and High adjust Easy and Normal. Hard lists Off, Low and High directly.
  const profiles = {
    kenji:   { easy: 0.5915, normal: 0.6255, low:  0.005, high:  0.010, hard: { off: 0.6125, low: 0.6300, high: 0.6400 } },
    momo:    { easy: 0.6124, normal: 0.6525, low:  0.005, high:  0.020, hard: { off: 0.6530, low: 0.6480, high: 0.6700 } },
    gonta:   { easy: 0.6489, normal: 0.6947, low:  0.010, high:  0.000, hard: { off: 0.6790, low: 0.6740, high: 0.6800 } },
    sensei:  { easy: 0.6611, normal: 0.7067, low: -0.004, high: -0.023, hard: { off: 0.7490, low: 0.7440, high: 0.7350 } },
    yuki:    { easy: 0.6342, normal: 0.6700, low:  0.004, high:  0.010, hard: { off: 0.6740, low: 0.6660, high: 0.6920 } },
    bao:     { easy: 0.6347, normal: 0.6728, low: -0.001, high: -0.014, hard: { off: 0.6500, low: 0.6540, high: 0.6590 } },
    nori:    { easy: 0.6151, normal: 0.6583, low:  0.005, high:  0.032, hard: { off: 0.6330, low: 0.6230, high: 0.6630 } },
    sumi:    { easy: 0.6127, normal: 0.6495, low: -0.003, high:  0.004, hard: { off: 0.6370, low: 0.6330, high: 0.6520 } },
    poko:    { easy: 0.6130, normal: 0.6550, low:  0.000, high:  0.018, hard: { off: 0.6350, low: 0.6420, high: 0.6710 } },
    emperor: { easy: 0.6710, normal: 0.7060, low: -0.004, high: -0.033, hard: { off: 0.6400, low: 0.6390, high: 0.6100 } },
    granny:  { easy: 0.6310, normal: 0.6670, low: -0.003, high:  0.007, hard: { off: 0.6390, low: 0.6400, high: 0.6700 } },
  };
  HF.botSkill = (id, difficulty, momentum = 'off') => {
    const profile = profiles[id];
    if (difficulty === 'hard') return profile.hard[momentum];
    const adjustment = momentum === 'low' ? profile.low : momentum === 'high' ? profile.high : 0;
    return profile[difficulty] + adjustment;
  };

  HF.storySkillOffset = (difficulty, chapter) => {
    // Hard starts at VS CPU strength. Keep the earlier openings and boss
    // handicap on Easy and Normal.
    if (difficulty === 'hard') return chapter.boss ? 0.05 : chapter.rank * 0.015;
    return chapter.boss ? -0.05 : (chapter.rank - 2.5) * 0.04;
  };

  // Time until a falling body at y0 with velocity vy reaches yT, or null if it never does.
  function timeToY(y0, vy, g, yT) {
    const disc = vy * vy + 2 * g * (yT - y0);
    if (disc < 0) return null;
    const t = (-vy + Math.sqrt(disc)) / g;
    return t >= 0 ? t : null;
  }

  class AI {
    constructor(me, battle, skill, offset = 0) {
      this.me = me;
      this.anticipate = typeof skill === 'string';
      this.hard = skill === 'hard';
      this.b = battle;
      this.setSkill(typeof skill === 'string' ? U.clamp(HF.botSkill(me.id, skill, battle.momentum) + offset, 0.05, 0.97) : skill);
      this.hist = [];
      this.groundedAt = null;
      this.quickJumps = 0;
      this.cornered = false;
      this.stompsAtTakeoff = 0;
      this.rivalStompsAtTakeoff = 0;
      this.now = 0;
      this.thinkT = 0;
      this.targetX = null;
      this.noise = 0;
      this.idleT = 0;
      this.jumpReq = null;
      this.jumpHold = 0;
      this.specReq = null;
      this.specHold = 0;
      this.glide = false;
      this.forceDir = 0;
      this.forceT = 0;
      this.prevJ = false;
      this.prevS = false;
      this.out = { left: false, right: false, jump: false, special: false };
    }

    setSkill(s) {
      this.skill = s;
      const L = U.lerp;
      this.p = {
        reaction: L(0.42, 0.06, s),
        think: L(0.26, 0.04, s),
        aim: L(105, 5, s),
        predict: s,
        dodge: L(0.06, 0.92, s),
        clash: L(0, 0.55, s),
        aggr: L(0.12, 0.85, s),
        range: L(0.6, 1.0, s),
        special: L(0.1, 0.9, s),
        idle: L(0.5, 0, s),
        randomJump: L(0.4, 0, s),
      };
    }

    jump(hold) {
      this.jumpReq = hold;
    }
    tapSpecial(dir = 0, hold = 0.05) {
      this.specReq = hold;
      if (dir) {
        this.forceDir = dir;
        this.forceT = 0.08;
      }
    }

    // What the AI "sees": the opponent as it was `reaction` seconds ago.
    observe() {
      const o = this.b.other(this.me);
      const hat = this.b.hats[o.side];
      this.hist.push({
        t: this.now,
        x: o.x,
        y: o.y,
        vx: o.vx,
        vy: o.vy,
        r: o.r,
        g: HF.GRAV * o.st.gravity,
        onGround: o.onGround,
        stomps: o.stompCount,
        invuln: o.invulnT > 0.1 && o.state !== 'dash',
        helpless: o.frozenT > 0 || o.stunT > 0,
        hat: hat && hat.x,
        hatPopped: o.hatPopped,
        spikes: o.spikeT > 0 || !!o.spikeWarn,
        ko: o.ko,
      });
      while (this.hist.length > 1 && this.hist[1].t <= this.now - this.p.reaction) this.hist.shift();
      return this.hist[0];
    }

    trackJumps(o) {
      const me = this.me;
      if (me.onGround) this.stompsAtTakeoff = me.stompCount;
      // Remember the wall while running out from under a rebound.
      if (me.hurtT > 0) this.cornered = me.x < 120 || me.x > HF.W - 120;
      else if (me.invulnT <= 0) this.cornered = false;

      // Detect quick takeoffs in the delayed history. A long pause on the
      // floor breaks the pattern. Ignore small bounces and knockback.
      if (o.onGround) {
        this.rivalStompsAtTakeoff = o.stomps;
        if (this.groundedAt == null) this.groundedAt = o.t;
        if (o.t - this.groundedAt > 1.3) this.quickJumps = 0;
      } else if (this.groundedAt != null) {
        if (o.vy < -500 && o.t - this.groundedAt <= 0.08) this.quickJumps++;
        this.groundedAt = null;
      }
    }

    update(dt) {
      this.now += dt;
      const me = this.me;
      const o = this.observe();
      if (this.hard) this.trackJumps(o);
      const out = this.out;
      if (me.ko || me.result || o.ko) {
        out.left = out.right = out.jump = out.special = false;
        this.prevJ = this.prevS = false;
        return out;
      }

      this.thinkT -= dt;
      if (this.idleT > 0) this.idleT -= dt;
      if (this.thinkT <= 0) {
        this.thinkT = this.p.think * U.rand(0.7, 1.3);
        this.think(o);
      }

      // steering toward the chosen spot
      out.left = out.right = false;
      if (this.forceT > 0) {
        this.forceT -= dt;
        out.left = this.forceDir < 0;
        out.right = this.forceDir > 0;
      } else if (this.idleT <= 0 && this.targetX != null) {
        const tx = U.clamp(this.targetX, HF.ARENA_L + me.r, HF.ARENA_R - me.r);
        let d = tx - me.x;
        // Aim using the stopping distance under reverse input. Wall Chime needs contact.
        if (this.b.momentum !== 'off' && !me.chimePrimed) {
          d -= me.vx * Math.abs(me.vx) / (2 * me.steeringAccel(true));
        }
        const dead = me.chimePrimed ? 0 : me.onGround ? 10 : 5;
        out.left = d < -dead;
        out.right = d > dead;
      }

      // button presses need a release between them
      let j = false;
      if (this.jumpReq != null) {
        if (!this.prevJ) {
          this.jumpHold = this.jumpReq;
          this.jumpReq = null;
        }
      }
      if (this.jumpHold > 0) {
        j = true;
        this.jumpHold -= dt;
      }
      let s = false;
      if (this.specReq != null) {
        if (!this.prevS) {
          this.specHold = this.specReq;
          this.specReq = null;
        }
      }
      if (this.specHold > 0) {
        s = true;
        this.specHold -= dt;
      } else if (this.glide && me.ability === 'glide') s = true;
      out.jump = this.prevJ = j;
      out.special = this.prevS = s;
      return out;
    }

    // Range of horizontal distances from which a jump lands on the opponent's head without
    // bumping into its side on the way up. Null if the head is too tall to jump onto.
    jumpWindow(o) {
      const me = this.me;
      const g = HF.GRAV * me.st.gravity;
      const y0 = HF.GROUND - me.r, yT = o.y - o.r - me.r, v = me.st.jump;
      const disc = v * v - 2 * g * (y0 - yT);
      if (disc < 0) return null;
      const t1 = (v - Math.sqrt(disc)) / g; // bottom rises past their top
      const t2 = (v + Math.sqrt(disc)) / g; // bottom falls back to their top
      let air = me.st.air;
      if (me.ability === 'airjump' || me.ability === 'glide') air *= 1.3;
      const sp = me.st.speed * air;
      const rr = me.r + o.r;
      const min = Math.max(rr + 8, sp * t1 + rr * 0.5);
      const max = sp * t2 * 0.85 + rr * 0.7;
      return max > min ? { min, max } : { min: rr + 8, max: rr + 30 };
    }

    // Where will an airborne opponent come down relative to height yLevel (its bottom)?
    landingX(o, yLevel) {
      if (o.onGround) return o.x;
      const t = timeToY(o.y, o.vy, o.g, yLevel - o.r);
      if (t == null) return o.x;
      return U.clamp(o.x + o.vx * t * this.p.predict, HF.ARENA_L, HF.ARENA_R);
    }

    // Is the opponent about to land on me?
    threat(o) {
      const me = this.me;
      if (o.onGround || o.y > me.y - me.r * 0.4) return null;
      const t = timeToY(o.y, o.vy, o.g, me.y - me.r - o.r);
      if (t == null || t > 0.9) return null;
      const landX = o.x + o.vx * t * (0.4 + 0.6 * this.p.predict);
      const myX = me.x + me.vx * t * 0.5;
      if (Math.abs(landX - myX) > (me.r + o.r) * 1.15) return null;
      return { t, landX };
    }

    think(o) {
      const me = this.me, p = this.p;
      this.glide = false;
      if (me.hurtT > 0 || me.stunT > 0 || me.frozenT > 0) return;
      if (U.chance(p.idle * p.think)) this.idleT = U.rand(0.25, 0.8);
      if (me.onGround && U.chance(p.randomJump * p.think)) this.jump(U.rand(0.05, 0.4));

      const dx = o.x - me.x, adx = Math.abs(dx), dir = U.sign(dx);
      const oTop = o.y - o.r;
      const threat = this.threat(o);

      const repeatJump = this.quickJumps >= 2;
      const streak = this.hard && o.stomps - this.rivalStompsAtTakeoff >= 2;
      // Separate for the first half of a clash so the next jump breaks the loop.
      if (repeatJump && me.emote === 'clash' && me.emoteT > 0.25) {
        this.idleT = 0;
        this.targetX = me.x - dir * 250;
        return;
      }
      if ((this.cornered || repeatJump || streak) && me.invulnT > 0 && !o.onGround && o.y < me.y && adx < 180) {
        // Use the protected bounce to run clear. Jump late to clash if they follow.
        this.idleT = 0;
        this.targetX = me.x + (me.x < HF.W / 2 ? 250 : -250);
        if (me.onGround && me.invulnT < 0.32) this.jump(0.45);
        return;
      }
      if (me.ability === 'recall' && this.recallAbility(o, threat)) return;
      if (me.ability === 'chime' && this.chimeAbility(o, threat)) return;

      if (me.onGround) {
        if (me.state === 'charge') return; // keep charging
        if (repeatJump && !o.onGround && !o.spikes && adx < 350) {
          // Leave room on the way up, then jump to meet their descent.
          const landing = timeToY(o.y, o.vy, o.g, HF.GROUND - o.r);
          // Sensei can stay above the next jump with a much later takeoff.
          let lead = 0.5;
          if (me.ability === 'glide') lead = this.b.momentum === 'high' ? 0.14 : 0.05;
          this.idleT = 0;
          if (landing != null && landing - (this.now - o.t) < lead) {
            this.jump(0.45);
            this.targetX = o.x;
          } else this.targetX = o.x - dir * (me.r + o.r) * 1.6;
          this.groundAbility(o, adx, dir, false);
          return;
        }
        if (threat && U.chance(p.dodge)) {
          if (threat.t < 0.22 && U.chance(p.clash)) {
            this.jump(0.3);
            this.targetX = me.x;
            return;
          }
          let away = threat.landX > me.x ? -1 : 1;
          if (me.x + away * 160 < HF.ARENA_L + me.r || me.x + away * 160 > HF.ARENA_R - me.r) away = -away;
          if (me.ability === 'dash' && me.cool <= 0 && U.chance(p.special)) this.tapSpecial(away);
          if (me.ability === 'spring' && threat.t < 0.5 && U.chance(p.special)) {
            this.tapSpecial(0, 0.6);
            this.targetX = null;
            return;
          }
          this.targetX = me.x + away * 240;
          return;
        }
        if (o.spikes) {
          // never stomp a spiked helmet: keep away and use ranged moves
          this.targetX = o.x - dir * (me.r + o.r + 170);
          this.groundAbility(o, adx, dir, true);
          return;
        }
        if (o.hat != null && Math.abs(o.hat - me.x) < 115 && (o.hat - me.x) * dx > 0 && U.chance(p.dodge)) {
          this.jump(0.37);
          this.targetX = o.hat + dir * (me.r + 48);
          return;
        }
        const win = this.jumpWindow(o);
        const followUp = me.ability === 'hat' ? o.hatPopped || o.helpless : this.anticipate && o.helpless;
        if (followUp && win && adx < win.max && !o.invuln) {
          this.jump(0.45);
          this.noise = U.rand(-p.aim * 0.5, p.aim * 0.5);
          this.targetX = o.x;
          return;
        }
        const aggr = o.helpless ? 1 : p.aggr;
        const canStrike = o.onGround || o.y > me.y - 30;
        if (canStrike && win && adx > win.min * 0.9 - (1 - p.range) * 40 && adx < win.max * p.range && !o.invuln && U.chance(aggr)) {
          this.jump(0.45);
          this.noise = U.rand(-p.aim, p.aim);
          this.targetX = o.x;
          return;
        }
        if (this.groundAbility(o, adx, dir, false)) return;
        if (canStrike) this.targetX = o.x - dir * (win ? (win.min + win.max * p.range) / 2 : me.r + o.r + 140);
        else this.targetX = this.landingX(o, me.y - me.r) - dir * (me.r + o.r) * 1.9;
        return;
      }

      // airborne: aim for the opponent's predicted spot when we come down onto its head
      const g = HF.GRAV * me.st.gravity;
      const t = me.state === 'pound' ? null : timeToY(me.y, me.vy, g, oTop - me.r);
      const rebound = this.hard && me.stompCount > this.stompsAtTakeoff && !o.spikes && o.y >= me.y - 10;
      if (rebound) {
        // Keep tracking through a harmless bounce. A long projection overshoots turns.
        this.targetX = o.x + o.vx * 0.35;
        this.idleT = 0;
      } else if (threat) {
        this.targetX = me.x - U.sign(o.x - me.x) * 220;
      } else if (t != null && !o.spikes) {
        // Lead the last observed position by its age as well as our remaining fall time.
        const age = this.anticipate ? this.now - o.t : 0;
        this.targetX = o.x + o.vx * (t + age) * p.predict + this.noise;
      } else {
        this.targetX = o.x - dir * (me.r + o.r) * 1.6;
      }
      this.airAbility(o, t, dir, threat, rebound);
    }

    chimeAbility(o, threat) {
      const me = this.me;
      if (me.onGround || me.chimeUsed || me.cool > 0 || !me.canAct()) return false;
      const dir = me.x < HF.W / 2 ? -1 : 1;
      const wall = dir < 0 ? HF.ARENA_L + me.r : HF.ARENA_R - me.r;
      if (!me.chimePrimed) {
        const timeLeft = timeToY(me.y, me.vy, HF.GRAV * me.st.gravity, HF.GROUND - me.r);
        const run = Math.abs(wall - me.x);
        const intercept = Math.abs(o.x + o.vx * 0.2 * this.p.predict - wall);
        if (timeLeft == null || run > 125 || run + 22 > me.st.speed * timeLeft ||
            (!threat && (o.spikes || o.invuln || intercept < 65 || intercept > 380)) ||
            !U.chance(this.p.special)) return false;
        this.tapSpecial(dir);
      }
      this.idleT = 0;
      this.targetX = wall;
      return true;
    }

    recallAbility(o, threat) {
      const me = this.me, p = this.p;
      if (me.cool > 0 || !me.canAct()) return false;
      const mark = me.inkMark;
      const gap = me.r + o.r;
      if (!mark) {
        if (!me.onGround && Math.abs(me.vy) < 200 && me.y + gap + 25 < o.y &&
            Math.abs(me.x - o.x) < 200 && !threat && !o.spikes && U.chance(p.special)) this.tapSpecial();
        return false;
      }
      if (Math.hypot(mark.x - me.x, mark.y - me.y) < 65 ||
          Math.hypot(mark.x - o.x, mark.y - o.y) < gap + 15) return false;
      const g = HF.GRAV * me.st.gravity;
      const drop = timeToY(mark.y, 0, g, o.y - gap);
      const escape = threat && (mark.y < me.y - 45 || Math.abs(mark.x - threat.landX) > gap * 1.4);
      const canDrop = drop != null && !o.spikes && !o.invuln && me.y > mark.y + 65 &&
        Math.abs(mark.x - (o.x + o.vx * drop * p.predict)) < 0.75 * o.r + me.st.speed * drop * 0.7;
      if ((!escape && !canDrop) || !U.chance(p.special)) return false;
      this.tapSpecial();
      this.targetX = o.x;
      return true;
    }

    groundAbility(o, adx, dir, defensive) {
      const me = this.me, p = this.p;
      if (!U.chance(p.special)) return false;
      const level = Math.abs(o.y - me.y);
      switch (me.ability) {
        case 'yarn':
          if (me.cool <= 0 && !o.invuln && (o.onGround || o.vy > 0) && adx > me.r + o.r) {
            this.tapSpecial();
            return true;
          }
          break;
        case 'frost':
          if (me.cool <= 0 && !o.helpless && !o.invuln && level < 60 && adx > 110 && adx < 650) {
            this.tapSpecial();
            return true;
          }
          break;
        case 'hat': {
          const distance = me.r + o.r;
          const landing = this.landingX(o, HF.GROUND);
          const closing = o.vx * dir < -50;
          if (!defensive && me.cool <= 0 && !o.helpless && !o.invuln && adx < 250 &&
              (closing || Math.abs(landing - me.x - dir * (me.r + 15)) < 80)) {
            this.tapSpecial();
            this.targetX = me.x - dir * distance;
            return true;
          }
          break;
        }
        case 'royal':
          if (me.cool <= 0 && !o.invuln && level < 90 && adx > 160) {
            this.tapSpecial();
            return true;
          }
          break;
        case 'dash':
          if (!defensive && me.cool <= 0 && o.onGround && !o.invuln && adx > 90 && adx < 280) {
            this.tapSpecial(dir);
            return true;
          }
          break;
        case 'spring':
          if (!defensive && o.onGround && !o.invuln && adx > 220 && adx < 560) {
            this.tapSpecial(0, U.clamp(adx / 1100, 0.15, 0.5));
            this.noise = U.rand(-p.aim, p.aim);
            this.targetX = o.x;
            return true;
          }
          break;
        case 'pound':
          if (!defensive && me.cool <= 0 && o.onGround && U.chance(0.6)) {
            this.tapSpecial();
            return true;
          }
          break;
      }
      return false;
    }

    airAbility(o, t, dir, threat, rebound) {
      const me = this.me, p = this.p;
      const oTop = o.y - o.r;
      const gap = this.targetX != null ? Math.abs(this.targetX - me.x) : 0;
      switch (me.ability) {
        case 'airjump':
          if (me.airJumps > 0 && me.vy > 60 && U.chance(p.special)) {
            const reachable = t != null && gap < me.st.speed * me.st.air * t + (me.r + o.r) * 0.5;
            // Delay Kenji's next contact until their protection wears off.
            if (rebound && o.invuln && me.y < o.y - me.r) this.jump(0.35);
            else if (!threat && (!reachable || me.y > oTop - me.r * 0.5) && Math.abs(o.x - me.x) < 320) this.jump(0.35);
          }
          break;
        case 'royal':
          if (this.anticipate) {
            const drop = o.y - me.y - me.r * 0.25;
            const target = o.x + o.vx * (this.now - o.t + drop / 304) * p.predict;
            const ahead = (target - me.x) * me.facing - me.r * 0.9;
            if (me.cool <= 0 && !o.invuln && drop > 0 && Math.abs(ahead - drop) < o.r + 20 && U.chance(p.special)) this.tapSpecial();
            break;
          }
          // Numeric demo skills retain the old timing for airborne fireballs.
        case 'pound':
          if (me.cool <= 0 && !o.spikes && me.y + me.r < oTop - 15 && Math.abs(o.x + o.vx * 0.12 - me.x) < o.r * 0.75 && U.chance(p.special)) {
            this.tapSpecial();
          }
          break;
        case 'glide':
          this.glide = !threat && me.vy > 0 && t != null && me.fuel > 0 && gap > 25 && U.chance(p.special + 0.1);
          break;
        case 'frost':
          if (me.cool <= 0 && !o.helpless && Math.abs(o.y - me.y) < 50 && Math.abs(o.x - me.x) > 120 && U.chance(p.special * 0.5)) this.tapSpecial();
          break;
        case 'dash':
          if (me.cool <= 0 && t != null && !threat && gap > me.st.speed * t + 60 && gap < 320 && U.chance(p.special)) {
            this.tapSpecial(U.sign(this.targetX - me.x));
          }
          break;
      }
    }
  }

  HF.AI = AI;
})();
