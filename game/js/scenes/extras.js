// Human Tsunami · reinforcements: new events for the venues that had the fewest of their own
// (loaded after every venue file; each block adds models, events, newspaper lines and the event to the venue's pool)
function addVenueEvents(key, evs, lines, weight) {
  const sc = SCENES[key]; if (!sc) return;
  sc.ev = sc.ev || {}; sc.lines = sc.lines || {};
  for (const [k, fn] of Object.entries(evs)) { sc.ev[k] = fn; for (let i = 0; i < (weight || 2); i++) sc.events.push(k); }
  Object.assign(sc.lines, lines);
}
const nearAg = (x, y, r) => ag.filter(a => (a.x - x) ** 2 + (a.y - y) ** 2 < r * r);

// ---------- Stadium: a streaker chased by stewards, and a giant tifo flag rolled over the stands ----------
SCENE_PERSONS.est_streaker = { body: "#f1c9a5", legs: "#f1c9a5", hat: "hair", hatCol: "#e3b23c", skin: "#f1c9a5",
  extra(g, u, b) { part(b, "box", "#d8322b", .05, .5, .7, -.24, 1.1, 0).rotation.z = .3;   // a flag worn as a cape, and nothing else
    part(b, "box", "#ffd23a", .25, .12, .3, .02, .78, 0); } };
SCENE_MODELS.est_tifo = (g, u, m) => {
  const c = document.createElement("canvas"); c.width = 256; c.height = 128; const x = c.getContext("2d");
  x.fillStyle = m.col || "#d8322b"; x.fillRect(0, 0, 256, 128); x.fillStyle = "#ffd23a"; x.fillRect(0, 50, 256, 28);
  x.font = "900 34px Rubik, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#ffffff"; x.fillText(m.txt || "WE ♥ YOU", 128, 64);
  const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
  const f = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5, 12, 4), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: .8 }));
  f.rotation.x = -Math.PI / 2; f.castShadow = true; g.add(f);
  const P = f.geometry.attributes.position, base = Float32Array.from(P.array);
  u.anim = (tt) => { for (let i = 0; i < P.count; i++) P.setZ(i, base[i * 3 + 2] + Math.sin(tt * 3 + base[i * 3] * .8) * .25); P.needsUpdate = true; };
};
addVenueEvents("estadio", {
  streaker(side) {
    const y = rnd(24, 50), pts = Array.from({ length: 6 }, () => crowdPoint()).concat([[side ? WW + 4 : -4, y]]);
    addMover({ kind: "est_streaker", x: side ? -2 : WW + 2, y, pts, speed: 4.2, r: .45, push: 18, scare: 2, say: "WOOOOOO!", sayEvery: 2.2 });
    for (let n = 0; n < 3; n++) later(.8 + n * .5, () => { if (phase !== "show" && phase !== "evac") return;
      addMover({ kind: "bodyguard", x: side ? -2 : WW + 2, y: y + rnd(-3, 3), pts: pts.slice(), speed: 3.6, r: .5, push: 24, scare: 1.8, say: n ? "" : "COME BACK HERE!", sayEvery: 3 }); });
    caption("A streaker is loose in the stands! The stewards are on it (they are not)", true, 2200);
  },
  tifo() {
    const y = rnd(26, 52), col = Math.random() < .5 ? "#d8322b" : "#1f4fa8";
    addMover({ kind: "est_tifo", air: true, h: 2.6, x: -6, y, pts: [[WW + 7, y + rnd(-4, 4)]], speed: 2, r: 3, push: 0, scare: 0, col, txt: col === "#d8322b" ? "CHAMPIONS" : "WE BELIEVE",
      tick(m) { for (const a of nearAg(m.x, m.y, 3.4)) { a.vx *= .9; a.vy *= .9; a.p += .02; } if (Math.random() < .006) pop(m.x, m.y - 2, "WHO TURNED OFF THE SUN?"); } });
    caption("A giant flag is rolling over the crowd. Nobody under it can see a thing", true, 2000);
  },
}, { streaker: "A streaker crossed the whole stadium wearing only a flag, chased by three stewards wearing far too much.", tifo: "A tifo the size of a tennis court rolled over the crowd; the people underneath missed two goals." });

// ---------- The City: a runaway parade balloon and a gang of skaters ----------
SCENE_MODELS.city_balloon = (g, u) => {
  const c = "#ff6fb1", b = pivot(g, 0, 0, 0); u.b = b;
  part(b, "sph", c, 1.6, 1.3, 2.4, 0, 0, 0); part(b, "sph", c, 1.1, 1.1, 1.1, 0, .9, 2.2);
  for (const s of [-1, 1]) { part(b, "sph", c, .45, .9, .45, s * .9, -1, 1.2); part(b, "sph", c, .45, .9, .45, s * .9, -1, -1.2); part(b, "sph", basic("#ffffff"), .22, .22, .22, s * .4, 1.2, 3); part(b, "sph", c, .4, .9, .25, s * .7, 1.9, 2); }
  part(b, "sph", "#111214", .25, .2, .2, 0, .7, 3.25);
  for (let i = 0; i < 4; i++) { const r = part(g, "cyl", "#f4f4f0", .02, 4, .02, Math.cos(i * 1.6) * .8, -3, Math.sin(i * 1.6) * .8); r.rotation.z = (i % 2 - .5) * .4; }
  u.anim = (tt) => { b.rotation.z = Math.sin(tt * 1.3) * .2; b.rotation.y = Math.sin(tt * .6) * .5; };
};
SCENE_PERSONS.city_skater = { body: "#2b2f35", legs: "#3a5f8a", hat: "cap", hatCol: "#d8322b",
  extra(g, u, b) { part(g, "box", "#e3b23c", .25, .06, .9, 0, .08, 0); for (const z of [-.3, .3]) for (const x of [-.08, .08]) part(g, "cyl", "#f4f4f0", .05, .04, .05, x, .03, z); } };
addVenueEvents("ciudad", {
  globo(side) {
    const y = rnd(24, 52);
    addMover({ kind: "city_balloon", air: true, h: 5, x: side ? -5 : WW + 5, y, pts: [crowdPoint(), crowdPoint(), [side ? WW + 7 : -7, y]], speed: 1.6, r: 2.4, push: 0, scare: 3, say: "BOING... BOING...", sayEvery: 3,
      tick(m) { m.h = 4.2 + Math.sin(m.t * 1.4) * 1.6; if (m.h < 3) for (const a of nearAg(m.x, m.y, 2.6)) { const dx = a.x - m.x, dy = a.y - m.y, d = Math.hypot(dx, dy) || 1; a.vx += dx / d * .6; a.vy += dy / d * .6; } } });
    caption("A giant parade balloon broke its ropes and is bouncing off the crowd", true, 2000);
  },
  skaters(side) {
    const y = rnd(30, 56);
    for (let n = 0; n < 6; n++) addMover({ kind: "city_skater", x: (side ? -2 : WW + 2) + (side ? -1 : 1) * n * 1.2, y: y + rnd(-2, 2), pts: [crowdPoint(), [side ? WW + 4 : -4, y + rnd(-6, 6)]], speed: 4.5 + Math.random(), r: .4, push: 20, scare: 1.4, say: n ? "" : "OLLIEEEE!", sayEvery: 2.5 });
    caption("A skater crew is cutting through the crowd", true, 1800);
  },
}, { globo: "A giant inflatable dog escaped the parade and spent the night bouncing off the crowd like a pink pinball.", skaters: "A crew of skaters treated the crowd as a skate park; the crowd disagreed loudly." });

// ---------- The Plaza: a street magician (and his rabbit) ----------
SCENE_PERSONS.plaza_mago = { body: "#1b1d22", legs: "#1b1d22", hat: "none", skin: "#f1c9a5",
  extra(g, u, b) { part(b, "cyl", "#111214", .16, .4, .16, -.02, 1.98, 0); part(b, "cyl", "#111214", .26, .03, .26, -.02, 1.79, 0); part(b, "box", "#d8322b", .05, .9, .7, -.24, 1.05, 0); } };
SCENE_MODELS.plaza_rabbit = (g, u) => { part(g, "sph", "#f4f4f0", .3, .28, .4, 0, .3, 0); part(g, "sph", "#f4f4f0", .2, .2, .2, 0, .55, .3); for (const s of [-1, 1]) part(g, "sph", "#f4f4f0", .06, .3, .04, s * .08, .85, .3); };
addVenueEvents("plaza", {
  mago() {
    const [x, y] = crowdPoint();
    addMover({ kind: "plaza_mago", beh: "static", x, y, life: 9, r: .45, push: 0, say: "PICK A CARD!", sayEvery: 3 });
    tempAttract(x, y, 2.6, 6, .45); flash = Math.max(flash, .5);
    later(4, () => { if (phase !== "show" && phase !== "evac") return; pop(x, y - 1.4, "TA-DA!"); for (let k = 0; k < 10; k++) puff(x + rnd(-1, 1), y + rnd(-1, 1), .5, "#c7a6ff", .5, 1.4, .6);
      addMover({ kind: "plaza_rabbit", x, y, pts: [crowdPoint(), crowdPoint(), [openGateX(), SH + 3]], speed: 4, r: .3, push: 6, scare: 2.4, say: "SQUEAK!", sayEvery: 2, small: true }); });
    caption("A street magician is drawing a crowd... careful, it's a big crowd", true, 2000);
  },
}, { mago: "A street magician made a rabbit appear; it then made half the crowd disappear in a panic." }, 3);

// ---------- The Cruise: a conga line through the deck ----------
addVenueEvents("crucero", {
  conga(side) {
    const y = rnd(22, 50), pts = Array.from({ length: 5 }, () => crowdPoint()).concat([[side ? WW + 4 : -4, y]]);
    for (let n = 0; n < 12; n++) addMover({ kind: n ? "tio" : "mariachi", x: (side ? -2 : WW + 2) + (side ? -1 : 1) * n * .9, y, pts: pts.slice(), speed: 1.6, r: .42, push: 16, scare: .8, say: n ? "" : "CONGAAA!", sayEvery: 2.4 });
    caption("A conga line is snaking across the deck. It is recruiting", true, 2000);
  },
}, { conga: "A conga line of 12 uncles snaked across the whole deck and recruited three lifeguards." }, 3);

// ---------- The Racetrack: losing betting slips blow over the crowd ----------
addVenueEvents("hipodromo", {
  boletos() {
    const [x, y] = crowdPoint();
    for (let k = 0; k < 30; k++) later(k * .05, () => puff(x + rnd(-6, 6), y + rnd(-5, 5), 6 + Math.random() * 3, Math.random() < .5 ? "#f4f4f0" : "#ffe9a8", .18, 2.2, -1.6));
    tempAttract(x, y, 3, 5, .5); pop(x, y - 1, "I HAD THE WINNER!"); windF = { x: Math.random() < .5 ? 1 : -1, t: 3.6 };
    caption("A gust blew everyone's betting slips away. Everyone is chasing paper", true, 2000);
  },
}, { boletos: "A gust blew ten thousand losing betting slips over the crowd, and everyone chased them anyway." }, 3);

// ---------- The UFO landing: a probe drone zapping volunteers ----------
SCENE_MODELS.ovni_probe = (g, u) => {
  part(g, "cyl", mat("#c9ced6", { metalness: .8, roughness: .2 }), .6, .2, .6, 0, 0, 0); part(g, "sph", mat("#7dff6a", { transparent: true, opacity: .6 }), .3, .25, .3, 0, .15, 0);
  u.eye = part(g, "sph", basic("#7dff6a"), .12, .12, .12, 0, -.15, 0);
  u.anim = (tt) => { g.rotation.y = tt * 3; u.eye.scale.setScalar(.8 + .4 * Math.abs(Math.sin(tt * 8))); };
};
addVenueEvents("ovni", {
  sonda(side) {
    const y = rnd(22, 52);
    addMover({ kind: "ovni_probe", air: true, h: 3.2, x: side ? -3 : WW + 3, y, pts: [crowdPoint(), crowdPoint(), crowdPoint(), [side ? WW + 5 : -5, y]], speed: 2.4, r: .4, push: 0, scare: 1.5, say: "SAMPLE REQUIRED.", sayEvery: 3.5,
      tick(m) { m.zt = (m.zt || 0) - DT; if (m.zt <= 0) { m.zt = 1.2; const v = nearAg(m.x, m.y, 2.2)[0]; if (v && toss(v, 2.8, 1.1)) { pop(v.x, v.y - 1, "BZZZT!"); for (let k = 0; k < 6; k++) sparks.push({ x: v.x, y: v.y, h: 1.5, vx: rnd(-2, 2), vy: rnd(-2, 2), vh: rnd(1, 3), col: "#7dff6a", life: .5 }); } } } });
    caption("An alien probe is collecting 'volunteers'", true, 1900);
  },
}, { sonda: "An alien probe zapped volunteers at random; three of them asked for a second go." }, 3);

// ---------- The Taco Fest: giant tortillas rolling downhill ----------
SCENE_MODELS.taco_tortilla = (g, u) => {
  const w = pivot(g, 0, .9, 0), t = part(w, "cyl", "#f0d48a", .9, .12, .9, 0, 0, 0); t.rotation.x = Math.PI / 2;
  for (let i = 0; i < 6; i++) part(w, "sph", "#c8964a", .12, .12, .05, Math.cos(i * 1.1) * .5, Math.sin(i * 1.1) * .5, .07);
  u.anim = (tt) => { w.rotation.z = -tt * 5; };
};
addVenueEvents("taco", {
  tortillas(side) {
    for (let n = 0; n < 5; n++) addMover({ kind: "taco_tortilla", beh: "bounce", x: side ? 2 : WW - 2, y: rnd(24, 56), vx: (side ? 1 : -1) * rnd(3.5, 5.5), vy: rnd(-1.5, 1.5), r: .9, push: 22, life: 11, say: n ? "" : "TORTILLAAAS!", sayEvery: 3 });
    caption("The tortilla machine went haywire! Giant tortillas are rolling through", true, 2000);
  },
}, { tortillas: "The tortilla machine jammed on 'family size' and five wheels of tortilla rolled through the crowd." }, 3);

// ---------- second batch: one more signature event for every venue that only had five ----------
const pushOut = (x, y, r, f, toss2) => { for (const a of nearAg(x, y, r)) { const dx = a.x - x, dy = a.y - y, d = Math.hypot(dx, dy) || 1; a.vx += dx / d * f; a.vy += dy / d * f; if (toss2 && d < toss2 && !(a.springy && yeet(a, dx, dy))) toss(a, 1.8 + Math.random() * 1.4, .9); } };
addVenueEvents("viernes", {
  calcetinazo() {
    const [x, y] = crowdPoint(); pop(x, y - 1.5, "FREE SOCKS!"); burstAt(x, y, 90); tempAttract(x, y, 2.6, 5, .5); pushOut(x, y, 2.2, 1.5, 1.2); sfx("boom");
    caption("The sock cannon fired into the crowd. Everyone wants a pair", true, 1900);
  },
}, { calcetinazo: "The store's sock cannon fired 400 pairs into the crowd; none of them matched." });
addVenueEvents("boda", {
  primos() {
    const [x, y] = crowdPoint();
    for (let n = 0; n < 8; n++) { const an = n / 8 * 6.283; addMover({ kind: "tio", x: x + Math.cos(an) * 2, y: y + Math.sin(an) * 2, pts: [[x + Math.cos(an + 2) * 2, y + Math.sin(an + 2) * 2], [x, y], [openGateX(), SH + 3]], speed: 1.4, r: .45, push: 26, scare: 1.4, say: n ? "" : ["THAT'S MY SEAT!", "YOU WEREN'T INVITED!", "SAY THAT AGAIN!"][(Math.random() * 3) | 0], sayEvery: 2 }); }
    caption("The cousins from both families started a brawl over the good table", true, 2000);
  },
}, { primos: "The cousins from both sides of the family brawled over the table closest to the cake." });
addVenueEvents("trono", {
  burbujas() {
    const [x, y] = crowdPoint(); slipT = Math.max(slipT, 3); pop(x, y - 1, "BUBBLES!");
    for (let k = 0; k < 10; k++) later(k * .25, () => { for (let n = 0; n < 6; n++) puff(x + rnd(-5, 5), y + rnd(-4, 4), .3 + Math.random() * 1.5, n % 2 ? "#e8f6ff" : "#ffd6f0", .3 + Math.random() * .4, 2.6, .35); });
    caption("Somebody dropped the whole bottle of bubble bath. The floor is a soap rink", true, 2000);
  },
}, { burbujas: "A whole bottle of bubble bath hit the floor, and the crowd discovered it could not stop." });
addVenueEvents("mitin", {
  selfies() {
    addMover({ kind: "mayor", x: openGateX(), y: 60, pts: [crowdPoint(), crowdPoint(), crowdPoint(), [openGateX(), SH + 3]], speed: 1, r: .45, push: 14, calm: 1, say: "SELFIE WITH THE CANDIDATE!", sayEvery: 3, tick: followTick(10, 2.6, .35) });
    caption("The candidate is walking through the crowd taking selfies. Everyone follows", true, 2000);
  },
}, { selfies: "The candidate waded into the crowd for selfies and a third of the rally followed him like ducklings." });
addVenueEvents("aeropuerto", {
  paparazzi(side) {
    const [x, y] = crowdPoint();
    for (let n = 0; n < 7; n++) addMover({ kind: "photographer", x: side ? -2 - n : WW + 2 + n, y: y + rnd(-4, 4), pts: [[x + rnd(-2, 2), y + rnd(-2, 2)], crowdPoint(), [side ? WW + 4 : -4, y]], speed: 3, r: .45, push: 20, scare: 1.2, say: n ? "" : "OVER HERE! OVER HERE!", sayEvery: 2,
      tick(m) { if (Math.random() < .03) flash = Math.max(flash, .35); } });
    caption("A swarm of paparazzi is running for the arrivals gate", true, 1900);
  },
}, { paparazzi: "A swarm of paparazzi ran through arrivals, blinding everyone and photographing a confused pilot." });
addVenueEvents("nuclear", {
  geiger() {
    const [x, y] = crowdPoint(); pop(x, y - 1.2, "CLICK-CLICK-CLICK!");
    for (const a of nearAg(x, y, 4.5)) a.rad = t + 10; pushOut(x, y, 5, 2.4, 0);
    for (let k = 0; k < 16; k++) puff(x + rnd(-3, 3), y + rnd(-3, 3), .3, "#7dff6a", .5, 2, .4);
    caption("A Geiger counter went crazy. A few people are glowing now (they say they feel great)", true, 2200);
  },
}, { geiger: "A hot spot made the Geiger counters sing; a dozen visitors went home glowing and very proud of it." });
addVenueEvents("guerra", {
  humo() {
    const [x, y] = crowdPoint(); pop(x, y - 1.2, "SMOKE!"); slipT = Math.max(slipT, 1.5);
    for (let k = 0; k < 8; k++) later(k * .3, () => { for (let n = 0; n < 7; n++) puff(x + rnd(-4, 4), y + rnd(-4, 4), .4 + Math.random() * .8, n % 2 ? "#9aa0a8" : "#c9ced6", .7 + Math.random() * .5, 3, .25); pushOut(x, y, 4, .6, 0); });
    caption("Smoke grenades! Nobody can see where they're going", true, 1900);
  },
}, { humo: "The reenactors threw real smoke grenades and two regiments surrendered to each other by mistake." });
addVenueEvents("metro", {
  tour(side) {
    const y = rnd(26, 50), pts = [crowdPoint(), crowdPoint(), [side ? WW + 4 : -4, y]];
    for (let n = 0; n < 10; n++) addMover({ kind: n ? "abuela" : "tio", x: (side ? -2 : WW + 2) + (side ? -1 : 1) * n * .8, y: y + rnd(-1.5, 1.5), pts: pts.slice(), speed: .9, r: .42, push: 14, scare: .6, say: n ? "" : "TOUR GROUP, STAY TOGETHER!", sayEvery: 2.5 });
    caption("A tour group is crossing the platform in a very slow, very wide line", true, 1900);
  },
}, { tour: "A tour group of forty grandmothers crossed the platform at rush hour, single file, holding hands." });
addVenueEvents("mercado", {
  pinata() {
    const [x, y] = crowdPoint(); pop(x, y - 1.5, "PIÑATA!"); burstAt(x, y, 120); tempAttract(x, y, 2.8, 6, .55); pushOut(x, y, 2.4, 1.2, 1.4); shake = Math.min(1.2, shake + .4);
    for (let k = 0; k < 24; k++) sparks.push({ x, y, h: 3, vx: rnd(-4, 4), vy: rnd(-4, 4), vh: rnd(2, 5), col: ["#ff3b2f", "#ffd23a", "#4fb8ff", "#7ac943", "#ff6fb1"][k % 5], life: 1.2 });
    caption("A giant piñata burst over the aisle! Candy everywhere", true, 1900);
  },
}, { pinata: "A giant piñata burst over the fruit aisle and the whole market dived for the candy." });
addVenueEvents("terminal", {
  claxon() {
    const x = rnd(8, 32), y = 12; pop(x, y, "HOOOONK!"); sfx("horn"); shake = Math.min(1.2, shake + .5);
    for (const a of ag) { const dx = a.x - x, dy = a.y - y, d = Math.hypot(dx, dy) || 1; if (d < 14) { a.vx += dx / d * 2.4 * (1 - d / 14); a.vy += dy / d * 2.4 * (1 - d / 14); } }
    caption("A driver leaned on the horn. Half the terminal jumped back", true, 1800);
  },
}, { claxon: "A bus driver held the horn for nine seconds and the whole platform jumped back a metre." });

// the killer-bee swarm (Killer bees twist): a cloud of little striped bees orbiting their own centre
SCENE_MODELS.bee_swarm = (g, u) => {
  u.bees = Array.from({ length: 18 }, (_, i) => { const p = pivot(g, 0, 0, 0); part(p, "sph", "#ffd23a", .13, .1, .1, 0, 0, 0); part(p, "box", "#151617", .04, .11, .11, 0, 0, 0); part(p, "sph", mat("#dff4ff", { transparent: true, opacity: .6 }), .08, .02, .1, 0, .08, 0); p.userData.k = i; return p; });
  u.anim = (tt) => u.bees.forEach((p) => { const k = p.userData.k, a = tt * (2 + k % 3) + k * 1.7; p.position.set(Math.cos(a) * (.6 + (k % 4) * .25), Math.sin(tt * 5 + k) * .5, Math.sin(a * 1.3) * (.6 + (k % 3) * .3)); });
};

// ---------- third batch: one more signature event for the rest of the venues ----------
SCENE_MODELS.jellyfish = (g, u) => { const d = part(g, "sph", mat("#ff9ad8", { transparent: true, opacity: .7, roughness: .1 }), .55, .3, .55, 0, .15, 0);
  for (let i = 0; i < 6; i++) part(g, "cyl", mat("#ffc6ea", { transparent: true, opacity: .6 }), .03, .6, .03, Math.cos(i) * .35, .05, Math.sin(i) * .35).rotation.z = 1.4;
  u.anim = (tt) => { d.scale.y = .3 + Math.abs(Math.sin(tt * 2)) * .08; }; };
SCENE_MODELS.zombie_hand = (g, u) => { const p = pivot(g, 0, 0, 0); part(p, "cyl", "#8fbf6a", .1, .8, .1, 0, .4, 0); for (let i = 0; i < 4; i++) part(p, "cyl", "#8fbf6a", .03, .25, .03, -.06 + i * .04, .9, 0); part(p, "box", "#5d6650", .25, .15, .25, 0, .1, 0);
  const ph = Math.random() * 6; u.anim = (tt) => { p.rotation.z = Math.sin(tt * 4 + ph) * .3; p.position.y = Math.min(0, -1 + tt % 100 * 2); }; };
addVenueEvents("arena", {
  plancha() {
    for (let n = 0; n < 2; n++) later(n * 1.1, () => { if (phase !== "show" && phase !== "evac") return; const [x, y] = crowdPoint();
      addMover({ kind: "luchador", x, y, pts: [crowdPoint(), [openGateX(), SH + 3]], speed: 1.6, r: .55, push: 30, scare: 1.6, say: "¡PLANCHA!", sayEvery: 3 });
      pop(x, y - 1.5, "FLYING PLANCHA!"); pushOut(x, y, 3, 2.2, 1.8); shockwave(x, y, true); shake = Math.min(1.4, shake + .7); sfx("boom"); });
    caption("Two luchadores dove off the top rope INTO the crowd", true, 2000);
  },
}, { plancha: "Two luchadores dived off the top rope into the stands; the stands lost." });
addVenueEvents("zoo", {
  monos(side) {
    const y = rnd(24, 54);
    for (let n = 0; n < 6; n++) addMover({ kind: "monkey", x: side ? -2 - n : WW + 2 + n, y: y + rnd(-3, 3), pts: [crowdPoint(), crowdPoint(), [side ? WW + 4 : -4, y + rnd(-6, 6)]], speed: 3.6, r: .35, push: 12, scare: 2, say: n ? "" : "OOK OOK!", sayEvery: 2,
      tick(m) { for (const a of nearAg(m.x, m.y, .9)) if (a.acc === 2 || a.acc === 5) { if (typeof loseAcc === "function") loseAcc(a); if (Math.random() < .3) pop(a.x, a.y - 1, "MY HAT!"); } } });
    caption("The monkeys escaped and they're stealing hats", true, 1900);
  },
}, { monos: "A troop of monkeys escaped and went through the crowd stealing hats; they kept the hats." });
addVenueEvents("rocket", {
  drones(side) {
    for (let n = 0; n < 6; n++) { const y = rnd(20, 56);
      addMover({ kind: "marcha_drone", air: true, h: 5, x: side ? -2 - n * 2 : WW + 2 + n * 2, y, pts: [crowdPoint(), [side ? WW + 4 : -4, y]], speed: 3, r: .4, push: 0, scare: 0, say: n ? "" : "YOUR PACKAGE HAS ARRIVED", sayEvery: 4,
        tick(m) { if (!m.dropped && m.x > 6 && m.x < WW - 6 && Math.random() < .02) { m.dropped = true; const x = m.x, yy = m.y; later(.4, () => { pop(x, yy - .5, "THUNK!"); pushOut(x, yy, 1.6, 1.5, 1); for (let k = 0; k < 6; k++) puff(x + rnd(-.5, .5), yy + rnd(-.5, .5), .2, "#c8964a", .3, .6, 1); }); } } });
    }
    caption("Delivery drones are dropping packages on the crowd. Same-day delivery!", true, 2000);
  },
}, { drones: "A fleet of delivery drones dropped forty parcels on the crowd; none of them were for anyone there." });
addVenueEvents("cheese", {
  rallado() {
    const [x, y] = crowdPoint(); pop(x, y - 1, "GRATED CHEESE!"); slipT = Math.max(slipT, 2); tempAttract(x, y, 2.6, 5, .5);
    for (let k = 0; k < 40; k++) later(k * .05, () => puff(x + rnd(-4, 4), y + rnd(-4, 4), 5 + Math.random() * 3, "#ffd23a", .15, 1.4, -2.4));
    caption("It's raining grated cheese. Everyone has their mouth open", true, 1900);
  },
}, { rallado: "A cheese grater the size of a truck went off over the crowd, and everyone stood with their mouths open." });
addVenueEvents("beach", {
  medusas() {
    for (let n = 0; n < 5; n++) { const [x, y] = crowdPoint(); addMover({ kind: "jellyfish", beh: "static", x, y, life: 10, r: .5, push: 0, scare: 2.4, say: n ? "" : "JELLYFISH!", sayEvery: 4 }); }
    caption("Jellyfish washed up all over the sand. Nobody wants to step on one", true, 1900);
  },
}, { medusas: "The tide left jellyfish all over the sand and the crowd danced around them all afternoon." });
addVenueEvents("park", {
  globosagua() {
    const [x, y] = crowdPoint(); slipT = Math.max(slipT, 1.5); pop(x, y - 1, "WATER BALLOONS!");
    for (let k = 0; k < 14; k++) later(k * .2, () => { const bx = x + rnd(-5, 5), by = y + rnd(-5, 5); for (let j = 0; j < 6; j++) sparks.push({ x: bx, y: by, h: .5, vx: rnd(-2, 2), vy: rnd(-2, 2), vh: rnd(1, 3), col: "#7fd0ff", life: .5 }); pushOut(bx, by, 1.4, 1.2, 0); });
    caption("Water balloon fight! Everyone is ducking", true, 1800);
  },
}, { globosagua: "A water-balloon fight broke out by the carousel and soaked three mascots and a mayor." });
addVenueEvents("circo", {
  piramide() {
    const [x, y] = crowdPoint(); pop(x, y - 2.5, "TIMBEEER!");
    later(1, () => { if (phase !== "show" && phase !== "evac") return; pushOut(x, y, 3.2, 2, 2.4); shockwave(x, y, true); shake = Math.min(1.4, shake + .8); hitStop(.15); sfx("crash"); for (let k = 0; k < 12; k++) puff(x + rnd(-2, 2), y + rnd(-2, 2), .3, "#e6dcc4", .4, 1, .8); });
    caption("The human pyramid is wobbling... it's coming down!", true, 1900);
  },
}, { piramide: "The acrobats' human pyramid toppled into the audience, who caught most of it." });
addVenueEvents("zombie", {
  manos() {
    const [x, y] = crowdPoint(); pop(x, y - 1, "THE DEAD RISE!");
    for (let n = 0; n < 7; n++) addMover({ kind: "zombie_hand", beh: "static", x: x + rnd(-3, 3), y: y + rnd(-3, 3), life: 9, r: .3, push: 0, scare: 2.2 });
    caption("Hands are bursting out of the cobblestones!", true, 1900);
  },
}, { manos: "Hands burst out of the cobblestones to grab ankles; organizers swear they were volunteers." });
addVenueEvents("procesion", {
  castillo() {
    const [x, y] = crowdPoint(); pop(x, y - 2, "FIREWORK TOWER!"); flash = Math.max(flash, .6);
    for (let k = 0; k < 10; k++) later(k * .3, () => { for (let j = 0; j < 10; j++) sparks.push({ x, y, h: 2 + k * .4, vx: rnd(-4, 4), vy: rnd(-4, 4), vh: rnd(1, 4), col: ["#ffd23a", "#ff5a1f", "#ffffff"][j % 3], life: .9 }); pushOut(x, y, 3.5, .8, 0); });
    caption("Someone lit the firework tower right in the middle of the crowd", true, 2000);
  },
}, { castillo: "The firework tower was lit in the middle of the crowd, which made a lovely, very wide circle." });
addVenueEvents("fabrica", {
  espuma() {
    const [x, y] = crowdPoint(); pop(x, y - 1, "FOAM LEAK!");
    for (let k = 0; k < 16; k++) later(k * .35, () => { for (let j = 0; j < 6; j++) puff(x + rnd(-4, 4), y + rnd(-4, 4), .4, "#f4f8ff", .7 + Math.random() * .4, 3, .15); for (const a of nearAg(x, y, 4.5)) { a.vx *= .85; a.vy *= .85; } });
    caption("The foam line burst! A wall of bubbles is swallowing the floor", true, 1900);
  },
}, { espuma: "The packing-foam line burst and half the factory floor disappeared under a slow, cheerful wave of bubbles." });
addVenueEvents("cocina", {
  hormigas(side) {
    const y = rnd(20, 56);
    for (let n = 0; n < 12; n++) addMover({ kind: "kit_ant", x: (side ? -2 : WW + 2) + (side ? -1 : 1) * n * 1.1, y: y + rnd(-.6, .6), pts: [[20, y + rnd(-2, 2)], [side ? WW + 4 : -4, y]], speed: 1.8, r: .45, push: 18, scare: .8, say: n ? "" : "LEFT, RIGHT, LEFT, RIGHT!", sayEvery: 3 });
    caption("An ant army is marching through. They do not stop for anyone", true, 1900);
  },
}, { hormigas: "An army of ants marched straight through the roach party carrying a whole sugar cube; nobody argued." });
