// Compare steering under the same inputs on both sides of the arena.
(function () {
  'use strict';
  const dt = 1 / 120;
  function check(ok, message) { if (!ok) throw new Error(message); }

  for (const side of [0, 1]) {
    const dir = side === 0 ? 1 : -1;
    const forward = side === 0 ? 'right' : 'left';
    const back = side === 0 ? 'left' : 'right';
    const defs = [HF.FIGHTER.poko, HF.FIGHTER.poko];
    let previous;
    for (const momentum of [undefined, 'off', 'low', 'high']) {
      const b = new HF.Battle({ defs, momentum });
      b.active = true;
      const f = b.f[side];
      const inputs = [];
      function step(input) {
        inputs[side] = input;
        b.step(dt, inputs);
      }
      function run() {
        b.reset();
        check(f.vx === 0 && f.onGround, 'Round reset clears drift');
        for (let i = 0; i < 40; i++) step({ [forward]: true });
        check(dir * f.vx === f.st.speed, 'Momentum keeps the same top speed');
      }

      const result = {};
      for (const jump of [false, true]) {
        const surface = jump ? 'air' : 'ground';
        run();
        const start = f.x;
        for (let i = 0; i < 6; i++) step({ jump });
        result[surface] = dir * (f.x - start);
        if (jump) check(Math.abs(f.vy + f.st.jump - HF.GRAV * f.st.gravity * dt * 6) < 1e-6, 'Jump velocity changed');
        if (!momentum || momentum === 'off') {
          const speed = f.st.speed - (jump ? 500 : 2800) * dt * 6;
          check(Math.abs(dir * f.vx - speed) < 1e-6, 'Default braking changed on ' + surface);
        }

        run();
        let frames = 0;
        while (dir * f.vx >= 0 && frames < 90) {
          step({ [back]: true, jump });
          frames++;
        }
        check(dir * f.vx < 0 && f.onGround === !jump, 'Must be able to reverse on ' + surface);
        if (!momentum) {
          const accel = 3400 * (jump ? f.st.air : 1);
          check(frames === Math.ceil(f.st.speed / (accel * dt)), 'Default turning changed on ' + surface);
        }
        result[surface + 'Turn'] = frames;
      }

      // Hold the target fixed to isolate the bot's steering from tactical decisions.
      run();
      const ai = new HF.AI(f, b, 'hard');
      ai.thinkT = 3;
      ai.targetX = f.x + dir * 180;
      for (let i = 0; i < 240; i++) {
        const input = ai.update(dt);
        if (!input[forward] && result.brake == null) result.brake = dir * (ai.targetX - f.x);
        step(input);
      }
      check(result.brake != null && Math.abs(f.x - ai.targetX) <= 11 && f.vx === 0, 'Bot should settle near its target');
      if (previous) {
        for (const key of Object.keys(result)) {
          check(momentum === 'off' ? result[key] === previous[key] : result[key] > previous[key],
            'Unexpected ' + key + ' for ' + momentum + ' on side ' + side);
        }
      }
      previous = result;

      run();
      b.active = false;
      step();
      check(dir * f.vx === f.st.speed - 2800 * dt, 'Movement after the clock stops uses the original drag');
      b.active = true;
      f.hit(1, { kx: dir * 200, ky: -300, dir }, b);
      step({ [forward]: true });
      check(dir * f.vx === 200 - 500 * dt, 'Knockback uses the original air drag until control returns');

      // With Wall Chime primed Poko wants contact, not a stop just shy of the wall.
      b.reset();
      ai.targetX = side === 0 ? HF.ARENA_L + f.r : HF.ARENA_R - f.r;
      f.x = ai.targetX + dir * 10;
      f.vx = -dir * f.st.speed;
      step({ [back]: true, jump: true, special: true });
      for (let i = 0; f.chimePrimed && i < 10; i++) {
        const input = ai.update(dt);
        check(input[back], 'Do not brake before the wall when Wall Chime is primed');
        step(input);
      }
      check(f.chimeUsed && dir * f.vx > f.st.speed, 'Wall Chime must still launch Poko inward');
    }
  }
  print('Momentum OK: default movement, drift, turns, jumps, reset, bot braking and Wall Chime on both sides');
})();
