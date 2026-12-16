function assert(ok, message) {
  if (!ok) throw new Error(message);
}

function pointer(type, id, x, y, pointerType = 'touch') {
  canvasListeners[type]({ pointerId: id, clientX: x, clientY: y, pointerType, preventDefault() {} });
}

HF.Input.init(canvas);
pointer('pointerdown', 1, 66, 446);
pointer('pointerdown', 2, 786, 446);
pointer('pointerdown', 3, 898, 446);
let state = HF.Input.player(0, true);
assert(state.left && state.jump && state.special, 'simultaneous touch buttons should be held');

pointer('pointermove', 1, 172, 446);
state = HF.Input.player(0, true);
assert(!state.left && state.right && state.jump && state.special, 'sliding should change direction without releasing other fingers');

pointer('pointerup', 2, 786, 446);
state = HF.Input.player(0, true);
assert(state.right && !state.jump && state.special, 'releasing jump should preserve movement and special');
pointer('pointercancel', 1, 172, 446);
pointer('pointerup', 3, 898, 446);
state = HF.Input.player(0, true);
assert(!state.right && !state.special, 'cancel and release should clear held buttons');

pointer('pointerdown', 4, 480, 105);
assert(HF.Input.pausePressed(), 'touch pause should produce a pause press');
HF.Input.endFrame();
assert(!HF.Input.pausePressed(), 'pause should be an edge, not a held input');
pointer('pointerup', 4, 480, 105);

HF.Game.scene.paused = true;
pointer('pointerdown', 5, 20, 20);
assert(HF.Input.mouse.clicked && HF.Input.anyHit, 'paused screens should still accept menu taps');
HF.Input.endFrame();
HF.Game.scene.paused = false;

pointer('pointerdown', 6, 66, 446, 'mouse');
assert(HF.Input.player(0, true).left, 'visible touch controls should accept mouse pointers');
pointer('pointerup', 6, 66, 446, 'mouse');

windowListeners.keydown({ code: 'KeyD', repeat: false, preventDefault() {} });
assert(HF.Input.player(0, true).right, 'keyboard movement should still work');
windowListeners.keyup({ code: 'KeyD' });
assert(!HF.Input.player(0, true).right, 'keyboard release should still work');

pointer('pointerdown', 7, 66, 446);
windowListeners.blur();
assert(!HF.Input.player(0, true).left, 'blur should clear held touch input');
const unlocks = HF.Audio.unlocks;
windowListeners.touchend({});
windowListeners.keydown({ code: 'Enter', repeat: false, preventDefault() {} });
assert(HF.Audio.unlocks === unlocks + 2, 'tap releases and key presses should unlock audio');

// Two-player fights: player 1 owns the left half's buttons, player 2 the right half's.
HF.Game.scene.solo = false;
pointer('pointerdown', 8, 56, 458);
pointer('pointerdown', 9, 806, 458);
pointer('pointerdown', 10, 902, 458);
let p1 = HF.Input.player(0, false), p2 = HF.Input.player(1, false);
assert(p1.left && !p1.jump && !p1.special, 'player 1 left button should drive player 1 only');
assert(p2.jump && p2.special && !p2.left, 'player 2 buttons should drive player 2 only');
pointer('pointermove', 8, 146, 458);
assert(HF.Input.player(0, false).right, 'player 1 should slide between own buttons');
pointer('pointermove', 8, 536, 458);
p1 = HF.Input.player(0, false);
p2 = HF.Input.player(1, false);
assert(!p1.right && !p1.left && !p2.left, "sliding onto the other player's buttons should press nothing");
pointer('pointermove', 8, 56, 458);
assert(HF.Input.player(0, false).left, 'sliding back should press player 1 buttons again');
pointer('pointerdown', 11, 326, 458);
assert(HF.Input.player(0, false).jump && HF.Input.player(1, false).jump, 'both players can jump at once');
for (const id of [8, 9, 10, 11]) pointer('pointerup', id, 0, 0);
p1 = HF.Input.player(0, false);
p2 = HF.Input.player(1, false);
assert(!p1.left && !p1.jump && !p2.jump && !p2.special, 'releases should clear both players');
pointer('pointerdown', 12, 480, 105);
assert(HF.Input.pausePressed(), 'pause button should work in two-player fights');
pointer('pointerup', 12, 480, 105);
HF.Input.endFrame();
// Android uses a separate, scaled row. Arena taps must never trigger row buttons.
const rowEvents = {};
HF.Game.strip = {
  addEventListener(type, fn) { rowEvents[type] = fn; },
  getBoundingClientRect() { return { left: 20, top: 300, width: 480, height: 52 }; },
};
HF.Game.stripVisible = true;
HF.Input.bindPointers(HF.Game.strip, true);
const rowTouch = (type, id, x) => rowEvents[type]({
  pointerId: id, clientX: 20 + x / 2, clientY: 326, pointerType: 'touch', preventDefault() {},
});
pointer('pointerdown', 13, 54, 52);
assert(!HF.Input.player(0, false).left, 'arena taps must ignore Android row coordinates');
// Chrome may deliver a touch just inside the strip to the arena listener.
pointer('pointerdown', 20, 21, 301);
assert(HF.Input.player(0, false).left, 'top-left strip corner should work through the arena listener');
pointer('pointermove', 20, 72, 301);
assert(HF.Input.player(0, false).left, 'slight midpoint drift should keep left held');
pointer('pointermove', 20, 76, 301);
assert(HF.Input.player(0, false).right, 'sliding past the buffer should switch to right');
pointer('pointermove', 20, 70, 301);
assert(HF.Input.player(0, false).right, 'slight drift back should keep right held');
pointer('pointerup', 20, 70, 301);
rowTouch('pointerdown', 14, 54);
rowTouch('pointerdown', 15, 814);
assert(HF.Input.player(0, false).left && HF.Input.player(1, false).jump, 'both Android players can hold buttons');
rowTouch('pointermove', 14, 578);
assert(!HF.Input.player(1, false).left, 'sliding across the row cannot control the other player');
rowTouch('pointerup', 14, 578);
rowTouch('pointercancel', 15, 814);
assert(!HF.Input.player(1, false).jump, 'cancelling a row touch releases jump');
HF.Game.scene.solo = true;
rowTouch('pointerdown', 16, 900);
rowTouch('pointerdown', 17, 480);
assert(HF.Input.player(0, true).special && HF.Input.pausePressed(), 'solo special and shared pause work below the arena');
HF.Input.clearTouches();
HF.Game.stripVisible = false;
rowTouch('pointerdown', 18, 900);
assert(!HF.Input.player(0, true).special, 'hidden Android row must ignore touches');
pointer('pointerdown', 19, 786, 446);
assert(HF.Input.player(0, true).jump, 'Android overlay accepts arena touches');
HF.Input.clearTouches();

for (const strip of [true, false]) {
  HF.Game.stripVisible = strip;
  const hit = (x, y) => HF.Input.touchControlAt(x, y, strip);
  for (const solo of [true, false]) {
    HF.Game.scene.solo = solo;
    const buttons = HF.Input.touchButtons();
    for (let i = 0; i < buttons.length - 1; i += 2) {
      const a = buttons[i], b = buttons[i + 1];
      const mid = (a.x + b.x) / 2;
      for (const y of strip ? [1, 103] : [a.y - 55, a.y + 55]) {
        assert(hit(mid - 1, y) === a && hit(mid + 1, y) === b, 'off-center taps should split at the midpoint');
        assert(hit(mid, y) === b, 'no gap between adjacent targets');
      }
    }
    if (strip) {
      assert(hit(0, 1) === buttons[0] && hit(959, 103).action === 'special', 'strip reaches both edges');
      assert(!hit(437, 52) && !hit(523, 52), 'space beside Pause stays neutral');
    } else {
      assert(!hit(60, 365) && !hit(480, 458), 'arena and player boundary stay neutral');
    }
  }
}
print('input OK: multi-touch, pointer cancellation, pause, mouse, keyboard, audio unlock and two-player touch');
