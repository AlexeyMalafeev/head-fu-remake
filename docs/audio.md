# Music and sound

All music, percussion, menu sounds, dialogue blips and combat effects are synthesised live with the Web Audio API. Pulse waves give the leads their chiptune sound, while oscillators and filtered noise make sounds such as jumps, snare hits and impacts. Music and effects have separate volume controls and feed a shared output compressor. [Audio engine and effects](../js/audio.js)

## Soundtrack

Eleven arenas have eleven distinct looping themes. The remaining five tracks accompany the title, fighter selection, story scenes, victory and defeat. Credits reuse the title theme. Victory and defeat play once. The [arena guide](arenas.md) lists each battle theme by name.

Each song in `js/music.js` sets a tempo, an order of named parts and one or more channels. A bar contains 16 sixteenth-note steps. In a melodic channel, `C5` plays a note, `-` holds the previous note and `.` rests. `C5:4` lasts four steps. `C4/E4/G4` cycles through a chord’s pitches. Drum channels use one character per step, such as `k` for kick, `s` for snare and `h` for hi-hat.

At startup, the sequencer compiles text parts into timed events. It schedules notes a little ahead on the audio clock to keep the beat steady between screen frames. The music check validates whole bars, matching part lengths and a unique looping melody for each home arena. [Songs and sequencer](../js/music.js) · [Music check](../tests/music-check.js)

## Starting and adjusting audio

Press a key or tap the browser title screen to enable audio. On Android, tap the opening illustration. The game keeps a requested track pending until the audio context exists and suspends audio when the page is hidden. If the game opens silently, interact with it and check both volume sliders in Options. The phone’s volume keys adjust Android media volume. [Input events](../js/input.js) · [Visibility handling](../js/main.js) · [Volume defaults](settings.md)
