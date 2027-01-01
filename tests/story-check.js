// Follow the production story menus, round results and saved rewards without a canvas.
var Image = function () {};
(function () {
  'use strict';
  const game = HF.Game = { go(scene) { this.scene = scene; } };
  function check(ok, message) { if (!ok) throw new Error(message); }
  function coast() {
    const match = new HF.MatchScene({
      mode: 'cpu', players: [{ id: 'kenji', ctrl: 'human' }, { id: 'momo', ctrl: 'ai', difficulty: 'hard' }],
    });
    const battle = match.battle;
    battle.active = true;
    for (const f of battle.f) f.vx = 200;
    battle.step(1 / 120, [null, null]);
    return battle.f.map(f => f.vx);
  }
  const cpu = new HF.MatchScene({
    mode: 'cpu', players: [{ id: 'kenji', ctrl: 'human' }, { id: 'momo', ctrl: 'ai', difficulty: 'hard' }],
  });
  cpu.inputFor(1);
  cpu.ai[1].quickJumps = 2;
  cpu.startRound();
  check(cpu.ai[1].hard && !cpu.ai[1].quickJumps && !cpu.ai[1].hist.length, 'Clear bot observations between rounds');
  const opener = HF.STORIES.kenji.chapters[0];
  check(HF.storySkillOffset('hard', opener) === 0, 'Hard opens at VS CPU strength');
  check(HF.storySkillOffset('normal', opener) === HF.storySkillOffset('easy', opener), 'Keep the old story ramp');

  const options = new HF.OptionsScene().menu;
  const momentum = options.items.find(item => item.label === 'MOMENTUM');
  check(momentum.value() === 'OFF', 'Momentum starts off');
  const off = coast();
  options.i = options.items.indexOf(momentum);
  options.update(0, { right: true });
  check(momentum.value() === 'LOW' && HF.store.get('settings').momentum === 'low', 'Save low momentum');
  options.update(0, { ok: true });
  check(momentum.value() === 'HIGH' && HF.store.get('settings').momentum === 'high', 'Save high momentum');
  check(coast().every((speed, i) => speed > off[i]), 'Both fighters coast farther in the next match');
  HF.setLanguage('ru');
  check(HF.t(momentum.label) === 'ИНЕРЦИЯ' && HF.t(momentum.hint) !== momentum.hint, 'Russian momentum setting');
  check(HF.t(momentum.value()) === 'СИЛЬНАЯ', 'Russian high momentum');
  options.update(0, { left: true });
  check(HF.t(momentum.value()) === 'СЛАБАЯ', 'Russian low momentum');
  HF.setLanguage('en');
  const layoutOption = () => new HF.OptionsScene().menu.items.find(item => item.label === 'TOUCH CONTROLS');
  check(!layoutOption(), 'Browser should keep its existing Options menu');
  game.strip = {};
  check(layoutOption().value() === 'BELOW ARENA', 'Android defaults to controls below the arena');
  layoutOption().right();
  check(!HF.store.get('settings').controlsBelow && layoutOption().value() === 'OVER ARENA', 'Save overlay choice');
  layoutOption().action();
  check(HF.store.get('settings').controlsBelow, 'Save return to controls below the arena');
  const android = new HF.OptionsScene().menu;
  const row = android.rect(android.items.findIndex(item => item.label === 'MOMENTUM'));
  function tap(x) {
    Object.assign(HF.Input.mouse, { x, y: row.y + row.h / 2, clicked: true });
    android.update(0, {});
    HF.Input.mouse.clicked = false;
  }
  tap(row.x + row.w - 28);
  check(HF.settings.momentum === 'high', 'Tap the right arrow to raise momentum');
  tap(row.x + row.w / 2 + 28);
  check(HF.settings.momentum === 'low', 'Tap the left arrow to lower momentum');
  tap(row.x + 50);
  tap(row.x + 50);
  check(HF.store.get('settings').momentum === 'off', 'Tap the label to cycle back to off');
  delete game.strip;

  function menu(label) {
    game.scene.menu.items.find(item => item.label === label).action();
  }
  function dialog(lines) {
    const scene = game.scene;
    check(scene instanceof HF.DialogScene && scene.lines.length === lines.length, 'Expected dialogue');
    for (const line of lines) {
      check(scene.lines[scene.idx].text === HF.t(line.text), 'Unexpected line: ' + line.text);
      scene.next();
    }
  }
  function round(winner) {
    const fight = game.scene;
    fight.endRound(winner, 'time');
    fight.updatePhase(2.5);
  }
  function begin(id) {
    game.go(new HF.TitleScene());
    menu('STORY MODE');
    check(game.scene.isOpen(HF.FIGHTER[id]), 'Locked story: ' + id);
    game.scene.pick(id);
    menu('NORMAL');
    dialog(HF.STORIES[id].intro.lines);
  }
  function stage(scene, chapter) {
    check(scene.stage.def.id === (chapter.stage || HF.FIGHTER[chapter.opp].stage), 'Wrong chapter arena');
    check(scene.stage.setting === chapter.setting, 'Wrong chapter scenery');
  }
  function clear(id, expectedUnlock = null) {
    const route = HF.STORIES[id];
    const firstArt = !HF.unlocks.artwork[id];
    begin(id);
    route.chapters.forEach((c, index) => {
      const card = game.scene;
      check(card.i === index && card.total === route.chapters.length, 'Incorrect stage number: ' + id);
      stage(card, c);
      card.update(3);
      // A cutscene can change its setting on its first spoken line.
      if (!c.pre[0].setting && !c.pre[0].bg) stage(game.scene, c);
      dialog(c.pre);
      const fight = game.scene;
      stage(fight, c);
      check(fight.cfg.players[1].id === c.opp && fight.cfg.players[1].difficulty === 'normal', 'Wrong opponent');
      const final = index === route.chapters.length - 1;
      check((fight.cfg.title === 'FINAL BATTLE') === final, 'Incorrect finale: ' + id);
      check(fight.need === (c.boss ? 1 : Math.ceil(HF.settings.rounds / 2)), 'Wrong win target');
      if (final && fight.need > 1) {
        check(fight.ban.sub === 'FINAL BATTLE', 'Show the finale with the round number');
        round(-1);
        check(fight.wins[0] === 0 && fight.wins[1] === 0, 'A draw must award no wins');
        check(fight.ban.text === HF.t('ROUND {n}', { n: 2 }), 'Round number after a draw');
      }
      for (let i = 0; i < fight.need; i++) round(0);
      if (c.post.length) dialog(c.post);
    });
    dialog(route.ending.lines);
    const art = game.scene;
    check(art.id === id && art.newArtwork === firstArt, 'Wrong illustration reward');
    check(art.epilogue === (!firstArt && route.repeatEpilogue || route.epilogue), 'Wrong ending: ' + id);
    check(HF.store.get('unlocks').artwork[id] && HF.store.get('unlocks').emperor, 'Rewards must persist');
    art.onDone();
    check(game.scene instanceof HF.CreditsScene && game.scene.unlocked === expectedUnlock, 'Wrong unlock announcement: ' + id);
    const gallery = new HF.GalleryScene(id);
    check(gallery.isOpen(HF.FIGHTER[id]), 'Gallery did not unlock');
    gallery.pick(id);
    check(game.scene.epilogue === route.epilogue, 'Missing Gallery epilogue');
  }

  function grannyAvailable(open) {
    const granny = HF.FIGHTER.granny;
    check(new HF.StoryScene().isOpen(granny) === open, 'Granny story availability');
    for (const mode of ['cpu', '2p']) {
      const select = new HF.SelectScene({ mode });
      const index = select.roster.indexOf(granny);
      check(select.available(index) === open, 'Granny versus availability: ' + mode);
      select.cur[0] = index;
      select.pick(0);
      check(select.picked[0] === (open ? 'granny' : null), 'Granny versus selection: ' + mode);
    }
  }
  const starters = HF.FIGHTERS.filter(f => !f.locked);
  starters.forEach((fighter, index) => {
    HF.unlocks = { emperor: false, artwork: {} };
    HF.setLanguage(index % 2 ? 'en' : 'ru');
    HF.settings.rounds = [1, 3, 5][index % 3];
    clear(fighter.id, 'emperor');
    grannyAvailable(false);
  });
  // Pre-Gallery saves have already opened Emperor but have no completed hero artwork.
  HF.unlocks = { emperor: true, artwork: {} };
  HF.settings.rounds = 3;
  clear('kenji');
  clear('kenji');
  starters.slice(1).forEach(f => clear(f.id));
  grannyAvailable(false);
  clear('emperor', 'granny');
  HF.unlocks = HF.store.get('unlocks');
  grannyAvailable(true);
  check(!new HF.GalleryScene().isOpen(HF.FIGHTER.granny), 'Granny must earn her own illustration');
  clear('granny');
  clear('granny');
  // A returning player can finish Emperor early and collect any starter as their tenth ending.
  delete HF.unlocks.artwork.nori;
  HF.unlocks.artwork.unrelated = true;
  grannyAvailable(false);
  clear('nori', 'granny');
  grannyAvailable(true);
  HF.setLanguage('ru');
  for (const [rounds, expected] of [[1, 'ОДИН'], [3, 'ДО 2 ПОБЕД'], [5, 'ДО 3 ПОБЕД']]) {
    HF.settings.rounds = rounds;
    const option = new HF.OptionsScene().menu.items.find(item => item.label === 'ROUNDS');
    check(HF.t(option.value()) === expected, 'Russian match format: ' + expected);
    begin('momo');
    const chapter = game.scene.c;
    game.scene.update(3);
    dialog(chapter.pre);
    const fight = game.scene;
    const need = Math.ceil(rounds / 2);
    for (let i = 0; i < need; i++) round(1);
    const prompt = game.scene;
    check(prompt.message === HF.STORIES.momo.retry, 'Defeat must open the continue menu');
    prompt.update(30);
    check(game.scene === prompt, 'Continue must wait for the player');
    menu('RETRY');
    check(game.scene !== fight && game.scene.cfg.players[1].id === chapter.opp && game.scene.round === 1, 'Retry the same bout');
    for (let i = 0; i < need; i++) round(1);
    menu('GIVE UP');
    check(game.scene instanceof HF.TitleScene, 'Giving up must return to the title');
  }
  print('Story OK: eleven routes, both fighter unlocks, returning saves, chapter stages, rounds, retries and Gallery epilogues');
})();
