(() => {
// البيت المقفل: a year in Basra in the house of 'Isa b. Ja'far b. al-Mansur.
// Sources (all in the captions, with their chips): 'Uyun akhbar al-Rida 2:82 (al-Nawfali from his father, weak): «بيتٍ من
// بيوت المجلس الذي كان يجلس فيه، وأقفل عليه», the door opened only twice: «حالةٌ يخرج فيها إلى الطهور، وحالةٌ يدخل فيها
// الطعام». al-Irshad 2:240 «ورُوي» (no chain): one of 'Isa's «عيون» heard him say often in his du'a «اللهمّ إنّك تعلم أنّي
// كنت أسألك أن تفرّغني لعبادتك، اللهمّ وقد فعلت فلك الحمد». al-Irshad 2:239–240 (al-Mufid's combined report, Ibn 'Uqda the
// Zaydi and Ibn Akhi Tahir in its chains): a year; Harun writes «في دمه»; 'Isa calls his close men, who counsel him to
// hold back; 'Isa writes «قد طال أمر موسى بن جعفر… فإنّني متحرّج من حبسه» (his «العيون» and «من يسمع منه»).
// al-Kazim only by Holy.draw (who 'kazim'); everyone else a faceless silhouette (S.sath.F). Nothing on his wrists or
// feet: the only lock is the padlock on the OUTSIDE face of the door. Harun is not drawn: his letter comes by a messenger.
// Not the cover (sath: one day, a roof, the sun): this is a year, a locked door, and the ear at it.
//   -.05–.36  A, 'Isa's majlis by night. The camera starts on the canal through the arcade and draws back into the hall
//             (to .1), then to the door in its back wall (.1–.14). The guard bolts it and hangs the padlock («وأقفل
//             عليه», .145–.2). The first opening (.18–.266): the door opens, he comes out to the ewer («الطهور»), goes back
//             in, the door is locked. The second (.262–.325): a servant carries the tray in («الطعام»), comes out, locked.
//             The guard goes; two listeners come and kneel at the door, one each side («العيون», .315–.36).
//   .36–.665  B, inside the room through a year: he prays (stand, ruku', sujud, sit; seven rak'as across the act); twelve
//             moons, the ripening and harvest of the dates and a winter's cloud pass in the open window; under the door
//             the hall's light is broken by the listeners' feet; his voice goes to the door in soft arcs («يسمعه» .43–.64;
//             gold while the du'a is on screen, .47–.645). data-rest .6: sujud, the arcs, the window.
//   .665–1.05 A again, a year on: a boat comes to the terrace (.67–.712); a messenger crosses the hall with Harun's
//             letter to 'Isa on his dais and gives it («في دمه», .77–.85); he waits by the arcade; three of 'Isa's men come
//             in and kneel facing him (.8–.84, «بالتوقّف»); 'Isa writes (.85–.9); the messenger takes the reply («متحرّج
//             من حبسه», .915–.975) back to the boat, which leaves; the door stays shut, its light and the arcs go on; dawn.
// Invented (art): the hall, its round-arched arcade, columns, frieze, rugs and dais; the canal, the far bank, its houses and palms;
// the moons (one year = twelve; their phases and places) and the seasons of the dates and the sky; the room's open
// window and its shutter, the niche, lamp, reed mat and tray; the water jar and bowl; the hall's low lamp; the guard, the servant, the messenger, the boat and its
// boatman; the number of the listeners (two) and of the counsellors (three) and where each kneels; the padlock and bolt;
// the light under the door and the feet in it; the arcs of the voice; the hours and the dawn; 'Isa's pale turban; the
// camera's moves and the dips between the acts (.36, .665).
const R = rng(1802);
const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => (Array.isArray(v) ? v.map((w, n) => w + (B[j + 1][n] - w) * k) : v + (B[j + 1] - v) * k)); };
const STARS = Array.from({ length: 300 }, () => [R(), R() ** 1.4, .5 + R() * 1.2, .2 + R() * .65, R() * TAU, .4 + R() * 1.5]);
const GROVE = Array.from({ length: 90 }, () => ({ u: R(), s: .035 + R() * .045, lean: (R() - .5) * .3 }));
const BANK = Array.from({ length: 26 }, () => ({ u: R(), s: .1 + R() * .12, lean: (R() - .5) * .28 }));
const HOUSES = Array.from({ length: 22 }, (_, i) => ({ u: (i + R() * .7) / 22, w: .03 + R() * .05, h: .015 + R() * .04, dome: R() > .8, lit: R() > .5 ? .4 + R() * .6 : 0, lx: R() }));
const CLOUDS = Array.from({ length: 9 }, () => ({ u: R(), v: .15 + R() * .55, w: .2 + R() * .35, h: .012 + R() * .02 }));
const GLINT = Array.from({ length: 70 }, () => ({ u: R(), v: R() ** 1.6, w: .01 + R() * .04, ph: R() * TAU, sp: .5 + R() }));
// the hall (units: the hall's height = 1; floor y = 0, up is negative)
const HX0 = -1.6, HX1 = 4.8, SILL = -.07, SPR = -.62;
const ARCH = [[.06, .34], [.4, .68], [.74, 1.02]], ACX = .54, HZ = -.3;
const D0 = 1.22, D1 = 1.46, DT = -.56; // the door of the room
const DAIS = [1.72, 2.5], ISA = 2.08, LAMP = 1.68, BASIN = 1.07, MH = .42; // MH: a man's height in hall units
// the outside seen through the arcade (hall units, cached once per size)
const EX0 = -.9, EX1 = 2.1, EY0 = -1.35, EY1 = .3;
// the seasons over the year (yr 0..1): sky top, sky low, the dates' colour, the clusters' size, cloud
const SEASON = [
  [0, [6, 9, 18], [30, 36, 52], [118, 146, 70], .55, 0],
  [.22, [10, 10, 16], [70, 56, 44], [214, 178, 66], .9, 0],
  [.4, [9, 9, 15], [60, 48, 42], [160, 62, 38], 1, 0],
  [.55, [7, 9, 17], [38, 40, 52], [96, 50, 30], 1, .1],
  [.64, [6, 9, 18], [34, 40, 54], [96, 50, 30], 0, .2],
  [.82, [10, 13, 22], [46, 52, 62], [96, 50, 30], 0, .8],
  [.95, [8, 10, 20], [34, 38, 54], [118, 146, 70], .2, .3],
  [1, [6, 9, 18], [30, 36, 52], [118, 146, 70], .55, 0],
];
// the prayer, one rak'a in cycle units: [pose, from, to]
const RAKA = [['stand', 0, .3], ['ruku', .3, .42], ['stand', .42, .5], ['sujud', .5, .66], ['sit', .66, .74], ['sujud', .74, .9], ['stand', .9, 1]];

// a date palm: a curved tapering trunk and drooping fronds (leaf: feathered with leaflets, for the near ones);
// returns the crown point. Fill and stroke colours are set by the caller.
function palmT(g, x, y, s, lean, n = 9, leaf = false, sway = 0) {
  const tx = x + lean * s, ty = y - s;
  g.beginPath(); g.moveTo(x - s * .032, y); g.quadraticCurveTo(x + lean * s * .35 - s * .028, y - s * .55, tx - s * .016, ty + s * .02);
  g.lineTo(tx + s * .016, ty + s * .02); g.quadraticCurveTo(x + lean * s * .35 + s * .028, y - s * .55, x + s * .032, y); g.closePath(); g.fill();
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / (n - 1) - .5) * 3.3 + Math.sin(i * 2.3) * .08 + sway * Math.sin(i * 1.7 + 1), L = s * (.34 + .1 * ((i * 7) % 3) / 2);
    const ca = Math.cos(a), sa = Math.sin(a);
    const ex = tx + ca * L, ey = ty + sa * L * .6 + L * .42 * Math.abs(ca) ** 1.3, mx = tx + ca * L * .55, my = ty + sa * L * .6 - L * .06;
    if (!leaf) { const w = s * .045; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(mx - sa * w, my + ca * w, ex, ey); g.quadraticCurveTo(mx + sa * w, my - ca * w, tx, ty); g.fill(); continue; }
    g.lineWidth = s * .01; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
    g.lineWidth = s * .007; g.beginPath();
    for (let k = 3; k <= 22; k++) {
      const t = k / 22, m = 1 - t, bx = m * m * tx + 2 * m * t * mx + t * t * ex, by = m * m * ty + 2 * m * t * my + t * t * ey;
      const dx = 2 * m * (mx - tx) + 2 * t * (ex - mx), dy = 2 * m * (my - ty) + 2 * t * (ey - my), an = Math.atan2(dy, dx), ll = s * .1 * (1 - t * .55);
      for (const sg of [-1, 1]) { const b = an + sg * .95; g.moveTo(bx, by); g.lineTo(bx + Math.cos(b) * ll, by + Math.sin(b) * ll + ll * .45); }
    }
    g.stroke();
  }
  return [tx, ty];
}
// the dates under a crown, coloured by the season (k 0..1 their size; nothing after the harvest)
function dates(g, cx, cy, s, col, k, a = 1) {
  if (k <= .02 || a <= 0) return;
  for (const [dx, ln] of [[-.08, .16], [.05, .19], [.13, .14]]) { // three bunches hanging on their stalks under the crown
    const x0 = cx + dx * s * .5, y0 = cy + s * .02, x1 = cx + dx * s, y1 = cy + ln * s;
    g.strokeStyle = rgbA([150, 120, 60], .7 * a); g.lineWidth = Math.max(.6, s * .006); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x1, y0, x1, y1 - s * .04 * k); g.stroke();
    for (let i = 0; i < 14; i++) {
      const u = (i * .618) % 1, v = i / 14, rx = (u - .5) * s * .06 * k, ry = (v - .3) * s * .08 * k, r = s * .0085 * (.6 + .4 * k);
      g.fillStyle = rgbA(mixc0(col, [20, 14, 10], .35 * (1 - u)), a); g.beginPath(); g.ellipse(x1 + rx, y1 + ry, r * .75, r * 1.15, 0, 0, TAU); g.fill();
    }
  }
}
const mixc0 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const bell = (p, a, b) => Math.sin(Math.PI * c01((p - a) / (b - a)));
const rgbA = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
// the moon in phase ph (0 new, .5 full); a faint earthshine on the dark part
function moon(g, x, y, r, ph, a = 1) {
  if (a <= 0) return;
  const k = Math.cos(ph * TAU);
  g.save(); g.globalAlpha = a; g.translate(x, y); if (ph > .5) g.scale(-1, 1);
  g.fillStyle = 'rgba(80,88,108,.28)'; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
  g.fillStyle = '#eceee4'; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
  if (k > 0) g.ellipse(0, 0, Math.max(.001, k * r), r, 0, Math.PI / 2, -Math.PI / 2, true); else g.ellipse(0, 0, Math.max(.001, -k * r), r, 0, Math.PI / 2, Math.PI * 1.5);
  g.fill(); g.restore();
}
const lit = (ph) => (1 - Math.cos(ph * TAU)) / 2; // how much of the moon is lit
// the year from p: the moons' count and the season
const yearAt = (p) => (p < .36 ? 0 : p < .665 ? seg(p, .37, .655) : 1);
const moonPh = (yr) => (yr * 12 + .43) % 1;

// a man seated on his heels, in profile, faceless (h = his standing height; faces +x, dir -1 mirrors); lean bends him
// forward from the hips (an ear to the door, a head bowed in counsel); rx: the rim's offset toward the light
function kneel(g, Fk, x, y, h, dir, col, rim, lean = 0, hand = 0, rx = .016) {
  const { blob, limb } = Fk, B = new Path2D(), U = new Path2D();
  blob(B, [[-.21, 0], [-.23, -.07], [-.19, -.19], [.02, -.25], [.2, -.2], [.3, -.07], [.31, 0]]);
  blob(U, [[-.19, -.16], [-.19, -.32], [-.15, -.45], [-.07, -.51], [.04, -.5], [.1, -.43], [.13, -.3], [.12, -.17]]);
  U.moveTo(.082, -.575); U.arc(.014, -.575, .068, 0, TAU);
  blob(U, [[-.06, -.6], [-.05, -.655], [.03, -.665], [.09, -.63], [.08, -.59]]);
  limb(U, [[.05, -.44], [.15, mix(-.32, -.4, hand)], [mix(.24, .3, hand), mix(-.26, -.42, hand)]], [.042, .036, .03]);
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  const paint = (fill) => { g.fillStyle = fill; g.fill(B); g.save(); g.translate(-.05, -.18); g.rotate(lean * .45); g.translate(.05, .18); g.fill(U); g.restore(); };
  if (rim) { g.save(); g.translate(rx, -.012); paint(rim); g.restore(); }
  paint(col);
  g.restore();
}
// a man on foot from the kit (S.sath.F.man), made to read as a man and not a veiled woman: broad shoulders, a turban
// wound over the kit's head (the kit's hood now hangs as the turban's tail), and a sash at the waist. kit.keys: a ring of
// keys at the sash; kit.staff: a staff in the far hand (the guard). Same units and pose as man(); returns its hand point.
const SHOULDERS = [[-.17, -.7], [-.165, -.79], [-.12, -.845], [-.04, -.865], [.07, -.865], [.13, -.84], [.165, -.79], [.17, -.7], [.13, -.66], [-.13, -.66]];
function manM(g, Fk, x, y, h, dir, o, col, rim, kit = {}) {
  const hp = Fk.man(g, x, y, h, dir, o, col, rim), bow = (o.bow || 0) * .9, sw = o.pose === 1 ? Math.sin(o.ph || 0) : 0;
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  const up = (fn) => { g.save(); g.translate(0, -.48); g.rotate(bow); g.translate(0, .48); fn(); g.restore(); };
  if (kit.staff) { // behind him, in the far hand
    g.strokeStyle = col; g.lineWidth = .024; g.lineCap = 'round'; g.beginPath(); g.moveTo(-.13, -.74); g.lineTo(-.19, -.005); g.stroke();
    if (rim) { g.strokeStyle = rim; g.lineWidth = .007; g.beginPath(); g.moveTo(-.12, -.74); g.lineTo(-.178, -.01); g.stroke(); }
    g.fillStyle = col; g.beginPath(); g.ellipse(-.135, -.62, .03, .022, 0, 0, TAU); g.fill(); // the hand on it
  }
  const shape = (fill, dx, dy) => up(() => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); Fk.blob(g, SHOULDERS); g.fill();
    g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.fill(); // the turban's wound band
    g.beginPath(); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill(); // its crown
    g.restore();
  });
  if (rim) shape(rim, o.rx || 0, o.ry ?? -.016);
  shape(col, 0, 0);
  up(() => { // the turn of the cloth
    g.strokeStyle = 'rgba(160,134,98,.78)'; g.lineWidth = .011; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-.058, -.95); g.quadraticCurveTo(.02, -.99, .105, -.965); g.moveTo(-.05, -.928); g.quadraticCurveTo(.03, -.955, .108, -.94); g.stroke();
  });
  g.fillStyle = '#3a2c1e'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .052); // the sash
  g.beginPath(); g.moveTo(.09, -.49); g.lineTo(.135, -.37); g.lineTo(.1, -.36); g.lineTo(.07, -.48); g.closePath(); g.fill(); // its knotted end
  g.fillStyle = 'rgba(255,214,150,.18)'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .008);
  if (kit.keys) { // a ring of iron keys at the sash
    g.strokeStyle = '#8a8274'; g.lineWidth = .009; g.beginPath(); g.arc(.115, -.455, .024, 0, TAU); g.stroke();
    for (const [dx, ln] of [[-.012, .09], [.006, .11], [.022, .08]]) {
      g.beginPath(); g.moveTo(.115 + dx, -.432); g.lineTo(.118 + dx * 1.6, -.432 + ln); g.lineTo(.135 + dx * 1.6, -.432 + ln); g.stroke();
    }
  }
  g.restore();
  return hp;
}
// 'Isa b. Ja'far seated cross-legged on his dais, frontal, faceless, in a plain pale turban (art); the sleeves folded in his lap
function isaFig(g, Fk, x, y, h, col, rim) {
  const P = new Path2D();
  Fk.blob(P, [[-.33, 0], [-.35, -.06], [-.25, -.13], [-.2, -.24], [-.2, -.38], [-.17, -.47], [-.07, -.52], [.07, -.52], [.17, -.47], [.2, -.38], [.2, -.24], [.25, -.13], [.35, -.06], [.33, 0]]);
  P.moveTo(.066, -.585); P.arc(0, -.585, .066, 0, TAU);
  g.save(); g.translate(x, y); g.scale(h, h);
  if (rim) { g.save(); g.translate(-.014, -.01); g.fillStyle = rim; g.fill(P); g.restore(); }
  g.fillStyle = col; g.fill(P);
  g.strokeStyle = 'rgba(90,74,58,.45)'; g.lineWidth = .012; g.beginPath(); g.moveTo(-.19, -.37); g.quadraticCurveTo(-.17, -.21, -.02, -.18); g.moveTo(.19, -.37); g.quadraticCurveTo(.17, -.21, .02, -.18); g.stroke();
  // a plain wound turban of pale cloth, lit from the lamp on his left (the head under it stays a dark silhouette)
  const q = g.createLinearGradient(-.09, 0, .09, 0); q.addColorStop(0, '#d6c9a6'); q.addColorStop(.55, '#a8997a'); q.addColorStop(1, '#5e553f');
  g.fillStyle = q; g.beginPath(); g.ellipse(0, -.618, .088, .046, 0, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(.004, -.65, .066, .032, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(70,60,44,.55)'; g.lineWidth = .008; g.beginPath(); g.moveTo(-.08, -.61); g.quadraticCurveTo(0, -.655, .085, -.625); g.moveTo(-.07, -.595); g.quadraticCurveTo(.01, -.63, .086, -.605); g.stroke();
  g.restore();
}

// ---------- the outside, painted once per size: sky, stars, the far groves, the far bank and its houses, the canal ----------
function paintOut(Zc) {
  const c = document.createElement('canvas'); c.width = Math.ceil((EX1 - EX0) * Zc); c.height = Math.ceil((EY1 - EY0) * Zc);
  const q = c.getContext('2d'); q.setTransform(Zc, 0, 0, Zc, -EX0 * Zc, -EY0 * Zc); q.lineCap = 'round';
  let gr = q.createLinearGradient(0, EY0, 0, HZ);
  gr.addColorStop(0, '#04060d'); gr.addColorStop(.5, '#0a1022'); gr.addColorStop(.86, '#192236'); gr.addColorStop(1, '#2a3144');
  q.fillStyle = gr; q.fillRect(EX0, EY0, EX1 - EX0, HZ - EY0 + .01);
  for (const [u, v, r, a] of STARS) { const y = mix(EY0, HZ - .06, v); q.fillStyle = `rgba(230,234,248,${(a * (1 - .75 * v)).toFixed(3)})`; q.fillRect(mix(EX0, EX1, u), y, r / Zc, r / Zc); }
  for (const cl of CLOUDS) { // long thin streaks, lit faintly from below by the moon
    q.save(); q.translate(mix(EX0, EX1, cl.u), mix(EY0, HZ, cl.v)); q.scale(cl.w, cl.h);
    gr = q.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, 'rgba(40,46,66,.55)'); gr.addColorStop(1, 'rgba(40,46,66,0)');
    q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore();
  }
  gr = q.createLinearGradient(0, HZ - .16, 0, HZ); gr.addColorStop(0, 'rgba(80,84,100,0)'); gr.addColorStop(1, 'rgba(80,84,100,.32)');
  q.fillStyle = gr; q.fillRect(EX0, HZ - .16, EX1 - EX0, .16);
  q.fillStyle = '#20283a'; for (const t of GROVE) palmT(q, mix(EX0, EX1, t.u), HZ - .004, t.s, t.lean, 7); // the far groves, in the haze
  q.fillStyle = '#121620'; q.fillRect(EX0, HZ - .012, EX1 - EX0, .02);
  for (const h of HOUSES) { // the far bank's houses, some lit
    const x = mix(EX0, EX1, h.u);
    q.fillStyle = '#141824'; q.fillRect(x, HZ - .01 - h.h, h.w, h.h + .01);
    if (h.dome) { q.beginPath(); q.ellipse(x + h.w / 2, HZ - .01 - h.h, h.w * .32, h.w * .3, 0, Math.PI, TAU); q.fill(); }
    if (h.lit) { q.fillStyle = `rgba(255,190,110,${(.75 * h.lit).toFixed(3)})`; q.fillRect(x + h.w * (.2 + .5 * h.lx), HZ - .01 - h.h * .6, .004, .006); }
  }
  q.fillStyle = '#0d1018'; for (const t of BANK) palmT(q, mix(EX0, EX1, t.u), HZ + .004, t.s, t.lean, 9);
  gr = q.createLinearGradient(0, HZ, 0, EY1); gr.addColorStop(0, '#273046'); gr.addColorStop(.12, '#151d2e'); gr.addColorStop(1, '#05070d');
  q.fillStyle = gr; q.fillRect(EX0, HZ + .004, EX1 - EX0, EY1 - HZ);
  q.save(); q.beginPath(); q.rect(EX0, HZ + .006, EX1 - EX0, EY1 - HZ); q.clip(); // the bank and its palms in the water, dark and short
  q.translate(0, HZ * 2 + .012); q.scale(1, -1); q.globalAlpha = .45;
  q.save(); q.translate(0, HZ); q.scale(1, .62); q.translate(0, -HZ);
  q.fillStyle = '#0b0e16'; for (const t of BANK) palmT(q, mix(EX0, EX1, t.u), HZ + .004, t.s, t.lean, 9);
  q.restore(); q.restore();
  for (const h of HOUSES) if (h.lit) { const x = mix(EX0, EX1, h.u) + h.w * (.2 + .5 * h.lx); gr = q.createLinearGradient(0, HZ, 0, HZ + .12); gr.addColorStop(0, `rgba(255,180,100,${(.3 * h.lit).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,180,100,0)'); q.fillStyle = gr; q.fillRect(x - .002, HZ + .006, .008, .12); }
  return c;
}

S.bayt = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.sath && S.sath.F; if (!Fk) return;
    const { glow, label, mixc } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#07080c'; g.fillRect(0, 0, W, Hc);
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the hall keeps one screen at the stage's foot
    g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t, M = Math.min(W, H);
    const set = p < .36 ? 'A1' : p < .665 ? 'B' : 'A2';
    const yr = yearAt(p), mph = moonPh(yr), SE = keyAt(SEASON, yr);
    const ls = Math.max(12, Math.min(18, M * .026));
    if (set === 'B') room(); else hall();
    // the dips between the acts
    const dk = Math.max(1 - Math.abs(p - .36) / .018, 1 - Math.abs(p - .665) / .018, 0);
    if (dk > 0 && !reduced) { g.fillStyle = `rgba(6,7,10,${(.92 * smooth(dk)).toFixed(3)})`; g.fillRect(0, -oy, W, Hc); }
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.fillStyle = st.pat; g.fillRect(0, -oy, W, Hc); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const vg = g.createRadialGradient(wide ? W * .34 : W * .5, H * .62, M * .3, wide ? W * .34 : W * .5, H * .62, Math.hypot(W, H) * .72);
    vg.addColorStop(0, 'rgba(4,5,8,0)'); vg.addColorStop(1, 'rgba(4,5,8,.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);

    // the lime plaster's mottling: soft blotches and a fine grain, laid with 'overlay' over what is clipped (k: px per user unit)
    function plaster(g2, k, a) {
      st.pl = st.pl || g2.createPattern(grainTile(), 'repeat');
      g2.save(); g2.globalCompositeOperation = 'overlay';
      st.pl.setTransform(new DOMMatrix().scale(34 / k)); g2.globalAlpha = a; g2.fillStyle = st.pl; g2.fillRect(-1e4, -1e4, 2e4, 2e4);
      st.pl.setTransform(new DOMMatrix().scale(2.5 / k)); g2.globalAlpha = a * .45; g2.fillRect(-1e4, -1e4, 2e4, 2e4);
      g2.restore();
    }
    // =================== A: the majlis of 'Isa b. Ja'far ===================
    function hall() {
      const A2 = set === 'A2';
      const Z0 = wide ? H * .56 : H * .36, sx0 = wide ? W * .33 : W * .5, sy0 = wide ? H * .5 : H * .7;
      const KD = [[-.05, .54, -.5, 3], [.02, .54, -.5, 3], [.1, .8, -.42, 1], [.14, 1.3, -.4, 1.12], [.36, 1.3, -.4, 1.12], [.665, 1.66, -.42, .86], [1.05, 1.72, -.42, .86]];
      const KM = [[-.05, .54, -.48, 2.6], [.02, .54, -.48, 2.6], [.1, .7, -.42, 1], [.14, 1.3, -.4, 1.05], [.36, 1.3, -.4, 1.05], [.665, 1.3, -.42, 1], [.7, .9, -.42, 1], [.72, .95, -.42, 1], [.77, 1.86, -.42, 1], [.8, 2.05, -.42, 1], [.86, 2.05, -.42, 1], [.9, 1.9, -.42, 1], [.935, 1.9, -.42, 1], [.975, 1.0, -.42, 1], [1.05, .9, -.42, 1]];
      const [cx, cy, zm] = keyAt(wide ? KD : KM, p);
      const Z = Z0 * zm, X = (x) => sx0 + (x - cx) * Z, Y = (y) => sy0 + (y - cy) * Z, h = MH * Z;
      const unit = () => g.setTransform(d * Z, 0, 0, d * Z, d * (sx0 - cx * Z), d * (oy + sy0 - cy * Z));
      const px = () => g.setTransform(d, 0, 0, d, 0, d * oy);
      // ----- the outside, through the arcade: it lies farther off, so it moves and grows less than the hall -----
      const zE = (1 + (zm - 1) * .55) * .92, ZE = Z0 * zE, cxE = mix(ACX, cx, .4), cyE = mix(-.42, cy, .4);
      const zmax = wide ? 3 : 2.6, Zc = Math.min(Z0 * (1 + (zmax - 1) * .55) * .92 * d, 2600 / (EX1 - EX0));
      if (!st.out || st.outZ !== Zc) { st.out = paintOut(Zc); st.outZ = Zc; }
      g.save(); unit();
      g.beginPath(); ARCH.forEach(([a, b]) => archPath(a, b)); g.clip();
      g.setTransform(d * ZE, 0, 0, d * ZE, d * (sx0 - cxE * ZE), d * (oy + sy0 - cyE * ZE));
      g.drawImage(st.out, EX0, EY0, EX1 - EX0, EY1 - EY0);
      outside(ZE);
      g.restore();
      // ----- the hall: the back wall with the arcade and the door cut in it -----
      g.save(); unit();
      const amb = A2 ? .4 + .25 * seg(p, .9, 1.02) : .4;
      let q = g.createLinearGradient(0, -1, 0, 0); q.addColorStop(0, '#2a241e'); q.addColorStop(1, '#3a3128');
      const wallPath = () => { g.beginPath(); g.rect(HX0, -1, HX1 - HX0, 1); ARCH.forEach(([a, b]) => archPath(a, b)); g.rect(D0, DT, D1 - D0, -DT); };
      g.fillStyle = q; wallPath(); g.fill('evenodd');
      g.save(); wallPath(); g.clip('evenodd');
      plaster(g, Z, .2); // the lime plaster's mottling
      q = g.createLinearGradient(0, -.2, 0, 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.4)'); g.fillStyle = q; g.fillRect(HX0, -.2, HX1 - HX0, .2); // dark at its foot
      q = g.createLinearGradient(0, -1, 0, -.6); q.addColorStop(0, 'rgba(0,0,0,.45)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(HX0, -1, HX1 - HX0, .4); // and under the ceiling
      g.restore();
      // the arches' reveals: the wall's thickness inside each opening, and a cold moonlit edge
      ARCH.forEach(([a, b]) => {
        g.save(); g.beginPath(); archPath(a, b); g.clip();
        g.strokeStyle = '#17130f'; g.lineWidth = .05; g.beginPath(); archPath(a, b); g.stroke();
        g.restore();
        g.strokeStyle = 'rgba(170,186,214,.16)'; g.lineWidth = .006; g.beginPath(); archPath(a, b); g.stroke();
        for (const x of [a, b]) { // a slender column in each jamb
          g.fillStyle = '#2a231c'; g.fillRect(x - .012, SPR, .024, SILL - SPR);
          g.fillStyle = 'rgba(255,220,170,.07)'; g.fillRect(x - .012, SPR, .006, SILL - SPR);
        }
      });
      for (const [a, b] of [[ARCH[0][0], ARCH[0][0]], [ARCH[0][1], ARCH[1][0]], [ARCH[1][1], ARCH[2][0]], [ARCH[2][1], ARCH[2][1]]]) { // the imposts at the springing
        g.fillStyle = '#4a3e30'; g.fillRect(a - .022, SPR - .02, b - a + .044, .02); g.fillStyle = 'rgba(255,225,180,.12)'; g.fillRect(a - .022, SPR - .02, b - a + .044, .003);
        g.fillStyle = '#1a1510'; g.fillRect(a - .016, SPR, b - a + .032, .006);
      }
      g.fillStyle = '#4a3f33'; g.fillRect(HX0, SILL - .012, HX1 - HX0, .012); // the parapet's coping
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(HX0, SILL, HX1 - HX0, .02);
      // the frieze under the ceiling: a carved band of lozenges
      g.fillStyle = '#231d17'; g.fillRect(HX0, -.95, HX1 - HX0, .08);
      for (let x = HX0; x < HX1; x += .06) {
        g.fillStyle = 'rgba(120,100,76,.35)'; g.beginPath(); g.moveTo(x, -.91); g.lineTo(x + .03, -.94); g.lineTo(x + .06, -.91); g.lineTo(x + .03, -.88); g.closePath(); g.fill();
        g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.moveTo(x + .03, -.88); g.lineTo(x + .06, -.91); g.lineTo(x + .045, -.91); g.lineTo(x + .03, -.895); g.closePath(); g.fill();
      }
      g.fillStyle = '#5a4c3c'; g.fillRect(HX0, -.87, HX1 - HX0, .005); g.fillRect(HX0, -.955, HX1 - HX0, .005);
      // the ceiling of palm trunks over the hall
      g.fillStyle = '#100d0a'; g.fillRect(HX0, -1.6, HX1 - HX0, .6);
      for (let x = HX0 + .03; x < HX1; x += .11) { g.fillStyle = '#1d1712'; g.beginPath(); g.ellipse(x, -.985, .032, .018, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(x, -.982, .02, .01, 0, 0, TAU); g.fill(); }
      // the floor: brick, its joints running to the eye
      q = g.createLinearGradient(0, 0, 0, .7); q.addColorStop(0, '#2c251e'); q.addColorStop(1, '#0d0b09');
      g.fillStyle = q; g.fillRect(HX0, 0, HX1 - HX0, 1.2);
      g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = .004; g.beginPath();
      for (const y of [.03, .07, .125, .2, .3, .44]) { g.moveTo(HX0, y); g.lineTo(HX1, y); }
      for (let x = HX0; x < HX1; x += .12) { g.moveTo(x, 0); g.lineTo(x + (x - cx) * 1.6, 1); }
      g.stroke();
      // two rugs on the floor, in the floor's perspective: before the arcade, and before the dais (where the counsel sits)
      const fl = (x, y) => [x + (x - cx) * 1.6 * y, y];
      for (const [x0, x1, y0, y1] of [[.1, 1.0, .03, .2], [1.62, 2.75, .005, .17]]) {
        const quadF = (a, b, c, e) => { const P = [fl(a, c), fl(b, c), fl(b, e), fl(a, e)]; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
        quadF(x0, x1, y0, y1); g.fillStyle = '#1a120b'; g.fill();
        for (let i = 0, n = 9; i < n; i++) { // bands across the weave
          const ya = mix(y0 + .008, y1 - .008, i / n), yb = mix(y0 + .008, y1 - .008, (i + 1) / n);
          quadF(x0 + .012, x1 - .012, ya, yb); g.fillStyle = ['#2a1d12', '#36261a', '#21170e', '#3e2e1c'][i % 4]; g.fill();
        }
        g.strokeStyle = 'rgba(220,200,150,.22)'; g.lineWidth = .002; quadF(x0 + .006, x1 - .006, y0 + .004, y1 - .004); g.stroke();
        g.strokeStyle = 'rgba(200,180,130,.3)'; g.lineWidth = .0015; g.beginPath(); for (let x = x0; x <= x1; x += .016) { const [a1, b1] = fl(x, y1); g.moveTo(a1, b1); g.lineTo(a1 + (a1 - cx) * .01, b1 + .012); } g.stroke(); // the fringe
      }
      // the dais of 'Isa, its rug and cushions, against the wall to the right of the door
      g.fillStyle = '#3a2d22'; g.fillRect(DAIS[0], -.06, DAIS[1] - DAIS[0], .06);
      g.fillStyle = '#4c3a2a'; g.fillRect(DAIS[0], -.066, DAIS[1] - DAIS[0], .008);
      g.fillStyle = '#3e3424'; g.fillRect(DAIS[0] + .03, -.07, DAIS[1] - DAIS[0] - .06, .012);
      g.fillStyle = 'rgba(200,160,90,.35)'; g.fillRect(DAIS[0] + .04, -.069, DAIS[1] - DAIS[0] - .08, .003);
      q = g.createLinearGradient(0, -.21, 0, -.07); q.addColorStop(0, '#3e3826'); q.addColorStop(1, '#1a160e');
      g.fillStyle = q; roundRect(DAIS[0] + .06, -.21, DAIS[1] - DAIS[0] - .12, .14, .05); g.fill(); // the long cushion against the wall
      g.strokeStyle = 'rgba(200,150,80,.28)'; g.lineWidth = .003; g.beginPath(); for (let x = DAIS[0] + .14; x < DAIS[1] - .1; x += .1) { g.moveTo(x, -.2); g.lineTo(x, -.08); } g.stroke();
      // the tahur: a big clay water jar on its wooden stand, a cup on its lid, a clay bowl at its foot (art)
      g.fillStyle = '#21180f'; g.fillRect(BASIN - .05, -.07, .1, .012); for (const x of [-.042, .036]) g.fillRect(BASIN + x, -.07, .008, .07);
      q = g.createLinearGradient(BASIN - .06, 0, BASIN + .06, 0); q.addColorStop(0, '#4a3220'); q.addColorStop(.42, '#9a7048'); q.addColorStop(1, '#3a2616');
      g.fillStyle = q; g.beginPath(); g.moveTo(BASIN - .02, -.07); g.bezierCurveTo(BASIN - .075, -.09, BASIN - .07, -.2, BASIN - .028, -.235); g.lineTo(BASIN + .028, -.235); g.bezierCurveTo(BASIN + .07, -.2, BASIN + .075, -.09, BASIN + .02, -.07); g.closePath(); g.fill();
      g.fillStyle = '#5a4028'; g.fillRect(BASIN - .032, -.25, .064, .016); g.fillStyle = '#2a1e12'; g.beginPath(); g.ellipse(BASIN, -.25, .034, .006, 0, 0, TAU); g.fill();
      g.fillStyle = '#7a5a3a'; g.beginPath(); g.moveTo(BASIN - .012, -.256); g.lineTo(BASIN + .012, -.256); g.lineTo(BASIN + .009, -.28); g.lineTo(BASIN - .009, -.28); g.closePath(); g.fill(); // the cup
      g.strokeStyle = 'rgba(40,24,12,.35)'; g.lineWidth = .003; g.beginPath(); g.moveTo(BASIN - .062, -.15); g.quadraticCurveTo(BASIN, -.14, BASIN + .062, -.15); g.stroke();
      g.fillStyle = 'rgba(255,220,170,.18)'; g.beginPath(); g.ellipse(BASIN - .022, -.16, .008, .04, 0, 0, TAU); g.fill();
      g.fillStyle = '#6a4a2c'; g.beginPath(); g.ellipse(BASIN + .085, -.012, .04, .01, 0, 0, Math.PI); g.lineTo(BASIN + .045, -.012); g.fill();
      g.beginPath(); g.moveTo(BASIN + .045, -.012); g.quadraticCurveTo(BASIN + .085, .006, BASIN + .125, -.012); g.closePath(); g.fill();
      g.fillStyle = 'rgba(120,150,180,.35)'; g.beginPath(); g.ellipse(BASIN + .085, -.012, .034, .006, 0, 0, TAU); g.fill();
      g.restore();
      // ----- the door: shut and padlocked, or open on the lit room -----
      const ev = doorState();
      g.save(); unit();
      if (ev.open > 0) {
        // the room beyond, lit by its lamp
        q = g.createRadialGradient(D0 + .06, DT * .45, .02, D0 + .1, DT * .5, .5);
        q.addColorStop(0, '#b07a44'); q.addColorStop(.5, '#5e4028'); q.addColorStop(1, '#2a1c12');
        g.fillStyle = q; g.fillRect(D0, DT, D1 - D0, -DT);
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(D0, -.06, D1 - D0, .06);
        g.fillStyle = 'rgba(30,22,14,.8)'; g.fillRect(D0 + .02, -.035, D1 - D0 - .04, .02); // the edge of the reed mat inside
        // the light out of the door, over the hall's floor
        g.globalCompositeOperation = 'lighter';
        q = g.createLinearGradient(0, 0, 0, .5); q.addColorStop(0, `rgba(255,190,110,${(.22 * ev.open).toFixed(3)})`); q.addColorStop(1, 'rgba(255,190,110,0)');
        g.fillStyle = q; g.beginPath(); g.moveTo(D0, 0); g.lineTo(D1, 0); g.lineTo(D1 + .3, .5); g.lineTo(D0 - .1, .5); g.closePath(); g.fill();
        g.globalCompositeOperation = 'source-over';
        // the panel swings in (hinged on the left), seen edge-on as it turns away
        const th = ev.open * 1.25, fx = D0 + (D1 - D0) * Math.cos(th), sh = Math.sin(th);
        g.fillStyle = rgbA(mixc([60, 42, 28], [18, 13, 9], sh)); g.beginPath(); g.moveTo(D0, DT); g.lineTo(fx, DT + .045 * sh); g.lineTo(fx, -.02 * sh); g.lineTo(D0, 0); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,200,130,.25)'; g.fillRect(fx - .004, DT + .045 * sh, .006, -DT - .065 * sh);
      } else {
        // the panel: planks and studs
        g.fillStyle = '#3e2c1d'; g.fillRect(D0, DT, D1 - D0, -DT);
        g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = .004; g.beginPath(); for (let x = D0 + .048; x < D1 - .01; x += .048) { g.moveTo(x, DT); g.lineTo(x, 0); } g.stroke();
        g.fillStyle = 'rgba(0,0,0,.45)'; for (const yy of [-.46, -.26, -.08]) g.fillRect(D0, yy, D1 - D0, .025);
        g.fillStyle = 'rgba(150,130,100,.5)'; for (const yy of [-.4475, -.2475, -.0675]) for (let x = D0 + .024; x < D1; x += .048) { g.beginPath(); g.arc(x, yy, .0045, 0, TAU); g.fill(); }
        // the light under it, from his lamp
        g.globalCompositeOperation = 'lighter';
        g.fillStyle = 'rgba(255,196,120,.85)'; g.fillRect(D0 + .01, -.006, D1 - D0 - .02, .006);
        g.globalCompositeOperation = 'source-over';
      }
      // the frame and lintel; the bolt and the padlock on the hall side
      g.fillStyle = '#21170f'; g.fillRect(D0 - .025, DT - .03, .025, -DT + .03); g.fillRect(D1, DT - .03, .025, -DT + .03); g.fillRect(D0 - .035, DT - .045, D1 - D0 + .07, .025);
      g.fillStyle = 'rgba(255,220,170,.08)'; g.fillRect(D0 - .035, DT - .045, D1 - D0 + .07, .003);
      if (ev.open <= 0) {
        const bx = mix(D1 - .14, D1 - .06, ev.bolt);
        g.fillStyle = '#1a1714'; g.fillRect(D1 - .015, -.315, .045, .05); // the staple on the jamb
        g.fillStyle = '#4a4440'; g.fillRect(bx, -.302, .12, .022); g.fillStyle = 'rgba(200,190,170,.35)'; g.fillRect(bx, -.302, .12, .004);
        g.fillStyle = '#2a2622'; g.fillRect(D1 - .16, -.312, .022, .042); // the bolt's keeper on the door
        if (ev.lock > 0) { // the padlock hangs from the staple
          g.globalAlpha = ev.lock; const lx = D1 + .012, ly = -.27;
          g.strokeStyle = '#5a544c'; g.lineWidth = .007; g.beginPath(); g.arc(lx, ly, .014, Math.PI, TAU); g.stroke();
          q = g.createLinearGradient(lx - .02, 0, lx + .02, 0); q.addColorStop(0, '#3a3530'); q.addColorStop(.5, '#7a7064'); q.addColorStop(1, '#2a2622');
          g.fillStyle = q; roundRect(lx - .022, ly, .044, .042, .008); g.fill();
          g.fillStyle = '#0d0c0b'; g.fillRect(lx - .003, ly + .015, .006, .014);
          g.globalAlpha = 1;
        }
      }
      g.restore();
      // ----- light: his lamp by the dais, the moon through the arches -----
      g.save(); px();
      const lx = X(LAMP), ly = Y(-.2);
      g.globalCompositeOperation = 'lighter';
      let lq = g.createRadialGradient(lx, ly, 0, lx, ly, Z * 1.5);
      lq.addColorStop(0, 'rgba(255,176,96,.42)'); lq.addColorStop(.16, 'rgba(255,165,90,.2)'); lq.addColorStop(.5, 'rgba(255,150,80,.06)'); lq.addColorStop(1, 'rgba(255,150,80,0)');
      g.fillStyle = lq; g.fillRect(lx - Z * 1.5, ly - Z * 1.5, Z * 3, Z * 3);
      g.save(); g.translate(lx, Y(.03)); g.scale(1, .2); // its pool on the floor
      lq = g.createRadialGradient(0, 0, 0, 0, 0, Z * .8); lq.addColorStop(0, 'rgba(255,170,90,.2)'); lq.addColorStop(1, 'rgba(255,170,90,0)');
      g.fillStyle = lq; g.beginPath(); g.arc(0, 0, Z * .8, 0, TAU); g.fill(); g.restore();
      const mlit = lit(mph) * (1 - seg(p, .93, 1.02));
      ARCH.forEach(([a, b]) => { // moonlight lying on the floor before each arch
        lq = g.createLinearGradient(0, Y(0), 0, Y(.45)); lq.addColorStop(0, `rgba(150,170,210,${(.05 + .08 * mlit).toFixed(3)})`); lq.addColorStop(1, 'rgba(150,170,210,0)');
        g.fillStyle = lq; g.beginPath(); g.moveTo(X(a), Y(0)); g.lineTo(X(b), Y(0)); g.lineTo(X(b + .2), Y(.45)); g.lineTo(X(a + .05), Y(.45)); g.closePath(); g.fill();
      });
      if (ev.open <= 0) glow(g, X((D0 + D1) / 2), Y(.004), (D1 - D0) * Z * .8, '255,180,100', .35); // the light under the shut door
      g.globalCompositeOperation = 'source-over';
      lampStand(g, lx, Y(0), Z, T);
      // the floor is polished: the flame and the door's light lie in it as soft streaks; the arcade throws a cold cast
      g.globalCompositeOperation = 'lighter';
      const streak = (x, w, len, a) => { g.save(); g.translate(x, Y(0)); g.scale(w, len); const sq = g.createRadialGradient(0, 0, 0, 0, 0, 1); sq.addColorStop(0, `rgba(255,190,110,${a})`); sq.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = sq; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); };
      streak(lx + Z * .045, Z * .03, Z * .36, .16);
      if (ev.open <= 0) streak(X((D0 + D1) / 2), (D1 - D0) * Z * .45, Z * .16, .14);
      lq = g.createRadialGradient(X(ACX), Y(-.4), 0, X(ACX), Y(-.4), Z * 1.1); lq.addColorStop(0, `rgba(110,130,180,${(.05 + .06 * mlit).toFixed(3)})`); lq.addColorStop(1, 'rgba(110,130,180,0)');
      g.fillStyle = lq; g.fillRect(X(ACX) - Z * 1.1, Y(-.4) - Z * 1.1, Z * 2.2, Z * 2.2);
      g.globalCompositeOperation = 'source-over';
      g.restore();
      // ----- the people -----
      g.save(); px();
      const sil = '#0e0c0a', rimc = 'rgba(255,196,130,.32)', far = 'rgba(160,176,206,.2)';
      const shadow = (x, y = 0, k = 1) => { g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); g.ellipse(X(x) + (X(x) - lx) * .06, Y(y + .008), h * .2 * k, h * .03 * k, 0, 0, TAU); g.fill(); };
      // the guard: by the door until the listeners come; he reaches to the bolt and the padlock
      if (!A2 && p < .335) {
        const go = ease.io(seg(p, .315, .335)), gx = mix(1.6, 2.6, go), reach = ev.reach;
        shadow(gx);
        manM(g, Fk, X(gx), Y(0), h, go > 0 ? 1 : -1, go > 0 ? { pose: 1, ph: gx * 40 } : { lamp: reach > .02, up: .2 * reach, rx: .02 }, sil, rimc, { keys: true, staff: true });
      }
      // he comes out to the ewer and goes back in (the first opening); in the doorway he is seen only through it
      if (!A2 && ev.him) {
        const { x, walk, flip, a, pose } = ev.him, inside = x > D0 + .06;
        g.save();
        if (inside) { g.beginPath(); g.rect(X(D0), Y(DT), (D1 - D0) * Z, -DT * Z); g.clip(); } else shadow(x);
        if (window.Holy) Holy.draw(g, { who: 'kazim', pose, x: X(x), y: Y(0), h, t: T, phase: walk, amb, flip, alpha: a, glow: .55, arms: pose === 'stand' ? [[.12, -.3]] : undefined });
        g.restore();
        if (pose === 'stand' && !reduced) { // water from the ewer (art)
          for (let i = 0; i < 5; i++) { const k = (T * 1.6 + i / 5) % 1; g.fillStyle = `rgba(190,210,230,${(.6 * (1 - k)).toFixed(3)})`; g.beginPath(); g.arc(X(BASIN + .085), Y(-.12 + k * .1), Math.max(1, Z * .004), 0, TAU); g.fill(); }
        }
      }
      // the servant with the tray (the second opening); through the doorway he goes in and out of sight
      if (!A2 && ev.srv) {
        const { x, dir, tray } = ev.srv, inside = x < D1 - .02;
        g.save();
        if (inside) { g.beginPath(); g.rect(X(D0), Y(DT), (D1 - D0) * Z, -DT * Z); g.rect(X(D1 + .025), Y(-2), Z * 4, Z * 3); g.clip(); } else shadow(x);
        const hp = manM(g, Fk, X(x), Y(0), h * .97, dir, { pose: 1, ph: x * 40, lamp: true, up: .05, rx: .02 * dir }, sil, rimc);
        if (tray && hp) tray3(g, hp[0] + dir * h * .02, hp[1] - h * .02, h * .16);
        g.restore();
      }
      // the listeners: they walk in and kneel, one each side of the door, their ears to it
      const sp = A2 ? 1 : seg(p, .315, .35);
      if (sp > 0) {
        const w = ease.io(seg(sp, 0, .85)), kn = seg(sp, .78, 1), s2 = mix(.55, 1.15, w), s1 = mix(2.7, 1.53, w);
        for (const [sx, dir] of [[s2, 1], [s1, -1]]) {
          shadow(sx, 0, .9);
          if (kn < 1) { g.globalAlpha = 1 - kn; manM(g, Fk, X(sx), Y(0), h * .98, dir, { pose: 1, ph: sx * 40 }, sil, rimc); }
          if (kn > 0) { g.globalAlpha = kn; kneel(g, Fk, X(sx), Y(0), h * .98, dir, sil, rimc, .55, 0, .016 * dir); }
          g.globalAlpha = 1;
        }
        label(g, 'العيون', X((D0 + D1) / 2), Y(DT - .1), ls, A2 ? seg(p, .69, .71) * (1 - seg(p, .76, .78)) : seg(p, .335, .345));
      }
      // his voice through the shut door to the ears at it (from when the listeners come)
      if (ev.open <= 0 && sp > .6) voice(X((D0 + D1) / 2), Y(-.03), [X(1.2), Y(-MH * .5)], [X(1.49), Y(-MH * .5)], A2 ? .6 : .5 * seg(sp, .6, 1));
      if (A2) court();
      g.restore();
      // ----- words cut from the captions -----
      g.save(); px();
      if (!A2) {
        label(g, '«وأقفل عليه»', X(D1 + .02), Y(DT - .12), ls, seg(p, .145, .16) * (1 - seg(p, .19, .2)));
        label(g, '«الطهور»', X(BASIN - .1), Y(-.3), ls, seg(p, .205, .215) * (1 - seg(p, .245, .255)));
        label(g, '«الطعام»', X((D0 + D1) / 2), Y(DT - .12), ls, seg(p, .278, .29) * (1 - seg(p, .31, .32)));
      }
      g.restore();

      // the door's events over A1: [bolt 0..1 shut, lock (padlock) 0..1, open 0..1, reach 0..1, him, servant]
      function doorState() {
        if (A2) return { bolt: 1, lock: 1, open: 0, reach: 0 };
        const shut1 = seg(p, .15, .16), lock1 = seg(p, .16, .17);
        const un1 = seg(p, .18, .19), op1 = ease.io(seg(p, .19, .2)) * (1 - ease.io(seg(p, .25, .258))), re1 = seg(p, .258, .266);
        const un2 = seg(p, .27, .276), op2 = .75 * ease.io(seg(p, .276, .284)) * (1 - ease.io(seg(p, .3, .307))), re2 = seg(p, .307, .314);
        let bolt = shut1, lock = lock1;
        if (p >= .18) { bolt = 1 - un1; lock = 1 - un1; }
        if (p >= .258) { bolt = re1; lock = re1; }
        if (p >= .27) { bolt = 1 - un2; lock = 1 - un2; }
        if (p >= .307) { bolt = re2; lock = re2; }
        const reach = Math.max(bell(p, .145, .175), bell(p, .175, .195), bell(p, .255, .27), bell(p, .265, .28), bell(p, .305, .318));
        const o = { bolt, lock, open: Math.max(op1, op2), reach };
        // he steps out to the ewer, stands at it, and goes back in
        if (p > .198 && p < .256) {
          const out = ease.io(seg(p, .2, .215)), back = ease.io(seg(p, .235, .25)), x = mix(mix(1.36, BASIN + .17, out), 1.36, back);
          const moving = (out > 0 && out < 1) || (back > 0 && back < 1);
          o.him = { x, walk: moving ? (x * 9) % 1 : 0, flip: back <= 0, pose: moving ? 'walk' : 'stand', a: Math.min(seg(p, .198, .205), 1 - seg(p, .25, .256)) };
          if (p < .215) o.him.a = Math.max(o.him.a, 0) * Math.min(1, (1.36 - x) / .08 + .2);
        }
        // the servant brings the tray in, and comes out without it
        if (p > .255 && p < .33) {
          const come = ease.io(seg(p, .262, .284)), into = seg(p, .285, .293), outk = seg(p, .293, .3), off = ease.io(seg(p, .3, .325));
          let x = mix(2.55, 1.5, come), dir = -1, tray = true, a = 1;
          if (p >= .285) { x = mix(1.5, 1.36, into); a = 1 - .85 * into; }
          if (p >= .293) { x = mix(1.36, 1.5, outk); a = .15 + .85 * outk; tray = false; dir = 1; }
          if (p >= .3) { x = mix(1.5, 2.55, off); }
          o.srv = { x, dir, tray, a };
        }
        return o;
      }
      // A2: the boat, the messenger with Harun's letter, the counsel, 'Isa's reply
      function court() {
        const isx = X(ISA), isy = Y(-.075);
        // 'Isa on his dais, frontal, in a plain pale turban (art)
        isaFig(g, Fk, isx, isy, h * 1.02, sil, rimc);
        label(g, 'عيسى بن جعفر', isx, Y(.1), ls * .8, seg(p, .68, .7) * (1 - seg(p, .78, .8)), '235,233,228', FONT.ui);
        // the messenger: off the boat, across the hall with Harun's letter; he waits by the arcade; then he takes the reply
        const MK = [[.712, .88], [.77, 1.86], [.795, 1.86], [.83, 1.0], [.89, 1.0], [.915, 1.86], [.932, 1.86], [.975, .88]];
        const mx = keyAt(MK, p)[0], mxn = keyAt(MK, p + .002)[0], walking = Math.abs(mxn - mx) > 1e-4 && p < .975;
        const md = mxn < mx - 1e-5 ? -1 : 1, letter = p < .782 ? 'in' : p > .925 ? 'out' : '';
        const bow = bell(p, .765, .797) + bell(p, .912, .934), ma = seg(p, .712, .722) * (1 - seg(p, .972, .98));
        if (ma > 0) {
          g.globalAlpha = ma; shadow(mx);
          const hp = manM(g, Fk, X(mx), Y(0), h * .96, md, walking ? { pose: 1, ph: mx * 40, lamp: !!letter, up: .1 } : { lamp: !!letter || bow > .05, up: .15, bow: bow * .45, rx: .02 * md }, sil, rimc);
          if (hp && letter) scroll(g, hp[0], hp[1], h, letter === 'out');
          g.globalAlpha = 1;
        }
        // the letter in 'Isa's hands; then the sheet he writes on
        if (p >= .782 && p < .85) scroll(g, isx + h * .02, isy - h * .2, h, false);
        if (p >= .85 && p < .925) {
          g.fillStyle = '#d8ccb0'; g.beginPath(); g.moveTo(isx - h * .1, isy - h * .2); g.lineTo(isx + h * .12, isy - h * .22); g.lineTo(isx + h * .13, isy - h * .14); g.lineTo(isx - h * .09, isy - h * .12); g.closePath(); g.fill();
          const w = seg(p, .86, .9); g.strokeStyle = 'rgba(40,30,20,.85)'; g.lineWidth = Math.max(.8, h * .006); g.beginPath();
          for (let i = 0; i < 3; i++) { const k = c01(w * 3 - i); if (k <= 0) break; const y0 = isy - h * (.19 - i * .022); g.moveTo(isx + h * .1, y0 - i * .002 * h); g.lineTo(isx + h * (.1 - .18 * k), y0 + h * .004 * k); }
          g.stroke();
        }
        label(g, '«في دمه»', isx, isy - h * .9, ls, seg(p, .782, .792) * (1 - seg(p, .84, .85)));
        // three of his close men come in and kneel before him, facing him: the counsel
        [[2.32, -.075, .8, -1], [2.5, .05, .806, -1], [1.88, .06, .812, 1]].forEach(([sx, syy, at, dir]) => {
          const k = ease.io(seg(p, at, at + .03)); if (k <= 0) return;
          const x = mix(2.95, sx, k), kn = seg(p, at + .026, at + .034);
          if (syy > 0) shadow(x, syy);
          if (kn < 1) { g.globalAlpha = 1 - kn; manM(g, Fk, X(x), Y(Math.min(syy, .05)), h, -1, { pose: 1, ph: x * 40 }, sil, rimc); }
          if (kn > 0) { g.globalAlpha = kn; kneel(g, Fk, X(sx), Y(syy), h, dir, sil, rimc, .25, 0, -.016 * dir); }
          g.globalAlpha = 1;
        });
        label(g, '«بالتوقّف»', X(2.38), Y(-.4), ls, seg(p, .835, .845) * (1 - seg(p, .86, .87)));
        label(g, '«متحرّج من حبسه»', X(mx), Y(-MH * 1.15), ls, seg(p, .925, .935) * (1 - seg(p, .965, .975)));
      }
    }
    function archPath(a, b) {
      const xc = (a + b) / 2;
      g.moveTo(a, SILL); g.lineTo(a, SPR); g.arc(xc, SPR, (b - a) / 2, Math.PI, TAU); g.lineTo(b, SILL); g.closePath();
    }
    function roundRect(x, y, w, hh, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + hh, r); g.arcTo(x + w, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    // the outside's moving parts (in its own units): the season's tint, the moon and its road on the water, glints, the boat, the dawn
    function outside(ZE) {
      g.globalCompositeOperation = 'soft-light'; g.fillStyle = rgbA(SE[1], .5); g.fillRect(EX0, EY0, EX1 - EX0, HZ - EY0); g.globalCompositeOperation = 'source-over';
      const dawn = set === 'A2' ? smooth(seg(p, .9, 1.04)) : 0;
      if (dawn > 0) {
        let q = g.createLinearGradient(0, HZ - .5, 0, HZ); q.addColorStop(0, 'rgba(120,90,110,0)'); q.addColorStop(.6, `rgba(160,110,90,${(.3 * dawn).toFixed(3)})`); q.addColorStop(1, `rgba(236,170,110,${(.55 * dawn).toFixed(3)})`);
        g.fillStyle = q; g.fillRect(EX0, HZ - .5, EX1 - EX0, .5);
        q = g.createLinearGradient(0, HZ, 0, HZ + .2); q.addColorStop(0, `rgba(236,170,110,${(.3 * dawn).toFixed(3)})`); q.addColorStop(1, 'rgba(236,170,110,0)');
        g.fillStyle = q; g.fillRect(EX0, HZ, EX1 - EX0, .2);
      }
      const ma = set === 'A2' ? 1 - seg(p, .93, 1.02) : 1, mx = .45, my = set === 'A2' ? mix(-.68, -.4, seg(p, .9, 1.02)) : -.68, mr = .03;
      g.globalCompositeOperation = 'lighter'; glow(g, mx, my, .28, '200,210,230', .22 * ma * (.3 + lit(mph))); g.globalCompositeOperation = 'source-over';
      moon(g, mx, my, mr, mph, ma);
      // the moon's road on the canal, and glints on the water
      g.globalCompositeOperation = 'lighter';
      const ml = .25 + .75 * lit(mph);
      for (const gl of GLINT) {
        const y = HZ + .01 + gl.v * .3, spread = .02 + gl.v * .14, x = mx + (gl.u - .5) * spread * 2 + Math.sin(T * gl.sp + gl.ph) * .01;
        const a = ma * ml * (.55 - gl.v * .3) * (.5 + .5 * Math.sin(T * gl.sp * 2 + gl.ph));
        if (a > .01) { g.fillStyle = `rgba(220,226,240,${a.toFixed(3)})`; g.fillRect(x - gl.w * .5, y, gl.w * (1 - gl.v * .5), .0035 + gl.v * .003); }
        const x2 = EX0 + gl.u * (EX1 - EX0) + Math.sin(T * gl.sp * .7 + gl.ph) * .02;
        g.fillStyle = `rgba(120,140,180,${(.05 + .05 * Math.sin(T * gl.sp + gl.ph)).toFixed(3)})`; g.fillRect(x2, y, gl.w, .003);
      }
      g.globalCompositeOperation = 'source-over';
      // the boat that brings the messenger (A2)
      if (set === 'A2') {
        const arr = ease.out(seg(p, .67, .712)), dep = ease.in(seg(p, .975, 1.05)), bx = dep > 0 ? mix(.17, 2.2, dep) : mix(-.9, .17, arr), by = -.1;
        const bob = Math.sin(T * 1.3) * .004;
        g.fillStyle = '#0b0d12';
        g.beginPath(); g.moveTo(bx - .2, by - .03 + bob); g.quadraticCurveTo(bx - .17, by + .005 + bob, bx - .1, by + .01 + bob); g.lineTo(bx + .1, by + .01 + bob); g.quadraticCurveTo(bx + .17, by + .005 + bob, bx + .2, by - .03 + bob); g.lineTo(bx + .15, by - .012 + bob); g.lineTo(bx - .15, by - .012 + bob); g.closePath(); g.fill();
        manM(g, Fk, bx + .12, by - .012 + bob, .14, -1, { rx: .02 }, '#0b0d12', 'rgba(170,186,214,.25)');
        g.strokeStyle = '#0b0d12'; g.lineWidth = .005; g.beginPath(); g.moveTo(bx + .19, by - .19 + bob); g.lineTo(bx + .08, by + .06); g.stroke();
        g.globalCompositeOperation = 'lighter'; glow(g, bx - .14, by - .06 + bob, .05, '255,190,110', .7); g.globalCompositeOperation = 'source-over';
        g.fillStyle = '#ffd59a'; g.beginPath(); g.arc(bx - .14, by - .06 + bob, .006, 0, TAU); g.fill();
      }
    }
    // a low turned-wood stand with a wide clay lamp of three spouts on it (s: px per hall unit); its flames flicker with t
    function lampStand(g2, x, y, s, T2) {
      g2.fillStyle = '#24190f'; g2.beginPath(); g2.ellipse(x, y, s * .045, s * .01, 0, 0, TAU); g2.fill();
      g2.beginPath(); g2.moveTo(x - s * .014, y); g2.quadraticCurveTo(x - s * .006, y - s * .08, x - s * .012, y - s * .15); g2.lineTo(x + s * .012, y - s * .15); g2.quadraticCurveTo(x + s * .006, y - s * .08, x + s * .014, y); g2.closePath(); g2.fill();
      g2.fillStyle = '#3a2816'; g2.fillRect(x - s * .03, y - s * .16, s * .06, s * .012);
      g2.fillStyle = '#6a4626'; g2.beginPath(); g2.ellipse(x, y - s * .168, s * .05, s * .014, 0, 0, Math.PI); g2.lineTo(x - s * .05, y - s * .168); g2.fill();
      g2.fillStyle = '#2a1a0e'; g2.beginPath(); g2.ellipse(x, y - s * .168, s * .04, s * .007, 0, 0, TAU); g2.fill();
      for (const dx of [-.055, 0, .055]) {
        const fx = x + s * dx, fy = y - s * (dx ? .172 : .178), fh = s * .026 * (.88 + .12 * Math.sin(T2 * 9 + dx * 40) * Math.sin(T2 * 5.3)), fw = s * .006;
        if (dx) { g2.fillStyle = '#6a4626'; g2.beginPath(); g2.moveTo(x + s * dx * .7, fy + s * .004); g2.lineTo(fx, fy + s * .002); g2.lineTo(x + s * dx * .7, fy + s * .01); g2.fill(); }
        g2.globalCompositeOperation = 'lighter'; glow(g2, fx, fy - fh * .3, s * .08, '255,190,110', .45); g2.globalCompositeOperation = 'source-over';
        const q = g2.createRadialGradient(fx, fy - fh * .3, 0, fx, fy - fh * .3, fh);
        q.addColorStop(0, 'rgba(255,250,226,1)'); q.addColorStop(.4, 'rgba(255,210,140,1)'); q.addColorStop(1, 'rgba(255,140,60,0)');
        g2.fillStyle = q; g2.beginPath(); g2.moveTo(fx - fw, fy); g2.quadraticCurveTo(fx - fw * 1.1, fy - fh * .5, fx, fy - fh); g2.quadraticCurveTo(fx + fw * 1.1, fy - fh * .5, fx + fw, fy); g2.closePath(); g2.fill();
      }
    }
    // a tray with a bowl and two loaves, carried flat (s = its width in px)
    function tray3(g2, x, y, s) {
      g2.fillStyle = '#6a4a2a'; g2.beginPath(); g2.ellipse(x, y, s * .5, s * .12, 0, 0, TAU); g2.fill();
      g2.fillStyle = '#8a6a44'; g2.beginPath(); g2.ellipse(x, y - s * .02, s * .46, s * .1, 0, 0, TAU); g2.fill();
      g2.fillStyle = '#4a3a2a'; g2.beginPath(); g2.ellipse(x - s * .12, y - s * .08, s * .16, s * .09, 0, Math.PI, TAU); g2.fill();
      g2.fillStyle = '#c8a46a'; for (const dx of [.14, .26]) { g2.beginPath(); g2.ellipse(x + dx * s, y - s * .05, s * .1, s * .045, 0, 0, TAU); g2.fill(); }
    }
    // a rolled letter with a seal (px); flat: held as a sheet
    function scroll(g2, x, y, hh, reply) {
      const s = hh * .07;
      g2.fillStyle = '#ddd2b8'; g2.fillRect(x - s * .2, y - s * .9, s * .4, s * 1.1);
      g2.fillStyle = '#b8ab8e'; g2.beginPath(); g2.ellipse(x, y - s * .9, s * .2, s * .07, 0, 0, TAU); g2.fill();
      g2.fillStyle = reply ? '#4a5a3a' : '#8a2a22'; g2.beginPath(); g2.arc(x, y - s * .35, s * .1, 0, TAU); g2.fill();
      g2.globalCompositeOperation = 'lighter'; glow(g2, x, y - s * .4, s * 1.6, '255,220,170', .25); g2.globalCompositeOperation = 'source-over';
    }
    // soft arcs from the source (sx, sy) toward each listening head; gold when the du'a is heard (B)
    function voice(sx0, sy0, ...rest) {
      const a0 = rest.pop(), gold = set === 'B' && p > .47 && p < .645;
      if (a0 <= 0) return;
      g.save(); g.lineCap = 'round';
      for (const [tx, ty] of rest) {
        const ang = Math.atan2(ty - sy0, tx - sx0), dist = Math.hypot(tx - sx0, ty - sy0);
        for (let k = 0; k < 4; k++) {
          const f = (p * 55 + T * .22 + k / 4) % 1, r = dist * (.12 + .88 * f), a = a0 * Math.sin(Math.PI * f) * (gold ? .7 : .45);
          g.strokeStyle = gold ? `rgba(243,217,143,${a.toFixed(3)})` : `rgba(235,226,205,${a.toFixed(3)})`; g.lineWidth = Math.max(1, M * .0024) * (gold ? 1.5 : 1);
          g.beginPath(); g.arc(sx0, sy0, r, ang - .32, ang + .32); g.stroke();
        }
      }
      g.restore();
    }

    // =================== B: inside the room, a year ===================
    function room() {
      const bc = wide ? W * .33 : W * .5, nw = wide ? Math.min(W * .6, H * 1.12) : W * 1.16;
      const nT = wide ? H * .06 : H * .38, nB = wide ? H * .98 : H * 1.01, vy = mix(nT, nB, .44), ZB = 1.8;
      // the room runs on to the right under the words and off every edge (ZN: its walls come nearer than the cut)
      const nx0 = bc - nw / 2, vxp = bc + nw * .14, ZN = .55, nx1 = Math.max(bc + nw / 2, vxp + (W + 40 - vxp) * ZN);
      const P = (xn, yn, z) => [vxp + (xn - vxp) / z, vy + (yn - vy) / z];
      const [bx0, bT] = P(nx0, nT, ZB), [bx1, bB] = P(nx1, nB, ZB), bw = nw / ZB, bh = bB - bT; // bw: the first bay, which holds the lamp and the door
      const quad = (A) => { g.beginPath(); A.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
      // the lamp in its niche on the back wall, left of the door
      const lx = bx0 + bw * .2, ly = bB - bh * .44, flick = .92 + .08 * Math.sin(T * 8.3) * Math.sin(T * 5.1);
      // walls, ceiling, floor
      const [lx0, lT] = P(nx0, nT, ZN), [rx0, rB] = P(nx1, nB, ZN), [, lB] = P(nx0, nB, ZN), [, rT] = P(nx1, nT, ZN);
      let q = g.createLinearGradient(lx0, 0, bx0, 0); q.addColorStop(0, '#0a0807'); q.addColorStop(.45, '#1c1813'); q.addColorStop(1, '#4a3e30');
      quad([[lx0, lT], [bx0, bT], [bx0, bB], [lx0, lB]]); g.fillStyle = q; g.fill();
      q = g.createLinearGradient(rx0, 0, bx1, 0); q.addColorStop(0, '#080706'); q.addColorStop(1, '#2e261e');
      quad([[rx0, rT], [bx1, bT], [bx1, bB], [rx0, rB]]); g.fillStyle = q; g.fill();
      q = g.createRadialGradient(lx, ly, 0, lx, ly, bw * 1.1); q.addColorStop(0, '#7a6448'); q.addColorStop(.45, '#4e4032'); q.addColorStop(1, '#1e1914');
      g.fillStyle = q; g.fillRect(bx0, bT, bx1 - bx0, bh);
      q = g.createLinearGradient(0, lT, 0, bT); q.addColorStop(0, '#050404'); q.addColorStop(1, '#1e1812');
      quad([[lx0, lT], [rx0, rT], [bx1, bT], [bx0, bT]]); g.fillStyle = q; g.fill();
      q = g.createLinearGradient(0, bB, 0, lB); q.addColorStop(0, '#3a3026'); q.addColorStop(.5, '#16120e'); q.addColorStop(1, '#050404');
      quad([[bx0, bB], [bx1, bB], [rx0, rB], [lx0, lB]]); g.fillStyle = q; g.fill();
      plaster(g, 1, .16);
      q = g.createLinearGradient(0, bB - bh * .14, 0, bB); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = q; g.fillRect(bx0, bB - bh * .14, bx1 - bx0, bh * .14);
      // palm-trunk beams across the ceiling
      for (let z = ZN + .06; z < ZB; z += .13) {
        const [ax, ay] = P(nx0, nT, z), [cx2] = P(nx1, nT, z), th = Math.max(2, nw * .02 / z);
        g.fillStyle = '#0d0a08'; g.fillRect(ax, ay - th * .2, cx2 - ax, th); g.fillStyle = 'rgba(160,120,80,.12)'; g.fillRect(ax, ay + th * .75, cx2 - ax, 1);
      }
      // the corners' edges
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(bx0, bT); g.lineTo(bx0, bB); g.moveTo(bx1, bT); g.lineTo(bx1, bB); g.moveTo(bx0, bB); g.lineTo(bx1, bB); g.stroke();
      // ----- the window in the left wall: the year outside -----
      const zw0 = 1.1, zw1 = 1.6, yw0 = mix(nT, nB, .08), yw1 = mix(nT, nB, .47);
      const Wq = [P(nx0, yw0, zw0), P(nx0, yw0, zw1), P(nx0, yw1, zw1), P(nx0, yw1, zw0)];
      const wx0 = Wq[0][0], wx1 = Wq[1][0], wyT = Wq[0][1], wyB = Wq[3][1], ww = wx1 - wx0;
      const ml = lit(mph);
      g.save(); quad(Wq); g.clip();
      q = g.createLinearGradient(0, wyT, 0, wyB); q.addColorStop(0, rgbA(SE[0])); q.addColorStop(1, rgbA(SE[1]));
      g.fillStyle = q; g.fillRect(wx0 - 2, wyT - 2, ww + 4, wyB - wyT + 4);
      for (let i = 0; i < 60; i++) { const [u, v, r, a, ph2, sw] = STARS[i]; g.fillStyle = `rgba(230,234,248,${(a * (1 - .5 * ml) * (.6 + .4 * Math.sin(T * sw + ph2))).toFixed(3)})`; g.fillRect(wx0 + u * ww, mix(wyT, wyB, v * .7), r * .8, r * .8); }
      if (SE[5] > 0) for (let i = 0; i < 4; i++) { const cy2 = mix(wyT, wyB, .2 + i * .14), cx3 = wx0 + ww * ((i * .37 + yr * 3) % 1.4 - .2); g.save(); g.translate(cx3, cy2); g.scale(ww * .4, (wyB - wyT) * .04); q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(70,76,90,${(.7 * SE[5]).toFixed(3)})`); q.addColorStop(1, 'rgba(70,76,90,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore(); }
      // the moon of this month: it crosses the window as the month runs
      const mf = (yr * 12 + .43) % 1, mxm = wx0 + ww * mix(.2, .85, mf), mym = mix(wyT, wyB, .32 - .12 * Math.sin(mf * Math.PI)), mr = Math.max(5, ww * .1);
      const ma = c01((ml - .02) * 8);
      g.globalCompositeOperation = 'lighter'; glow(g, mxm, mym, mr * 7, '200,210,230', .25 * ma * (.3 + ml)); g.globalCompositeOperation = 'source-over';
      moon(g, mxm, mym, mr, mph, ma);
      // far palms and a near palm's crown, with the season's dates
      g.fillStyle = '#0c0f16'; for (let i = 0; i < 7; i++) palmT(g, wx0 + ww * (i / 6), wyB + 2, (wyB - wyT) * (.22 + .1 * ((i * 5) % 3)), (i % 3 - 1) * .1, 7);
      g.fillStyle = '#07080c'; g.strokeStyle = '#07080c';
      const sw2 = reduced ? 0 : Math.sin(T * .7) * .04, [ctx, cty] = palmT(g, wx0 + ww * .22, wyB + (wyB - wyT) * .55, (wyB - wyT) * .95, .05, 11, true, sw2);
      dates(g, ctx, cty, (wyB - wyT) * .95, SE[2], SE[3]);
      g.restore();
      // its frame, and the shutter folded back against the wall nearer to us (no bars)
      const Sq = [P(nx0, yw0, zw0 * .82), P(nx0, yw0, zw0 * .97), P(nx0, yw1, zw0 * .97), P(nx0, yw1, zw0 * .82)];
      quad(Sq); q = g.createLinearGradient(Sq[0][0], 0, Sq[1][0], 0); q.addColorStop(0, '#120d08'); q.addColorStop(1, '#3a2a1a'); g.fillStyle = q; g.fill();
      g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 1; g.beginPath(); for (const k of [.33, .66]) { const [a1, b1] = P(nx0, mix(yw0, yw1, k), zw0 * .82), [a2, b2] = P(nx0, mix(yw0, yw1, k), zw0 * .97); g.moveTo(a1, b1); g.lineTo(a2, b2); } g.stroke();
      g.lineWidth = Math.max(3, ww * .06); g.strokeStyle = '#2a2018'; quad(Wq); g.stroke();
      g.globalCompositeOperation = 'lighter'; glow(g, (wx0 + wx1) / 2, (wyT + wyB) / 2, ww * 1.4, '150,170,210', .1 + .18 * ml); g.globalCompositeOperation = 'source-over';
      // ----- the niche and its lamp -----
      const nw2 = bw * .07, nh = bh * .16;
      g.fillStyle = '#1e1812'; g.beginPath(); g.moveTo(lx - nw2, ly + nh * .25); g.lineTo(lx - nw2, ly - nh * .4); g.quadraticCurveTo(lx - nw2, ly - nh * .85, lx, ly - nh * .9); g.quadraticCurveTo(lx + nw2, ly - nh * .85, lx + nw2, ly - nh * .4); g.lineTo(lx + nw2, ly + nh * .25); g.closePath(); g.fill();
      g.fillStyle = '#5a3a1e'; g.beginPath(); g.ellipse(lx, ly + nh * .2, nw2 * .55, nw2 * .18, 0, 0, Math.PI); g.lineTo(lx - nw2 * .55, ly + nh * .2); g.fill();
      const fh = nh * .32 * flick, fw = nw2 * .14, fx = lx + nw2 * .35, fy = ly + nh * .18;
      q = g.createRadialGradient(fx, fy - fh * .3, 0, fx, fy - fh * .3, fh); q.addColorStop(0, 'rgba(255,250,226,1)'); q.addColorStop(.4, 'rgba(255,210,140,1)'); q.addColorStop(1, 'rgba(255,140,60,0)');
      g.fillStyle = q; g.beginPath(); g.moveTo(fx - fw, fy); g.quadraticCurveTo(fx - fw * 1.1, fy - fh * .5, fx + Math.sin(T * 3) * fw * .3, fy - fh); g.quadraticCurveTo(fx + fw * 1.1, fy - fh * .5, fx + fw, fy); g.closePath(); g.fill();
      // ----- the door in the back wall, its inner face; the hall's light under it, broken by the listeners' feet -----
      const dx0 = bx0 + bw * .64, dx1 = bx0 + bw * .84, dT = bB - bh * .6, gap = Math.max(1.5, bh * .012), dB = bB - gap;
      g.fillStyle = '#1c140d'; g.fillRect(dx0 - bw * .015, dT - bh * .025, dx1 - dx0 + bw * .03, dB - dT + bh * .025 + gap);
      q = g.createLinearGradient(dx0, 0, dx1, 0); q.addColorStop(0, '#3a2a1c'); q.addColorStop(1, '#2a1f15');
      g.fillStyle = q; g.fillRect(dx0, dT, dx1 - dx0, dB - dT);
      g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1; g.beginPath(); for (let i = 1; i < 5; i++) { const x = mix(dx0, dx1, i / 5); g.moveTo(x, dT); g.lineTo(x, dB); } g.stroke();
      g.fillStyle = 'rgba(0,0,0,.4)'; for (const k of [.12, .5, .86]) g.fillRect(dx0, mix(dT, dB, k), dx1 - dx0, Math.max(2, bh * .02));
      g.globalCompositeOperation = 'lighter';
      const feet = [[.2, .1], [.32, .07], [.7, .16]]; // where the listeners stand and sit outside (art)
      for (let x = dx0; x < dx1; x += 1) {
        const u = (x - dx0) / (dx1 - dx0); let a = .9;
        for (const [c, w] of feet) if (Math.abs(u - c) < w / 2) a = .08;
        g.fillStyle = `rgba(255,196,120,${a.toFixed(2)})`; g.fillRect(x, dB, 1.2, gap);
      }
      q = g.createLinearGradient(0, bB, 0, bB + (nB - bB) * .35); q.addColorStop(0, 'rgba(255,180,100,.22)'); q.addColorStop(1, 'rgba(255,180,100,0)');
      g.fillStyle = q; g.beginPath(); g.moveTo(dx0, bB); g.lineTo(dx1, bB); g.lineTo(dx1 + (dx1 - vxp) * .5, bB + (nB - bB) * .35); g.lineTo(dx0 + (dx0 - vxp) * .5, bB + (nB - bB) * .35); g.closePath(); g.fill();
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = 'rgba(0,0,0,.55)'; for (const [c, w] of feet) { const x = mix(dx0, dx1, c); g.beginPath(); g.moveTo(x - (dx1 - dx0) * w * .4, bB); g.lineTo(x + (dx1 - dx0) * w * .4, bB); g.lineTo(x + (x - vxp) * .35 + (dx1 - dx0) * w * .8, bB + (nB - bB) * .2); g.lineTo(x + (x - vxp) * .35 - (dx1 - dx0) * w * .8, bB + (nB - bB) * .2); g.closePath(); g.globalAlpha = .35; g.fill(); g.globalAlpha = 1; }
      // the tray by the door (what came in)
      const [tx, ty] = P(vxp + (mix(dx0, dx1, .25) - vxp) * ZB, nB, 1.62);
      tray3(g, tx, ty, nw * .1 / 1.62);
      // ----- the reed mat, and he at prayer -----
      const zf = 1.48, xl = bc - nw * .05, [hx, hy] = P(xl, nB, zf), hh = (nB - nT) * .42 / zf;
      const mat = [P(xl - nw * .2, nB, zf - .16), P(xl + nw * .2, nB, zf - .16), P(xl + nw * .2, nB, zf + .2), P(xl - nw * .2, nB, zf + .2)];
      quad(mat); g.fillStyle = '#4a3a24'; g.fill();
      g.save(); quad(mat); g.clip(); g.strokeStyle = 'rgba(30,22,12,.5)'; g.lineWidth = 1; g.beginPath();
      for (let i = 0; i <= 24; i++) { const xx = xl - nw * .2 + nw * .4 * i / 24, [a1, b1] = P(xx, nB, zf - .16), [a2, b2] = P(xx, nB, zf + .2); g.moveTo(a1, b1); g.lineTo(a2, b2); }
      g.stroke(); g.restore();
      // the lamp's light over the room
      g.globalCompositeOperation = 'lighter';
      q = g.createRadialGradient(fx, fy, 0, fx, fy, nw * .9); q.addColorStop(0, `rgba(255,176,96,${(.34 * flick).toFixed(3)})`); q.addColorStop(.3, 'rgba(255,160,90,.12)'); q.addColorStop(1, 'rgba(255,150,80,0)');
      g.fillStyle = q; g.fillRect(0, -oy, W, Hc);
      glow(g, fx, fy - fh * .3, nw2 * 3, '255,200,120', .5 * flick);
      g.globalCompositeOperation = 'source-over';
      // the prayer: seven rak'as across the act, each pose cross-fading at the same ground point; he faces left
      const rk = seg(p, .37, .655) * 7, u = reduced ? .58 : rk % 1, e = .022;
      let head = null;
      for (let i = 0; i < RAKA.length; i++) {
        const [pose, a, b] = RAKA[i], al = c01(Math.min((u - a) / e + .5, (b - u) / e + .5));
        if (al <= 0) continue;
        const hd = window.Holy && Holy.draw(g, { who: 'kazim', pose, x: hx, y: hy, h: hh, t: T, amb: .55, flip: true, alpha: al, glow: .6 });
        if (al > .5) head = hd;
      }
      // his voice to the door, and the listeners beyond it
      if (head) voice(head.x, head.y, [mix(dx0, dx1, .5), dB - (dB - dT) * .55], 1);
      label(g, '«يسمعه»', mix(dx0, dx1, .5), dT - bh * .06, ls, seg(p, .43, .45) * (1 - seg(p, .62, .64)));
    }
  },
};
})();
