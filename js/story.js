// Story routes, cutscenes, stage cards, continue screen and credits.
(function () {
  'use strict';
  const HF = window.HF;
  const U = HF.U;
  const W = HF.W, H = HF.H;

  // ----------------------------- the script -----------------------------
  // Line fields: who, face, text, left/right (swap who stands on that side), hat {id: 'beanie'},
  // decree (show as a royal scroll), shake, sfx (sound on reveal).
  const KENJI = {
    title: 'Kenji and the Great Hat Ban',
    retry: "Grandma's headband believes in you!",
    epilogue: 'Grandma’s headband stays on.',
    intro: {
      bg: 'dojo',
      left: 'kenji',
      lines: [
        { who: 'narrator', text: 'In the Valley of Noggins, everyone is just a head. Nobody knows why. It is considered rude to ask.' },
        { who: 'narrator', text: 'Heads love two things more than anything: the noble art of HEAD-FU... and HATS.' },
        { who: 'narrator', text: 'But one morning, a royal decree was nailed to every door in the valley...' },
        { who: 'narrator', decree: true, text: 'BY ORDER OF EMPEROR MEGADOME: ALL HATS ARE BANNED. ALSO HEADBANDS. ESPECIALLY HEADBANDS.' },
        { who: 'kenji', face: 'shock', text: 'Banned?! But Grandma knitted this headband for me!' },
        { who: 'kenji', face: 'cry', text: 'It took her forty years. She has no hands!' },
        { who: 'kenji', face: 'angry', shake: true, text: "That's it. I'm going to the Imperial Palace to give that Emperor a piece of my head!" },
      ],
    },
    chapters: [
      {
        opp: 'momo',
        rank: 0,
        pre: [
          { who: 'momo', face: 'happy', text: "Halt! I'm Momo, the Emperor's fastest messenger!" },
          { who: 'kenji', face: 'focus', text: "Out of my way, Momo. I'm on a mission." },
          { who: 'momo', face: 'smug', text: "Nobody gets past Momo! Unless they're faster. Which they're NOT." },
        ],
        post: [
          { who: 'momo', face: 'cry', text: "Waaah! I'm telling the Emperor! ...As fast as possible!" },
          { who: 'kenji', face: 'happy', text: 'You’re passing Grandma’s on the way! Tell her I’m taking her headband to the palace!' },
        ],
      },
      {
        opp: 'bao',
        rank: 1,
        pre: [
          { who: 'bao', face: 'happy', text: "Welcome to the Lantern Market! I'm Bao. The Emperor's favorite snack." },
          { who: 'kenji', face: 'shock', text: "...You're a bun." },
          { who: 'bao', face: 'proud', text: "I'm a bun with a DREAM. And the dream is to flatten you!" },
          { who: 'kenji', face: 'focus', text: "That's the worst dream I've ever heard." },
        ],
        post: [
          { who: 'bao', face: 'cry', text: "Ow... I'm just a little steamed." },
          { who: 'kenji', face: 'happy', text: "No hard feelings. You're very fluffy." },
          { who: 'bao', face: 'blush', text: '...Thank you.' },
          { who: 'bao', face: 'smug', text: 'Need a way past the patrol? Ask Nori if he has anything in your soup size.' },
        ],
      },
      {
        opp: 'nori',
        rank: 1.5,
        pre: [
          { who: 'kenji', face: 'think', text: 'Bao sent me. Do you have anything in my… soup size?' },
          { who: 'nori', face: 'smug', text: 'Welcome to Decorative Bowls. Try one on. I mean, try one out.' },
          { who: 'kenji', face: 'shock', text: 'These are HATS!' },
          { who: 'nori', face: 'worried', text: 'Shh! Would you like the patrol to come in and try one too?' },
          { who: 'kenji', face: 'focus', text: 'Sorry. I’m going to get that ban lifted. Bao said you could get me past the patrol.' },
          { who: 'nori', face: 'smug', text: 'My back door opens onto the lane. Think you can get past my spring hats to reach it?' },
          { who: 'narrator', text: 'Tip: jump clear of Nori’s floor hat. If it catches you, you’ll be dizzy when you land.' },
        ],
        post: [
          { who: 'nori', face: 'stun', text: 'Free fitting. Some bouncing may occur. The back lane leads straight to the bamboo grove.' },
          { who: 'nori', face: 'happy', text: 'Lovely stitching on that headband. When hats are legal again, send me whoever made it.' },
          { who: 'kenji', face: 'smug', text: 'I’ll tell Grandma. She’ll want to see your bowls.' },
        ],
      },
      {
        opp: 'sensei',
        rank: 2,
        pre: [
          { who: 'sensei', face: 'calm', text: 'Kenji. My foolish student.' },
          { who: 'kenji', face: 'shock', text: 'Sensei Fuzz?! What are you doing here?' },
          { who: 'sensei', face: 'smug', text: 'The Emperor offered me a lifetime supply of eyebrow wax. A man must think of his eyebrows.' },
          { who: 'kenji', face: 'angry', shake: true, text: 'You sold out for EYEBROW WAX?!' },
          { who: 'sensei', face: 'focus', text: 'Show me what you have learned. Then I shall step aside. Slowly. I am very old.' },
        ],
        post: [
          { who: 'sensei', face: 'calm', text: "You have learned well. One final lesson: the Emperor's head is very big." },
          { who: 'kenji', face: 'think', text: '...And?' },
          { who: 'sensei', face: 'proud', text: "That's it. That's the lesson. Big head, easy to land on. Off you go." },
        ],
      },
      {
        opp: 'yuki',
        rank: 3,
        pre: [
          { who: 'yuki', face: 'focus', text: 'The palace lies beyond this pass. You will not reach it.' },
          { who: 'kenji', face: 'smug', text: 'Let me guess. The Emperor promised you something.' },
          { who: 'yuki', face: 'blush', text: "...A scarf. A really nice scarf. It's COLD up here, okay?!" },
          { who: 'kenji', face: 'shock', text: "You're already wearing a scarf!" },
          { who: 'yuki', face: 'angry', shake: true, text: 'A ninja can have TWO scarves!' },
        ],
        post: [
          { who: 'yuki', face: 'blush', text: 'Go on, then. I’ll keep wearing this one wet.' },
          { who: 'kenji', face: 'think', text: '…Oh. You need one to wear while it dries.' },
          { who: 'yuki', face: 'smug', text: 'Quick as lightning.' },
          { who: 'kenji', face: 'happy', text: 'I’ll ask Grandma to knit you one. How do you feel about waiting forty years?' },
        ],
      },
      {
        opp: 'sumi',
        rank: 3.5,
        pre: [
          { who: 'kenji', face: 'shock', text: 'He bans hats and then poses for his portrait in a SUNHAT?' },
          { who: 'sumi', face: 'wink', text: 'I added that. He looked a bit pink across the nose.' },
          { who: 'kenji', face: 'think', text: 'You drew on the Emperor’s portrait? Who ARE you?' },
          { who: 'sumi', face: 'smug', text: 'Sumi. I lived in the margin of the hat decree till the clerk tried to erase me. So I jumped off.' },
          { who: 'sumi', face: 'worried', text: 'Wait. Did the clerk send you? The last head he sent had an eraser twice your size.' },
          { who: 'kenji', face: 'focus', text: 'No! I want the ban lifted. That’s a headband, not an eraser!' },
          { who: 'sumi', face: 'focus', text: 'Then a bout won’t hurt. If the ink’s still on my cheek afterwards, I’ll believe you.' },
          { who: 'narrator', text: 'Tip: Sumi can blink back to her ink mark. Cover the mark to block her return.' },
        ],
        post: [
          { who: 'sumi', face: 'stun', text: 'Okay. Definitely a headband. An eraser would’ve felt softer.' },
          { who: 'kenji', face: 'happy', text: 'When the ban is over, you can show the Emperor what he looks like in a hat for real.' },
          { who: 'sumi', face: 'sparkle', text: 'I’ve got twelve sketches ready. Go on, Gonta’s just past the portraits.' },
        ],
      },
      {
        opp: 'gonta',
        rank: 4,
        pre: [
          { who: 'gonta', face: 'focus', text: 'GONTA GUARD GATE.' },
          { who: 'kenji', face: 'worried', text: 'Gonta, please. I just need to talk to the Emperor.' },
          { who: 'gonta', face: 'smug', text: 'GONTA ALSO GUARD SNACKS. GONTA MOSTLY GUARD SNACKS.' },
          { who: 'kenji', face: 'happy', text: '...I have a rice ball.' },
          { who: 'gonta', face: 'think', text: '. . . . . . . . . . . .' },
          { who: 'gonta', face: 'angry', shake: true, text: 'GONTA HAVE HONOR. FIGHT FIRST. RICE BALL AFTER.' },
        ],
        post: [
          { who: 'gonta', face: 'happy', text: 'GONTA LOSE. GONTA ACCEPT RICE BALL.' },
          { who: 'gonta', face: 'sparkle', text: 'IS VERY GOOD RICE BALL. GATE IS OPEN. GONTA IS BUSY NOW.' },
        ],
      },
      {
        opp: 'poko',
        rank: 4,
        pre: [
          { who: 'poko', face: 'happy', text: 'Good morning! I’m Poko, the palace bell ringer.' },
          { who: 'kenji', face: 'think', text: 'It’s almost sunset. And isn’t that bell a hat?' },
          { who: 'poko', face: 'focus', text: 'The big bell stays up there. This little one was the dawn bell. His Majesty had it taken down for waking him up.' },
          { who: 'kenji', face: 'smug', text: 'Let me guess. He banned mornings, too.' },
          { who: 'poko', face: 'smug', text: 'Only before noon. The throne room is through here. First, a warm-up bout. Let’s see if you can ring my bell!' },
          { who: 'narrator', text: 'Tip: When Poko tips his bell, he can bounce off either wall. Give him room and watch where he lands.' },
        ],
        post: [
          { who: 'poko', face: 'stun', text: 'Well, I’m awake.' },
          { who: 'kenji', face: 'happy', text: 'If he lifts the ban, can I ring that big bell loud enough for Grandma to hear?' },
          { who: 'poko', face: 'happy', text: 'One ring for hats. Two if you need me. I’ll be right here.' },
        ],
      },
      {
        opp: 'emperor',
        boss: true,
        pre: [
          { who: 'emperor', face: 'smug', text: 'So. The little hothead has come to my throne room.' },
          { who: 'kenji', face: 'angry', text: 'Why did you ban hats?! Hats bring joy to heads everywhere!' },
          { who: 'emperor', face: 'sad', text: 'Because... NO HAT FITS ME!' },
          { who: 'emperor', face: 'cry', text: "Do you know what that's like? Look at this crown! It's from a CHILDREN'S PARTY!" },
          { who: 'kenji', face: 'think', text: 'What about that helmet behind your throne? Looks about your size.' },
          { who: 'emperor', face: 'cry', text: 'That’s battle armour! Have YOU ever tried eating breakfast under five pounds of spikes?' },
          { who: 'emperor', face: 'furious', shake: true, text: "If I can't wear a hat, NOBODY CAN! Feel the weight of an EMPIRE... on your FACE!" },
          { who: 'narrator', text: 'Tip: when the Emperor puts on his spiked helmet, do NOT stomp him. Wait it out, or dodge his fireballs!' },
        ],
        post: [],
      },
    ],
    ending: {
      bg: 'throne',
      left: 'kenji',
      right: 'emperor',
      music: 'story',
      lines: [
        { who: 'emperor', face: 'cry', text: 'I... I lost. To a head half my size.' },
        { who: 'kenji', face: 'sad', text: "Emperor... you didn't need to ban hats. You just needed the right one." },
        { who: 'granny', left: 'granny', face: 'happy', text: 'Did somebody say they need a BIG hat?' },
        { who: 'kenji', left: 'kenji', face: 'shock', text: 'GRANDMA?! How did you get here?' },
        { who: 'granny', left: 'granny', face: 'smug', text: 'Momo gave me your message. I brought my big project. Forty winters of knitting and I only have one stitch left.' },
        { who: 'narrator', text: 'Granny rolled the last loop over one needle. The striped beanie sprang open.' },
        { who: 'emperor', face: 'shock', hat: { emperor: 'beanie' }, text: 'It... it fits. IT FITS!' },
        { who: 'emperor', face: 'joy', text: 'By royal decree: hats are UN-BANNED! And Granny is the new Royal Knitter!' },
        { who: 'sumi', left: 'sumi', face: 'wink', text: 'Hold that pose, Your Majesty. This one’s going in the official portrait!' },
        { who: 'kenji', left: 'kenji', face: 'win', text: 'Thanks, Grandma. Head-fu forever!' },
        { who: 'narrator', bg: 'belfry', left: 'poko', right: 'emperor', shake: true, sfx: 'wallChime', text: 'At the belfry Poko ducked his head. The Emperor tapped the little dawn bell himself. One enormous DONG for hats.' },
        { who: 'narrator', text: 'And so, peace returned to the Valley of Noggins. Everyone wore hats again.' },
        { who: 'narrator', text: 'THE END...?' },
      ],
    },
    repeatEpilogue: 'You saved the hats. Again!',
  };

  const GONTA = {
    title: 'Gonta and the Great Palace Supper',
    retry: 'GONTA STILL HAVE SOUP TO MAKE.',
    epilogue: 'There’s always room for one more.',
    intro: {
      bg: 'gate',
      left: 'gonta',
      right: 'emperor',
      lines: [
        { who: 'narrator', text: 'Snow closed the mountain road. The travelers at the Palace Gate had been waiting since breakfast.' },
        { who: 'narrator', text: 'The smallest traveler asked if he could have tomorrow’s breakfast now.' },
        { who: 'emperor', face: 'smug', text: 'Guard the pantry, Gonta. I want every sack of rice accounted for.' },
        { who: 'gonta', face: 'think', text: 'GONTA CAN COUNT SACKS. GONTA CAN ALSO COUNT HUNGRY HEADS.' },
        { who: 'gonta', face: 'focus', text: 'FIFTY-NINE… SIXTY. NEED BIG POT. NEED BIGGER TABLE.' },
      ],
    },
    chapters: [
      {
        opp: 'bao',
        rank: 0,
        pre: [
          { who: 'gonta', face: 'focus', text: 'BAO, CAN GONTA BORROW BIG POT? SIXTY HUNGRY HEADS AT GATE.' },
          { who: 'bao', face: 'worried', text: 'Last time I lent that pot out, somebody tried to steam me in it.' },
          { who: 'gonta', face: 'worried', text: 'GONTA MAKING RICE SOUP. BAO IS NOT INGREDIENT.' },
          { who: 'bao', face: 'think', text: 'It’s wedged in the stove. Can you lift the heavy side? One slip and I’m a pancake.' },
          { who: 'gonta', face: 'proud', text: 'TEST GONTA IN BOUT. GONTA WIN, GONTA LIFT. BAO STAY BUN.' },
          { who: 'narrator', text: 'Tip: Quake Pound hits grounded rivals anywhere in the arena. Wait for Bao to land.' },
        ],
        post: [
          { who: 'narrator', text: 'Bao gripped one rim in his teeth. Gonta heaved at the other. The pot came free with a pop.' },
          { who: 'bao', face: 'happy', text: 'I’ll start the rice at the gate. You find sixty bowls. Momo knows every kitchen in the valley.' },
        ],
      },
      {
        opp: 'momo',
        rank: 1.5,
        pre: [
          { who: 'gonta', face: 'focus', text: 'MOMO, NEED SIXTY BOWLS FOR SOUP AT GATE. CAN YOU ASK EACH KITCHEN FOR ONE?' },
          { who: 'momo', face: 'happy', text: 'Easy! As soon as I deliver these palace invitations.' },
          { who: 'gonta', face: 'think', text: 'WHEN MOMO FINISH? RICE ALREADY ON STOVE.' },
          { who: 'momo', face: 'worried', text: 'Tomorrow. These are marked URGENT. Tell you what. Beat me and I’ll do the bowls first.' },
          { who: 'gonta', face: 'angry', shake: true, text: 'HUNGRY IS URGENT.' },
        ],
        post: [
          { who: 'momo', face: 'happy', text: 'Bowls first! All sixty at the gate before the first bubble!' },
        ],
      },
      {
        opp: 'poko',
        rank: 2.5,
        pre: [
          { who: 'gonta', face: 'focus', text: 'POKO, RING BELL WHEN SOUP READY? LITTLE ONES AT BACK CAN’T SEE POT.' },
          { who: 'poko', face: 'worried', text: 'Listen. Thunk. My bell’s packed so full of snow I can barely nod.' },
          { who: 'gonta', face: 'smug', text: 'GONTA KNOW THUNK. ONE BOUT WITH GONTA SHAKE SNOW LOOSE.' },
        ],
        post: [
          { who: 'poko', face: 'happy', sfx: 'wallChime', text: 'There! They’ll hear that all the way to the gate. Where will you seat everybody?' },
          { who: 'gonta', face: 'think', text: 'NEED TABLE. SIXTY HEADS LONG.' },
          { who: 'poko', face: 'happy', text: 'Try Kenji’s dojo. He’s got one that long.' },
        ],
      },
      {
        opp: 'kenji',
        rank: 4,
        pre: [
          { who: 'kenji', face: 'focus', text: 'You want the long table? That’s for the champions’ feast. Dojo rules. You have to win it.' },
          { who: 'gonta', face: 'think', text: 'HOW MANY CHAMPIONS SIT AT TABLE?' },
          { who: 'kenji', face: 'smug', text: 'Usually just me. I like to stretch out.' },
          { who: 'gonta', face: 'angry', text: 'MOVE OVER. GONTA BRINGING SIXTY.' },
        ],
        post: [],
      },
    ],
    ending: {
      bg: 'gate',
      left: 'gonta',
      right: 'kenji',
      lines: [
        { who: 'narrator', sfx: 'wallChime', text: 'Poko rang for supper. Momo had laid out sixty bowls. Bao lifted the lid and sixty hungry heads leaned in.' },
        { who: 'kenji', face: 'smug', text: 'There’s your table. I’ll just take my usual champion’s seat by the pot…' },
        { who: 'gonta', face: 'proud', text: 'GONTA WON. GONTA TAKE LADLE. KENJI POUR TEA.' },
        { who: 'emperor', face: 'angry', right: 'emperor', text: 'My pantry! I told you to account for every sack!' },
        { who: 'gonta', face: 'proud', text: 'GONTA DID. THREE SACKS. SIXTY BOWLS. SECONDS FOR LITTLE HEADS.' },
        { who: 'emperor', face: 'think', text: 'And did you count the biggest head in the valley?' },
        { who: 'gonta', face: 'happy', text: 'GONTA GET YOU BIGGER BOWL. SIT WITH EVERYBODY.' },
        { who: 'narrator', text: 'The Emperor squeezed in beside the smallest traveler. The little one slid his bowl halfway between them.' },
        { who: 'narrator', text: 'When the big bowl arrived, the Emperor nudged it down the table for everyone to share.' },
        { who: 'narrator', text: 'The next morning, the road reopened. The table stayed.' },
        { who: 'narrator', text: 'From then on, the supper bell was all the invitation anybody needed.' },
      ],
    },
  };

  HF.STORIES = { kenji: KENJI, gonta: GONTA };

  function speakerInfo(id) {
    if (HF.FIGHTER[id]) return HF.FIGHTER[id];
    return HF.EXTRAS[id] || HF.EXTRAS.narrator;
  }

  // ----------------------------- story flow -----------------------------
  function chapterStage(chapter) {
    return chapter.stage || HF.FIGHTER[chapter.opp].stage;
  }

  class StoryRun {
    constructor(id, diff) {
      this.id = id;
      this.route = HF.STORIES[id];
      this.diff = diff;
      this.ch = 0;
    }
    begin() {
      HF.Game.go(new DialogScene(this.route.intro, () => this.chapter()));
    }
    chapter() {
      const c = this.route.chapters[this.ch];
      HF.Game.go(new CardScene(this.id, c, this.ch, this.route.chapters.length, () => this.dialog(c, c.pre, () => this.fight())));
    }
    dialog(c, lines, onDone) {
      HF.Game.go(new DialogScene({ bg: chapterStage(c), setting: c.setting, left: this.id, right: c.opp, lines }, onDone));
    }
    fight() {
      const c = this.route.chapters[this.ch];
      const skillOffset = HF.storySkillOffset(this.diff, c);
      HF.Game.go(
        new HF.MatchScene({
          mode: 'story',
          players: [
            { id: this.id, ctrl: 'human' },
            { id: c.opp, ctrl: 'ai', difficulty: this.diff, skillOffset },
          ],
          stage: chapterStage(c),
          setting: c.setting,
          rounds: c.boss ? 1 : HF.settings.rounds,
          time: c.boss ? 99 : HF.settings.time,
          boss: !!c.boss,
          hp: c.boss ? [null, 130] : [],
          armor: c.boss ? [null, 1] : [],
          title: this.ch === this.route.chapters.length - 1 ? 'FINAL BATTLE' : undefined,
          onEnd: (res) => (res.winner === 0 ? this.won() : this.lost()),
          onQuit: () => HF.Game.go(new HF.TitleScene()),
        })
      );
    }
    won() {
      const c = this.route.chapters[this.ch];
      const next = () => {
        this.ch++;
        if (this.ch < this.route.chapters.length) this.chapter();
        else HF.Game.go(new DialogScene(this.route.ending, () => this.finish()));
      };
      if (c.post.length) this.dialog(c, c.post, next);
      else next();
    }
    finish() {
      const newArtwork = !HF.unlocks.artwork[this.id];
      const hadGranny = HF.fighterUnlocked(HF.FIGHTER.granny);
      let unlocked = HF.unlocks.emperor ? null : 'emperor';
      HF.unlocks.artwork[this.id] = true;
      HF.unlocks.emperor = true;
      if (!hadGranny && HF.fighterUnlocked(HF.FIGHTER.granny)) unlocked = 'granny';
      HF.saveUnlocks();
      HF.Game.go(new ArtworkScene(this.id, 'View credits',
        () => HF.Game.go(new CreditsScene(this.route, unlocked)), newArtwork,
        newArtwork ? this.route.epilogue : (this.route.repeatEpilogue || this.route.epilogue)));
    }
    lost() {
      HF.Game.go(new ContinueScene(this.id, this.route.retry, () => this.fight(), () => HF.Game.go(new HF.TitleScene())));
    }
  }

  // ----------------------------- story fighter pick -----------------------------
  const STORY_BACK = { x: 405, y: 475, w: 150, h: 46 };

  class FighterGrid {
    constructor(id) {
      this.t = 0;
      this.cols = Math.ceil(HF.FIGHTERS.length / 2);
      this.cards = HF.FIGHTERS.map((f, i) => {
        const row = Math.floor(i / this.cols);
        const count = Math.min(this.cols, HF.FIGHTERS.length - row * this.cols);
        const x = W / 2 + (i % this.cols - (count - 1) / 2) * 150 - 70;
        return { f, x, y: 124 + row * 148, w: 140, h: 134 };
      });
      this.selected = Math.max(0, this.cards.findIndex(({ f }) => f.id === id));
    }
    enter() {
      HF.Music.play('story');
    }
    update(dt) {
      this.t += dt;
      const inp = HF.Input.menu();
      const m = HF.Input.mouse;
      if (inp.back || (m.clicked && HF.UI.inRect(m, STORY_BACK))) {
        HF.Audio.play('back');
        HF.Game.go(new HF.TitleScene());
        return;
      }
      let step = inp.left ? -1 : inp.right ? 1 : 0;
      if (inp.up || inp.down) step = this.selected < this.cols
        ? Math.min(this.cols, this.cards.length - 1 - this.selected) : -this.cols;
      const pointed = m.moved || m.clicked ? this.cards.findIndex((card) => HF.UI.inRect(m, card)) : -1;
      const next = pointed >= 0 ? pointed : (this.selected + step + this.cards.length) % this.cards.length;
      if (next !== this.selected) HF.Audio.play('move');
      this.selected = next;
      const f = this.cards[next].f;
      if ((inp.ok || (m.clicked && pointed >= 0)) && this.isOpen(f)) {
        HF.Audio.play('select');
        this.pick(f.id);
      }
    }
    drawCards(ctx) {
      this.cards.forEach((card, index) => {
        const { f, x, y, w, h } = card;
        const open = this.isOpen(f);
        HF.UI.panel(ctx, x, y, w, h, {
          fill: open ? '#422846' : '#363041', stroke: index === this.selected ? '#ffe14d' : HF.OUTLINE,
          lw: index === this.selected ? 5 : 3,
        });
        this.portrait(ctx, card, open);
        U.text(ctx, f.name, x + w / 2, y + 112, { size: 18, maxWidth: w - 14, color: open ? '#fff' : '#b6b2bb' });
      });
      drawStoryBack(ctx);
    }
  }

  class StoryScene extends FighterGrid {
    isOpen(f) { return HF.fighterUnlocked(f); }
    pick(id) { HF.Game.go(new StoryDifficultyScene(id)); }
    portrait(ctx, { f, x, y, w }, open) {
      ctx.save();
      ctx.globalAlpha = open ? 1 : 0.4;
      HF.drawHead(ctx, f.id, { x: x + w / 2, y: y + 64, r: f.id === 'poko' ? 26 : 35,
        facing: 1, expr: this.cards[this.selected].f === f ? 'happy' : 'idle', t: this.t });
      ctx.restore();
    }
    draw(ctx) {
      HF.UI.backdrop(ctx, this.t, '#5a2a4a', '#6a3358');
      U.text(ctx, 'STORY MODE', W / 2, 49, { size: 46, color: '#ffe14d' });
      U.text(ctx, 'In this valley, everyone is just a head. A bout of Head-Fu settles most arguments.', W / 2, 91, { size: 20, display: false });
      this.drawCards(ctx);
      const f = this.cards[this.selected].f;
      const route = HF.STORIES[f.id];
      const hint = this.isOpen(f) ? HF.t('{title} · {n} fights', { title: HF.t(route.title), n: route.chapters.length })
        : f.id === 'granny' ? 'Finish all ten other stories, including the Emperor’s, to unlock Granny.'
        : 'Finish any story to unlock the Emperor.';
      U.text(ctx, hint, W / 2, 441, { size: 21, display: false });
    }
  }

  function loadArtwork(id, thumbnail = false) {
    const img = new Image();
    img.src = 'assets/endings/' + id + (thumbnail ? '-thumb' : '') + '.webp';
    return img;
  }

  class GalleryScene extends FighterGrid {
    constructor(id) {
      super(id);
      this.count = 0;
      for (const card of this.cards) {
        if (this.isOpen(card.f)) {
          card.image = loadArtwork(card.f.id, true);
          this.count++;
        }
      }
    }
    isOpen(f) { return !!HF.unlocks.artwork[f.id]; }
    pick(id) {
      HF.Game.go(new ArtworkScene(id, 'BACK', () => HF.Game.go(new GalleryScene(id))));
    }
    portrait(ctx, { image, x, y, w }) {
      if (image && image.complete && image.naturalWidth) {
        ctx.drawImage(image, x + 5, y + 9, w - 10, 80);
      } else {
        U.text(ctx, '?', x + w / 2, y + 54, { size: 50, color: '#91879e' });
      }
    }
    draw(ctx) {
      HF.UI.backdrop(ctx, this.t, '#302347', '#473256');
      U.text(ctx, 'GALLERY', W / 2, 49, { size: 46, color: '#ffe14d' });
      U.text(ctx, HF.t('{n} of {total} illustrations', { n: this.count, total: this.cards.length }), W / 2, 91, { size: 22, display: false });
      this.drawCards(ctx);
      const f = this.cards[this.selected].f;
      const hint = this.isOpen(f) ? HF.STORIES[f.id].title : 'Finish this fighter’s story to unlock the illustration.';
      U.text(ctx, hint, W / 2, 441, { size: 21, display: false });
    }
  }

  class ArtworkScene {
    constructor(id, button, onDone, newArtwork = false, epilogue = HF.STORIES[id].epilogue) {
      this.epilogue = epilogue;
      this.id = id;
      this.image = loadArtwork(id);
      this.button = button;
      this.onDone = onDone;
      this.newArtwork = newArtwork;
    }
    update() {
      const inp = HF.Input.menu();
      if (inp.ok || inp.back || HF.Input.mouse.clicked) {
        HF.Audio.play('select');
        this.onDone();
      }
    }
    draw(ctx) {
      ctx.fillStyle = '#201829';
      ctx.fillRect(0, 0, W, H);
      const h = H - 84;
      if (this.image.complete && this.image.naturalWidth) {
        const scale = Math.min(W / this.image.naturalWidth, h / this.image.naturalHeight);
        const w = this.image.naturalWidth * scale, height = this.image.naturalHeight * scale;
        ctx.drawImage(this.image, (W - w) / 2, (h - height) / 2, w, height);
      } else {
        U.text(ctx, 'Loading illustration…', W / 2, h / 2, { size: 22 });
      }
      if (this.newArtwork) U.text(ctx, 'Added to gallery', 26, h + 15, { align: 'left', size: 16, color: '#ffe14d', display: false });
      U.text(ctx, HF.STORIES[this.id].title, 26, h + (this.newArtwork ? 38 : 30), { align: 'left', maxWidth: 680, size: 24 });
      U.text(ctx, this.epilogue, 26, h + 65, { align: 'left', size: 19, maxWidth: 690, display: false, lw: 4 });
      HF.UI.panel(ctx, W - 198, h + 19, 180, 46, { fill: '#503155', r: 10 });
      U.text(ctx, this.button, W - 108, h + 42, { size: 21, maxWidth: 162 });
    }
  }

  function drawStoryBack(ctx) {
    const { x, y, w, h } = STORY_BACK;
    HF.UI.panel(ctx, x, y, w, h, { fill: '#372044', r: 12 });
    U.text(ctx, 'BACK', x + w / 2, y + h / 2, { size: 20 });
  }

  // ----------------------------- difficulty pick -----------------------------
  class StoryDifficultyScene {
    constructor(id) {
      this.id = id;
      this.route = HF.STORIES[id];
      this.t = 0;
      this.back = () => HF.Game.go(new StoryScene(id));
      const pick = (d) => () => {
        HF.store.set('difficulty', d);
        new StoryRun(id, d).begin();
      };
      this.menu = new HF.UI.Menu(
        [
          { label: 'EASY', action: pick('easy'), hint: 'A gentler start to the story.' },
          { label: 'NORMAL', action: pick('normal'), hint: 'A fair fight all the way.' },
          { label: 'HARD', action: pick('hard'), hint: 'Watch out for back-to-back stomps.' },
        ],
        { y: 292, gap: 52, size: 34, hintY: 447, cursor: id, onBack: this.back }
      );
      const d = HF.store.get('difficulty', 'normal');
      this.menu.i = Math.max(0, ['easy', 'normal', 'hard'].indexOf(d));
    }
    enter() {
      HF.Music.play('story');
    }
    update(dt) {
      this.t += dt;
      if (HF.Input.mouse.clicked && HF.UI.inRect(HF.Input.mouse, STORY_BACK)) {
        HF.Audio.play('back');
        this.back();
        return;
      }
      this.menu.update(dt);
    }
    draw(ctx) {
      HF.UI.backdrop(ctx, this.t, '#5a2a4a', '#6a3358');
      U.text(ctx, 'STORY MODE', W / 2, 70, { size: 60, color: '#ffe14d' });
      U.text(ctx, this.route.title, W / 2, 122, { size: 22, display: false, weight: 700, lw: 5 });
      HF.drawHead(ctx, this.id, { x: 170, y: 330, r: 80, facing: 1, expr: 'focus', t: this.t, look: { x: 1, y: 0 } });
      U.text(ctx, 'CHOOSE DIFFICULTY', W / 2, 230, { size: 26 });
      this.menu.draw(ctx);
      drawStoryBack(ctx);
    }
  }

  // ----------------------------- cutscene dialogue -----------------------------
  class DialogScene {
    constructor(script, onDone) {
      this.script = script;
      this.onDone = onDone;
      this.lines = script.lines.map((line) => Object.assign({}, line, { text: HF.t(line.text) }));
      this.stage = script.bg ? new HF.Stage(script.bg, script.setting) : null;
      this.slots = { left: script.left || null, right: script.right || null };
      this.slotT = { left: 1, right: 1 };
      this.faces = {};
      this.hats = {};
      this.t = 0;
      this.shake = 0;
      this.idx = -1;
      this.done = false;
      this.next();
    }

    enter() {
      HF.Music.play(this.script.music || 'story');
    }

    next() {
      this.idx++;
      if (this.idx >= this.lines.length) {
        if (!this.done) {
          this.done = true;
          this.onDone();
        }
        return;
      }
      const l = this.lines[this.idx];
      if (l.bg || (l.setting && this.stage)) this.stage = new HF.Stage(l.bg || this.stage.def.id, l.setting);
      for (const side of ['left', 'right']) {
        if (l[side] && l[side] !== this.slots[side]) {
          this.slots[side] = l[side];
          this.slotT[side] = 0;
        }
      }
      // a speaker who isn't on stage yet walks in on their own side
      if (l.who !== 'narrator' && this.slots.left !== l.who && this.slots.right !== l.who) {
        const side = l.who === this.script.left ? 'left' : 'right';
        this.slots[side] = l.who;
        this.slotT[side] = 0;
      }
      if (l.face) this.faces[l.who] = l.face;
      if (l.hat) Object.assign(this.hats, l.hat);
      if (l.hat) HF.Audio.play('unlock');
      if (l.sfx) HF.Audio.play(l.sfx);
      if (l.shake) this.shake = 0.35;
      this.chars = 0;
      this.lineT = 0;
    }

    update(dt) {
      this.t += dt;
      this.lineT += dt;
      this.shake = Math.max(0, this.shake - dt);
      for (const s of ['left', 'right']) this.slotT[s] = Math.min(1, this.slotT[s] + dt * 3);
      if (this.stage) this.stage.update(dt);
      if (this.done) return;
      const l = this.lines[this.idx];
      const before = this.chars;
      this.chars = Math.min(l.text.length, this.chars + dt * 45);
      const voice = speakerInfo(l.who).voice || 1;
      if (Math.floor(this.chars / 2) !== Math.floor(before / 2) && this.chars < l.text.length && l.text[Math.floor(this.chars)] !== ' ') HF.Audio.play('blip', voice);
      const inp = HF.Input.menu();
      if (inp.back) {
        HF.Audio.play('back');
        this.done = true;
        this.onDone();
        return;
      }
      if (inp.ok || HF.Input.mouse.clicked || HF.Input.hits.has('KeyW') || HF.Input.hits.has('ArrowUp') || HF.Input.hits.has('ArrowDown')) {
        if (this.chars < l.text.length) this.chars = l.text.length;
        else {
          HF.Audio.play('move');
          this.next();
        }
      }
    }

    draw(ctx) {
      const sx = this.shake > 0 ? U.rand(-6, 6) : 0, sy = this.shake > 0 ? U.rand(-6, 6) : 0;
      ctx.save();
      ctx.translate(sx, sy);
      if (this.stage) {
        this.stage.drawBack(ctx);
        this.stage.drawFront(ctx);
        ctx.fillStyle = 'rgba(15,8,30,0.35)';
        ctx.fillRect(-10, -10, W + 20, H + 20);
      } else HF.UI.backdrop(ctx, this.t, '#2a2050', '#33285e');
      if (this.done) {
        ctx.restore();
        return;
      }
      const l = this.lines[this.idx];
      const talking = this.chars < l.text.length;
      for (const side of ['left', 'right']) {
        const id = this.slots[side];
        if (!id) continue;
        const L = side === 'left';
        const speaking = l.who === id;
        const def = HF.FIGHTER[id];
        const size = def ? Math.sqrt(def.stats.radius / 46) : 1;
        const slide = U.easeOutCubic(this.slotT[side]);
        const x = (L ? 210 : W - 210) + (1 - slide) * (L ? -320 : 320);
        const bob = speaking ? Math.abs(Math.sin(this.t * 7)) * 8 : Math.sin(this.t * 2 + (L ? 0 : 1)) * 3;
        HF.drawHead(ctx, id, {
          x,
          y: 268 - bob,
          r: 88 * size * (speaking ? 1.05 : 1),
          facing: L ? 1 : -1,
          expr: this.faces[id] || 'idle',
          look: { x: L ? 0.7 : -0.7, y: 0 },
          talk: speaking && talking ? (Math.floor(this.t * 12) % 2 ? 1 : 0.2) : 0,
          blink: (this.t * 0.6 + (L ? 0 : 0.5)) % 3 < 0.08 ? 1 : 0,
          t: this.t,
          hat: this.hats[id],
          alpha: speaking || l.who === 'narrator' ? 1 : 0.8,
        });
      }
      const shown = l.text.slice(0, Math.floor(this.chars));
      if (l.decree) {
        // royal scroll
        ctx.save();
        ctx.translate(W / 2, 200);
        ctx.rotate(-0.02);
        HF.UI.panel(ctx, -250, -120, 500, 240, { fill: '#f6e3b4', r: 10 });
        for (const s of [-1, 1]) {
          U.roundRect(ctx, -270, s * 120 - 14, 540, 28, 14);
          ctx.fillStyle = '#c9a25c';
          ctx.fill();
          ctx.lineWidth = 4;
          ctx.strokeStyle = HF.OUTLINE;
          ctx.stroke();
        }
        ctx.font = U.font(26);
        U.wrap(ctx, shown, 430).forEach((s, i) => U.text(ctx, s, 0, -60 + i * 34, { size: 26, color: '#8a1c1c', stroke: false }));
        ctx.restore();
      }
      const info = speakerInfo(l.who);
      const narr = l.who === 'narrator';
      if (!l.decree) HF.UI.panel(ctx, 40, 392, 880, 134, { fill: narr ? 'rgba(20,14,40,0.92)' : 'rgba(255,255,255,0.96)' });
      if (!narr) {
        const tagW = Math.max(150, HF.t(info.name).length * 15 + 40);
        const tx = this.slots.right === l.who ? 900 - tagW : 60;
        HF.UI.panel(ctx, tx, 368, tagW, 40, { fill: info.color, r: 12 });
        U.text(ctx, info.name, tx + tagW / 2, 389, { size: 22 });
      }
      ctx.font = U.font(22, false, 600);
      const lines = U.wrap(ctx, narr && l.decree ? '' : shown, 820);
      lines.forEach((s, i) => U.text(ctx, s, 66, 436 + i * 31, { size: 22, display: false, weight: 600, align: 'left', color: narr ? '#ffe9a8' : HF.OUTLINE, stroke: false }));
      if (!talking && Math.floor(this.t * 3) % 2 === 0) U.text(ctx, '▼', 890, 505, { size: 20, color: '#ff4d6d', stroke: false });
      ctx.restore();
      U.text(ctx, HF.Input.touch.enabled ? 'TAP TO ADVANCE' : 'ENTER next · ESC skip', W - 16, 16, { size: 13, display: false, weight: 600, align: 'right', lw: 3, color: '#e8e2ff' });
    }
  }

  // ----------------------------- stage card -----------------------------
  class CardScene {
    constructor(id, c, i, total, onDone) {
      this.id = id;
      this.c = c;
      this.i = i;
      this.total = total;
      this.onDone = onDone;
      this.t = 0;
      this.stage = new HF.Stage(chapterStage(c), c.setting);
      this.done = false;
    }
    enter() {
      HF.Music.stop(0.3);
      HF.Audio.play('round');
    }
    update(dt) {
      this.t += dt;
      this.stage.update(dt);
      const inp = HF.Input.menu();
      if (!this.done && (this.t > 2.6 || (this.t > 0.4 && (inp.ok || HF.Input.mouse.clicked)))) {
        this.done = true;
        this.onDone();
      }
    }
    draw(ctx) {
      this.stage.drawBack(ctx);
      ctx.fillStyle = 'rgba(15,8,30,0.55)';
      ctx.fillRect(0, 0, W, H);
      const opp = HF.FIGHTER[this.c.opp];
      const k = U.easeOutBack(Math.min(1, this.t * 2.5));
      const final = this.i === this.total - 1;
      const hero = HF.FIGHTER[this.id];
      const label = HF.t(final ? 'FINAL STAGE {n} / {total}' : 'STAGE {n} / {total}', { n: this.i + 1, total: this.total });
      U.text(ctx, label, W / 2, 90, { size: 54 * k, color: final ? '#ff4d4d' : '#ffe14d' });
      HF.drawHead(ctx, hero.id, { x: 260 - (1 - k) * 300, y: 270, r: 84 * Math.sqrt(hero.stats.radius / 46), facing: 1, expr: 'focus', t: this.t, look: { x: 1, y: 0 } });
      const or = 84 * Math.sqrt(opp.stats.radius / 46);
      HF.drawHead(ctx, opp.id, { x: 700 + (1 - k) * 300, y: 270, r: or, facing: -1, expr: this.c.boss ? 'furious' : 'smug', t: this.t, look: { x: -1, y: 0 } });
      U.text(ctx, 'VS', W / 2, 270, { size: 80 * k, maxWidth: 236, color: '#ff4d6d' });
      U.text(ctx, opp.name, 700, 400, { maxWidth: 430, size: 30, color: opp.color });
      U.text(ctx, opp.title, 700, 430, { size: 18, display: false, weight: 700, lw: 4 });
      U.text(ctx, hero.name, 260, 400, { maxWidth: 430, size: 30, color: hero.color });
      U.text(ctx, this.stage.def.name.toUpperCase(), W / 2, 490, { size: 24, color: '#fff' });
    }
  }

  // ----------------------------- continue? -----------------------------
  class ContinueScene {
    constructor(id, message, retry, quit) {
      this.id = id;
      this.message = message;
      this.t = 0;
      this.menu = new HF.UI.Menu(
        [
          { label: 'RETRY', action: retry },
          { label: 'GIVE UP', action: quit },
        ],
        { y: 420, gap: 50, size: 32 }
      );
    }
    enter() {
      HF.Music.stop(0.05);
      HF.Music.play('defeat');
    }
    update(dt) {
      this.t += dt;
      this.menu.update(dt);
    }
    draw(ctx) {
      HF.UI.backdrop(ctx, this.t, '#22203a', '#2b2846');
      U.text(ctx, 'CONTINUE?', W / 2, 80, { size: 64, color: '#ffe14d' });
      HF.drawHead(ctx, this.id, { x: W / 2, y: 240, r: 90, facing: 1, expr: 'cry', t: this.t });
      U.text(ctx, this.message, W / 2, 360, { size: 19, display: false, weight: 700, lw: 5 });
      this.menu.draw(ctx);
    }
  }

  // ----------------------------- credits -----------------------------
  const CREDITS = [
    ['HEAD-FU REBOUND', 64, '#ffe14d'],
    ['The Way of the Noggin', 26, '#ffd6f0'],
    ['', 30],
    ['GAME CAST', 30, '#7bdff2'],
    ['Kenji  -  The Hothead', 22],
    ['Momo  -  The Pink Blur', 22],
    ['Bao  -  The Steamed Bun', 22],
    ['Nori  -  The Hat Smuggler', 22],
    ['Sensei Fuzz  -  The Ancient Eyebrows', 22],
    ['Yuki  -  The Frost Ninja', 22],
    ['Sumi  -  The Runaway Doodle', 22],
    ['Gonta  -  The Mountain', 22],
    ['Poko  -  The Bell Ringer', 22],
    ['Emperor Megadome  -  The Biggest Head', 22],
    ['Granny  -  The Royal Knitter', 22],
    ['', 30],
    ['BASED ON', 30, '#7bdff2'],
    ['a lost Flash classic,', 22],
    ['reincarnated for the modern web', 22],
    ['', 30],
    ['MUSIC & SOUND', 30, '#7bdff2'],
    ['synthesized live, 8-bit style', 22],
    ['', 40],
    ['THANK YOU FOR PLAYING!', 40, '#ffe14d'],
  ];
  const CREDIT_HEADS = HF.FIGHTERS.map((f) => f.id);

  class CreditsScene {
    constructor(route, unlocked) {
      this.emperorHat = route === KENJI ? 'beanie' : null;
      this.t = 0;
      this.unlocked = unlocked;
      this.scroll = 0;
      this.doneT = 0;
      this.fx = new HF.FX();
    }
    enter() {
      HF.Music.stop(0.1);
      HF.Music.play('title');
    }
    height() {
      return CREDITS.reduce((a, c) => a + c[1] * 1.5, 0);
    }
    update(dt) {
      this.t += dt;
      this.fx.update(dt);
      const inp = HF.Input.menu();
      const speed = HF.Input.keys.has('Enter') || HF.Input.keys.has('Space') ? 200 : 55;
      if (this.scroll < this.height() + H * 0.55) this.scroll += dt * speed;
      else {
        if (this.doneT === 0) {
          HF.Audio.play(this.unlocked ? 'unlock' : 'cheer');
          this.fx.confetti(120);
        }
        this.doneT += dt;
        if (this.doneT > 1 && (inp.ok || inp.back || HF.Input.mouse.clicked)) HF.Game.go(new HF.TitleScene());
      }
      if (inp.back && this.doneT === 0) this.scroll = this.height() + H * 0.55;
    }
    draw(ctx) {
      HF.UI.backdrop(ctx, this.t, '#2a2050', '#33285e');
      let y = H + 20 - this.scroll;
      for (const [s, size, color] of CREDITS) {
        if (s && y > -60 && y < H + 60) U.text(ctx, s, W / 2, y, { size, color: color || '#fff', display: size >= 30 });
        y += size * 1.5;
      }
      // a parade of heads along the bottom
      CREDIT_HEADS.forEach((id, i) => {
        const x = ((i * (W + 200) / CREDIT_HEADS.length + this.t * 60) % (W + 200)) - 100;
        const hop = Math.abs(Math.sin(this.t * 4 + i)) * 20;
        HF.drawHead(ctx, id, { x, y: 495 - hop, r: id === 'emperor' ? 34 : 26, facing: 1, expr: i % 2 ? 'happy' : 'win', t: this.t + i, hat: id === 'emperor' ? this.emperorHat : null });
      });
      if (this.doneT > 0) {
        const k = U.easeOutBack(Math.min(1, this.doneT * 2));
        ctx.save();
        ctx.translate(W / 2, 220);
        ctx.scale(k, k);
        HF.UI.panel(ctx, -300, -150, 600, 300, { fill: 'rgba(40,20,70,0.95)' });
        if (this.unlocked) {
          U.text(ctx, 'NEW FIGHTER UNLOCKED!', 0, -110, { size: 36, color: '#ffe14d' });
          HF.drawHead(ctx, this.unlocked, { x: 0, y: -10, r: 64, facing: 1, expr: 'sparkle', t: this.t, hat: this.unlocked === 'emperor' ? this.emperorHat : null });
          U.text(ctx, HF.FIGHTER[this.unlocked].name, 0, 90, { size: 30, color: '#c9a7ff' });
          const hint = this.unlocked === 'granny' ? 'Play as Granny in Story and Versus.' : 'Play as Emperor Megadome in Story and Versus.';
          U.text(ctx, hint, 0, 122, { maxWidth: 550, size: 17, display: false, weight: 700, lw: 4 });
        } else {
          U.text(ctx, 'THE END', 0, 0, { size: 60, color: '#ffe14d' });
        }
        ctx.restore();
        if (this.doneT > 1) U.text(ctx, HF.Input.touch.enabled ? 'TAP TO ADVANCE' : 'press ENTER', W / 2, 410, { size: 18, display: false, weight: 700, lw: 4 });
      }
      this.fx.draw(ctx);
    }
  }

  HF.GalleryScene = GalleryScene;
  HF.StoryScene = StoryScene;
  HF.DialogScene = DialogScene;
  HF.CreditsScene = CreditsScene;
})();
