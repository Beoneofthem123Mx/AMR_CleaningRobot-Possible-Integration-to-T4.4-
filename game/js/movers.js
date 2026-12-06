// Human Tsunami · animals, cars and objects that cut through the crowd
// ===== Things that happen in the crowd: animals, cars and objects =====
let blackT = 0, black = 0;  // blackout: seconds left and visible darkness (0..1)
const JAM = { done: false, i: -1, k: 0 };
let finalT = 0, EXTRA_EV = [], movers = [], performers = [], pops = [], eventT = 0, MPUSH = 2, MPRES = .4, MSCARE = 4;
const rnd = (a, b) => a + Math.random() * (b - a);
function pop(x, y, text, h) {
  // don't stack the same sound effect on top of itself
  if (pops.some(q => q.text === text && q.t < 1.3 && Math.abs(q.x - x) < 10 && Math.abs(q.y - y) < 10)) return;
  // and keep different shouts from landing on top of each other
  if (pops.some(q => q.t < .7 && Math.abs(q.x - x) < 5 && Math.abs(q.y - y) < 2.2)) return;
  pops.push({ x, y, text, t: 0, h }); if (pops.length > 8) pops.shift(); if (typeof sfxFor === "function") sfxFor(text);
}
// total chaos mode: any event from any venue can happen anywhere
let chaosMode = false;
try { chaosMode = localStorage.getItem("mh.chaos") === "1"; } catch (e) { /* no storage */ }
// sandbox: everything unlocked, no budget, nothing counts, and buttons to cause any disaster on demand
let sandbox = false, sandCrowd = 1;
try { sandbox = localStorage.getItem("mh.sandbox") === "1"; } catch (e) { /* no storage */ }
const GENERIC_EVENTS = ["car", "icecream", "dogs", "beachballs", "lion", "elephants", "clowncar", "balls", "cannon", "unicycles", "mascot", "flares", "ola",
  "ball", "medic", "oleaje", "gaviotas", "flamenco", "bocina", "carrera", "desbocado", "fuegos", "taxi", "carroza", "policia"];
function chaosPool() {
  const own = Object.entries(SCENES).flatMap(([k, sc]) => Object.keys(sc.ev || {}).map(e => k + ":" + e));
  return GENERIC_EVENTS.concat(own);
}
// global forces: the ship's swell, the stadium wave and fireworks
let windF = { x: 0, t: 0 }, ola = null, rockets = [], sparks = [], puffs = [], cheerT = 0;
// security guards placed by the player
let guards = [];
let GUARD_CALM = 3.6;
function openGateX() { const open = []; for (let i = 0; i < SLOTS; i++) if (gates[i]) open.push(slotX(i)); return open[(Math.random() * open.length) | 0] || WW / 2; }
function addMover(m) { movers.push(Object.assign({ t: 0, ang: 0, i: 0, push: 30, scare: 0, spin: 0, h: 0, home: [m.x, m.y] }, m)); }
function crowdPoint() { return [rnd(4, 36), rnd(22, 60)]; }
// director's cam: when an event starts, the auto camera peeks at its star for a few seconds
let evCam = null;
function spawnEvent(kind) {
  const before = new Set(movers);
  spawnEventRaw(kind);
  let best = null;
  for (const m of movers) if (!before.has(m) && !m.small && !m.fixture && m.kind !== "router" && (!best || m.r > best.r)) best = m;
  if (best) evCam = { m: best, t: 3.2 };
  if (Math.random() < .5) sfx("ooh");   // the crowd reacts
  if (Math.random() < .3 && phase === "show" && !demo) announce(Math.random() < .5 ? "war_look_out" : "war_get_down", .75);
}
function spawnEventRaw(kind) {
  const side = Math.random() < .5;
  if (kind.includes(":")) { const [sk, k] = kind.split(":"); eventLog.add(k); SCENES[sk].ev[k](side); return; }
  eventLog.add(kind);
  // events specific to each venue or to today's twist
  const own = (scene.ev && scene.ev[kind]) || (MOD && MOD.ev && MOD.ev[kind]);
  if (own) { own(side); return; }
  switch (kind) {
    case "car": {
      const y = rnd(46, 60), col = ["#d8322b", "#2f6fc4", "#f2f2ef", "#2b2f35", "#e8b631"][(Math.random() * 5) | 0];
      addMover({ kind: "car", x: side ? -4 : WW + 4, y, pts: [[side ? WW + 5 : -5, y + rnd(-3, 3)]], speed: 5.5, r: 1.15, push: 45, scare: 3.5, col, say: "BEEEP!", sayEvery: 1.4 });
      caption("Somebody drove into the plaza!", true, 1800); break;
    }
    case "icecream": {
      const y = rnd(54, 62);
      addMover({ kind: "icecream", x: side ? -5 : WW + 5, y, pts: [[side ? WW + 6 : -6, y]], speed: 2.6, r: 1.35, push: 45, scare: 2.5, say: "♪ ♫ ♪", sayEvery: 1.2 });
      caption("Here comes the ice cream truck", false, 1800); break;
    }
    case "dogs": {
      for (let n = 0; n < 3; n++) {
        const [px, py] = crowdPoint(), [qx, qy] = crowdPoint();
        addMover({ kind: "dog", x: side ? -1.5 - n : WW + 1.5 + n, y: rnd(30, 60), pts: [[px, py], [qx, qy], [side ? WW + 3 : -3, rnd(30, 60)]], speed: 4.8, r: .35, push: 15, scare: 1.8, col: ["#8a5a34", "#d9b98a", "#2b2f35"][n], say: "WOOF!", sayEvery: 2 });
      }
      caption("Dogs on the loose!", true, 1800); break;
    }
    case "beachballs": {
      for (let n = 0; n < 4; n++) addMover({ kind: "beach", beh: "bounce", x: rnd(6, 34), y: rnd(16, 30), vx: rnd(-3, 3), vy: rnd(1, 3), r: 1, push: 10, life: 14, air: true });
      caption("Giant beach balls over the crowd!", false, 1800); break;
    }
    case "lion": {
      const a = rnd(.2, .8) * Math.PI, ox = PISTA.x + Math.cos(a) * (PISTA.r + 2.5), oy = PISTA.y + Math.sin(a) * (PISTA.r + 2.5);
      const p1 = crowdPoint(), p2 = crowdPoint(), gx = openGateX();
      addMover({ kind: "lion", x: 20, y: 6, pts: [[20, 19], [PISTA.x + Math.cos(a) * 4, PISTA.y + Math.sin(a) * 4], [ox, oy], p1, p2, [gx, 64], [gx, SH + 3]], speed: 6.2, r: .7, push: 30, scare: 4.5, say: "ROAR!", sayEvery: 1.8 });
      caption("The lion got out!", true, 2200); break;
    }
    case "elephants": {
      const y = rnd(34, 44);
      for (let n = 0; n < 3; n++) addMover({ kind: "elephant", x: (side ? -3 : WW + 3) + (side ? -1 : 1) * n * 4, y: y + n * .4, pts: [[side ? WW + 18 : -18, y + n * .4 + rnd(-2, 2)]], speed: 1.8, r: 1.35, push: 60, scare: 2.8, say: n ? "" : "PAWOOO!", sayEvery: 3 });
      caption("Elephant parade!", true, 2000); break;
    }
    case "clowncar": {
      const loop = [[3.5, 62], [3.5, 37], [36.5, 37], [36.5, 62], [3.5, 62], [3.5, 50], [WW + 4, 50]];
      addMover({ kind: "clowncar", x: -3, y: 62, pts: side ? loop : loop.map(([x, y]) => [WW - x, y]), speed: 4.2, r: 1, push: 25, scare: 2.6, say: "MEEP MEEP!", sayEvery: 1.6 });
      caption("Here comes the clown car!", false, 1800); break;
    }
    case "balls": {
      for (let n = 0; n < 3; n++) addMover({ kind: "cball", beh: "bounce", x: rnd(10, 30), y: rnd(36, 42), vx: rnd(-4, 4), vy: rnd(-4, 4), r: .9, push: 16, life: 12 });
      caption("Circus balls everywhere!", false, 1800); break;
    }
    case "cannon": {
      const [tx, ty] = crowdPoint();
      addMover({ kind: "flyer", beh: "fly", x: 34.8, y: 7.6, sx: 34.8, sy: 7.6, tx, ty, dur: 1.9, r: .4, push: 0, air: true, say: "WHOOOSH!", sayEvery: 9 });
      caption("The human cannonball!", true, 1900); break;
    }
    case "unicycles": {
      for (let n = 0; n < 4; n++) {
        const p1 = crowdPoint(), p2 = crowdPoint();
        const ux = side ? -1 - n * 1.5 : WW + 1 + n * 1.5, uy = rnd(30, 58);
        addMover({ kind: "unicycle", x: ux, y: uy, pts: [p1, p2, [ux, uy]], speed: 2.4, r: .42, push: 25, scare: 1.2, col: SHIRTS[n * 3 % SHIRTS.length], say: n ? "" : "HONK!", sayEvery: 2.5 });
      }
      caption("Clowns on unicycles", false, 1800); break;
    }
    case "mascot": {
      const p1 = crowdPoint(), p2 = crowdPoint();
      addMover({ kind: "mascot", x: side ? -1.5 : WW + 1.5, y: rnd(25, 55), pts: [p1, p2, [side ? WW + 3 : -3, rnd(25, 55)]], speed: 2.6, r: .8, push: 25, scare: 1.2, col: "#d8322b", say: "LET'S GOOO!", sayEvery: 2.4 });
      caption("The mascot stormed the field!", false, 1800); break;
    }
    case "flares": {
      for (let n = 0; n < 4; n++) { const [x, y] = crowdPoint(); addMover({ kind: "flare", beh: "static", x, y, life: 9, r: .2, push: 0, scare: 1.8, col: ["#ff3b2f", "#ff7ad9", "#ffd23a", "#ff3b2f"][n] }); }
      caption("Flares in the stands!", true, 1800); break;
    }
    case "ola": ola = { x: -4, dir: 1, speed: 11 }; caption("The wave!", false, 1800); pop(4, 30, "OLEEE!"); break;
    case "ball":
      addMover({ kind: "cball", beh: "bounce", x: rnd(10, 30), y: rnd(20, 30), vx: rnd(-4, 4), vy: rnd(2, 5), r: 1.3, push: 16, life: 14 });
      caption("Giant ball!", false, 1600); break;
    case "medic": {
      const [x, y] = crowdPoint();
      addMover({ kind: "medic", x: -3, y: 63, pts: [[x, 63], [x, y], [x, 63], [WW + 4, 63]], speed: 2.2, r: .9, push: 25, scare: 1.5, calm: 3, say: "COMING THROUGH!", sayEvery: 2.2 });
      caption("The first-aid cart is coming through", false, 1800); break;
    }
    case "oleaje": {
      windF = { x: side ? 1 : -1, t: 3.6 };
      caption("Rough seas! The ship is tilting", true, 2200); pop(20, 20, "SPLASH!"); shake = Math.min(1.2, shake + .6); break;
    }
    case "gaviotas": {
      for (let n = 0; n < 5; n++) {
        const y = rnd(14, 60), swoop = n === 0;
        const pts = swoop ? [crowdPoint(), [side ? WW + 4 : -4, y + rnd(-8, 8)]] : [[side ? WW + 4 : -4, y + rnd(-10, 10)]];
        addMover({ kind: "gull", x: side ? -3 - n * 2 : WW + 3 + n * 2, y, pts, speed: 7, r: .35, push: 0, scare: swoop ? 2.2 : 0, air: true, h: 6 + n, swoop, say: n ? "" : "SQUAWK!", sayEvery: 1.5 });
      }
      caption("Seagulls!", false, 1500); break;
    }
    case "flamenco":
      addMover({ kind: "flamingo", beh: "bounce", x: rnd(8, 32), y: rnd(14, 24), vx: rnd(-3, 3), vy: rnd(2, 4), r: 1.2, push: 12, life: 15 });
      caption("The inflatable flamingo broke loose!", false, 1800); break;
    case "bocina":
      caption("The captain leans on the horn!", false, 1800); pop(20, 6, "TOOOOOT!"); shake = Math.min(1, shake + .4); cheerT = 2.5; break;
    case "carrera": {
      for (let n = 0; n < 6; n++) {
        const lane = 2.2 + n * 1.6;
        addMover({ kind: "racehorse", x: -2 - Math.random() * 2, y: lane, pts: [[20, lane + rnd(-.5, .5)], [WW + 6, lane]], speed: 9 + Math.random() * 2, r: .7, push: 0, col: ["#5a3a22", "#2b1d14", "#8a5a34", "#d9c3a0", "#3b2a20", "#6b4a2b"][n], silk: SHIRTS[(n * 5) % SHIRTS.length], dust: true });
      }
      caption("And they're off!", false, 1500); pop(3, 6, "THEY'RE OFF!"); break;
    }
    case "desbocado": {
      const lane = rnd(4, 10), jx = rnd(10, 30), gx = openGateX();
      addMover({ kind: "racehorse", x: -2, y: lane, pts: [[jx, lane], [jx + 2, 16], crowdPoint(), crowdPoint(), [gx, 64], [gx, SH + 5]], speed: 7.5, r: .75, push: 25, scale: 1, scare: 3.5, col: "#2b1d14", silk: "#ffd23a", dust: true, say: "NEIGHHH!", sayEvery: 2 });
      caption("Runaway horse!", true, 2000); break;
    }
    case "tractor":
      addMover({ kind: "tractor", x: -3, y: 7, pts: [[WW + 4, 7]], speed: 2.2, r: 1.1, push: 0, dust: true });
      caption("The tractor grooms the track", false, 1600); break;
    case "fuegos": {
      for (let n = 0; n < 6; n++) rockets.push({ x: rnd(4, 36), y: rnd(20, 58), h: 16, vh: 26 + Math.random() * 8, fuse: .7 + Math.random() * .7, delay: n * .35, col: ["#ff4fd8", "#4fd8ff", "#ffd23a", "#7dff6a", "#ff6a3c", "#ffffff"][n] });
      caption("Fireworks!", false, 1800); cheerT = 4; break;
    }
    case "taxi": {
      const y = [32.5, 47.5, 63][(Math.random() * 3) | 0];
      addMover({ kind: "car", taxi: true, x: side ? -4 : WW + 4, y, pts: [[side ? WW + 5 : -5, y]], speed: 4.8, r: 1.15, push: 45, scare: 3.2, col: "#f2c230", say: "BEEEP!", sayEvery: 1.3 });
      caption("A taxi crashed the festival!", true, 1800); break;
    }
    case "carroza":
      addMover({ kind: "float", x: 20, y: SH + 3, pts: [[20, 50], [20, 34], [side ? 30 : 10, 32.5], [side ? WW + 6 : -6, 32.5]], speed: 1.5, r: 1.9, push: 30, scare: 3.6, say: "♪ ♫ ♪", sayEvery: 1.6 });
      caption("Here comes the parade!", false, 1800); break;
    case "policia": {
      const pts = [[9.5, 62], [9.5, 32.5], [30.5, 32.5], [30.5, 62], [WW + 4, 62]];
      addMover({ kind: "policehorse", x: -3, y: 62, pts, speed: 2.4, r: .7, push: 20, scare: 0, calm: 4.5, say: "SETTLE DOWN!", sayEvery: 3 });
      caption("The mounted police have arrived", false, 1800); break;
    }
  }
}
function blast(x, y) {
  for (const a of ag) {
    const dx = a.x - x, dy = a.y - y, d = Math.hypot(dx, dy);
    if (d < 3.4 && d > .01) { const s = (1 - d / 3.4) * 6; a.vx += dx / d * s; a.vy += dy / d * s; a.p += (1 - d / 3.4) * 3; if (a.springy && yeet(a, dx, dy)) continue; if (Math.random() < .6) toss(a, 1.6 + (1 - d / 3.4) * 2.5, 1 + Math.random() * .4); }   // explosions send people flying
  }
  pop(x, y - 1, "BOOM!"); burstAt(x, y, 90); shake = Math.min(1.2, shake + .8);
  debris(x, y, .3, 46, 7); shockwave(x, y, true); hitStop(.28);
  hazardChain(x, y);   // barrels and tanks nearby go off too
}
// temporary goal: everyone rushes to one spot for a few seconds (a sale, the bouquet, free tacos)
let attrT = 0, timers = [];
// delayed actions measured in simulation time (respects 2× and 4× speed)
function later(secs, fn) { timers.push({ t: secs, fn }); }
function tempAttract(x, y, r, secs, share) { if (setAttractor(x, y, r, share ?? .5)) attrT = secs; }
// the goal follows a character as it walks (a celebrity, an alien, the mayor)
function followTick(secs, r, share) {
  return m => { m.ft = (m.ft || 0) + DT; m.nt = (m.nt || 0) - DT;
    if (m.ft < secs && m.nt <= 0 && phase === "show") { m.nt = 1.2; if (setAttractor(m.x, m.y, r || 2.4, share ?? .4)) attrT = 1.6; } };
}
function smallHit(x, y) {
  for (const a of ag) { const dx = a.x - x, dy = a.y - y, d = Math.hypot(dx, dy); if (d < 1.4 && d > .01) { a.vx += dx / d * 2.5; a.vy += dy / d * 2.5; } }
  pop(x, y, "WHACK!"); burstAt(x, y, 8);
}
const turnTo = (a, b, m) => { let d = ((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return a + clamp(d, -m, m); };
// street life: vendors and characters that wander through every venue (mostly harmless)
const AMBIENT = [
  { kind: "balloonman", say: "BALLOONS! GET YOUR BALLOONS!", speed: .8 },
  { kind: "hotdog", say: "HOT DOGS! TWO FOR TEN!", speed: .9 },
  { kind: "photographer", say: "SAY CHEESE!", speed: 1.2 },
  { kind: "mime", say: "...", speed: .7 },
  { kind: "selfie", say: "DON'T MIND ME, I'M LIVE!", speed: 1 },
];
let ambientT = 6;
// someone with a jetpack buzzes over the crowd; now and then the jetpack sputters and they drop in
function spawnJetpack() {
  const side = Math.random() < .5, y = rnd(18, 56), y2 = y + rnd(-14, 14), dud = Math.random() < .35;
  addMover({ kind: "jetpacker", ambient: true, air: true, h: 7, x: side ? -4 : WW + 4, y, pts: [[side ? WW + 6 : -6, y2]], speed: rnd(4, 6), r: .5, push: 0, scare: 0, say: dud ? "UH OH" : ["WHEEEEE!", "LOOK MA!", "FREE DELIVERY!", "BEST SEAT IN THE HOUSE!"][(Math.random() * 4) | 0], sayEvery: 3,
    tick(m) {
      if (Math.random() < .5) puff(m.x - Math.cos(m.ang) * .6, m.y - Math.sin(m.ang) * .6, m.h - .3, "#d9d4c4", .25, 1.2, -.4);
      if (!m.falling) { m.h = 7 + Math.sin(m.t * 2.3) * .8; if (dud && m.t > 1.8 && m.x > 6 && m.x < WW - 6) { m.falling = true; m.vh = 0; pop(m.x, m.y - 1.6, "MAYDAY!"); } return; }
      m.vh -= 18 * DT; m.h += m.vh * DT; m.speed *= .985;
      if (m.h <= 0) {   // splat onto the crowd: everyone around goes flying
        m.dead = true; pop(m.x, m.y - 1, "OOF!"); shake = Math.min(1, shake + .4); sfx("boom");
        for (const a of ag) { const dx = a.x - m.x, dy = a.y - m.y, d = Math.hypot(dx, dy); if (d < 2.6 && d > .01) { toss(a, 1 + (1 - d / 2.6) * 1.6, .9); a.vx += dx / d * 2; a.vy += dy / d * 2; a.p += .8; } }
        for (let k = 0; k < 8; k++) puff(m.x + rnd(-1, 1), m.y + rnd(-1, 1), .3, "#d9ccb0", .5, 1.4, .5);
      }
    } });
}
function spawnAmbient() {
  if (scene.ambient) { scene.ambient(); return; }   // venues with their own street life (the kitchen has flies, not hot-dog vendors)
  if (Math.random() < .3) { spawnJetpack(); return; }
  const a = AMBIENT[(Math.random() * AMBIENT.length) | 0], gx = openGateX();
  const pts = [crowdPoint(), crowdPoint(), crowdPoint(), [openGateX(), SH + 3]];
  addMover({ kind: a.kind, ambient: true, x: gx, y: SH, pts, speed: a.speed, r: .45, push: 8, scare: 0, say: a.say, sayEvery: 7 + Math.random() * 4,
    tick: a.kind === "photographer" ? m => { m.ft = (m.ft || 0) - DT; if (m.ft <= 0 && m.y < FENCE_Y) { m.ft = 4 + Math.random() * 3; flash = Math.max(flash, .25); } } : undefined });
}
function stepMovers() {
  if (phase === "show") {
    ambientT -= DT;
    if (ambientT <= 0) { ambientT = rnd(9, 15); if (movers.filter(m => m.ambient).length < 3 && movers.filter(m => !m.fixture).length < 14) spawnAmbient(); }
  }
  if (phase === "evac" && !JAM.done && !demo && !sandbox && DIFF === "nightmare" && evacT > 2.5) {   // Nightmare: one exit jams for a few seconds on the way out
    JAM.done = true; const open = []; for (let i = 0; i < SLOTS; i++) if (gates[i]) open.push(i);
    if (open.length >= 2) { const i = open[(Math.random() * open.length) | 0]; JAM.i = i; JAM.k = gates[i]; gates[i] = 0; buildWorld(); pop(slotX(i), FENCE_Y - 2, "GATE JAMMED!"); sfx("crash"); caption("An exit gate jammed! Everyone has to find another way out", true, 2000);
      later(7, () => { if (JAM.i >= 0 && phase === "evac") { gates[JAM.i] = JAM.k; buildWorld(); pop(slotX(JAM.i), FENCE_Y - 2, "FIXED IT!"); } JAM.i = -1; }); }
  }
  if (phase === "show" && finalT && ag.length && Math.random() < DT / 2.6) {   // the final stretch has its own chants
    const a = ag[(Math.random() * ag.length) | 0]; if (a) pop(a.x, a.y - 1.1, ["LAST SONG!", "ENCORE!", "I CAN'T FEEL MY TOES", "ONE MORE!", "THIS IS THE BEST WORST DAY", "WHERE'S THE EXIT?!", "WE'RE ALL GONNA DIE (OF FUN)"][(Math.random() * 7) | 0]);
  }
  if (phase === "show" || phase === "evac") {
    eventT -= DT;
    if (eventT <= 0 && movers.filter(m => !m.fixture).length < 16) {
      const pool = chaosMode ? chaosPool() : scene.events.concat(MOD && MOD.events || [], EXTRA_EV);
      // final stretch: in the last third of the show the venue turns up the heat (faster events, sometimes two at once on Hard and Nightmare)
      const late = phase === "show" && fullAt && t - fullAt > SHOW_TIME * .62;
      if (late && !finalT && !demo) { finalT = 1; caption("FINAL STRETCH! Everything happens faster now", true, 2200); if (typeof sfx === "function") sfx("horn"); surgeT = Math.max(surgeT, 2.5); }
      spawnEvent(pool[(Math.random() * pool.length) | 0]);
      if (late && DIFF !== "classic" && !sandbox && Math.random() < (DIFF === "nightmare" ? .45 : .25)) later(1.4, () => { if (phase === "show") spawnEvent(pool[(Math.random() * pool.length) | 0]); });
      eventT = (phase === "show" ? rnd(5.5, 8.5) : rnd(9, 13)) * diff().ev * (late ? .7 : 1);
    }
  }
  for (const m of movers) {
    m.t += DT;
    if (m.beh === "bounce") {
      if (m.hits > 2 && !m.air) { m.vx *= .985; m.vy *= .985; }
      m.x += m.vx * DT; m.y += m.vy * DT; m.spin += Math.hypot(m.vx, m.vy) / m.r * DT;
      if (m.x < m.r + 1.4 && m.vx < 0 || m.x > WW - m.r - 1.4 && m.vx > 0) m.vx *= -1;
      if (m.y < m.r + 12 && m.vy < 0 || m.y > FENCE_Y - m.r - 1 && m.vy > 0) m.vy *= -1;
      if (!m.air) {
        const bk = buckets[clamp(Math.floor(m.y / BKS), 0, BH - 1) * BW + clamp(Math.floor(m.x / BKS), 0, BW - 1)];
        for (const oi of bk) {
          const o = obs[oi]; if (o.kind === "edge") continue;
          const [nx, ny, d] = contact(o, m.x, m.y); if (d >= m.r) continue;
          m.x += nx * (m.r - d); m.y += ny * (m.r - d);
          const vn = m.vx * nx + m.vy * ny; if (vn < 0) { m.vx -= 2 * vn * nx; m.vy -= 2 * vn * ny; }
        }
      }
      m.life -= DT; if (m.life <= 0) m.dead = true;
      m.ang = Math.atan2(m.vy, m.vx);
    } else if (m.beh === "static") {
      m.life -= DT; if (m.life <= 0) m.dead = true;
    } else if (m.beh === "hover") {
      // flies slowly from point to point at a set height
      const [tx, ty] = m.pts[m.i], dx = tx - m.x, dy = ty - m.y, d = Math.hypot(dx, dy);
      if (d < .4) { m.wait = (m.wait || 0) + DT; if (m.wait > (m.pause || 0)) { m.wait = 0; m.i++; if (m.i >= m.pts.length) m.dead = true; } }
      else { m.x += dx / d * m.speed * DT; m.y += dy / d * m.speed * DT; }
      m.ang += DT * (m.spinRate || 0);
      if (m.tick) m.tick(m);
    } else if (m.beh === "fly") {
      const q = Math.min(1, m.t / m.dur);
      m.x = m.sx + (m.tx - m.sx) * q; m.y = m.sy + (m.ty - m.sy) * q; m.h = Math.sin(q * Math.PI) * 9; m.ang = Math.atan2(m.ty - m.sy, m.tx - m.sx);
      if (q >= 1) { if (m.small) smallHit(m.x, m.y); else blast(m.x, m.y); m.dead = true; }
    } else {
      const [tx, ty] = m.pts[m.i], dx = tx - m.x, dy = ty - m.y, d = Math.hypot(dx, dy);
      if (d < .5) { m.i++; if (m.i >= m.pts.length) m.dead = true; }
      else { m.ang = turnTo(m.ang, Math.atan2(dy, dx), DT * 7); const sp = m.speed * (.6 + .4 * Math.max(0, Math.cos(m.ang - Math.atan2(dy, dx)))) / (1 + (m.hits || 0) * (m.agile ? .04 : .3)); m.x += Math.cos(m.ang) * sp * DT; m.y += Math.sin(m.ang) * sp * DT; }
      if (m.kind === "gull") m.h = m.swoop && m.i === 0 ? Math.max(1.6, Math.min(6, d * .35)) : Math.min(7, (m.h || 6) + DT * 3);
      // a security guard stops animals and vehicles
      if (!m.bounced && !m.air && m.push) for (const gd of guards) {
        const ex = m.x - gd.x, ey = m.y - gd.y, dd = Math.hypot(ex, ey);
        if (dd < m.r + .9) {
          pop(gd.x, gd.y - 1.4, "HALT!"); achieve("GUARDIAN"); if (m.kind === "lion") achieve("LION_TAMER");
          m.bounced = true; m.ang += Math.PI; m.pts = [m.home || [m.x + ex * 20, m.y + ey * 20]]; m.i = 0; m.speed *= 1.1; break;
        }
      }
      // the player's fences stop animals and cars: they crash and turn around
      if (!m.bounced && !m.air && m.kind !== "racehorse" && m.kind !== "tractor") for (const o of obs) {
        if (o.kind !== "player" || o.ftype === "rope" || o.ftype === "cones") continue;   // ropes and cones don't stop anything
        const [nx, ny, dd] = contact(o, m.x, m.y);
        if (dd < m.r) {
          if (o.ftype === "steel" && m.push >= 40 && !o.fence.broken) {   // heavy things flatten a plain barrier
            o.fence.broken = true; knocked = true; pop(m.x, m.y - 1.4, "CRUNCH!"); shake = Math.min(1, shake + .4);
            for (let k = 0; k < 10; k++) puff(m.x + rnd(-1, 1), m.y + rnd(-1, 1), .3, "#f2c230", .5, 1.4, .3);
            eventLog.add("fencesmash"); break;
          }
          m.x += nx * (m.r - dd); m.y += ny * (m.r - dd);
          pop(m.x, m.y - 1.4, o.ftype === "foam" ? "BOING!" : m.kind === "lion" ? "GRRR!" : m.kind === "dog" ? "YELP!" : "CRASH!"); shake = Math.min(1, shake + .3);
          if (m.kind === "lion") achieve("LION_TAMER");
          m.bounced = true; m.ang += Math.PI; m.pts = [m.home || [m.x + nx * 30, m.y + ny * 30]]; m.i = 0; m.speed *= 1.2; break;
        }
      }
    }
    if (m.tick && m.beh !== "hover") m.tick(m);
    if (m.say && m.t >= (m.nextSay || 0) && m.y < WH) { pop(m.x, m.y - 1.6, m.say); m.nextSay = m.t + m.sayEvery; }
  }
  movers = movers.filter(m => !m.dead);
  if (knocked) { knocked = false; fences = fences.filter(f => !f.broken); buildWorld(); }
}
let knocked = false;
// shoves and panic: people get out of the way (or go flying) when something runs them over
function moverForces() {
  for (const m of movers) {
    if (m.air && !m.push && !m.abduct) continue;
    m.lastHits = m.hits || 0; m.hits = 0;
    const rad = Math.max(m.r + R, m.scare, m.abduct && m.beamOn ? m.abduct : 0);
    const gx0 = clamp(Math.floor((m.x - rad) / CS), 0, GW - 1), gx1 = clamp(Math.floor((m.x + rad) / CS), 0, GW - 1);
    const gy0 = clamp(Math.floor((m.y - rad) / CS), 0, GH - 1), gy1 = clamp(Math.floor((m.y + rad) / CS), 0, GH - 1);
    for (let gy = gy0; gy <= gy1; gy++) for (let gx = gx0; gx <= gx1; gx++)
      for (let j = hashHead[gy * GW + gx]; j !== -1; j = hashNext[j]) {
        const a = ag[j], ex = a.x - m.x, ey = a.y - m.y, d = Math.hypot(ex, ey) || .01, nx = ex / d, ny = ey / d;
        if (m.abduct && m.beamOn && d < m.abduct) a.beam = true;
        if (d < m.r + R) { const ov = m.r + R - d, k = m.push * MPUSH / (1 + (m.lastHits || 0) * .12); a.fx += nx * ov * k; a.fy += ny * ov * k; a.p += ov / R * MPRES; m.hits++;
          if (a.springy && m.push >= 15 && !m.air && yeet(a, nx, ny)) { /* springy people go into orbit */ }
          else if (m.push >= 25 && !m.air && Math.random() < .5 && toss(a, 1.4 + Math.random() * 1.6, .8 + Math.random() * .5) && Math.random() < .25) pop(a.x, a.y - 1, ["BONK!", "WHEEE!", "NOT AGAIN!", "MY HIP!"][(Math.random() * 4) | 0]); }   // big things send people flying
        if (m.scare && d < m.scare) { const s = (1 - d / m.scare) * MSCARE; a.fx += nx * s; a.fy += ny * s; }
      }
  }
}
// mounted police, the first-aid cart and guards calm down people nearby
function calmForces() {
  const sources = guards.filter(g => g.role !== "slow").map(g => [g.x, g.y, GUARD_CALM]);
  for (const pr of props) if (pr.type === "water") sources.push([pr.x, pr.y, PROP_TYPES.water.calm]);
  for (const m of movers) if (m.calm) sources.push([m.x, m.y, m.calm]);
  for (const mg of mega.active) sources.push([mg.x, mg.y, MEGA_R(), true]);
  for (const [x, y, rad, push] of sources) {
    const gx0 = clamp(Math.floor((x - rad) / CS), 0, GW - 1), gx1 = clamp(Math.floor((x + rad) / CS), 0, GW - 1);
    const gy0 = clamp(Math.floor((y - rad) / CS), 0, GH - 1), gy1 = clamp(Math.floor((y + rad) / CS), 0, GH - 1);
    for (let gy = gy0; gy <= gy1; gy++) for (let gx = gx0; gx <= gx1; gx++)
      for (let j = hashHead[gy * GW + gx]; j !== -1; j = hashNext[j]) {
        const a = ag[j], ex = a.x - x, ey = a.y - y, d2 = ex * ex + ey * ey;
        if (d2 < rad * rad) { a.p *= push ? .35 : .55; if (push) { const d = Math.sqrt(d2) || 1; a.fx += ex / d * 2.6; a.fy += ey / d * 2.6; } }
      }
  }
}
// forces that affect everyone: the ship tilts, the wave, the fireworks
function stepGlobal() {
  if (windF.t > 0) windF.t -= DT;
  if (slipT > 0) slipT -= DT;
  if (blackT > 0) blackT -= DT;
  if (attrT > 0) { attrT -= DT; if (attrT <= 0) clearAttractor(); }
  for (const tm of timers) { tm.t -= DT; if (tm.t <= 0 && !tm.done) { tm.done = true; tm.fn(); } }
  timers = timers.filter(tm => !tm.done);
  for (const mg of mega.active) mg.t -= DT; mega.active = mega.active.filter(mg => mg.t > 0);
  if (cheerT > 0) cheerT -= DT;
  if (ola) { ola.x += ola.dir * ola.speed * DT; if (ola.x > WW + 4) ola = null; }
  for (const r of rockets) {
    if (r.delay > 0) { r.delay -= DT; continue; }
    if (!r.launched) { r.launched = true; r.h = 0; pop(r.x, r.y, "WHOOOSH!", 3); }
    r.h += r.vh * DT; r.fuse -= DT;
    if (r.fuse <= 0) {
      r.dead = true; pop(r.x, r.y, "BOOM!", r.h);
      for (let k = 0; k < 70; k++) {
        const th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1), v = 7 + Math.random() * 4;
        sparks.push({ x: r.x, y: r.y, h: r.h, vx: Math.sin(ph) * Math.cos(th) * v, vy: Math.sin(ph) * Math.sin(th) * v, vh: Math.cos(ph) * v, col: r.col, life: 1.4 + Math.random() * .6 });
      }
    }
  }
  rockets = rockets.filter(r => !r.dead);
}
function stepPerformers(dt) {
  for (const p of performers) {
    p.t += dt;
    const [cx, cy, r, w, ph] = p.orbit, a = ph + p.t * w;
    p.x = cx + Math.cos(a) * r; p.y = cy + Math.sin(a) * r; p.ang = a + (w >= 0 ? Math.PI / 2 : -Math.PI / 2);
  }
}

