# Arenas

Each of the eleven fighters has a home arena with a distinct looping battle theme. Both versus modes let you pick any arena, including the Throne Room while the Emperor is still locked. Select **Random** to let the game choose.

| Arena | Home fighter | Battle theme | Ambient effect |
|---|---|---|---|
| Dojo Courtyard | Kenji | Bonk Bonk Dojo | Petals |
| Courier Bridge | Momo | Special Delivery | Petals |
| Palace Gate | Gonta | Hold the Gate | Orange leaves |
| Bamboo Grove | Sensei Fuzz | Bamboo Bounce | Leaves |
| Frosty Pass | Yuki | Frosty Fists | Snow |
| Lantern Market | Bao | Noodle Rush | Floating lights |
| Hidden Hat Shop | Nori | Under the Brim | Floating lights |
| Portrait Hall | Sumi | Wet Ink | Floating lights |
| Palace Belfry | Poko | Dawn Chimes | Embers |
| Throne Room | Emperor Megadome | Megadome’s March | Embers |
| Granny’s Workroom | Granny | Knit One, Skip One | Floating lights |

## Story settings

A chapter normally takes place in the opponent’s home arena. A route can choose another arena to keep the fight where the action is happening. All four fights in Nori’s regatta take place on Courier Bridge. Bao returns to Lantern Market for his audition. Yuki faces Gonta at Frosty Pass.

The same arena can look different from scene to scene. Watch Sumi’s gallery wall fill with swallows, or follow the lantern signals through Poko’s fog. A chapter’s arena and scenery carry through its card and fight. Dialogue can change the background or its details as a line is spoken. All arenas share the same floor and wall boundaries for combat.

Stage definitions and scenery are in [stages.js](../js/stages.js). Home arenas come from the [roster](../js/fighters.js), and the [music check](../tests/music-check.js) verifies the fighter, arena and theme pairings.
