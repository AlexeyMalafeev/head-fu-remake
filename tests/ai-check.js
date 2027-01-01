// Play the same inputs against both tiers. A bot ladder alone misses repeatable tactics.
(function () {
  'use strict';
  const dt = 1 / 120;
  const fighters = HF.FIGHTERS;
  const seed = 20261115;
  Math.random = SimRandom.random;
  function check(ok, message) { if (!ok) throw new Error(message); }

  function setup(def, level, side) {
    const defs = [def, HF.FIGHTER.kenji];
    if (side) defs.reverse();
    const b = new HF.Battle({ defs });
    b.active = true;
    const bot = b.f[side], kenji = b.other(bot);
    const ai = new HF.AI(bot, b, level);
    const input = [{}, {}];
    return { b, bot, kenji, ai, input, player: input[1 - side] };
  }

  // Kenji steers toward the opponent every 300 ms and checks for a ground
  // jump every 100 ms. No second jump or special, even after a stomp.
  function follow(def, level, i) {
    SimRandom.seed(SimRandom.key(seed + ':follow:' + def.id + ':' + i));
    const { b, bot, kenji, ai, input, player } = setup(def, level, 1 - i % 2);
    let jumpEnd = -12;
    for (let t = 0; t < 60 * 120 && !kenji.ko && !bot.ko; t++) {
      if (t % 36 === 0) {
        const dx = Math.round(bot.x) - Math.round(kenji.x);
        player.left = dx < -18;
        player.right = dx > 18;
      }
      if (t % 12 === 0) {
        if (kenji.onGround && t >= jumpEnd + 12) jumpEnd = t + 48;
        player.jump = t < jumpEnd;
      }
      input[bot.side] = ai.update(dt);
      b.step(dt, input);
      b.events.length = 0;
    }
    return Math.sign(kenji.hp / kenji.maxHp - bot.hp / bot.maxHp);
  }

  // Start just before an unavoidable stomp. Give control to the bot after
  // contact so escaping the opening hit can't count as breaking a streak.
  function streak(def, level, i, start) {
    const defending = start !== 'chase';
    const mode = defending ? 'counter' : 'chase';
    SimRandom.seed(SimRandom.key(seed + mode + def.id + i));
    const side = i % 2;
    const { b, bot, ai, input, player } = setup(def, level, defending ? 1 - side : side);
    const attacker = b.f[side], victim = b.other(attacker);
    victim.x = start === 'corner' ? (side ? HF.ARENA_L + victim.r : HF.ARENA_R - victim.r) : HF.W / 2;
    attacker.x = victim.x + (side ? 1 : -1) * (12 + i % 22);
    attacker.y = victim.y - victim.r - attacker.r - 10;
    attacker.vy = 580;
    attacker.onGround = false;
    for (let t = 0; t < 5 * 120 && !attacker.onGround && !victim.ko && !attacker.ko; t++) {
      if (attacker.stompCount) input[bot.side] = ai.update(dt);
      if (defending) {
        player.jump = true;
        if (t % 12 === 0) {
          player.left = victim.x < attacker.x - 18;
          player.right = victim.x > attacker.x + 18;
        }
      } else if (t > 44) {
        // Run away just after the initial hurt period ends.
        player.left = side === 0;
        player.right = side === 1;
      }
      b.step(dt, input);
      b.events.length = 0;
    }
    check(attacker.stompCount > 0, 'Missing initial stomp for ' + def.id);
    return attacker.stompCount;
  }

  function measure(level) {
    let wins = 0, botWins = 0, attacks = 0, escapes = 0, triples = 0;
    for (const def of fighters) {
      for (let i = 0; i < 100; i++) {
        const result = follow(def, level, i);
        if (result > 0) wins++;
        if (result < 0) botWins++;
      }
      for (let i = 0; i < 48; i++) {
        if (streak(def, level, i, 'chase') >= 2) attacks++;
        if (streak(def, level, i, 'corner') === 1) escapes++;
        // In open space the bot can recognize a streak after two stomps.
        if (streak(def, level, i, 'center') >= 3) triples++;
      }
    }
    print(level + ': jump-only Kenji wins ' + wins + '/' + (100 * fighters.length) +
      ', CPU wins ' + botWins + ', CPU follow-ups ' + attacks + '/' + (48 * fighters.length) +
      ', CPU corner escapes ' + escapes + '/' + (48 * fighters.length) +
      ', three hits conceded at center ' + triples + '/' + (48 * fighters.length));
    return { wins, botWins, attacks, escapes, triples };
  }
  const normal = measure('normal'), hard = measure('hard');
  check(hard.wins < normal.wins / 2 && hard.botWins > 50 * fighters.length, 'Hard should punish repeated ground jumps');
  check(hard.attacks > normal.attacks * 1.25, 'Hard should chase a moving target through a rebound');
  check(hard.escapes > normal.escapes * 1.5, 'Hard should escape repeated corner stomps');
  check(hard.triples < normal.triples * 0.75, 'Hard should break a mid-arena stomp streak');
})();
