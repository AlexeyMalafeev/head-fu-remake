# Modes and screens

On the title screen, two computer fighters play a demonstration match in the background. Press a key or tap to open the menu. On Android, tap the opening artwork first.

| Menu item | What happens |
|---|---|
| Story Mode | Choose an unlocked fighter from the two rows of portraits, then a difficulty. Each fighter follows a fixed sequence of opponents. |
| VS CPU | Choose your fighter, the computer’s fighter, a difficulty and an arena, in that order. |
| VS Player 2 | Two people on the same device choose a fighter each, then an arena. Both players can choose the same fighter. |
| Gallery | Select a completed fighter to open their ending illustration and epilogue. The counter shows how many of the eleven illustrations you have collected. |
| How to Play | See the stomp and clash rules, the controls for the current input layout and a list of your unlocked fighters’ specials. |
| Options | Adjust language, sound, match rules, [Momentum](settings.md#momentum), Android touch layout and fullscreen. |

In both versus modes, the nine starting fighters fill a 3 × 3 grid. The Emperor, Granny and Random occupy the row below. Random picks from the fighters you have unlocked. Arena selection starts on Random and also lets you choose any of the eleven arenas.

## Reading the fight screen

Each fighter has a portrait, a health bar and a special meter. Health bars show the fraction of that fighter’s starting health still available. The pale trail shows recent damage. The smaller meter shows special readiness, fuel or charge. Sumi’s **Recall Now** prompt counts down her return window, and Poko’s **Hit a Wall** prompt means his bell is primed.

The middle clock counts down the round. In a multi-round match, a filled gold pip marks each round won. A story stage counts a whole match, so a stage can contain several rounds.

## Pause and results

**Resume** continues the current round. **Restart** starts the current match from round one and clears both players’ round wins. **Quit Story** or **Quit to Menu** returns to the title. In a versus results screen, **Rematch** uses the same fighters and arena. **Change Fighters** reopens fighter selection. Story Mode instead offers **Retry** or **Give Up** after a lost match.

See [controls](controls.md), [round rules](combat.md) and [story progression](stories.md). The menus and fight screen are implemented in [scenes.js](../js/scenes.js), [match.js](../js/match.js) and [story.js](../js/story.js).
