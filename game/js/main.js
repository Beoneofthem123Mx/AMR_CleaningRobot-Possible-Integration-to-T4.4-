// Human Tsunami · effects, main loop and startup
// ===== Effects: camera, trails, lights, confetti =====
const CONF = ["#ff6fb1", "#5fd8ff", "#ffe066", "#a98bff", "#ff9a5c", "#ffffff", "#7dff9e"];
const TRAIL = Array.from({ length: 12 }, (_, i) => { const q = i / 11; return `rgba(${Math.round(255 - 55 * q)},${Math.round(140 + 95 * q)},${Math.round(50 + 205 * q)},.6)`; });
let camFree = null;   // {z, x, y} while the player controls the camera (camMode 3)
let cam = { z: 1, x: WW / 2, y: WH / 2 }, shake = 0, heatMix = 0, flash = 0, rings = [], confetti = [];
function resetFx() { chunks = []; hitT = 0; cam = { z: 1, x: WW / 2, y: WH / 2 }; evCam = null; deathCam = null; recentFalls = []; blackT = 0; black = 0; shake = 0; flash = 0; rings = []; ghosts = []; confetti = []; puffs = []; sparks = []; rockets = []; ola = null; windF = { x: 0, t: 0 }; prints = []; litter = []; if (G3.tctx) G3.tctx.clearRect(0, 0, G3.trail.width, G3.trail.height); }
function confettiAt(x, y, h, n, spread) {
  for (let i = 0; i < n && confetti.length < 1400; i++) {
    const a = Math.random() * 6.283, v = Math.random() * spread;
    confetti.push({ x, y, h, vx: Math.cos(a) * v, vy: Math.sin(a) * v + spread * .25, vh: 2 + Math.random() * 6, rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6,
      vr: (Math.random() - .5) * 12, c: (Math.random() * CONF.length) | 0, life: 4 + Math.random() * 3 });
  }
}
function burst(n) { for (let i = 0; i < n; i += 20) { const b = scene.beams[(Math.random() * scene.beams.length) | 0] || { x: WW / 2, y: 6, h: 7 }; confettiAt(b.x + (Math.random() - .5) * 4, b.y + 1, b.h || 7, 20, 7); } }
function burstAt(x, y, n) { confettiAt(x, y, 1, n, 6); }
function onDrop(first) {
  flash = 1; burst(260); sfx("cheer"); sfx("crowdroar");
  caption(first ? "Real crowd physics" : scene.acts[(Math.random() * scene.acts.length) | 0], false, 1900);
}
let ghosts = [], litter = [];   // souls of the trampled, rising with a halo
function onFall(x, y) {
  voice(Math.random() < .04 ? "pig" : Math.random() < .25 ? "splat" : "ouch", .55 + Math.random() * .25, .18);
  if (dead === 0) announce("war_medic");
  if (ghosts.length < 260 && (dead < 40 || Math.random() < .45)) ghosts.push({ x, y, t: 0, life: 4.2 + Math.random() * 1.5, ph: Math.random() * 6.28, s: 1.15 + Math.random() * .35 });
  rings.push({ x, y, t: 0 }); shake = Math.min(.9, shake + .35); sfx("scream"); sfx("thud"); if (!demo) debris(x, y, .2, 5, 2.4, scene.night ? ["#55525a", "#3e3a40"] : ["#e6dcc4", "#c9bfa6"]);
  if (Math.random() < .35) { const an = Math.random() * 6.28, d = .8 + Math.random() * 1.2; litter.push([x + Math.cos(an) * d, y + Math.sin(an) * d, (Math.random() * 7) | 0, Math.random() * 6.28, 1]); }   // a lost shoe
  for (let k = 0; k < 4; k++) puff(x + (Math.random() - .5) * .6, y + (Math.random() - .5) * .6, .15, scene.night ? "#6a6870" : "#e6dcc4", .18 + Math.random() * .1, .8, .35);   // dust where they hit the floor
  if (dead === 0) { G3.wantPhoto = true; slowT = 1.8; focus = { x, y }; caption("Ouch!", true, 1500); }
  if (!demo) fallCam(x, y);
}
// death cam: the camera goes where people are falling, and every 20 pancaked cuts to another spot where it's happening too
let deathCam = null, recentFalls = [], fxClock = 0, FOLLOW_FALLS = true;
try { FOLLOW_FALLS = localStorage.getItem("mh.follow") !== "off"; } catch (e) { /* no storage */ }
function fallCam(x, y) {
  recentFalls.push({ x, y, k: fxClock }); if (recentFalls.length > 80) recentFalls.shift();
  const n = dead + 1;
  if (deathCam && n % 20 === 0) {   // cut: the most distant recent fall, if there is one far enough away
    let best = null, bd = 64;
    for (const f of recentFalls) { if (fxClock - f.k > 6) continue; const d = (f.x - deathCam.x) ** 2 + (f.y - deathCam.y) ** 2; if (d > bd) { bd = d; best = f; } }
    if (best) { deathCam = { x: best.x, y: best.y, t: fxClock, cut: fxClock }; if (!window.__manual) pop(best.x, best.y - 1.6, ["MEANWHILE...", "OVER HERE TOO!", "ALSO HERE!", "AND HERE!"][(n / 20) % 4 | 0]); return; }
  }
  if (!deathCam) { deathCam = { x, y, t: fxClock, cut: fxClock }; return; }
  if ((x - deathCam.x) ** 2 + (y - deathCam.y) ** 2 > 36) return;   // somewhere else: it gets its turn at the next cut
  deathCam.x += (x - deathCam.x) * .25; deathCam.y += (y - deathCam.y) * .25; deathCam.t = fxClock;   // more falls nearby: stay and drift with them
}
function updateFx(dt) {
  let tz = 1, ty = WH / 2, tx = WW / 2;
  if (phase === "show" || phase === "evac") {
    let sy = 0, n = 0;
    for (let i = 0; i < ag.length; i += 5) { const a = ag[i]; if (a.y < FENCE_Y) { sy += a.y; n++; } }
    tz = phase === "show" ? (surgeT > 0 ? 1.95 : 1.6) : 1.3;
    if (camMode === 1) tz *= 1.7; else if (camMode === 2) tz = 1;
    if (n > 40) ty = sy / n;
  }
  if (evCam) {
    evCam.t -= dt;
    if (evCam.t <= 0 || phase !== "show" || camMode === 2 || !movers.includes(evCam.m)) evCam = null;
    else { const k = Math.min(1, evCam.t / .8) * .6, m = evCam.m; tx += (clamp(m.x, 0, WW) - tx) * k; ty += (clamp(m.y, 0, WH) - ty) * k; }
  }
  fxClock += dt; if (typeof eggTick === "function") eggTick(dt);
  if (deathCam && (fxClock - deathCam.t > 4 || (phase !== "show" && phase !== "evac"))) deathCam = null;   // nobody fell there for a while: back to the normal camera
  if (deathCam && FOLLOW_FALLS && !demo && camMode !== 2 && camMode !== 3) { tz = Math.max(tz, Math.min(2.2, ZMAX())); tx = deathCam.x; ty = deathCam.y; }
  // free camera: the player zoomed or panned by hand
  const free = camMode === 3 && camFree && !demo;
  if (free) { tz = camFree.z; tx = camFree.x; ty = camFree.y; }
  // slow motion, zoomed in on the first person trampled
  if (slowT > 0 && focus) { tz = Math.min(2.7, ZMAX()); ty = focus.y; tx = focus.x; }
  if (typeof analysisView !== "undefined" && analysisView) { tz = 1; tx = WW / 2; ty = WH / 2; }   // the analysis shows the whole venue
  const kz = free && slowT <= 0 ? 1 - Math.pow(.0005, Math.max(dt, .016)) : 1 - Math.pow(slowT > 0 ? .02 : .3, Math.max(dt, slowT > 0 ? .016 : 0));
  cam.z += (tz - cam.z) * kz; cam.y += (ty - cam.y) * kz * (slowT > 0 || free ? 1 : .6); cam.x += (tx - cam.x) * kz;
  const hw = WW / (2 * cam.z), hh = WH / (2 * cam.z);
  cam.x = clamp(cam.x, hw, WW - hw); cam.y = clamp(cam.y, hh, WH - hh);
  shake *= Math.pow(.03, dt); flash *= Math.pow(.04, dt); if (CALM) { flash = Math.min(flash, .15); shake = Math.min(shake, .5); }
  heatMix += ((heat ? 1 : surgeT > 0 ? .45 : 0) - heatMix) * (1 - Math.pow(.015, dt));
  for (const r of rings) r.t += dt; rings = rings.filter(r => r.t < 1.3);
  for (const c of chunks) {   // debris physics
    c.vh -= 16 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.h += c.vh * dt; c.r += c.w * dt; c.life -= dt;
    if (c.h < .05) { c.h = .05; if (c.b++ < 2) { c.vh = Math.abs(c.vh) * .35; c.vx *= .5; c.vy *= .5; c.w *= .5; } else { c.vh = 0; c.vx *= .8; c.vy *= .8; c.w = 0; } }
  }
  chunks = chunks.filter(c => c.life > 0);
  // smoke trails behind everyone who got launched into orbit
  if (!demo && dt > 0) { let nt = 0; for (const a of ag) { if (!a.yeet || a.air <= 0) continue; if (++nt > 14) break; const q = 1 - a.air / (a.airD || 1), up = Math.sin(q * Math.PI) * (a.airH || 1.6); puff(a.x, a.y, up + .8, "#ffffff", .22, .55, 0); } }
  // kicked-up dust behind people who run (a few samples per frame, never in the menu demo)
  if (!demo && dt > 0 && ag.length && (phase === "show" || phase === "evac")) for (let k = 0; k < 4; k++) {
    const a = ag[(Math.random() * ag.length) | 0], sp = Math.hypot(a.vx, a.vy);
    if (sp > 1.7 && Math.random() < .5) puff(a.x - a.vx * .15, a.y - a.vy * .15, .12, scene.night ? "#55525a" : "#d9ccb0", .14, .7, .25);
  }
  for (const g of ghosts) g.t += dt; ghosts = ghosts.filter(g => g.t < g.life);
  for (const q of pops) q.t += Math.max(dt, .016); pops = pops.filter(q => q.t < 1.6);
  stepPerformers(dt);
  const drag = Math.pow(.35, dt);
  for (const c of confetti) {
    if (c.h > .03) { c.vx *= drag; c.vy *= drag; c.vh = Math.max(-2.2, c.vh - 6 * dt); c.x += (c.vx + Math.sin(c.rz * 2) * .6) * dt; c.y += c.vy * dt; c.h += c.vh * dt; c.rx += c.vr * dt; c.rz += c.vr * .7 * dt; }
    else { c.h = .03; c.rx = Math.PI / 2; c.life -= dt * .6; }
    c.life -= dt * .25;
  }
  // confetti that lands stays on the floor as litter (kept on a small list drawn into the floor layer)
  for (const c of confetti) if (c.life <= 0 && c.h <= .04 && !demo && c.x > 0 && c.x < WW && c.y > 0 && c.y < SH) { litter.push([c.x, c.y, c.c, c.rz]); if (litter.length > 1600) litter.splice(0, 200); }
  confetti = confetti.filter(c => c.life > 0);
  // firework sparks and smoke (flares, track dust)
  const sd = Math.pow(.5, dt);
  // phone camera flashes popping in the crowd during the big moments
  if (!demo && dt > 0 && ag.length && (surgeT > 0 || cheerT > 0) && sparks.length < 1400) for (let k = 0; k < 3; k++) {
    if (Math.random() > .5) continue; const a = ag[(Math.random() * ag.length) | 0];
    sparks.push({ x: a.x + Math.cos(a.h) * .3, y: a.y + Math.sin(a.h) * .3, h: 2.05, vx: 0, vy: 0, vh: 6 * dt * 3, col: "#ffffff", life: .09 });
  }
  for (const p of sparks) { p.vx *= sd; p.vy *= sd; p.vh = p.vh * sd - 6 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.h += p.vh * dt; p.life -= dt; }
  sparks = sparks.filter(p => p.life > 0 && p.h > 0);
  for (const p of puffs) { p.h += p.vh * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * p.grow; p.life -= dt; }
  puffs = puffs.filter(p => p.life > 0);
}
// low-poly debris: chunky shards that fly out of every impact, spin, bounce once and fade (TABS-style chaos)
let chunks = [], hitT = 0;
const CHUNK_COLS = ["#e6dcc4", "#c9bfa6", "#8a7f6a", "#ffd23a", "#ff6fb1", "#4fb8ff", "#d8322b", "#f4f4f0"];
function debris(x, y, h, n, power, cols) {
  for (let k = 0; k < n && chunks.length < 900; k++) {
    const a = Math.random() * 6.283, v = power * (.35 + Math.random() * .8);
    chunks.push({ x, y, h, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vh: power * (.6 + Math.random() * .9), s: .5 + Math.random() * 1.1, r: Math.random() * 6, w: (Math.random() - .5) * 18, life: 1.6 + Math.random() * 1.2, c: (cols || CHUNK_COLS)[(Math.random() * (cols || CHUNK_COLS).length) | 0], b: 0 });
  }
}
// a white shockwave ring on the floor, and a short freeze-frame for the really big hits
function shockwave(x, y, big) { rings.push({ x, y, t: 0, wave: big ? 2 : 1 }); }
function hitStop(s) { if (!demo) hitT = Math.max(hitT, s); }
function puff(x, y, h, col, r, life, vh) {
  if (puffs.length > 700) return;
  puffs.push({ x, y, h, col, r, life, max: life, vh: vh ?? 1.2, vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6, grow: .7 });
}
// pixel-art hourglass next to the show clock: sand runs while people enter and during the show, flips for the way out
const HG_COLS = { wood: "#8a5a34", woodHi: "#c08a52", glass: "#cfe8ff", sand: "#ffd23a", sandDk: "#e09a1c" };
function drawHourglass() {
  const c = $("#hourglass"); if (!c) return; const g = c.getContext("2d");
  const p = phase === "evac" ? clamp(evacuated / Math.max(1, CROWD - dead), 0, 1) : spawned < CROWD ? .15 * spawned / CROWD : clamp(.15 + .85 * (t - fullAt) / SHOW_TIME, 0, 1);
  g.clearRect(0, 0, 9, 13);
  g.fillStyle = HG_COLS.wood; g.fillRect(0, 0, 9, 1); g.fillRect(0, 12, 9, 1); g.fillStyle = HG_COLS.woodHi; g.fillRect(1, 0, 7, 1);
  const rows = [[1, 7], [1, 7], [2, 5], [3, 3], [4, 1], [3, 3], [2, 5], [1, 7], [1, 7]];   // inside width of each glass row (top to bottom, rows 2..10)
  for (let i = 0; i < rows.length; i++) { const [x, w] = rows[i]; g.fillStyle = HG_COLS.glass; g.globalAlpha = .35; g.fillRect(x, 2 + i, w, 1); }
  g.globalAlpha = 1; g.fillStyle = HG_COLS.glass; g.fillRect(0, 1, 1, 11); g.fillRect(8, 1, 1, 11);
  const topRows = Math.round((1 - p) * 4), botRows = Math.round(p * 4);
  for (let i = 0; i < topRows; i++) { const [x, w] = rows[3 - i]; g.fillStyle = i ? HG_COLS.sand : HG_COLS.sandDk; g.fillRect(x, 5 - i, w, 1); }
  for (let i = 0; i < botRows; i++) { const [x, w] = rows[8 - i]; g.fillStyle = i ? HG_COLS.sand : HG_COLS.sandDk; g.fillRect(x, 10 - i, w, 1); }
  if (p < 1 && !paused && (performance.now() / 120 | 0) % 2) { g.fillStyle = HG_COLS.sand; g.fillRect(4, 6, 1, 1); g.fillRect(4, 7 + ((performance.now() / 120 | 0) % 3 === 0 ? 1 : 0), 1, 1); }
  c.style.transform = phase === "evac" ? "rotate(180deg)" : "";
}
// ===== Loop =====
const perf = { n: 0, sum: 0, level: 0 }, live3d = () => phase === "show" || phase === "evac";
let last = performance.now();
let paused = false, slowT = 0, focus = null, acc = 0;
let CALM = false; try { CALM = localStorage.getItem("mh.calm") === "on"; } catch (e) { /* no storage */ }   // reduce flashing (photosensitivity)
try { document.body.classList.toggle("calm", CALM); } catch (e) { /* no DOM yet */ }
let SHOW_FPS = false; const fpsC = { n: 0, t: 0 }; try { SHOW_FPS = localStorage.getItem("mh.fps") === "on"; } catch (e) { /* no storage */ }
function frame(now, fixed) {
  // recording mode (tests/trailer only): frames advance by hand with __game.tick
  if (window.__manual && fixed === undefined) { requestAnimationFrame(frame); return; }
  const real = fixed ?? Math.max(0, Math.min(.1, (now - last) / 1000)); last = now;
  const ff = !demo && phase === "evac" && calmT > 2 && slowT <= 0;   // safe exit: fast-forward
  const sp = paused ? 0 : (demo && !fullAt ? 3 : ff ? Math.max(speed, 4) : speed) * (slowT > 0 ? .22 : 1) * (hitT > 0 ? .15 : 1);
  if (hitT > 0) hitT -= real;  // the demo behind the menu fills up fast
  if (slowT > 0) slowT -= real;
  if (phase === "show" || phase === "evac") {
    acc += real / DT * sp; const n = Math.min(10, Math.floor(acc)); acc -= n; if (acc > 10) acc = 0;
    for (let i = 0; i < n && (phase === "show" || phase === "evac"); i++) step();
    const ab = $("#abd"); ab.hidden = !abducted; if (abducted) ab.textContent = `Abducted ${abducted}`;
    drawHourglass();
    $("#statusTxt").textContent = phase === "show"
      ? (spawned < CROWD ? `Entering ${spawned} / ${CROWD}` : `Show on · ends in ${Math.max(0, Math.ceil(fullAt + SHOW_TIME - t))} s`) + ` · Megaphone ${mega.n}`
      : `Evacuating · ${ag.length} left` + (ff ? ` · ▶▶ all calm, fast-forward` : ` · Megaphone ${mega.n}`);
    $("#statusTxt").classList.toggle("final", phase === "show" && !!finalT);   // the clock turns red and pulses in the final stretch
  } else if (phase === "plan") stepPreview(real);
  camKeys(real);
  updateFx(real * (phase === "show" || phase === "evac" ? sp : 1));
  audioTick(); crowdChatter(real * (paused ? 0 : 1));
  render3D(now, real);
  if (SHOW_FPS && fixed === undefined) { fpsC.n++; fpsC.t += real; if (fpsC.t >= .5) { const el = $("#fps") || $("#frame").appendChild(Object.assign(document.createElement("div"), { id: "fps", className: "fpsbox" })); el.textContent = Math.round(fpsC.n / fpsC.t) + " FPS · " + gfx().name + (PLOD.max < PLOD.base ? " · auto −" : ""); fpsC.n = 0; fpsC.t = 0; } }
  // auto quality: if the machine can't keep up, drop crowd shadows and lower the resolution
  if (G3.renderer && live3d() && fixed === undefined) {
    perf.n++; perf.sum += real;
    if (perf.n >= 90) {
      // first, quietly: fewer people in full detail when frames are slow, more again when there is headroom
      const avg = perf.sum / perf.n;
      if (avg > .028 && PLOD.max > 300) PLOD.max = Math.max(300, (PLOD.max * .75) | 0);
      else if (avg < .019 && PLOD.max < PLOD.base) PLOD.max = Math.min(PLOD.base, (PLOD.max * 1.15) | 0);
      if (avg > .045 && PLOD.max <= 300 && perf.level < 2) {
        perf.level++;
        if (perf.level === 1) for (const k in P) P[k].castShadow = false;
        if (perf.level === 2) { POST.on = false; dpr = 1; G3.renderer.setPixelRatio(1); G3.sun.shadow.mapSize.set(1024, 1024); G3.sun.shadow.map && G3.sun.shadow.map.dispose(); G3.sun.shadow.map = null; }
      }
      perf.n = 0; perf.sum = 0;
    }
  }
  if (fixed === undefined) requestAnimationFrame(frame);
}

let vnow = 0;
window.__game = { manual: on => { window.__manual = on; vnow = performance.now(); if (on) { sandbox = false; chaosMode = false; MAX_GATES = scene.maxGates; } }, tick: dt => { vnow += dt * 1000; frame(vnow, dt); }, forceMod: id => { window.__forceMod = id; }, bestGates: () => { const ok = [...Array(SLOTS).keys()].filter(i => !(scene.noSlots || []).includes(i)); const pick = ok.length <= MAX_GATES ? ok : [0, 1, 2, 3, 4].map(k => ok[Math.round(k * (ok.length - 1) / 4)]); gates = gates.map((_, i) => pick.includes(i)); buildWorld(); }, unlockAll: () => { window.__unlockAll = true; }, event: k => spawnEvent(k), mp: (a, b, c) => { MPUSH = a; MPRES = b; MSCARE = c; }, scene: k => loadScene(k), setP: v => PCRIT = v, setSurge: v => SURGE = v, step, start, get s() { return { phase, dead, evacuated, left: ag.length, spawned, t, evacT }; },
  get ag() { return ag; }, setGates: g => { gates = g; buildWorld(); }, addFence: f => { fences.push({ ...f, len: Math.hypot(f.bx - f.ax, f.by - f.ay) }); buildWorld(); }, reset: () => { fences = []; props = []; planFences = null; backToPlan(); } };

// demo behind the menu: a real show so the title screen feels alive
let demo = false;
function startDemo() {
  // the menu backdrop shows a venue the player has unlocked (the first two for new players)
  const open = Object.keys(SCENES).filter(key => typeof isUnlocked === "function" && isUnlocked(key) && !SCENES[key].night);
  demo = true; const keys = open.length > 2 ? open : ["plaza", "circo"], k = keys[(Math.random() * keys.length) | 0];
  sceneKey = k; scene = SCENES[k]; CROWD = scene.crowd; VIEW_FLIP = 1; ROUTE = { side: 0, ey0: 0, ey1: 0, b: false, bx: 0, by: 0, done: false }; SLOT_XS = null; SLOT_BAD = []; gates = scene.gates.slice(); fences = []; planFences = null; guards = []; props = []; performers = scene.performers();
  buildWorld(); phase = "plan"; start(MODS_BY_ID.normal); camMode = 0;
}
function loadScene(key) {
  demo = false; if (camMode === 3) { camMode = 0; camFree = null; if (typeof camLabel === "function") camLabel(); }
  loadShop(); STEWARD_R = 3 + .7 * upg("steward"); GUARD_CALM = 3.6 * (1 + .15 * upg("calm"));
  TOD = TODS[(Math.random() * TODS.length) | 0];
  if (typeof TRACK_PICK !== "undefined") TRACK_PICK.key = "";   // and maybe the other song   // a different light on every visit
  sceneKey = key; scene = SCENES[key]; CROWD = scene.crowd; FENCE_BUDGET = Math.round(scene.fenceBudget * diff().budget * (isBig() ? 1.35 : 1) * (1 + .15 * upg("budget"))); MAX_GATES = sandbox ? SLOTS : scene.maxGates;
  if (TOUR) { FENCE_BUDGET = Math.round(FENCE_BUDGET * (1 + .2 * tourN("budget"))); MAX_GATES += tourN("gate"); }
  gates = scene.gates.slice(); fences = []; planFences = null; guards = []; props = []; performers = scene.performers();
  SLOT_XS = null; SLOT_BAD = []; ROUTE = { side: 0, ey0: 0, ey1: 0, b: false, bx: 0, by: 0, done: false }; buildWorld();
  // entrances move on every visit (unless turned off in Options); a saved plan only fits the fixed layout
  const moved = !window.__manual && shuffleGates && shuffleSlots();
  if (moved) pickRoute();   // and not always in-and-back-out: a side exit, a B-stage, or both
  // which way the crowd flows on screen: half the venues one way, half the other; with moving entrances it changes every visit
  const idx = Object.keys(SCENES).indexOf(key);
  VIEW_FLIP = window.__manual ? 1 : shuffleGates ? (Math.random() < .5 ? -1 : 1) : (idx % 2 ? -1 : 1);
  if (moved || TOUR) { planHistory = []; lastPlan = null; } else if (typeof loadPlan === "function") loadPlan();
  if (typeof hazardsPick === "function") hazardsPick();   // TNT barrels and gas tanks somewhere new on every visit
  if (typeof clearCameos === "function" && G3.scene) clearCameos();
  backToPlan();
  if (!window.__manual) { cam.z = 1.35; cam.y = WH * .6; }   // arriving at a venue: start close to the gates and pull back to the whole plan
}
$("#bScene").addEventListener("click", chooser);
$("#card").addEventListener("click", e => {
  if (e.target.id === "resume") togglePause();
  if (e.target.id === "sandbox") { sandbox = !sandbox; try { localStorage.setItem("mh.sandbox", sandbox ? "1" : "0"); } catch (er) { /* no storage */ } MAX_GATES = sandbox ? SLOTS : scene.maxGates; chooser(); }
  if (e.target.id === "diffbtn") { const ks = Object.keys(DIFF_LEVELS); DIFF = ks[(ks.indexOf(DIFF) + 1) % ks.length]; try { localStorage.setItem("mh.diff", DIFF); } catch (er) { /* no storage */ } chooser(); }
  if (e.target.id === "chaos") { chaosMode = !chaosMode; try { localStorage.setItem("mh.chaos", chaosMode ? "1" : "0"); } catch (er) { /* no storage */ } chooser(); }
});
$("#bSound").textContent = "Sound: " + (AU.on ? "on" : "off");
$("#bSound").addEventListener("click", () => { audioInit(); $("#bSound").textContent = "Sound: " + (audioToggle() ? "on" : "off"); });
addEventListener("pointerdown", audioInit);
addEventListener("keydown", e => { if (e.key === "m" || e.key === "M") $("#bSound").click(); });
try { init3D(); } catch (err) {
  showCard(`<h2>Your browser can't do 3D</h2><p>This game needs WebGL. Try an up-to-date Chrome, Edge, Firefox or Safari.</p>`);
}
resize(); loadScene("plaza"); startDemo(); titleScreen();
// first launch: explain the game once
try { if (!localStorage.getItem("mh.seen") && !window.__manual) { localStorage.setItem("mh.seen", "1"); showHowTo(); } } catch (er) { /* no storage */ }
requestAnimationFrame(frame);
try { if (localStorage.getItem("mh.fx") === "off") POST.on = false; } catch (er) { /* no storage */ }
if (typeof applyGfx === "function") setTimeout(applyGfx, 0);   // the graphics preset, once the renderer exists
