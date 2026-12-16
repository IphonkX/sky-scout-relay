const assert = require("node:assert");
const { makeState, step, W } = require("../game.js");
let seed = 42;
const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };

// full run, chase tokens by teleporting input direction toward nearest item
const s = makeState(); s.mode = "playing";
for (let t = 0; t < 120 * 60 && s.mode === "playing"; t++) {
  const target = s.items.filter(i => i.kind !== "blocker").sort((a, b) => b.y - a.y)[0];
  const input = { left: false, right: false, dash: false };
  if (target) { if (target.x < s.player.x - 6) input.left = true; if (target.x > s.player.x + 6) input.right = true; }
  step(s, 1 / 60, input, rand);
}
assert.strictEqual(s.mode, "over", "timer ends the run");
assert.ok(s.score > 0, "score earned: " + s.score);
assert.ok(s.caught > 5, "tokens caught: " + s.caught);
assert.strictEqual(s.best, s.score, "best recorded");

// movement clamps at walls
const m = makeState(); m.mode = "playing";
for (let t = 0; t < 600; t++) step(m, 1 / 60, { left: true }, rand);
assert.ok(m.player.x >= m.player.r && m.player.x <= W - m.player.r, "clamped left");

// blocker hit resets combo and stuns
const b = makeState(); b.mode = "playing"; b.combo = 4; b.streak = 12; b.score = 500;
b.items.push({ kind: "blocker", x: b.player.x, y: b.player.y, r: 24, vy: 0, spin: 0 });
step(b, 1 / 60, {}, rand);
assert.strictEqual(b.combo, 1); assert.ok(b.player.stun > 0); assert.strictEqual(b.score, 460);

// restart resets
const r = makeState();
assert.strictEqual(r.score, 0); assert.strictEqual(r.timeLeft, 60); assert.strictEqual(r.mode, "ready");
console.log("all tests passed, full run score", s.score, "caught", s.caught, "hit", s.hit);
