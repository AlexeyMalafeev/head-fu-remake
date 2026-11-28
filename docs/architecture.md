# Architecture

The browser and Android app run the same HTML, JavaScript and game assets. Opening `index.html` loads ordinary scripts in order. Each script extends the shared `window.HF` object. The web game needs no bundler, package installation or server-side process. [Page and script order](../index.html)

## From startup to a match

1. On page load, `HF.Game.init` applies the saved language, sizes the canvas and installs resize and visibility handlers. Android’s `?android` entry point shows an opening illustration that the player taps to start.
2. `HF.Game.start` connects input, opens the title scene and schedules frames with `requestAnimationFrame`. Each frame polls the controllers, updates and draws the current scene, then clears one-frame button presses. A scene transition closes and reopens a circular wipe around the change.
3. Fighter selection or a story chapter supplies two fighters, their controllers, an arena and round rules to `HF.MatchScene`. The match owns the stage, timer, round score, pause menu and effects. At the end it hands the result to the versus results screen or the current story.
4. The match advances `HF.Battle` in fixed steps of 1/120 second. A person and a computer fighter both supply movement, Jump and Special. Both fighters move before the battle resolves recalls, floor impacts, projectiles, head collisions and hats. Fight events tell the match which sound, hit word or animation to play.

Input, drawing and sound stay outside the battle simulation. The headless checks can therefore run the same collisions and moves without creating a canvas or an audio device. [Game loop](../js/main.js) · [Match scene](../js/match.js) · [Battle simulation](../js/battle.js)

## Where to make a change

| Change | Start here |
|---|---|
| Health, speed, jump or base power | [Roster definitions](../js/fighters.js) and the [balance guide](ai.md) |
| Move activation, cooldown or collision | [Fighter state](../js/fighter.js) and [battle contacts](../js/battle.js) |
| A menu, control or saved option | [Menu screens](../js/scenes.js), [shared UI](../js/ui.js), [input](../js/input.js) and [settings](settings.md) |
| A story chapter, ending or translation | [Story guide](stories.md) and [translation guide](i18n.md) |
| An arena, character portrait or theme | [Arenas](arenas.md), [graphics](graphics.md) and [audio](audio.md) |
| Android packaging or lifecycle | [Android guide](android.md) |

For the full file map and script-loading conventions, see the [contributor guide](../AGENTS.md#layout).
