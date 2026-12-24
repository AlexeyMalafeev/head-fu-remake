# Computer opponents and balance

The computer steers, jumps and uses Special through the same four actions as a human player. It observes a short history of the opponent’s position and movement, with a delay that depends on its skill. It estimates where a falling head will land and whether its own jump can reach the opponent. This gives you time to change direction after a bot has picked its target.

| Difficulty | How the fighter plays |
|---|---|
| Easy | All fighters use the same baseline skill, with the timing and decisions of the former Normal difficulty. Each fighter still knows its own move. |
| Normal | Each fighter has a tuned skill level. It accounts for the age of its last observation when aiming a stomp and looks for a follow-up against a stunned or frozen rival. |
| Hard | The same decisions run with faster reactions, shorter gaps between decisions and smaller aiming errors. |

Specials affect the approach. Nori plants a hat where a rival is closing in or about to land. Gonta can use Quake Pound from across the floor. Sumi can mark a point in the air and return for another approach. A Normal or Hard Emperor checks whether an opponent is in the path of his diagonal shot. Granny rolls yarn toward distant rivals on the ground or on their way down.

## Momentum

With [Momentum](combat.md#momentum) on Low or High, bots at all three difficulties estimate how far they will travel if they press the opposite direction. They use their speed and current steering strength, including air control and gliding, to start braking before the target. Poko keeps steering into the wall when Wall Chime is primed.

Each fighter has a small skill adjustment for Low and another for High. Each adjustment applies equally to Normal and Hard, preserving the skill gap between them. Easy keeps its shared baseline. Off uses the original steering and skill levels.

## Story difficulty

The chosen difficulty applies throughout a story. On Normal and Hard, a chapter’s rank adjusts opponent skill slightly. Kenji’s final boss has a small reduction to its base skill to account for the spikes and rage. Easy keeps its baseline throughout. Changing difficulty leaves the story, rewards and fighter stats intact.

## Reading the simulations

The default balance run uses seed `20261115`, 100 fights per matchup and alternating sides. For a change to a regular fighter’s stats, compare the regular-roster table, which excludes the Emperor. For bot behavior, read the table for each fighter against the other ten. It includes the playable Emperor. A separate series measures Kenji against the story boss with his special rules.

To compare the movement settings, run the default suite for Off, then pass a configuration file containing `var SIM_MOMENTUM = 'low';` or `var SIM_MOMENTUM = 'high';` to `./tests/run-tests.sh`. The same matchups start with the same random seeds at all three levels.

Scores count a draw as half a win. A simulated fight that reaches its time limit compares health percentages and can record a draw. A tied timer in a player match starts sudden death. See the [balance targets and seed override](../AGENTS.md#testing), [bot decisions](../js/ai.js) and [simulation](../tests/sim.js).

For v1.8.0, Granny fought each of the nine starting fighters 500 times on each difficulty, using the same seed and alternating sides. Both bots used the same difficulty. With 132 health, Granny won 49.5% on Easy, 52.1% on Normal and 53.4% on Hard. All three scores fall within the 45–55% target.
