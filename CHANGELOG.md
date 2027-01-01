# Changelog

All notable changes to Head-Fu Rebound are documented here. Format loosely follows
[Keep a Changelog](https://keepachangelog.com/); versions follow
[semantic versioning](https://semver.org/). Each release keeps the previous
codename until a new one is chosen.

## [Unreleased]

### Changed

- **Revised dialogue in all eleven stories, in English and Russian.** Follow the clues on Momo’s muddy letter, find out why Yuki and Momo both want to carry the fox cub, and hear Kenji’s request for Poko after their fight.
- **Hard opponents chain stomps and break out of corners.** They follow you through rebounds, spot repeated jumps and move aside after a clash. In 528 tests per situation, Hard bots escaped a second corner stomp 343 times, up from 138. They landed a second stomp on a moving opponent 150 times, up from 95.
- **The difficulty levels have moved up.** Easy uses the previous Normal opponents and Normal uses the previous Hard opponents. Hard stories start at VS CPU strength and get tougher, including Kenji’s final boss. In 1,100 simulated rounds, a Kenji who only followed and jumped won 40 times on Hard, down from 1,047. Health, damage and recovery times are unchanged.

### Fixed

- **The score at zero decides the round.** Combat freezes during TIME! A shot already in flight can no longer steal a win after the buzzer. If both fighters have the same percentage of health left, those shots disappear before sudden death starts.

## [v1.10.0 "A Head in Motion"] — 2026-12-24

### Added

- **Try Momentum in Options.** Choose Low or High to coast farther and take longer to turn on the ground and in midair. Press the opposite direction to brake. At full speed on the ground, Kenji slides about 15 pixels on Off, 31 on Low and 63 on High. The experiment defaults to Off, which keeps the original movement and bot behavior.
- **Bots brake earlier with Momentum.** Both fighters use the same movement rules. We adjusted bot balance for each level. In the standard simulation against the other ten fighters on Normal, each Hard bot scored 67–75% on Low and 67–74% on High. Draws count as half a win.

### Fixed

- **Options arrows respond where you tap.** The left arrow now lowers the setting even when the displayed value is short.

## [v1.9.1 "Control the controls"] — 2026-12-16

### Changed

- **Touch controls are easier to hit.** In solo and two-player fights, the arrows, Jump and Special sit farther apart and accept taps beyond their circles. You can slide between the arrows without losing movement. These changes apply both below and over the arena.

## [v1.9.0 "Control the controls"] — 2026-12-10

### Changed

- **Choose where Android touch controls appear.** By default, both players’ buttons and Pause sit below the arena so the whole floor stays visible. For a larger arena, set **Touch Controls** to **Over Arena** in **Options**. The app remembers your choice.

## [v1.8.0 "Knitting with no hands"] — 2026-11-28

### Added

- **Granny joins the roster.** Finish all ten other stories, including the Emperor’s, to play as the Royal Knitter in Story and Versus. Past endings count. Her Loose End special rolls along the floor, rebounds off one wall and trips a rival for 5 damage.
- **Granny and the Blanket Bout.** Track down the pieces of the dojo blanket, flirt over tea with Sensei Fuzz and face Kenji in Granny’s Workroom. Finishing her four-fight story earns her Gallery illustration.
- **Granny fights on even terms with the starting roster.** With 132 health, she won 49.5% of her Easy bot fights, 52.1% on Normal and 53.4% on Hard across 4,500 bouts per difficulty against the nine starting fighters.

### Changed

- **Game guides.** The README now covers all eleven stories and both players’ controls. The guides cover fighter stats, move timings, story opponents, Gallery unlocks and arena themes. [Game guides for v1.8.0](https://github.com/AlexeyMalafeev/head-fu-remake/blob/v1.8.0/docs/README.md)

## [v1.7.0 "Story Heading"] — 2026-11-28

### Added

- **Story scenes now show the valley changing around the fighters.** Follow Nori’s numbered hats downriver, watch Sumi’s swallows fill the gallery wall, and see a cart turn at Poko’s lantern signal.

### Changed

- **All ten stories have revised English and Russian dialogue.** Trace the postmarks on Momo’s letter, hear the bell Bao rehearsed for his circus act, and follow two sets of pawprints through Yuki’s mountain pass.
- **Story progress is easier to follow.** Stage totals include the finale, multi-round finales show the round number, and Retry waits for your choice after a loss. Difficulty selection shows your fighter before the first opponent is revealed.
- **Every ending illustration now includes the fighter’s epilogue, even on your first clear.** Revisit it in the Gallery, where Momo and Yuki have new illustrations and thumbnails.

## [v1.6.0 "Story Heading"] — 2026-11-27

### Added

- **All ten fighters have a story.** Every route has at least four fights. Follow five clues with Momo, rehearse a five-bout circus act with Bao, or help Yuki guide a fox cub home across four arenas.
- **Collect ten ending illustrations.** Finish a fighter’s story on any difficulty to reveal their artwork and keep it in the title-screen Gallery.

## [v1.5.0 "Head Start"] — 2026-11-21

### Changed

- **Easy now plays like the former Normal.** Normal and Hard bots lead moving
  opponents when lining up a stomp and jump on openings against stunned or
  frozen rivals. Each fighter has individually tuned reflexes and aim. In
  the standard simulation, each new Normal bot scored 84–97% against the
  other nine former Normal bots. Each Hard bot scored 66–72% against the
  other nine new Normal bots. Draws count as half a win.
- **Emperor Megadome fires diagonally downward in midair.** Tap special
  during a jump to shoot ahead and below you while you keep moving.
  Ground fireballs and the story boss’s alternating rage shots still work
  as before.

## [v1.4.1 "Head Start"] — 2026-11-20

### Fixed

- **Story Mode fighter selection runs more smoothly.** The game now draws the grayed-out portraits once and reuses them while you choose a fighter.

## [v1.4.0 "Head Start"] — 2026-11-20

### Added

- **Gonta has his own story.** In *Gonta and the Great Palace Supper*, fight
  four bouts to feed travelers stranded by a snowstorm, then see Gonta’s own
  ending. Pick Kenji or Gonta when opening Story Mode. Fighters without a story
  are grayed out.

### Changed

- **Gonta’s Quake Pound shakes the whole floor.** A grounded rival anywhere in
  the arena takes 10 damage (up from 4) and is stunned for 1.5 seconds (up from
  1 second). Jump before impact to dodge it. Computer Gonta can use it from
  across the arena. To balance the stronger wave, Gonta loses his 30% stomp
  damage reduction and his base stomp power drops from 16 to 11. His win rate
  against the other regular fighters went from 51% to 49% across the same
  800 normal-difficulty bot fights. A second set of 1,600 fights gave him 51%.

## [v1.3.0 "Head Start"] — 2026-11-19

### Added

- **A home arena and theme for every fighter.** Meet Momo on Courier Bridge,
  Nori in the Hidden Hat Shop, Sumi in Portrait Hall and Poko in the Palace
  Belfry. Six new chiptunes give all ten arenas their own music. Story opponents
  fight in their home arenas, and all ten arenas are available in versus.

## [v1.2.0 "Head Start"] — 2026-11-19

### Added

- **Android startup artwork.** Nori, Sumi and Poko take center stage in a
  lantern-lit courtyard. Tap the artwork to open the main menu and start
  the music.

- **Poko the Bell Ringer.** Play Poko in versus or meet him at the palace
  gate before the Emperor's fight. Press Special in midair and touch either
  wall to ring his bell and rebound upward into the arena. Poko starts with
  142 health, 322 pixels per second of movement speed, a jump speed of 910
  pixels per second and 15 base stomp damage. He scored 52% across 800
  normal bot fights against the other regular fighters.

- **Sumi the Runaway Doodle.** Play Sumi in versus or meet her by the
  palace portraits in Kenji's story. Ink Recall marks a spot on the ground
  or in the air and lets her return within two seconds if the spot is clear.
  Sumi starts with 94 health, a movement speed of 340 pixels per second,
  a jump speed of 945 pixels per second and 12 base stomp damage. She
  scored 54% across 800 normal bot fights against the other regular fighters.

- **Nori the Hat Smuggler.** Play Nori in versus or meet him at the Lantern
  Market in Kenji's story. His Pop-Up Hat briefly launches rivals and stuns
  them when they land, setting up a stomp without dealing damage itself.
  Nori starts with 110 health, 340 pixels per second of movement speed,
  a jump speed of 880 pixels per second and 11 base stomp damage. He won
  47% of 800 normal bot fights against the other regular fighters.

### Changed

- **Fighter select layout.** The nine regular fighters fill a 3 × 3 grid.
  Emperor Megadome and Random sit together in a separate row underneath.

- **New Android app icon** showing Kenji landing a stomp on Momo. The icon
  also follows your launcher’s shape and supports themed colors.

## [v1.1.0 "Head Start"] — 2026-11-15

### Added
- **Version on the title screen**: the bottom-right corner shows the version
  and its release codename.
- **Repeatable balance checks**: seeded fight simulations, a separate table
  for the six regular fighters, and automated checks on GitHub pushes and
  pull requests. Checks also keep the game and Android release versions in sync.
- **Russian language**: choose English or Русский in Options. Menus, controls,
  fighter names and moves, story dialogue, battle messages and credits are
  translated, with Cyrillic fonts and a saved language preference.
- Translation checks cover the roster, stages, story, saved language and text layout.

### Changed
- **Closer regular-fighter balance**: reduced Momo's health (80 to 73) and
  stomp power (9 to 8), reduced Yuki's health (95 to 85) and stomp power
  (11 to 10), increased Sensei Fuzz's health (110 to 125), speed (260 to
  270) and stomp power (12 to 13), and increased Bao's health (115 to 125).
  Kenji, Gonta and the Emperor keep their stats. In normal-vs-normal bot
  fights against the other five regular fighters (200 fights per matchup,
  seed 20261115), win rates changed: Kenji 49% to 50%, Momo 63% to 51%,
  Gonta 47% to 47%, Sensei Fuzz 31% to 48%, Yuki 64% to 51%, Bao 46% to
  53%. A second seed gave a 46–56% spread; human play may differ.
- **Head-Fu Rebound** is the new name, shown on the title screen, in the
  credits, in the browser tab and on the Android app.

## [v1.0.0 "Head Start"] — 2026-10-30

The ancient art of Head-Fu, reborn: the first release of the remake.

### Added
- **Six fighters and an unlockable boss**, each with a special move: Kenji's
  Sky Step, Momo's Zoom Dash, Gonta's Quake Pound, Sensei Fuzz's
  Brow-copter, Yuki's Frost Breath, Bao's Spring Bun, and Emperor
  Megadome's Royal Rage
- **Stomp combat**: land on the other head to damage it, harder from
  higher; jump into a falling head to CLANG and block the stomp. Timed
  rounds, single round or best of 3 or 5, sudden death on a tie
- **Story mode**: Kenji's quest against the Emperor's ban on hats, six
  fights with cutscenes, a final boss with a spiked helmet and a rage mode;
  beating it unlocks the Emperor for versus play
- **VS CPU** with three difficulties, and **VS Player 2** on one keyboard,
  two gamepads or one touchscreen, where each player gets their own set of
  on-screen buttons (player 1 bottom left, player 2 bottom right)
- Six stages, nine synthesised music tracks, comic hit words and effects
- Keyboard, gamepad, mouse and multi-touch controls
- **Android app**: a landscape `WebView` build with touch controls, pause on
  Back or when switching away, and volume keys
- Headless tests for music, input and AI-vs-AI balance
  (`tests/run-tests.sh`)
- Developer documentation: `AGENTS.md`, `BACKLOG.md`, this changelog,
  and a history of the original game in `README.md`
