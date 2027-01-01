# Testing and releases

Run `./tests/run-tests.sh` from the repository root on macOS after each change to game code. The runner uses the system JavaScriptCore shell. The tests use stand-ins for browser input and storage, so a run can unlock the Emperor and collect endings without touching a player’s save.

For an optional check on a clean Mac, open [Headless checks](https://github.com/AlexeyMalafeev/head-fu-remake/actions/workflows/tests.yml) on GitHub, choose **Run workflow**, select a branch and confirm. Pushes and pull requests no longer start the workflow automatically.

## What the checks exercise

| Area | Checks |
|---|---|
| Music and arenas | Compile each song, check bar and channel lengths, and confirm each fighter has a unique home arena and theme. [Music check](../tests/music-check.js) |
| Input | Exercise keys, pointer presses, cancellation, simultaneous touches, both players’ button groups, pause and audio unlock. [Input check](../tests/input-check.js) |
| Momentum | Compare coasting and turns on the ground and in the air, check jump and knockback speeds, reset a round and test bot braking and Wall Chime from both sides. [Momentum check](../tests/momentum-check.js) |
| Translation | Look up fighter, stage and story text, then check the language setting, message templates, wrapping and dialogue reveal. [Translation check](../tests/i18n-check.js) |
| Timeouts | Check fireballs in flight at zero, frames that cross the deadline, a health lead and a tie followed by a fresh hit in sudden death. [Timeout check](../tests/timeout-check.js) |
| Story and Gallery | Follow real scene transitions and supply round results. Check chapter stages, retries, round targets, first and repeat endings, and returning saves. [Story check](../tests/story-check.js) |
| Special moves | Check both sides of the arena and the timing of [Pop-Up Hat](../tests/hat-check.js), [Ink Recall](../tests/ink-check.js), [Wall Chime](../tests/chime-check.js), [Quake Pound](../tests/quake-check.js), [Royal Rage](../tests/royal-check.js) and [Loose End](../tests/yarn-check.js). |
| Bot tactics | Compare repeated ground jumps, following a moving rival through a bounce and breaking a streak at the wall or in the middle on Normal and Hard. [Bot tactics check](../tests/ai-check.js) |
| Balance | Simulate computer fights with a repeatable seed. Compare difficulty tiers, regular fighters and Kenji’s final boss. Positions must remain finite and above the floor. [Simulation](../tests/sim.js) · [Reading the results](ai.md#reading-the-simulations) |
| Release metadata | Check the game version and codename against the latest released changelog heading, the version against Android, and the reference sequence of seeded random values. [Engineering check](../tests/engineering-check.js) |

For visible or interactive changes, also check the affected screen in a browser, including a phone-sized landscape viewport for touch. A story test can establish that the correct Gallery entry opens. Viewing the image in the running game checks that it loads and the epilogue fits. For Android touch, pause or volume changes, use a device or emulator. [Contributor testing instructions](../AGENTS.md#testing)

## Releases

The title screen displays the game version and its release codename. The JavaScript version, Android version name, changelog heading and Git tag agree. Each release increments Android’s version code and publishes the matching APK on GitHub. Use the [release procedure](../AGENTS.md#versioning-and-releases) for the exact build, tag and publication steps. Players can find release notes in the [changelog](../CHANGELOG.md).
