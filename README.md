# Head-Fu Rebound — The Way of the Noggin

A remake of the lost Flash game *Head-Fu*: two comic anime heads with no bodies, fighting by jumping on each other's heads.

Play in a browser or on Android, with keyboard, gamepad or touch controls. For detailed rules, story routes and guides to each game system, open the [game documentation](docs/README.md).

## History

*Head-Fu* was a small Flash game I made in the early 2000s, one of the first games I ever wrote. Two disembodied heads bounced around an arena, and the only way to win was to land on your opponent's head.

It never left my computer: there was no repository and no copy online. Around 2010, a move to a new machine went without a proper backup, and the game was lost for good.

This remake rebuilds it from memory. The code, drawings, characters, story and music are all new. It keeps the core idea, two heads stomping each other, and adds what the original never had: a roster of fighters with special moves, a story mode, computer opponents, gamepad and touch controls, and an Android app. This time it lives in git.

## Play in a browser

Download **Source code (zip)** from the latest release, extract the whole folder, and open `index.html` in a browser. Keep the `js` and `assets` folders beside it. [Latest release](https://github.com/AlexeyMalafeev/head-fu-remake/releases/latest)

The game uses Google Fonts when online and system fonts when offline.
The title screen shows the version and release codename in the bottom-right corner.

## Android

Download `app-debug.apk` from the latest release, open it on your Android phone or tablet, and follow the installation prompts. If Android asks, allow installation from the browser or file manager you used to open the APK. [Download the Android app](https://github.com/AlexeyMalafeev/head-fu-remake/releases/latest/download/app-debug.apk)

The Android app icon shows red-headband Kenji landing a stomp on pink-haired Momo.

Tap the opening artwork to enter the main menu and start the music.

The app plays in landscape and supports touch controls and gamepads. By default, both players’ buttons sit below the arena, with Pause in the middle. For a larger arena, open **Options**, select **Touch Controls** and choose **Over Arena**. Choose **Below Arena** to move the buttons back. In both layouts, you can tap just outside a button’s circle and slide between the arrows to change direction.

Press Android Back or the on-screen pause button to pause. The game also pauses when you switch to another app. Use the volume keys to adjust the volume.

## How to play

- Land on the other head to damage it. A faster fall hits harder. Release Jump early for a short hop.
- Jump up into a falling opponent for a **CLANG**. You block the stomp and both bounce off.
- Every fighter has a special move. Find yours in the [fighter table](#fighters).
- Knock out your opponent to win the round. If time runs out, the fighter with the higher percentage of health left wins. Shots still in flight disappear. If the percentages are equal, the next hit that deals damage wins.

| Keyboard | Move | Jump | Special |
|---|---|---|---|
| Player 1 | A / D | W or Space | S or F |
| Player 2 | ← / → | ↑ | ↓, slash (/), or numpad 0 |

In Story Mode and VS CPU, you can use either player's keys. Press Esc or P to pause. Use the arrow keys or WASD and Enter in menus, or click with the mouse. When two players pick fighters on one keyboard, player 1 confirms with Space and player 2 with Enter.

**Gamepad.** The first connected pad controls player 1. On a standard pad, use the left stick or D-pad to move. Up, A or Y jumps. Down, B or X uses your special. Start pauses the fight.

**Touch.** Tap to choose menu items. In a solo fight, hold the arrows on the left to move and use Jump and Special on the right. In a two-player fight, each player gets all four buttons on their half of the screen. Player 1 picks a fighter first and plays on the left.

**Momentum (experimental).** Open **Options** and select **Momentum**. **Off** is the default and keeps the original movement. On **Low**, you coast farther when you let go and need more time to turn, even in midair. **High** gives you the longest slide. Press the opposite direction to brake. Both fighters use the same setting, including computer opponents.

## Modes

In Story Mode and VS CPU, **Easy** plays like Normal in v1.10.0, and **Normal** plays like the old Hard. **Hard** opponents spot repeated jumps, chase you through a rebound to land another stomp and try to escape when you pin them against a wall.

- **Story Mode.** Choose one of the nine starting fighters, then Easy, Normal or Hard. Finish any story on any difficulty to unlock Emperor Megadome in Story and both versus modes. Complete all ten routes, including the Emperor’s, to unlock Granny in those same modes. Previously collected endings count.
- **Gallery.** Completing a fighter’s story reveals their ending illustration and epilogue before the credits. Open Gallery from the title screen to revisit them. Your collection stays in the browser or app where you earned it. Complete the Emperor’s own story to collect his illustration.
- **VS CPU.** Pick your fighter and opponent, choose Easy, Normal or Hard, then pick an arena.
- **VS Player 2.** Share a keyboard or touchscreen, or connect two gamepads. In both versus modes, the nine starting fighters fill a 3 × 3 grid with the Emperor, Granny and Random below. Choose any of the eleven arenas or select Random. Each arena has its own battle theme.
- **How to Play.** See the fight rules, controls and special moves for your unlocked fighters.
- **Options.** Adjust music and sound effects separately, toggle fullscreen, or change the match rules. Round times are 30, 45, 60, 90 or 99 seconds. Choose a single round, best of three (two wins), or best of five (three wins). The default is best of three with 60-second rounds.

The game starts in English. For Russian menus, fighter descriptions, dialogue, battle messages and credits, open **Options**, select **Language / Язык** and choose **Русский**. The change takes effect immediately and is saved with your settings.

### Stories

Each stage card shows the fight number and the total, including the finale. During dialogue, press Enter or tap to finish the current line and again to advance. Esc skips the current conversation. After a loss, **Retry** starts the same fight from round one. **Give Up** returns to the title. Starting a story again takes you back to its first chapter.

| Story | Fights | What brings you into the arena |
|---|---:|---|
| Kenji and the Great Hat Ban | 9 | Overturn the Emperor’s ban and save Grandma’s headband. |
| Momo and the Undelivered Letter | 5 | Trace the postmarks on a thirty-year-old letter with a missing address. |
| Gonta and the Great Palace Supper | 4 | Feed the travelers stranded by a snowstorm at the Palace Gate. |
| Sensei Fuzz Takes Flight | 4 | Learn to steer a pair of flying eyebrows well enough to follow the sparrows. |
| Yuki and the Smallest Pawprint | 4 | Follow the tracks through the pass to reunite a fox cub with his mother. |
| Bao Jumps Off the Menu | 5 | Rehearse a circus act before the evening’s acrobats are announced. |
| Nori’s First Hat Regatta | 4 | Turn forty festival hats swept downstream into a boat race. |
| Sumi and the Empty Wall | 4 | Find a way to paint movement on the gallery wall overlooking the bridge. |
| Poko’s Silent Watch | 4 | Guide carts through the fog when the drivers can’t tell the bell from its echo. |
| Megadome’s Day Off | 4 | Slip out of the palace for a quiet cup of tea. |
| Granny and the Blanket Bout | 4 | Gather the pieces of the old dojo blanket and challenge Kenji for the right to decide its fate. |

Story fights use your round and timer settings, with one exception. Kenji faces the Emperor in a single 99-second round. Wait for his helmet spikes to retract before stomping. At half health he enters rage and starts mixing arcing fireballs into his ground shots. See [story routes and Gallery rewards](docs/stories.md) for the opponents in each fight.

## Fighters

| Fighter | Home arena | Style | Special |
|---|---|---|---|
| Kenji | Dojo Courtyard | Balanced | **Sky Step.** Press Jump again or tap Special in midair for a second jump. Landing or stomping refreshes it. |
| Momo | Courier Bridge | Small, fastest, fragile | **Zoom Dash.** Dash sideways, invulnerable, and bonk anyone in the way. |
| Gonta | Palace Gate | Slow and heavy, with 150 health | **Quake Pound.** Slam into the floor. A grounded opponent anywhere in the arena takes 10 damage and a 1.5-second stun. |
| Sensei Fuzz | Bamboo Grove | Floaty | **Brow-copter.** Hold Special in the air to hover on flapping eyebrows. |
| Yuki | Frosty Pass | Fast | **Frost Breath.** Fire a snowflake to freeze your opponent. Stomp the ice for bonus damage. |
| Bao | Lantern Market | Bouncy | **Spring Bun.** Hold Special on the ground to charge, then release to launch. Stomps bounce off Bao while he charges. |
| Nori | Hidden Hat Shop | Quick on the ground, modest jump, light stomps | **Pop-Up Hat.** Plant a spring hat on the ground. It pops a rival into the air and stuns them for one second after landing. The hat deals no damage. Jump clear or wait for it to expire. |
| Sumi | Portrait Hall | Small and fragile, with precise air control | **Ink Recall.** Tap Special to mark your position on the ground or in the air. Tap again within two seconds to return. A rival covering the mark blocks the return. |
| Poko | Palace Belfry | Sturdy, with a low jump and heavy stomps | **Wall Chime.** Tap Special in midair, then touch either wall to bounce up and back into the arena. Works once before landing and has a short cooldown. |
| Emperor Megadome | Throne Room | Biggest head, unlockable | **Royal Rage.** Shoot a fireball straight ahead on the ground or diagonally down in the air. |
| Granny | Granny’s Workroom | Nimble, with 132 health, unlockable | **Loose End.** Tap Special on the ground to roll a ball of yarn. It trips a rival for 5 damage and can catch them on the way back from a wall. |

For exact stats, damage and move timings, see the [fighter reference](docs/fighters.md) and [combat rules](docs/combat.md). Release history is in the [changelog](CHANGELOG.md). Build and test instructions are in the [contributor guide](AGENTS.md).
