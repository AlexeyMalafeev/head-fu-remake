# Computer opponents and balance

The computer steers, jumps and uses Special through the same four actions as a human player. It observes a short history of the opponent’s position and movement, with a delay that depends on its skill. It estimates where a falling head will land and whether its own jump can reach the opponent. This gives you time to change direction after a bot has picked its target.

| Difficulty | How the fighter plays |
|---|---|
| Easy | Uses the Normal profile from v1.10.0. Each fighter aims ahead of a moving rival and looks for openings after a stun or freeze. |
| Normal | Uses the Hard profile from v1.10.0, with quicker reactions and more accurate aim than Easy. |
| Hard | Recognizes repeated jumps, pursues another stomp after a hit and tries to escape a series of stomps. |

Specials affect the approach. Nori plants a hat where a rival is closing in or about to land. Gonta can use Quake Pound from across the floor. Sumi can mark a point in the air and return for another approach. The Emperor checks whether an opponent is in the path of his diagonal shot. Granny rolls yarn toward distant rivals on the ground or on their way down.

## How Hard handles repeated jumps and stomps

- **Repeated jumps.** After seeing two quick takeoffs within 0.08 seconds of landing, a bot estimates when its rival will land and times a counterjump. After a clash, the bot steers away briefly to make room for the next jump. Spending 1.3 seconds on the floor breaks the pattern.
- **Attacking.** Until it lands, a bot that scored a stomp keeps tracking the rival through a harmless bounce. Kenji can use Sky Step to delay his descent while the rival is still protected.
- **Defending.** A bot hit near a wall runs toward the middle during its brief protection. It can jump to clash if the attacker follows. Away from the wall it also uses this response against repeated jumps or after two damaging stomps by an attacker who stayed airborne.

The bot sees the rival’s movement and successful stomps after its usual observation delay. It has no access to the player’s buttons. Each round and restart clears the bot’s memory and held inputs. [Stomps and recovery](combat.md#landing-a-stomp)

## Momentum

With [Momentum](combat.md#momentum) on Low or High, bots at all three difficulties estimate how far they will travel if they press the opposite direction. They use their speed and current steering strength, including air control and gliding, to start braking before the target. Poko keeps steering into the wall when Wall Chime is primed.

Easy and Normal retain the same adjustment for each fighter on Low and High. Hard has separate timing settings for each fighter at all three Momentum levels. Its advantage comes from its tactics, so an individual Hard fighter can have a longer reaction delay than on Normal.

## Story difficulty

The chosen difficulty applies throughout a story. A chapter’s rank adjusts opponent skill slightly on all three difficulties. On Easy and Normal, early opponents give you more time to react and Kenji’s final boss has a small skill reduction to account for his spikes and rage. Hard opens at VS CPU strength, gets tougher with chapter rank and gives the final boss a skill boost. Changing difficulty leaves the story, rewards and fighter stats intact.

## Reading the simulations

The [bot tactics check](../tests/ai-check.js) repeats the same four scenarios on Normal and Hard with Momentum off. Kenji follows each fighter and jumps on landing in 1,100 fights per tier. Three shorter tests start at the first stomp. Each uses 48 attempts per fighter, alternating sides. They count how often the bot lands a second damaging stomp on a moving Kenji, escapes a second hit at the wall or takes three hits in the middle of the arena. Only hits before the attacker lands count.

The default balance run uses seed `20261115`, 100 fights per matchup and alternating sides. For a change to a regular fighter’s stats, compare the regular-roster table, which excludes the Emperor. For bot behavior, read the table for each fighter against the other ten. It includes the playable Emperor. A separate series measures Kenji against the story boss with his special rules.

To compare the movement settings, run the default suite for Off, then pass a configuration file containing `var SIM_MOMENTUM = 'low';` or `var SIM_MOMENTUM = 'high';` to `./tests/run-tests.sh`. The same matchups start with the same random seeds at all three levels.

Scores count a draw as half a win. A simulated fight that reaches its time limit compares health percentages and can record a draw. A tied timer in a player match starts sudden death. See the [balance targets and seed override](../AGENTS.md#testing), [bot decisions](../js/ai.js) and [simulation](../tests/sim.js).

For v1.8.0, Granny fought each of the nine starting fighters 500 times on each difficulty, using the same seed and alternating sides. Both bots used the same difficulty. With 132 health, Granny won 49.5% on Easy, 52.1% on Normal and 53.4% on Hard. All three scores fall within the 45–55% target.
