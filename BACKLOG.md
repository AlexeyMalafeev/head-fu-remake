# Head-Fu Rebound Backlog

Open work, ordered roughly by priority within each section (higher first).
Fixed or shipped entries move to `CHANGELOG.md` and are pruned from here.

## Bugs / known issues

### Confirmed bugs

1. **Translucency in the sprites.** Reported by the user (2026-10-30):
   something in the drawn characters is see-through when it shouldn't be.
   Which sprites and in what situation isn't recorded yet; pin that down
   first. Heads are drawn in code (`js/faces.js`), so a likely cause is
   overlapping shapes drawn one by one under a `globalAlpha` below 1 (fades,
   blinking, effects), which lets inner layers show through the outer ones;
   the usual fix is to draw the sprite opaque to an offscreen canvas and fade
   that as one image.
2. **A hit after time expires can change the winner.** In a v1.9.1 test,
   Kenji led on health when the clock hit zero. An Emperor fireball already
   in flight landed during the 1.4-second “TIME!” banner and won the round
   for the Emperor. Stop advancing combat during the banner and compare
   health at zero. Test a projectile in flight and a tie that should go to
   sudden death.
3. **Android settings can reset on a cold start.** On the Android 14
   emulator with WebView 113, round count and touch layout reverted to
   defaults after stopping and reopening v1.9.1. The same test with Momentum
   also lost the selected level. Reloading the page in the same process
   kept the settings. The Android 16 emulator with WebView 133 kept the
   settings across a cold start. Check settings, difficulty and unlocks on
   a physical device and isolate the storage failure before changing the
   save format.

## Playtest feedback

After completing all eleven stories, the playtester flagged two areas for
improvement.

1. **Bots feel too easy even on Hard.** Identify tactics a player can repeat
   to beat Hard opponents and teach the bots to respond. Check the changes
   in human playtests as well as bot matches. A bot that beats Normal can
   still be easy for a human to outplay.
2. **Some story text and dialogue still feel weak.** The writing has improved,
   but some passages still need work. Read each route in sequence, mark the
   lines that fall flat, and revise them in the fighter’s voice. Keep the
   English and Russian scripts in sync.

## Features

1. **Combos.** Reward chaining hits without touching the ground: a combo
   counter and a damage bonus for consecutive stomps (stomp, bounce, stomp
   again), with a comic word for each step («DOUBLE BONK!»). Needs a
   decision on what extends a combo (stomps only, or specials too), whether
   CLANG or landing breaks it, the bonus curve, and how it interacts with
   Kenji's Sky Step, which already refreshes on every stomp. Run the
   simulations after: combos change balance, and the AI should learn to use
   them.
2. **Swipe mode.** An alternative touch control scheme for the Android app
   and phones: swipe up to jump, swipe left or right to move, swipe down (or
   tap) for the special, instead of the on-screen buttons. Needs a decision
   on how movement works (hold after a swipe, or a fixed dash per swipe),
   how hold-to-charge specials (Bao's Spring Bun, Sensei Fuzz's
   Brow-copter) map to gestures, and where the player picks the scheme
   (Options). Add cases to `tests/input-check.js`.
3. **Story cycles tied to difficulty.** Each fighter currently has one story
   and earns their ending illustration on any difficulty. The proposal would
   keep one pass on Easy, unlock a second story arc on Normal, and add a third
   arc with a "true" ending on Hard. Each arc would introduce a different
   mechanic. Needs decisions on the three mechanics, the new
   arcs' scripts, how cycle progress is saved (new fields in `HF.unlocks`
   keep old saves working), and whether a player can start a later cycle
   directly once it is unlocked.

## Engineering

No open items.

## Ideas

Unprioritised; each needs a design decision before work starts.

- Online two-player (same-device two-player on touchscreens works since
  the split on-screen buttons).
