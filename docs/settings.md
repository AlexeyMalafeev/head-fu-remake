# Settings and saves

Open **Options** from the title screen. Use Left or Right to adjust the selected row. With touch or a mouse, use the arrows beside the value.

| Option | Choices | Default on a fresh save |
|---|---|---|
| Language / Язык | English, Русский | English |
| Music | 0–100% in steps of 10% | 60% |
| Sound FX | 0–100% in steps of 10% | 80% |
| Round Time | 30, 45, 60, 90 or 99 seconds | 60 seconds |
| Rounds | Single, Best of 3, Best of 5 | Best of 3 |
| Momentum (experimental) | Off, Low, High | Off |
| Touch Controls (Android only) | Below Arena, Over Arena | Below Arena |
| Fullscreen | Enter or leave fullscreen where the browser supports it | Follows the current display state |

The game remembers your last difficulty when you choose one in Story Mode or VS CPU. Normal is selected the first time. The round rules apply to the next match. Kenji’s final boss fight has its own [timer and round limit](stories.md#kenjis-final-battle).

## Momentum

Choose **Off** for the original movement, **Low** for a longer slide, or **High** for the longest slide. You can cycle through all three by tapping the Momentum label or pressing Confirm. The setting applies to both fighters in Story Mode, VS CPU and VS Player 2. [How to brake](combat.md#momentum)

## What persists

The browser or Android app keeps saves locally. Reopen the game in the same browser and location to use the same save. Clearing that site’s storage or the app’s data removes its saved settings and unlocks.

On an Android 14 emulator with WebView 113, settings reset when the app restarted. If that happens on your device, check **Options** before starting a fight. [Known issues](../BACKLOG.md#confirmed-bugs)

| Local storage key | Contents |
|---|---|
| `headfu.settings` | Music, sound effects, language, round time, match length, Momentum and Android touch layout. A missing or unknown `momentum` value defaults to `off`. |
| `headfu.difficulty` | Last selected `easy`, `normal` or `hard` difficulty, shared by Story Mode and VS CPU. |
| `headfu.unlocks` | `emperor` records whether the fighter is playable. `artwork` records completed stories by fighter ID and opens Granny when it contains all ten other endings. |

Story chapters and match scores last for the current run. Finish the ending dialogue to save that fighter’s illustration before the credits. The saved flag opens artwork bundled with the game. An older save that already has the Emperor gains an empty artwork collection until the player finishes stories. If storage is blocked, settings and rewards can still change during the session, but those changes can be lost on reload.

Defaults and saved values are merged in [util.js](../js/util.js). The [Options screen](../js/scenes.js) writes preferences as they change, and [story completion](../js/story.js) writes unlocks.
