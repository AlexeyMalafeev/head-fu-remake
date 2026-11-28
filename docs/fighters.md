# Fighters and special moves

Nine fighters are available on a fresh save. Finish any fighter’s story on any difficulty to unlock Emperor Megadome for Story and both versus modes. Complete the nine starting routes and the Emperor’s route on any difficulty to unlock Granny.

## Base stats

Speed and jump launch are measured in logical pixels per second. Stomp power is the starting value for the [damage calculation](combat.md). Jump height also depends on gravity. For example, Sensei Fuzz rises more slowly than Gonta but falls under lighter gravity.

| Fighter | Health | Speed | Jump launch | Stomp power |
|---|---:|---:|---:|---:|
| Kenji | 100 | 300 | 920 | 12 |
| Momo | 73 | 360 | 950 | 8 |
| Gonta | 150 | 285 | 960 | 11 |
| Sensei Fuzz | 125 | 270 | 840 | 13 |
| Yuki | 85 | 320 | 920 | 10 |
| Bao | 125 | 315 | 900 | 13 |
| Nori | 110 | 340 | 880 | 11 |
| Sumi | 94 | 340 | 945 | 12 |
| Poko | 142 | 322 | 910 | 15 |
| Emperor Megadome | 190 | 270 | 1000 | 15 |
| Granny | 132 | 320 | 940 | 13 |

Bao takes 80% of ordinary stomp damage and the playable Emperor takes 70%, before rounding. The Emperor in Kenji’s final battle has 130 health, takes full stomp damage and has special helmet and rage phases. [Boss fight](stories.md#kenjis-final-battle)

## Using the specials

| Fighter and move | What happens | When you can use it again |
|---|---|---|
| Kenji · Sky Step | Press Jump again or tap Special in midair for an extra jump. | Land or score a stomp. |
| Momo · Zoom Dash | Tap Special to dash sideways. Hold a direction to choose which way, or dash the way Momo faces. She is briefly invulnerable and a side hit deals 5 damage. | 1 second after starting the dash. |
| Gonta · Quake Pound | Tap Special in the air to slam down. From the ground, Gonta hops first. A grounded rival anywhere on the floor takes 10 damage and a 1.5-second stun at impact. | 1.8 seconds after starting the move. |
| Sensei Fuzz · Brow-copter | Hold Special near the top of a jump or on the way down. Flapping slows the descent and improves steering. A full meter gives 1.7 seconds of flapping. | Landing or a successful stomp refills the meter. |
| Yuki · Frost Breath | Fire a straight snowflake for 3 damage and up to 1.1 seconds of freeze. Follow with a stomp to shatter the ice. | 2 seconds after firing. |
| Bao · Spring Bun | Hold Special on the floor. Bao squashes down and incoming stomps bounce off. Release to jump. Charge peaks at half a second, and Bao launches automatically after about 1.5 seconds. | Charge again on the ground. |
| Nori · Pop-Up Hat | Plant a spring hat ahead of you. It arms after 0.32 seconds and expires 3.2 seconds after planting. It pops a grounded rival into the air and stuns them for one second on landing, setting up a stomp. | 4.2 seconds after planting. |
| Sumi · Ink Recall | Tap Special to mark your spot, then tap again within two seconds. You return to that spot with your movement stopped. An occupied destination consumes the mark. Two Sumis trying to return to overlapping marks block each other. | 2.8 seconds after using or losing the mark. |
| Poko · Wall Chime | Tap Special in midair and steer into either wall for an upward rebound. Landing or taking a hit cancels a primed chime. | After a rebound, land and let the 1.4-second cooldown finish. |
| Emperor Megadome · Royal Rage | Fire straight ahead on the ground or diagonally downward in midair. A fireball deals 7 damage. | The playable Emperor can fire every 2.2 seconds. |
| Granny · Loose End | Press Special on the ground. Yarn rolls along the floor, rebounds off the first wall and unravels at the second. A hit trips the opponent for 5 damage. Jump over the yarn to avoid it in either direction. | 3.2 seconds after rolling. |

The [roster](../js/fighters.js) defines stats and move names. The [fighter](../js/fighter.js) handles activation, timers and movement. The [battle](../js/battle.js) resolves hits and interactions between both fighters.
