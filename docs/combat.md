# Combat and rounds

## Momentum

With **Momentum** enabled in [Options](settings.md#momentum), both fighters carry more horizontal speed through a jump or landing. Let go to coast, or hold the opposite direction to brake and then reverse. Start braking before you reach your target, especially when steering a stomp. Momentum leaves acceleration from rest, top speed, jump height and damage rules unchanged.

At full speed on level ground, Kenji coasts about 15 pixels with Momentum **Off**, 31 on **Low** and 63 on **High** after you let go. These distances use the game's 960-pixel arena view. Other fighters have different running speeds.

## Landing a stomp

Steer over the other fighter and land on the top of their head. Your relative vertical speed at contact determines how hard you hit. A short hop can reach a nearby opponent quickly. A full jump gives you more time to steer and build falling speed. A successful stomp bounces you up. Holding Jump at impact gives that rebound 12% more upward speed.

| Contact | Result |
|---|---|
| Ordinary side bump | The fighters push apart according to their masses. Momo can deal damage on side contact during Zoom Dash. |
| Rising into a falling opponent | A fast upward jump can cause a **CLANG**. Both fighters bounce apart and the stomp deals no damage. |
| Stomping a charging Bao | The attacker springs back up and Bao keeps his health. |
| Stomping the Emperor’s raised spikes in Kenji’s finale | The spikes can deal 8 damage to the attacker. The flashing helmet warns that the spikes are about to rise. |
| Stomping a frozen opponent | The stomp shatters the ice for 25% extra damage once the opponent can take another hit. |
| Hitting a fighter during their brief immunity after a hit | A stomp bounces off. A projectile disappears on contact. Opposing projectiles can also cancel each other in flight. |

After an ordinary stomp the defender regains control after 0.32 seconds and remains protected until 0.85 seconds after the hit. If the attacker lands on the defender during that protection, the attacker can bounce again. A later stomp can deal damage before the attacker touches the floor. Each hit uses the usual damage rules.

### How stomp damage is calculated

Start with the attacker’s base stomp power. Multiply by `0.7 + closingSpeed / 2000`, limited to 0.75–1.4. Closing speed is the upper head’s vertical velocity minus the lower head’s, in logical pixels per second. A direct stomp during Gonta’s pound multiplies the result by 1.2. Apply the defender’s stomp armor, then round to the nearest whole health point. A shatter multiplies that rounded result by 1.25 and rounds again. Gonta’s floor shockwave is a separate, fixed-damage hit. [Base stats and special moves](fighters.md)

## Winning a match

| Match format | Rounds needed to win |
|---|---:|
| Single | 1 |
| Best of three | 2 |
| Best of five | 3 |

A knockout wins a round. When the timer reaches zero, combat freezes during **TIME!** and the fighter with the higher percentage of health left wins. For example, Kenji at 50 of 100 health leads Gonta at 60 of 150. If the percentages are equal, projectiles disappear and the clock shows **!!**. Both fighters resume in place with their cooldowns preserved. The next damaging hit decides sudden death. A simultaneous knockout awards neither fighter a round win. Both return at full health for the next round.

Options sets the round time and match format for versus and ordinary story fights. Kenji’s final boss fight always uses one 99-second round. Starting a new round resets health, moves, traps and projectiles. [Match settings](settings.md)

The [battle simulation](../js/battle.js) resolves contacts and damage. The [fighter](../js/fighter.js) tracks movement and recovery, and the [match scene](../js/match.js) decides rounds and wins.
