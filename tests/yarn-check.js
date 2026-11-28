// Exercise a rolling ball from either wall, including a jump over the outgoing pass.
(function () {
  const dt = 1 / 120;
  function check(ok, message) { if (!ok) throw new Error(message); }
  for (const side of [0, 1]) {
    const defs = [HF.FIGHTER.kenji, HF.FIGHTER.kenji];
    defs[side] = HF.FIGHTER.granny;
    const b = new HF.Battle({ defs });
    const f = b.f[side], target = b.other(f), dir = f.facing;
    const roll = [];
    roll[side] = { special: true };
    b.step(dt, roll);
    check(!b.proj.length, 'No yarn during the countdown');
    b.active = true;
    f.y -= 100;
    f.onGround = false;
    b.step(dt, []);
    b.step(dt, roll);
    check(!b.proj.length && !f.cool, 'Rolling yarn requires solid ground');
    b.reset();
    b.step(dt, roll);
    const ball = b.proj[0];
    check(ball && ball.vx * dir > 0 && ball.y + ball.r === HF.GROUND, 'Roll along the floor facing the rival');
    b.step(dt, []);
    b.step(dt, roll);
    check(b.proj.length === 1 && f.cool > 0, 'Wait for the cooldown before rolling again');
    // Keep the rival above the ball until it has passed them and rebounded.
    target.y -= 150;
    for (let i = 0; i < 240 && !ball.bounced; i++) b.updateProj(dt);
    check(ball.bounced && ball.vx * dir < 0 && target.hp === target.maxHp, 'First wall returns the ball');
    target.y = HF.GROUND - target.r;
    for (let i = 0; i < 240 && b.proj.length; i++) b.updateProj(dt);
    check(target.hp === target.maxHp - 5 && target.vy < 0 && !b.proj.length, 'Returning yarn trips the rival once');
    b.reset();
    b.step(dt, roll);
    target.y -= 150;
    for (let i = 0; i < 480 && b.proj.length; i++) b.updateProj(dt);
    check(!b.proj.length && f.hp === f.maxHp && target.hp === target.maxHp, 'Misses pass Granny and stop at the second wall');
    b.reset();
    b.step(dt, roll);
    for (let i = 0; i < 160 && b.proj.length; i++) b.step(dt, []);
    check(target.hp === target.maxHp - 5 && !b.proj.length, 'Outgoing yarn trips a grounded rival');
    b.reset();
    b.step(dt, roll);
    check(b.proj.length && f.cool > 0, 'Yarn is in play before the reset');
    b.reset();
    check(!b.proj.length && !f.cool, 'Fresh round clears yarn and cooldown');
  }
  print('Loose End OK: grounded rolls, cooldown, jumps, wall returns, trips and resets from both sides');
})();
