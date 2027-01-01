# Stories, endings and Gallery

Choose a fighter in Story Mode, then Easy, Normal or Hard. Difficulty changes how the opponents play. The opponents, route length and ending illustration are the same on all three difficulties. For a spoiler-free premise for each story, see the [player guide](../README.md#stories).

## Opponents in order

Each row lists the opponents in play order, including the finale.

| Story | Fights | Opponents |
|---|---:|---|
| Kenji and the Great Hat Ban | 9 | Momo, Bao, Nori, Sensei Fuzz, Yuki, Sumi, Gonta, Poko, Emperor Megadome |
| Momo and the Undelivered Letter | 5 | Sumi, Bao, Nori, Gonta, Sensei Fuzz |
| Gonta and the Great Palace Supper | 4 | Bao, Momo, Poko, Kenji |
| Sensei Fuzz Takes Flight | 4 | Kenji, Poko, Momo, Yuki |
| Yuki and the Smallest Pawprint | 4 | Momo, Nori, Sensei Fuzz, Gonta |
| Bao Jumps Off the Menu | 5 | Nori, Sumi, Sensei Fuzz, Poko, Kenji |
| Nori’s First Hat Regatta | 4 | Bao, Sumi, Gonta, Momo |
| Sumi and the Empty Wall | 4 | Momo, Kenji, Poko, Sensei Fuzz |
| Poko’s Silent Watch | 4 | Bao, Sumi, Yuki, Gonta |
| Megadome’s Day Off | 4 | Gonta, Nori, Momo, Bao |
| Granny and the Blanket Bout | 4 | Nori, Sensei Fuzz, Yuki, Kenji (in Granny’s Workroom) |

Each story opens with an introduction. A stage card and a conversation precede each fight. A card marked **Final Stage** still counts toward the total shown. Most wins lead to another conversation. For Kenji, Gonta, Bao, Nori, Megadome and Granny, winning the final fight takes you straight to the ending.

All 118 scenes are available in English and Russian. Press Enter or tap once to reveal the rest of a line, then again to advance. Esc skips just the current conversation.

After a loss, **Retry** restarts that chapter’s fight at round one with the same opponent and difficulty. The prompt waits for a choice. **Give Up** ends the run. Starting Story Mode again begins a new run.

## Kenji’s final battle

The showdown in the Throne Room is a single round with a 99-second time limit. Megadome’s helmet flashes before the spikes rise. Stay clear until they retract. At half of his 130 health, he moves faster, keeps the spikes up longer and alternates straight and arcing ground shots. Shots fired in the air travel diagonally down. Other finales use the round count and timer in Options, including the last bout in the Emperor’s own story.

## Collecting the endings

After the ending dialogue, the game saves the fighter’s illustration and shows it with the epilogue. Continue to the credits. The first story completion also unlocks the Emperor, and the credits announce the new fighter. To fill his Gallery slot, finish **Megadome’s Day Off**. Collect his ending and the nine starting fighters’ endings in any order to unlock Granny. A save with those ten endings already has her. Her own story earns the eleventh illustration.

Open **Gallery** on the title screen to see which illustrations you have collected. Choose an unlocked thumbnail to see the full image and its original epilogue. Kenji gets a different caption when you finish his story again. His Gallery entry keeps the first-clear caption. Returning players who unlocked the Emperor before the Gallery was introduced keep him and can earn each illustration by completing its story.

Kenji and Gonta’s scripts and the shared story screens are in [story.js](../js/story.js). The other nine routes are in [story-routes.js](../js/story-routes.js). The [story flow check](../tests/story-check.js) follows all eleven routes through their rewards.
