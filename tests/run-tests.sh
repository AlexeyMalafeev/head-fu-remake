#!/bin/sh
# Headless checks using the JavaScriptCore shell that ships with macOS (no installs needed).
#   1. whole bars, matching channels and a unique arena and theme for each fighter
#   2. multi-touch, pointer, keyboard and pause input
#   3. translation coverage, saved language and text formatting
#   4. release metadata and seeded random stream
#   5. Pop-Up Hat timing, contact and follow-up stomp
#   6. Ink Recall timing, ground and air returns, and mirror matches
#   7. Wall Chime priming, rebounds from both walls, and resets
#   8. Quake Pound range, damage, stun and impact-frame movement
#   9. Royal Rage air and ground projectiles and Granny's rolling yarn
#  10. bot tactics, difficulty ladder, roster balance and final boss tuning
#  11. timeouts, sudden death, story routes, round counts, retries, unlocks and Gallery epilogues
#  12. optional momentum, reversal, bot braking and wall approaches
cd "$(dirname "$0")/.." || exit 1
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
"$JSC" tests/prelude.js js/util.js js/music.js js/fighters.js js/stages.js tests/music-check.js || exit 1
"$JSC" tests/prelude.js tests/input-prelude.js js/input.js tests/input-check.js || exit 1
"$JSC" tests/prelude.js tests/i18n-prelude.js js/util.js js/i18n.js js/fighters.js js/stages.js js/story.js js/story-routes.js tests/i18n-check.js || exit 1
"$JSC" tests/prelude.js tests/i18n-prelude.js js/util.js js/i18n.js js/input.js js/fighters.js js/stages.js \
  js/fx.js js/fighter.js js/battle.js js/ai.js js/ui.js js/match.js js/scenes.js js/story.js js/story-routes.js \
  tests/timeout-check.js tests/story-check.js || exit 1
"$JSC" tests/prelude.js js/util.js tests/sim-random.js tests/engineering-check.js || exit 1
"$JSC" tests/prelude.js js/util.js js/fighters.js js/fighter.js js/battle.js tests/hat-check.js || exit 1
"$JSC" tests/prelude.js js/util.js js/fighters.js js/fighter.js js/battle.js tests/ink-check.js || exit 1
"$JSC" tests/prelude.js js/util.js js/fighters.js js/fighter.js js/battle.js tests/chime-check.js || exit 1
"$JSC" tests/prelude.js js/util.js js/fighters.js js/fighter.js js/battle.js tests/quake-check.js tests/royal-check.js tests/yarn-check.js || exit 1
"$JSC" tests/prelude.js js/util.js js/fighters.js js/fighter.js js/battle.js js/ai.js tests/momentum-check.js || exit 1
"$JSC" tests/prelude.js js/util.js js/fighters.js js/fighter.js js/battle.js js/ai.js tests/sim-random.js tests/ai-check.js || exit 1
echo
exec "$JSC" tests/prelude.js js/util.js js/fighters.js js/fighter.js js/battle.js js/ai.js tests/sim-random.js "$@" tests/sim.js
