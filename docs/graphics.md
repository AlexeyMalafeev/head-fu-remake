# Graphics and artwork

The game draws on a 960 × 540 logical canvas. The browser scales it to fit the window while preserving the aspect ratio, with a backing resolution that accounts for device pixel density up to 2×. Pointer positions are mapped back into logical coordinates, so a button and its hit area scale together. [Canvas and input coordinates](../js/main.js)

## Fighters, scenery and effects

- **Heads.** The same drawing function supplies the fighting heads, menu portraits, dialogue speakers and credits cast. Each character has a defined look. Facing direction, gaze, blinking, expression, stretch and rotation give it motion. Story lines can change the speaker’s face or hat. The living fighter supplies changes such as charge, helmet spikes and rage. [Head drawing](../js/faces.js)
- **Arenas.** Each stage draws its static background to an offscreen canvas and reuses it at the current scale. Animated details and story scenery are drawn over it. Falling leaves, snow, petals and other ambient particles appear in the foreground. Font loading clears the stage caches so signs can be redrawn. [Stage rendering](../js/stages.js) · [Arena guide](arenas.md)
- **Fight feedback.** Shadows, traps, recall marks and projectiles sit in the arena with the fighters. Stomps can squash a head, shake the camera, kick up dust and throw a comic hit word above the action. Health bars and the timer are drawn after the camera transform is restored, so they stay readable. [Match drawing](../js/match.js) · [Effects](../js/fx.js)

## Image assets

| Where it appears | Asset |
|---|---|
| Android tap-to-start screen | [Opening artwork](../assets/android-splash.webp) |
| Full ending screen, after a clear or from the Gallery | `assets/endings/<fighter-id>.webp` |
| Unlocked Gallery tile | `assets/endings/<fighter-id>-thumb.webp` |
| Android launcher | Native drawable resources for Kenji stomping Momo, including a monochrome variant for themed launchers. [Adaptive icon](../android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml) |

Each of the eleven fighters has both ending image sizes. The Gallery loads thumbnails for unlocked tiles and loads the full illustration when one is opened. When replacing an ending illustration, update the matching thumbnail too. Both files go into the Android build through the same asset sync. [Ending images](../assets/endings/) · [Artwork loading](../js/story.js) · [Android packaging](android.md)
