"use strict";
/* Sky Scout Relay, original booth mini game built for Cloud9 x JetBrains Category 3.
   Catch scout tokens, dodge blockers, 60 second runs, combo scoring. */
const W = 480, H = 640, RUN_SECONDS = 60;

function makeState() {
  return {
    mode: "ready", score: 0, combo: 1, streak: 0, timeLeft: RUN_SECONDS,
    player: { x: W / 2, y: H - 70, r: 22, vx: 0, dash: 0, stun: 0 },
    items: [], spawnIn: 0, elapsed: 0, caught: 0, hit: 0, best: 0, bonusUsed: 0,
  };
}
function spawn(state, rand) {
  const roll = rand();
  const kind = roll < 0.66 ? "token" : roll < 0.92 ? "blocker" : "star";
  state.items.push({
    kind, x: 30 + rand() * (W - 60), y: -30,
    r: kind === "blocker" ? 24 : 16,
    vy: 170 + rand() * 120 + state.elapsed * 2.2,
    spin: rand() * Math.PI * 2,
  });
}
function step(state, dt, input, rand) {
  if (state.mode !== "playing") return state;
  state.elapsed += dt;
  state.timeLeft = Math.max(0, RUN_SECONDS - state.elapsed);
  const p = state.player;
  const speed = input.dash && p.dash <= 0 ? 720 : 380;
  if (input.dash && p.dash <= 0) p.dash = 0.55;
  p.dash = Math.max(0, p.dash - dt);
  p.stun = Math.max(0, p.stun - dt);
  const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (p.stun <= 0) p.x += dir * speed * dt;
  p.x = Math.min(W - p.r, Math.max(p.r, p.x));
  state.spawnIn -= dt;
  if (state.spawnIn <= 0) { spawn(state, rand); state.spawnIn = Math.max(0.32, 0.72 - state.elapsed * 0.006); }
  for (const it of state.items) { it.y += it.vy * dt; it.spin += dt * 3; }
  state.items = state.items.filter((it) => {
    const dx = it.x - p.x, dy = it.y - p.y;
    if (dx * dx + dy * dy < (it.r + p.r) * (it.r + p.r)) {
      if (it.kind === "blocker") {
        state.hit += 1; state.streak = 0; state.combo = 1; p.stun = 0.45;
        state.score = Math.max(0, state.score - 40);
      } else {
        state.caught += 1; state.streak += 1;
        state.combo = Math.min(8, 1 + Math.floor(state.streak / 4));
        state.score += (it.kind === "star" ? 50 : 20) * state.combo;
        if (it.kind === "star" && state.bonusUsed < 10) { state.bonusUsed += 2; state.elapsed = Math.max(0, state.elapsed - 2); }
      }
      return false;
    }
    if (it.y > H + 40) {
      if (it.kind === "token") { state.streak = 0; state.combo = 1; }
      return false;
    }
    return true;
  });
  if (state.timeLeft <= 0) {
    state.mode = "over";
    state.best = Math.max(state.best, state.score);
  }
  return state;
}

if (typeof module !== "undefined") module.exports = { makeState, step, spawn, W, H, RUN_SECONDS };

if (typeof document !== "undefined") {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const el = (id) => document.getElementById(id);
  const state = makeState();
  state.best = Number(localStorage.getItem("sky-scout-best") || 0);
  const input = { left: false, right: false, dash: false };
  let last = performance.now(), raf = 0;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(140,165,255,.18)"; ctx.lineWidth = 2;
    for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo((W / 4) * i, 0); ctx.lineTo((W / 4) * i, H); ctx.stroke(); }
    for (const it of state.items) {
      ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(it.spin);
      if (it.kind === "blocker") {
        ctx.fillStyle = "#e5484d";
        ctx.beginPath();
        for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, r = i % 2 ? it.r * 0.62 : it.r; ctx[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.font = "bold 20px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("!", 0, 1);
      } else {
        ctx.fillStyle = it.kind === "star" ? "#7ef0c9" : "#ffd23f";
        ctx.beginPath(); ctx.arc(0, 0, it.r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#1a1400"; ctx.font = "bold 15px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(it.kind === "star" ? "+2s" : "S", 0, 1);
      }
      ctx.restore();
    }
    const p = state.player;
    ctx.save(); ctx.translate(p.x, p.y);
    ctx.fillStyle = p.stun > 0 ? "#8fa0cf" : "#4da3ff";
    ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(24, 18); ctx.lineTo(8, 12); ctx.lineTo(-8, 12); ctx.lineTo(-24, 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0, -4, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#13245e"; ctx.beginPath(); ctx.arc(0, -4, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    el("score").textContent = state.score;
    el("combo").textContent = "x" + state.combo;
    el("time").textContent = Math.ceil(state.timeLeft);
    el("best").textContent = state.best;
  }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    step(state, dt, input, Math.random);
    draw();
    if (state.mode === "over") {
      localStorage.setItem("sky-scout-best", String(state.best));
      el("overlayTitle").textContent = "Time! Score " + state.score;
      el("overlayText").textContent = "Tokens caught " + state.caught + ", blockers hit " + state.hit + ". Best " + state.best + ". Run it again?";
      el("startBtn").textContent = "Play again";
      el("overlay").classList.remove("hidden");
      return;
    }
    raf = requestAnimationFrame(frame);
  }
  function start() {
    const best = state.best;
    Object.assign(state, makeState()); state.best = best; state.mode = "playing";
    el("overlay").classList.add("hidden");
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  el("startBtn").addEventListener("click", start);
  const bind = (id, key) => {
    const b = el(id);
    const on = (e) => { e.preventDefault(); input[key] = true; };
    const off = (e) => { e.preventDefault(); input[key] = false; };
    b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off);
    b.addEventListener("pointerleave", off); b.addEventListener("pointercancel", off);
  };
  bind("leftBtn", "left"); bind("rightBtn", "right"); bind("dashBtn", "dash");
  let touchX = null;
  canvas.addEventListener("pointerdown", (e) => { touchX = e.clientX; });
  canvas.addEventListener("pointermove", (e) => {
    if (touchX === null || state.mode !== "playing") return;
    const rect = canvas.getBoundingClientRect();
    state.player.x = Math.min(W - 22, Math.max(22, ((e.clientX - rect.left) / rect.width) * W));
  });
  canvas.addEventListener("pointerup", () => { touchX = null; });
  addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a") input.left = true;
    if (e.key === "ArrowRight" || e.key === "d") input.right = true;
    if (e.key === " ") { input.dash = true; e.preventDefault(); }
    if ((e.key === "p" || e.key === "P") && state.mode === "playing") {
      state.mode = "paused"; cancelAnimationFrame(raf);
      el("overlayTitle").textContent = "Paused";
      el("overlayText").textContent = "Press Start run to restart, or P again to resume.";
      el("overlay").classList.remove("hidden");
    } else if ((e.key === "p" || e.key === "P") && state.mode === "paused") {
      state.mode = "playing"; el("overlay").classList.add("hidden");
      last = performance.now(); raf = requestAnimationFrame(frame);
    }
  });
  addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a") input.left = false;
    if (e.key === "ArrowRight" || e.key === "d") input.right = false;
    if (e.key === " ") input.dash = false;
  });
  draw();
}
