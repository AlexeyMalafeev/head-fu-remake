// Run the real match clock with an Emperor fireball about to hit Kenji.
(function () {
  'use strict';
  function check(ok, message) { if (!ok) throw new Error(message); }
  const step = 1 / 120;
  for (const side of [0, 1]) {
    for (const tied of [false, true]) {
      const players = ['kenji', 'emperor'].map(id => ({ id, ctrl: 'human' }));
      if (side === 1) players.reverse();
      const match = new HF.MatchScene({ mode: '2p', players, time: step });
      match.updatePhase(1.5); // skip the round intro
      const b = match.battle;
      const kenji = b.f[side], emperor = b.other(kenji);
      kenji.hp = kenji.maxHp / 2 + (tied ? 0 : 1);
      emperor.hp = emperor.maxHp / 2;
      const hp = kenji.hp;
      b.spawnProj(emperor, 'fire');
      const shot = b.proj[0];
      shot.y = kenji.y;
      shot.x = kenji.x - emperor.facing * (kenji.r + shot.r + 5);
      emperor.cool = 1;

      // Contact is two physics steps away. A slow frame can straddle zero.
      match.update(tied ? 1 / 20 : step);
      check(match.phase === 'timeup' && match.timeLeft === 0, 'Expected TIME!');
      check(shot.t === step, 'Count the last live physics step before zero');
      check(kenji.hp === hp && b.proj.length === 1, 'Hit after zero on the final frame');
      const time = b.time, x = shot.x, cool = emperor.cool;
      for (let i = 0; i < 90 && match.phase === 'timeup'; i++) match.update(1 / 60);
      check(b.time === time && shot.x === x && emperor.cool === cool, 'Combat advanced during TIME!');
      check(kenji.hp === hp && !b.proj.length, 'The old fireball must expire without hitting');
      if (!tied) {
        check(match.matchWinner === side && match.wins[side] === 1, 'Health percentage at zero decides the round');
        continue;
      }

      check(match.sudden && b.active && match.phase === 'fight', 'Equal health percentages start sudden death');
      match.update(1 / 60);
      check(match.phase === 'fight' && kenji.hp === hp, 'No automatic hit when combat resumes');
      check(Math.abs(b.time - time - 1 / 60) < 1e-9, 'Do not replay the pause in sudden death');
      for (let i = 0; i < 60; i++) match.update(1 / 60);
      const special = side === 0 ? 'ArrowDown' : 'KeyS';
      HF.Input.keys.add(special);
      match.update(1 / 60);
      HF.Input.keys.delete(special);
      for (let i = 0; i < 60 && match.phase === 'fight'; i++) match.update(1 / 60);
      check(kenji.hp < hp && match.matchWinner === 1 - side, 'A fresh hit must win sudden death');
    }
  }
  print('Timeout OK: health at zero, frozen combat, sudden death and fresh hits on both sides');
})();
