(() => {
// في أزقّة المدينة (al-Irshad 2:221–223, Ibn Qulawayh from al-Kulayni with his chain to Hisham b. Salim; al-Kafi 1:351–352
// in near words). After al-Sadiq's death Hisham and al-Ahwal leave 'Abd Allah b. Ja'far and sit weeping in a lane, «إلى
// المرجئة، إلى القدريّة، إلى المعتزلة، إلى الزيديّة»; an old man beckons; al-Mansur had spies in Medina; Hisham sends
// his companion off and follows alone «وقد عُرضت على الموت» to a door; a servant: «ادخل رحمك الله»; inside, al-Kazim
// says first «إليّ إليّ، لا إلى المرجئة، ولا إلى القدريّة، ولا إلى المعتزلة، ولا إلى الخوارج، ولا إلى الزيديّة»;
// Hisham comes out to al-Ahwal: «الهدى»; then people come in crowds, and 'Abd Allah is left with few. al-Kazim only by
// Holy.draw (who 'kazim', pose 'sit'); everyone else a faceless silhouette (S.sath.F). The sun stands low behind the
// houses all through, so the lanes are bright and the square is in shade: each lane throws a stripe of light onto the
// floor, and the spies are shadows in those stripes.
//   -.05–.28 (a) the square where the lanes part: the two sit weeping; Hisham's four names come up under four lanes
//            (.03–.12); spies stand in three mouths, their shadows long on the floor; the old man comes out of the
//            light of a narrow unnamed passage (.14–.175, k .7→1.05) and beckons (.175–.255); Hisham rises (.2) and sends
//            al-Ahwal off by the near left (.204–.268), then follows the old man back into the passage (.228–.282)
//   .28–.51  (b) along the lanes, side-on, the camera with Hisham: the old man ahead; three corners (one under a covered
//            way), two spies at them and a third seen only by his shadow; the door (.44); the old man walks on out of
//            the frame (.468–.505); the servant in the doorway: «ادخل رحمك الله» (.462–.505); Hisham goes into its dark
//   .51–.685 (c) the room: Hisham dark in the bright doorway, then in (.548–.588); he sits before al-Kazim (.59); the
//            door's light runs across the floor to him; a slow push-in under the pull «إليّ إليّ…» (.525–.848)
//   .685–.85 (d1) the same square, emptied, the pull still on screen: lane after lane, in the order of his words, its
//            light swings over onto the passage's and goes out, its name struck (.707–.833); «الخوارج» is named only at
//            its turn; the passage alone stays lit, its light reaching the foreground, a lit door at its far end
//   .85–1.05 (d2) Hisham comes out of the passage's light to al-Ahwal: «الهدى» (.856–.925); they step aside; then two
//            first, then group after group, come in from the near lanes and go into the light of the passage (.91–1.03);
//            one man goes to 'Abd Allah's door (.945–1.0)
// Invented: the hour and the light, the haze in the sky, the far town and palms, the square and its layout, which lane
// bears which name, the covered ways over three lanes, the passage's place, the spies' number and places and the one
// seen only by his shadow, the old man's staff, the side-on walk with its corners and near buttresses, the door, the
// servant's raised hand and stepping aside, the room (beams, niche, jug, rug, cushion), where each sits, the door's
// light on the floor, the push-in, the lanes' light folding into the passage's and going out, the lit door at the far
// end of the passage, figures going into or out of the passage's light, the first two in the crowd (for Zurara and Abu
// Basir), the number of people, 'Abd Allah's door's place on the square and the one man at it, the short dips to dark
// between the moments (.28, .51, .685).
const R = rng(221);
const poly = (g, P) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
const bell = (k) => Math.sin(c01(k) * Math.PI);

// ---------- the square: gaps in the facade (u: its left end 0 → right end 1) ----------
// a: the order in Hisham's words (-1: not in them); d: the order in al-Kazim's reply
const LANES = [
  { lab: 'إلى الزيديّة', u0: .07, u1: .115, veer: -.6, a: 3, d: 4 },
  { lab: 'إلى الخوارج', u0: .235, u1: .28, veer: .5, a: -1, d: 3, arch: true },
  { lab: 'إلى المعتزلة', u0: .62, u1: .665, veer: -.5, a: 2, d: 2, arch: true },
  { lab: 'إلى القدريّة', u0: .8, u1: .845, veer: .6, a: 1, d: 1 },
  { lab: 'إلى المرجئة', u0: .905, u1: .95, veer: .8, a: 0, d: 0, arch: true },
];
const PASS = { u0: .484, u1: .516, veer: 0 };
const GAPS = [...LANES, PASS].sort((x, y) => x.u0 - y.u0);
// the house fronts (u0, u1); the arched lanes run under them; height in standing-man units
const HOUSES = [[0, .07], [.115, .2], [.2, .33], [.33, .484], [.516, .6], [.6, .69], [.69, .8], [.845, .93], [.93, 1]]
  .map(([u0, u1]) => ({ u0, u1, h: 2.05 + R() * .6, win: R() > .3, wu: .2 + R() * .6, crest: R() > .55 }));
const ABD = HOUSES[6]; ABD.win = false; ABD.h = 2.2; // 'Abd Allah's house (its place invented)
const gapTop = (gp) => Math.min(...HOUSES.filter((h) => h.u1 >= gp.u0 - 1e-6 && h.u0 <= gp.u1 + 1e-6).map((h) => h.h));
const FAR = Array.from({ length: 26 }, (_, i) => ({ u: (i + R() * .6) / 26 * 1.3 - .15, w: .04 + R() * .05, h: 2.2 + R() * .9, c: R() }));
const STONES = Array.from({ length: 320 }, () => ({ u: R() * 1.3 - .15, k: 1 + R() ** 1.5 * 9, r: .5 + R(), a: R() }));
const BLOT = Array.from({ length: 90 }, () => ({ u: R(), v: R(), r: .3 + R(), l: R() > .5, e: 2 + R() * 2.5 }));
const PALMS = Array.from({ length: 9 }, (_, i) => ({ u: (i + R() * .8) / 9 * 1.2 - .1, h: .7 + R() * .5 }));
const CLOUD = Array.from({ length: 7 }, () => ({ u: R() * 1.1 - .05, v: .15 + R() * .55, w: .12 + R() * .2, h: .012 + R() * .02, a: .08 + R() * .12 }));
const MOTES = Array.from({ length: 70 }, () => ({ s: R(), h: R(), sp: .01 + R() * .02, ph: R() * TAU, gi: Math.floor(R() * 6) }));
// the crowd of (d2): five groups («أفواجاً»), a few in each (count invented)
const CROWD = []; for (let gi = 0; gi < 6; gi++) { const n = gi ? 4 + Math.floor(R() * 3) : 2, side = gi % 2 ? -1 : 1, gk = 1.6 + R() * 1.1; for (let j = 0; j < n; j++) CROWD.push({ t0: .91 + gi * .015 + j * .0035, side, sk: gk + (R() - .5) * .4, kj: 1.2 + R() * .6, jx: (R() - .5) * .5, jb: (R() - .5) * .9, sh: .93 + R() * .12 }); }
// the lanes walk of (b): corners and the door, in units of a standing man (fB), u grows to the left
const BW = { gaps: [2.2, 5.7, 9.1], arch: [false, true, false], door: 12.2, piers: [4.1, 7.6, 10.6] };
const BHOUSE = Array.from({ length: 16 }, () => ({ h: 2.3 + R() * .55, win: R() > .4, wu: .2 + R() * .6 }));

// sky and sun, shared by (a), (b), (d)
function sky(g, W, y0, y1, sx, sy, M, dim) {
  const q = g.createLinearGradient(0, y0, 0, y1);
  q.addColorStop(0, `rgb(${mix(66, 40, dim) | 0},${mix(90, 58, dim) | 0},${mix(116, 84, dim) | 0})`);
  q.addColorStop(.62, `rgb(${mix(170, 120, dim) | 0},${mix(164, 112, dim) | 0},${mix(146, 104, dim) | 0})`);
  q.addColorStop(1, `rgb(${mix(242, 200, dim) | 0},${mix(210, 156, dim) | 0},${mix(158, 112, dim) | 0})`);
  g.fillStyle = q; g.fillRect(0, y0, W, y1 - y0);
  for (const c of CLOUD) { // thin high haze, lit from below by the low sun
    const cx = c.u * W, cy = mix(y0, y1, c.v), rw = c.w * W, rh = Math.max(2, c.h * (y1 - y0));
    const qq = g.createRadialGradient(cx, cy, 0, cx, cy, rw); qq.addColorStop(0, `rgba(255,232,196,${(c.a * (1 - dim * .6)).toFixed(3)})`); qq.addColorStop(1, 'rgba(255,232,196,0)');
    g.save(); g.translate(cx, cy); g.scale(1, rh / rw); g.translate(-cx, -cy); g.fillStyle = qq; g.fillRect(cx - rw, cy - rw, rw * 2, rw * 2); g.restore();
  }
  g.globalCompositeOperation = 'lighter';
  S.sath.F.glow(g, sx, sy, M * .9, '255,214,150', .55 * (1 - dim * .5)); S.sath.F.glow(g, sx, sy, M * .25, '255,240,210', .5 * (1 - dim * .5));
  g.globalCompositeOperation = 'source-over';
}
// a lane seen straight down from its mouth: the column x0..x1 open from the ground (yb) up to yT (or an arch, its top
// at ya, under a covered way); its walls run to a far end (kf) shifted by vr; lit 0..1 (0: dark, the far end a near
// blind wall); door: a lit door at the far end
function lane(g, P, x0, x1, yT, yb, vr, lit, door, ya) {
  g.save(); g.beginPath();
  if (ya) { const r = (x1 - x0) / 2; g.moveTo(x0, yb); g.lineTo(x0, ya + r); g.arc(x0 + r, ya + r, r, Math.PI, 0); g.lineTo(x1, yb); g.closePath(); } else g.rect(x0, yT, x1 - x0, yb - yT);
  g.clip();
  const kf = mix(.86, .4, lit), F = (x, y) => P(x + vr, y, kf);
  const [a0, a1] = [F(x0, yb), F(x1, yb)], [t0, t1] = [F(x0, yT), F(x1, yT)];
  // the far end: hot haze where the lane is open, a shaded wall where it is shut
  let q = g.createLinearGradient(0, t0[1], 0, a0[1]);
  q.addColorStop(0, `rgba(${mix(70, 255, lit) | 0},${mix(58, 230, lit) | 0},${mix(50, 186, lit) | 0},1)`);
  q.addColorStop(1, `rgba(${mix(52, 220, lit) | 0},${mix(42, 172, lit) | 0},${mix(38, 120, lit) | 0},1)`);
  g.fillStyle = q; g.fillRect(Math.min(t0[0], a0[0]) - 2, t0[1] - 2, Math.abs(a1[0] - a0[0]) + 4, a0[1] - t0[1] + 3);
  if (door > 0) { // a lit doorway at the end of the passage (art)
    const dw = Math.max(3, (a1[0] - a0[0]) * .55), dh = (a0[1] - t0[1]) * .42, dx = (a0[0] + a1[0]) / 2;
    g.fillStyle = `rgba(40,26,16,${door})`; g.fillRect(dx - dw / 2 - 1, a0[1] - dh - 1, dw + 2, dh + 1);
    g.fillStyle = `rgba(255,196,110,${door})`; g.fillRect(dx - dw / 2, a0[1] - dh, dw, dh);
    g.globalCompositeOperation = 'lighter'; S.sath.F.glow(g, dx, a0[1] - dh * .5, dh * 2.2, '255,190,110', .7 * door); g.globalCompositeOperation = 'source-over';
  }
  // the lane's floor and its two walls
  q = g.createLinearGradient(0, a0[1], 0, yb); q.addColorStop(0, `rgba(${mix(60, 206, lit) | 0},${mix(48, 166, lit) | 0},${mix(42, 116, lit) | 0},1)`); q.addColorStop(1, 'rgba(58,46,40,1)');
  g.fillStyle = q; poly(g, [[x0, yb], [x1, yb], a1, a0]); g.fill();
  for (const [e, f, side] of [[x0, t0, -1], [x1, t1, 1]]) {
    const near = [e, yb], top = [e, yT], fb = side < 0 ? a0 : a1;
    q = g.createLinearGradient(e, 0, fb[0], 0);
    q.addColorStop(0, 'rgba(40,32,28,1)');
    q.addColorStop(1, `rgba(${mix(70, 170, lit) | 0},${mix(58, 136, lit) | 0},${mix(50, 104, lit) | 0},1)`);
    g.fillStyle = q; poly(g, [near, top, f, fb]); g.fill();
    g.strokeStyle = `rgba(255,214,150,${(.55 * lit).toFixed(3)})`; g.lineWidth = 1.2; g.beginPath(); g.moveTo(top[0], top[1]); g.lineTo(f[0], f[1]); g.stroke(); // sun on the wall's top edge
  }
  if (ya) { q = g.createLinearGradient(0, ya, 0, yb); q.addColorStop(0, 'rgba(16,11,8,.75)'); q.addColorStop(.5, 'rgba(16,11,8,.2)'); q.addColorStop(1, 'rgba(16,11,8,.35)'); g.fillStyle = q; g.fillRect(x0, ya, x1 - x0, yb - ya); }
  g.globalCompositeOperation = 'lighter'; S.sath.F.glow(g, (a0[0] + a1[0]) / 2, (t0[1] + a0[1]) / 2, (x1 - x0) * 2.2, '255,220,160', .5 * lit); g.globalCompositeOperation = 'source-over';
  g.restore();
}
// a house front: plaster in shade (the sun is behind it), beam ends, a high window, a sunlit rim along the top
function house(g, x0, x1, yT, yb, f0, hs, dim) {
  const q = g.createLinearGradient(0, yT, 0, yb);
  q.addColorStop(0, `rgb(${mix(124, 84, dim) | 0},${mix(100, 70, dim) | 0},${mix(80, 62, dim) | 0})`); q.addColorStop(1, `rgb(${mix(78, 54, dim) | 0},${mix(62, 46, dim) | 0},${mix(54, 42, dim) | 0})`);
  g.fillStyle = q; g.fillRect(x0, yT, x1 - x0, yb - yT);
  g.save(); g.beginPath(); g.rect(x0, yT, x1 - x0, yb - yT); g.clip();
  for (const b of BLOT) { if (b.u * 97 % 1 > .5) continue; g.fillStyle = b.l ? 'rgba(255,236,200,.035)' : 'rgba(30,20,14,.055)'; g.beginPath(); g.ellipse(mix(x0, x1, (b.u * 7.3 + x0 * .013) % 1), mix(yT, yb, b.v), f0 * .1 * b.r * b.e, f0 * .07 * b.r, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(20,14,10,.28)'; g.fillRect(x0, yb - f0 * .14, x1 - x0, f0 * .14); // damp foot
  g.fillStyle = 'rgba(255,230,190,.07)'; g.fillRect(x0, yT, x1 - x0, f0 * .1); // parapet
  const vy = yT + f0 * .3, st = f0 * .2; // beam ends
  for (let x = x0 + st * .6; x < x1 - st * .3; x += st) { g.fillStyle = '#2a201a'; g.fillRect(x, vy, f0 * .055, f0 * .045); g.fillStyle = 'rgba(255,214,150,.18)'; g.fillRect(x, vy + f0 * .045, f0 * .055, 1); }
  if (hs.win && x1 - x0 > f0 * .45) { // a high window with a wooden lattice
    const wx = mix(x0 + f0 * .2, x1 - f0 * .35, hs.wu), wy = yT + f0 * .55, ww = f0 * .17, wh = f0 * .24;
    g.fillStyle = '#1c1511'; g.fillRect(wx, wy, ww, wh); g.strokeStyle = 'rgba(120,92,62,.6)'; g.lineWidth = 1;
    for (let i = 1; i < 3; i++) { g.beginPath(); g.moveTo(wx + ww * i / 3, wy); g.lineTo(wx + ww * i / 3, wy + wh); g.moveTo(wx, wy + wh * i / 3); g.lineTo(wx + ww, wy + wh * i / 3); g.stroke(); }
  }
  g.restore();
  if (hs.crest) { g.fillStyle = `rgb(${mix(124, 84, dim) | 0},${mix(100, 70, dim) | 0},${mix(80, 62, dim) | 0})`; for (let x = x0 + f0 * .06; x < x1 - f0 * .1; x += f0 * .16) { g.beginPath(); g.moveTo(x, yT); g.lineTo(x + f0 * .05, yT - f0 * .07); g.lineTo(x + f0 * .1, yT); g.fill(); } }
  g.strokeStyle = 'rgba(255,214,150,.8)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x0, yT); g.lineTo(x1, yT); g.stroke();
  g.fillStyle = '#2a201a'; g.fillRect(mix(x0, x1, .7), yT + f0 * .06, f0 * .14, f0 * .035); // a spout
}
// a long shadow on the ground, cast toward the viewer by a figure standing with the sun behind it
// (w: the figure's height, for its width; sx, sy: where the head's shadow falls, in px from the feet)
function castShadow(g, fx, fy, w, sx, sy, a, o = {}) {
  g.save(); g.transform(w * .9, 0, -sx, -sy, fx, fy);
  S.sath.F.man(g, 0, 0, 1, 1, o, `rgba(8,6,10,${a.toFixed(3)})`);
  g.restore();
}
// an old man with a staff (art), on foot, the free hand up when he beckons
function elder(g, x, y, h, dir, o, col, rim) {
  g.strokeStyle = rim; g.lineWidth = Math.max(1.4, h * .022);
  g.beginPath(); g.moveTo(x + h * .2 * dir, y); g.lineTo(x + h * .16 * dir - 1, y - h * .82 - 1); g.stroke();
  g.strokeStyle = col; g.beginPath(); g.moveTo(x + h * .2 * dir, y); g.lineTo(x + h * .16 * dir, y - h * .82); g.stroke();
  return manT(g, x, y, h, dir, { bow: .12, ...o }, col, rim);
}
// a man on foot with a turban: the kit's figure (S.sath.F.man) and a wrapped turban laid over its head, turning with
// the bow as the kit's upper body does, so a standing silhouette reads as a man (kit head: (.02, -.92), r .068)
function manT(g, x, y, h, dir, o, col, rim) {
  const at = S.sath.F.man(g, x, y, h, dir, o, col, rim), bow = (o.bow || 0) * .9;
  const tb = (dx, dy, fill) => {
    g.save(); g.translate(x, y); g.scale(h * dir, h); g.translate(dx, dy); g.translate(0, -.48); g.rotate(bow); g.translate(0, .48);
    g.fillStyle = fill; g.beginPath(); g.ellipse(.02, -.955, .094, .05, 0, 0, TAU); g.ellipse(.024, -.99, .07, .045, 0, 0, TAU); g.fill();
    if (fill === col && rim) { g.strokeStyle = 'rgba(255,226,180,.24)'; g.lineWidth = .009; g.beginPath(); g.ellipse(.02, -.958, .084, .03, -.08, Math.PI * .05, Math.PI * .95); g.stroke(); g.beginPath(); g.ellipse(.022, -.985, .06, .024, .1, Math.PI * .1, Math.PI * .9); g.stroke(); }
    g.restore();
  };
  if (rim) tb(o.rx || 0, o.ry ?? -.016, rim);
  tb(0, 0, col);
  return at;
}
const seated = (g, x, y, h, col, rim, lean) => {
  g.save(); g.translate(x, y); g.rotate(lean);
  S.sath.F.sit(g, -h * .012, -h * .01, h, rim); S.sath.F.sit(g, 0, 0, h, col);
  g.restore();
};

S.zuqaq = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.sath && S.sath.F; if (!Fk) return;
    const { glow, man, palm, label, mk } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the lanes keep one screen at the stage's foot
    g.fillStyle = '#14110e'; g.fillRect(0, 0, W, Hc);
    g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t, M = Math.min(W, H);
    const act = p < .28 ? 'a' : p < .51 ? 'b' : p < .685 ? 'c' : 'd';
    const ls = Math.max(11, Math.min(15, M * .022)), dark = 'rgb(24,19,18)', rimW = 'rgba(255,212,150,.55)';
    if (act === 'a' || act === 'd') {
      // ===================== the square =====================
      const vx = wide ? W * .32 : W * .5, yb = wide ? H * .64 : H * .72;
      const fw = wide ? W * .56 : W * .94, f0 = fw / 11, hz = yb - f0 * .9, xL = vx - fw / 2, xR = vx + fw / 2;
      const P = (X, Y, k) => [vx + (X - vx) * k, hz + (Y - hz) * k], X = (u) => xL + u * fw, Yh = (h) => yb - h * f0;
      const sx = X(.3), sy = Yh(2.9), dimD = act === 'd' ? Math.round(smooth(seg(p, .7, .84)) * 7) / 20 : 0;
      // a slow push-in, toward the passage
      const zoom = act === 'a' ? 1 + .03 * seg(p, 0, .28) : 1 + .06 * smooth(seg(p, .69, .86));
      const zx = X(.5), zy = yb + f0 * .6;
      g.save(); g.translate(zx, zy); g.scale(zoom, zoom); g.translate(-zx, -zy);
      // ----- the still layer: sky, far roofs and palms, side walls, house fronts, the floor (cached per size) -----
      const key = `${W}|${H}|${d}|${oy}`;
      if (st.sqKey !== key || st.sqDim !== dimD) {
        st.sqKey = key; st.sqDim = dimD;
        const c = st.sq || (st.sq = mk(1, 1)); c.width = cv.width; c.height = Math.round((H + oy) * d);
        const q = c.getContext('2d'); q.setTransform(d, 0, 0, d, 0, 0); q.clearRect(0, 0, W, H + oy); q.translate(0, oy);
        const dm = dimD;
        sky(q, W, -oy, yb, sx, sy, M, dm);
        for (const fr of FAR) { // the town beyond, in haze
          const x = fr.u * W, w = fr.w * W, y = Yh(fr.h), cc = [mix(176, 150, fr.c) * (1 - dm * .4), mix(152, 128, fr.c) * (1 - dm * .4), mix(126, 110, fr.c) * (1 - dm * .3)];
          q.fillStyle = `rgb(${cc[0] | 0},${cc[1] | 0},${cc[2] | 0})`; q.fillRect(x - w / 2, y, w, yb - y);
          q.fillStyle = 'rgba(255,224,170,.35)'; q.fillRect(x - w / 2, y, w, 1.2);
        }
        for (const pm of PALMS) palm(q, pm.u * W, Yh(2), f0 * 1.5 * pm.h, `rgba(${mix(112, 80, dm) | 0},${mix(98, 70, dm) | 0},${mix(82, 60, dm) | 0},.8)`);
        // the floor: shade, dust, stones
        let qq = q.createLinearGradient(0, yb, 0, H); qq.addColorStop(0, `rgb(${mix(120, 92, dm) | 0},${mix(98, 76, dm) | 0},${mix(78, 62, dm) | 0})`); qq.addColorStop(.3, 'rgb(80,66,55)'); qq.addColorStop(1, 'rgb(32,27,26)');
        q.fillStyle = qq; q.fillRect(0, yb, W, H - yb);
        for (const s of STONES) { const [x, y] = P(xL + s.u * fw, yb, s.k); q.fillStyle = s.a > .5 ? 'rgba(20,14,10,.3)' : 'rgba(220,190,150,.08)'; q.beginPath(); q.ellipse(x, y, s.r * s.k * f0 * .03, s.r * s.k * f0 * .012, 0, 0, TAU); q.fill(); }
        // side walls: the left in shade, the right with the sun on its upper part
        const kn = 14, yl = Yh(2.7), yr = Yh(2.5);
        qq = q.createLinearGradient(P(xL, yb, 1)[0], 0, P(xL, yb, 1.6)[0], 0); qq.addColorStop(0, 'rgb(82,66,56)'); qq.addColorStop(1, 'rgb(34,28,26)');
        q.fillStyle = qq; poly(q, [P(xL, yb, 1), P(xL, yl, 1), P(xL, yl, kn), P(xL, yb, kn)]); q.fill();
        qq = q.createLinearGradient(P(xR, yb, 1)[0], 0, P(xR, yb, 2.2)[0], 0); qq.addColorStop(0, 'rgb(96,78,64)'); qq.addColorStop(1, 'rgb(46,38,34)');
        q.fillStyle = qq; poly(q, [P(xR, yb, 1), P(xR, yr, 1), P(xR, yr, kn), P(xR, yb, kn)]); q.fill();
        q.fillStyle = 'rgba(232,180,116,.4)'; poly(q, [P(xR, yr, 1), P(xR, Yh(1.1), 1), P(xR, yr, 3.4)]); q.fill();
        for (const [xw, yw, a] of [[xL, yl, .12], [xR, yr, .5]]) {
          q.strokeStyle = `rgba(255,214,150,${a})`; q.lineWidth = 1.5; const [p1, p2] = [P(xw, yw, 1), P(xw, yw, kn)]; q.beginPath(); q.moveTo(...p1); q.lineTo(...p2); q.stroke();
          for (let k = 1.04; k < 4; k += .09) { const [x, y] = P(xw, yw + f0 * .3, k); q.fillStyle = '#2a201a'; q.fillRect(x - f0 * .03 * k, y, f0 * .05 * k, f0 * .04 * k); }
        }
        // the facade
        for (const hs of HOUSES) house(q, X(hs.u0), X(hs.u1), Yh(hs.h), yb, f0, hs, dm);
        // 'Abd Allah's door, shut (art: its place)
        const dx = X((ABD.u0 + ABD.u1) / 2), dw = f0 * .42, dh = f0 * 1.12;
        q.fillStyle = '#21170f'; q.fillRect(dx - dw / 2 - f0 * .05, yb - dh - f0 * .06, dw + f0 * .1, dh + f0 * .06);
        q.fillStyle = '#4a3220'; q.fillRect(dx - dw / 2, yb - dh, dw, dh);
        q.strokeStyle = 'rgba(20,12,8,.7)'; q.lineWidth = 1; for (let i = 1; i < 4; i++) { q.beginPath(); q.moveTo(dx - dw / 2 + dw * i / 4, yb - dh); q.lineTo(dx - dw / 2 + dw * i / 4, yb); q.stroke(); }
      }
      g.drawImage(st.sq, 0, -oy, W, H + oy);
      // ----- the lanes: their light, by act -----
      const eAt = (ln) => .715 + ln.d * .024, ext = (ln) => act === 'a' ? 1 : 1 - smooth(seg(p, eAt(ln) + .004, eAt(ln) + .022));
      const grow = act === 'd' ? smooth(seg(p, .8, .845)) : 0;
      const pl = act === 'a' ? .8 : mix(.8, 1, grow); // the passage
      const gl = (gp) => (gp === PASS ? pl : ext(gp));
      const archY = (gp) => (gp.arch ? yb - f0 * 1.05 - (X(gp.u1) - X(gp.u0)) / 2 : 0);
      for (const gp of GAPS) lane(g, P, X(gp.u0), X(gp.u1), Yh(gapTop(gp)), yb, gp.veer * f0, gl(gp), gp === PASS ? (act === 'd' ? grow : .2) : 0, archY(gp));
      // light on the floor and in the air from each mouth, toward us (the sun is behind them)
      g.globalCompositeOperation = 'lighter';
      const beamEnd = (gp) => { const pass = gp === PASS, kE = pass ? mix(3.4, 9, grow) : 3.4, dr = f0 * .1 * (kE - 1), wid = pass ? f0 * .22 * grow : 0; return [P(X(gp.u1) + dr + wid, yb, kE), P(X(gp.u0) + dr * .8 - wid, yb, kE)]; };
      const [PC, PD] = beamEnd(PASS);
      for (const gp of GAPS) {
        const L = gl(gp), x0 = X(gp.u0), x1 = X(gp.u1); if (L <= .01) continue;
        // in (d1) each lane's light swings over onto the passage's before it goes out: the lanes fold into one
        const fk = act === 'd' && gp !== PASS ? smooth(seg(p, eAt(gp) - .008, eAt(gp) + .014)) : 0;
        let [C, D] = beamEnd(gp); if (fk > 0) { C = [mix(C[0], PC[0], fk), mix(C[1], PC[1], fk)]; D = [mix(D[0], PD[0], fk), mix(D[1], PD[1], fk)]; }
        const A = [x0, yb], B = [x1, yb];
        let q = g.createLinearGradient(0, yb, 0, C[1]); q.addColorStop(0, `rgba(255,204,140,${(.36 * L).toFixed(3)})`); q.addColorStop(1, 'rgba(255,204,140,0)');
        g.fillStyle = q; poly(g, [A, B, C, D]); g.fill();
        const yT = yb - f0 * 1.1;
        q = g.createLinearGradient(0, yT, 0, C[1]); q.addColorStop(0, `rgba(255,220,170,${(.05 * L).toFixed(3)})`); q.addColorStop(1, 'rgba(255,220,170,0)');
        g.fillStyle = q; poly(g, [[x0, yT], [x1, yT], C, D]); g.fill();
      }
      if (!reduced) for (const m of MOTES) { // dust turning in the light
        const gp = GAPS[m.gi], L = gl(gp); if (L < .05) continue;
        const s = (m.s + T * m.sp) % 1, k = 1 + s * 2.4, X0 = mix(X(gp.u0), X(gp.u1), m.h) + f0 * .1 * s, [x, y] = P(X0, yb - f0 * (1.1 - s * .8) * (.3 + m.h), k);
        g.fillStyle = `rgba(255,226,180,${(.5 * L * Math.sin(s * Math.PI) * (.6 + .4 * Math.sin(T * 2 + m.ph))).toFixed(3)})`; g.fillRect(x, y, 1.4, 1.4);
      }
      g.globalCompositeOperation = 'source-over';
      // inside the passage a figure goes into (or comes out of) the light: its colour runs to the lane's glow, no see-through fade
      const lc = (k) => { const f = c01((1 - k) / .3); return f > 0 ? Fk.rgb(Fk.mixc([24, 19, 18], [238, 206, 158], f * .92)) : dark; }, lr = (k) => (k < 1 ? null : rimW);
      const fig = (Xw, k, f = 1) => { const [x, y] = P(Xw, yb, k); return [x, y, f0 * k * f]; };
      const inGap = (gp, fn) => { g.save(); g.beginPath(); g.rect(X(gp.u0), -9999, X(gp.u1) - X(gp.u0), yb + 9999); g.clip(); fn(); g.restore(); };
      const shadowOf = (Xw, k, h, len, a, o) => { const [x, y] = P(Xw, yb, k), [x2, y2] = P(Xw + f0 * .1 * len, yb, k + len); castShadow(g, x, y, h, x2 - x, y2 - y, a, o); };
      if (act === 'a') {
        // ----- (a) -----
        const sp = smooth(seg(p, -.02, .06)), slen = mix(1.5, 2.3, seg(p, 0, .28));
        const SPY = [[LANES[2], X(LANES[2].u0) + f0 * .07, -1], [LANES[4], X(LANES[4].u1) - f0 * .06, -1], [LANES[0], X(LANES[0].u1) - f0 * .07, 1]];
        for (const [, xs] of SPY) shadowOf(xs, .97, f0 * .97, slen, .5 * sp, { bow: .15 });
        // the old man: out of the passage (.14–.175), beckoning (.175–.255), back in ahead of Hisham (.255–.282)
        const om = seg(p, .14, .175), back = seg(p, .255, .282), ok = mix(mix(.7, 1.05, ease.out(om)), .7, ease.io(back));
        const omA = smooth(seg(p, .14, .165)) * (1 - smooth(seg(back, .6, 1)));
        if (p > .14 && back < 1) {
          shadowOf(X(.5) + f0 * .02, ok, f0 * ok, slen * .9, .45 * omA, { bow: .12 });
          const draw = () => { const [x, y, h] = fig(X(.5) + f0 * .02, ok); const wave = seg(p, .175, .19) * (1 - seg(p, .25, .26)), up = reduced ? .6 : .45 + .45 * Math.sin(T * 4.2); elder(g, x, y, h, back > 0 ? 1 : -1, { lamp: wave > 0, up: up * wave, pose: (om > 0 && om < 1) || (back > 0 && back < 1) ? 1 : 0, ph: ok * 30 }, lc(ok), lr(ok)); };
          ok < 1 ? inGap(PASS, draw) : draw();
        }
        // spies at the corners, half behind the walls
        for (const [gp, xs, dir] of SPY) inGap(gp, () => { const [x, y, h] = fig(xs, .97); g.globalAlpha = sp; manT(g, x, y, h, dir, { bow: .15, rx: -.02 * dir }, 'rgb(14,11,12)', rimW); g.globalAlpha = 1; });
        // the two: weeping where they sit; then Hisham rises, sends al-Ahwal off, and follows the old man
        const kH = wide ? 3.9 : 4.3, kA = wide ? 3.6 : 3.95, XH = vx + ((wide ? W * .26 : W * .47) - vx) / kH, XA = vx + ((wide ? W * .15 : W * .22) - vx) / kA;
        const sob = reduced ? 0 : Math.sin(T * 1.7) * .012;
                const goA = ease.io(seg(p, .216, .268)), goH = ease.io(seg(p, .228, .275)), inH = seg(p, .272, .282);
        if (p < .208) { const [x, y, h] = fig(XA, kA); seated(g, x, y, h, dark, rimW, -.05 + sob); }
        if (p >= .208 && goA < 1) { const xw = mix(XA, xL - f0 * 1.6, goA), k = mix(kA, 4.4, goA), [x, y, h] = fig(xw, k); g.globalAlpha = 1; manT(g, x, y, h, -1, { pose: goA > 0 && goA < 1 ? 1 : 0, ph: goA * 14, rx: .02 }, dark, rimW); g.globalAlpha = 1; }
        if (p < .2) { const [x, y, h] = fig(XH, kH); seated(g, x, y, h, dark, rimW, .04 - sob); }
        if (p >= .2) {
          const xw = mix(XH, X(.5) + f0 * .01, goH), k = mix(kH, 1.0, goH) - inH * .3, [x, y, h] = fig(xw, k);
          const send = bell(seg(p, .204, .232));
          const draw = () => { manT(g, x, y, h, goH > 0 ? 1 : -1, { lamp: send > 0, up: send * .3, pose: goH > 0 && goH < 1 || inH > 0 ? 1 : 0, ph: goH * 16 + inH * 3, rx: -.02 }, lc(k), lr(k)); };
          inH > 0 ? inGap(PASS, draw) : draw();
        }
        // Hisham's four names, under four lanes, in the order he says them (English, wider: three rows, so neighbours never touch)
        LANES.forEach((ln, i) => { if (ln.a < 0) return; const a = smooth(seg(p, .03 + ln.a * .022, .046 + ln.a * .022)) * (1 - smooth(seg(p, .262, .278))); label(g, ln.lab, X((ln.u0 + ln.u1) / 2), yb + ls * 1.4 + (window.EN?.on ? i % 3 : i % 2) * ls * 1.3, ls, a * .95, '243,217,143', FONT.ui); });
      } else {
        // ----- (d1) the names, each going dark at its turn in his reply; (d2) the crowds -----
        const ain = smooth(seg(p, .69, .705)) * (1 - smooth(seg(p, .845, .86)));
        LANES.forEach((ln, i) => {
          const e = eAt(ln), show = ln.a < 0 ? smooth(seg(p, e - .02, e - .008)) : 1, off = smooth(seg(p, e + .004, e + .02));
          const a = ain * show * mix(.95, .3, off), lx = X((ln.u0 + ln.u1) / 2), ly = yb + ls * 1.4 + (window.EN?.on ? i % 3 : i % 2) * ls * 1.3;
          label(g, ln.lab, lx, ly, ls, a, ln.a < 0 ? '235,233,228' : '243,217,143', FONT.ui);
          const sk = seg(p, e, e + .012); if (sk > 0 && a > .02) { g.font = `${ls.toFixed(1)}px ${FONT.ui}`; const s = enTr(ln.lab), w = g.measureText(s).width, cx = enFit(g, s, lx), r = window.EN?.on ? 1 : -1; g.strokeStyle = `rgba(243,217,143,${(a * .9).toFixed(3)})`; g.lineWidth = 1.2; g.beginPath(); g.moveTo(cx - r * w / 2, ly - ls * .32); g.lineTo(cx - r * w / 2 + r * w * sk, ly - ls * .32); g.stroke(); } // English: struck from its first letter, left to right
        });
        label(g, '«إليّ إليّ»', X(.5), Yh(gapTop(PASS)) - ls * .6, ls * 1.25, smooth(seg(p, .815, .835)) * (1 - smooth(seg(p, .87, .885))));
        // 'Abd Allah's door, and the one man who goes to it (.945–1.0)
        const dX = X((ABD.u0 + ABD.u1) / 2), ab = seg(p, .945, 1.0);
        label(g, 'باب عبد الله', dX, Yh(ABD.h) + f0 * .55, ls * .9, smooth(seg(p, .93, .95)) * .85, '235,233,228', FONT.ui);
        if (ab > 0) {
          const dw = f0 * .42, dh = f0 * 1.12, op = bell(seg(ab, .55, 1)); g.fillStyle = `rgba(14,10,8,${op.toFixed(3)})`; g.fillRect(dX - dw / 2, yb - dh, dw * .45 * op, dh);
          const k = mix(2.1, 1.02, ease.io(seg(ab, 0, .8))), [x, y, h] = fig(mix(X(.86), dX, ease.io(seg(ab, 0, .8))), k); g.globalAlpha = 1 - smooth(seg(ab, .8, 1)); manT(g, x, y, h, -1, { pose: ab < .8 ? 1 : 0, ph: ab * 10, rx: .02 }, dark, rimW); g.globalAlpha = 1;
        }
        // Hisham out of the passage; al-Ahwal comes to him; «الهدى»
        const out = ease.out(seg(p, .856, .88)), meet = ease.io(seg(p, .856, .886)), aside = ease.io(seg(p, .92, .95));
        if (p > .85) {
          const kH = mix(.72, 1.9, out), XH = mix(X(.5), X(.41), aside), [hx, hy, hh] = fig(XH, kH);
          const kA = mix(4.4, 2.05, meet), XA = mix(xL - f0 * 2, X(.43), meet), [ax, ay, ah] = fig(mix(XA, X(.36), aside), kA);
          const dH = () => manT(g, hx, hy, hh, -1, { pose: (out > 0 && out < 1) || (aside > 0 && aside < 1) ? 1 : 0, ph: out * 8 + aside * 6, rx: .02 }, lc(kH), lr(kH));
          kH < 1 ? inGap(PASS, dH) : dH();
          manT(g, ax, ay, ah, 1, { pose: meet < 1 || (aside > 0 && aside < 1) ? 1 : 0, ph: meet * 14, rx: -.02 }, dark, rimW);
          label(g, '«الهدى»', (hx + ax) / 2, Math.min(hy - hh, ay - ah) - ls * 1.4, ls * 1.8, smooth(seg(p, .878, .892)) * (1 - smooth(seg(p, .912, .925))));
        }
        // the crowds, group after group, in by the passage
        // they come in from the near lanes on both sides, join the light, and go in by the passage (no fade on the way)
        const pw = X(PASS.u1) - X(PASS.u0);
        const order = CROWD.map((c) => {
          const s = seg(p, c.t0, c.t0 + .08), s1 = ease.io(seg(s, 0, .42)), s2 = ease.io(seg(s, .42, 1));
          const xs = c.side < 0 ? xL - f0 * 1.2 : xR + f0 * 1.2, xj = X(.5) + c.jb * pw + f0 * .1 * (c.kj - 1);
          return { c, s, k: s < .42 ? mix(c.sk, c.kj, s1) : mix(c.kj, .72, s2), xw: s < .42 ? mix(xs, xj, s1) : mix(xj, X(.5) + c.jx * pw, s2), dir: s < .42 ? -c.side : -1 };
        }).filter((o) => o.s > 0 && o.s < 1).sort((u, v) => u.k - v.k);
        for (const { c, s, k, xw, dir } of order) {
          const [x, y, h] = fig(xw, k, c.sh);
          const draw = () => manT(g, x, y, h, dir, { pose: 1, ph: s * 14 + c.jx * 6, rx: -.02 * dir }, lc(k), lr(k));
          k < 1 ? inGap(PASS, draw) : draw();
        }
        label(g, 'باب أبي الحسن (ع)', X(.5), Yh(gapTop(PASS)) - ls * .6, ls, smooth(seg(p, .935, .955)) * .9, '243,217,143', FONT.ui);
      }
      g.restore();
    } else if (act === 'b') {
      // ===================== (b) the walk along the lanes, side-on =====================
      const top0 = wide ? H * .17 : H * .5, yw = wide ? H * .68 : H * .76, gy = wide ? H * .84 : H * .9;
      const fB = (yw - top0) / 2.75, camX = wide ? W * .44 : W * .66;
      const U = (n) => n * fB, uD = U(BW.door);
      const hu = mix(U(-.6), uD - U(.2), ease.io(seg(p, .295, .462))), cam = hu;
      const sxOf = (u, par = 1) => camX - (u - cam) * par;
      const hz = yw - fB * .6, P = (x, y, k) => [W * .5 + (x - W * .5) * k, hz + (y - hz) * k];
      const dim = smooth(seg(p, .4, .5)) * .2;
      sky(g, W, -oy - 2, yw, sxOf(U(6), .3), top0 - fB * .4, M, dim);
      for (const fr of FAR) { // the town beyond, in haze, slower than the lane
        const x = sxOf(U(fr.u * 22 - 4), .4), w = fr.w * fB * 9, y = top0 - fB * (fr.h - 2) * .9; if (x < -w || x > W + w) continue;
        g.fillStyle = `rgb(${mix(170, 146, fr.c) | 0},${mix(148, 126, fr.c) | 0},${mix(124, 108, fr.c) | 0})`; g.fillRect(x - w / 2, y, w, yw - y);
        g.fillStyle = 'rgba(255,224,170,.35)'; g.fillRect(x - w / 2, y, w, 1.2);
      }
      for (let i = -3; i < 10; i++) { const u = U(i * 2.6 + .9); palm(g, sxOf(u, .5), top0 + fB * .3, fB * (1.05 + (i * 7 % 5) * .08), 'rgba(110,96,80,.75)'); }
      // the houses along the lane, with corners where other lanes go off (one under a covered way), and the door
      const houseTop = (i) => top0 + (2.75 - BHOUSE[(i + 32) % 16].h) * fB * .9;
      const full = BW.gaps.filter((x, i) => !BW.arch[i]);
      const edges = [-8, ...full.flatMap((x) => [x - .32, x + .32]), BW.door + 6];
      const sideLane = (i) => {
        const a = sxOf(U(BW.gaps[i] + .32)), b = sxOf(U(BW.gaps[i] - .32)); if (b < -fB || a > W + fB) return;
        lane(g, P, a, b, Math.max(houseTop(i), houseTop(i + 1)), yw, (i - 1) * fB * .5, 1, 0, BW.arch[i] ? yw - fB * 1.2 - (b - a) / 2 : 0);
      };
      BW.gaps.forEach((x, i) => { if (!BW.arch[i]) sideLane(i); });
      for (let i = 0; i < edges.length; i += 2) { // runs of house fronts between the open corners
        const u0 = U(edges[i]), u1 = U(edges[i + 1]), n = Math.max(1, Math.round((edges[i + 1] - edges[i]) / 1.6));
        for (let j = 0; j < n; j++) { const a = sxOf(mix(u1, u0, j / n)), b = sxOf(mix(u1, u0, (j + 1) / n)); if (b < 0 && a < 0 || a > W && b > W) continue; const hs = BHOUSE[(i * 3 + j) % 16]; house(g, a, b, top0 + (2.75 - hs.h) * fB * .9, yw, fB, hs, dim); }
      }
      BW.gaps.forEach((x, i) => { if (BW.arch[i]) sideLane(i); });
      // the floor of the lane
      let q = g.createLinearGradient(0, yw, 0, H); q.addColorStop(0, 'rgb(104,86,68)'); q.addColorStop(.4, 'rgb(70,58,50)'); q.addColorStop(1, 'rgb(34,29,28)');
      g.fillStyle = q; g.fillRect(0, yw, W, H - yw);
      for (const s of STONES) { const x = sxOf(U(s.u * 16 - 3)), y = mix(yw + 3, H, (s.k - 1) / 9); if (x < -5 || x > W + 5) continue; g.fillStyle = s.a > .5 ? 'rgba(20,14,10,.3)' : 'rgba(220,190,150,.08)'; g.beginPath(); g.ellipse(x, y, s.r * fB * .03, s.r * fB * .012, 0, 0, TAU); g.fill(); }
      // the door (its place and make are art); open from the moment they reach it
      const dX = sxOf(uD), dw = fB * .5, dh = fB * 1.2, open = smooth(seg(p, .44, .455));
      g.fillStyle = '#1d140d'; g.fillRect(dX - dw / 2 - fB * .07, yw - dh - fB * .1, dw + fB * .14, dh + fB * .1);
      g.fillStyle = `rgb(${mix(74, 92, open) | 0},${mix(50, 64, open) | 0},${mix(32, 40, open) | 0})`; g.fillRect(dX - dw / 2, yw - dh, dw, dh);
      if (open > 0) {
        q = g.createLinearGradient(0, yw - dh, 0, yw); q.addColorStop(0, `rgba(12,9,7,${open})`); q.addColorStop(.7, `rgba(30,21,15,${open})`); q.addColorStop(1, `rgba(86,60,36,${open})`);
        g.fillStyle = q; g.fillRect(dX - dw / 2 + dw * .12, yw - dh, dw * .88, dh);
        g.fillStyle = `rgba(74,50,32,${open})`; poly(g, [[dX - dw / 2, yw - dh], [dX - dw / 2 + dw * .14, yw - dh + fB * .04], [dX - dw / 2 + dw * .14, yw - fB * .02], [dX - dw / 2, yw]]); g.fill();
      }
      // light from the corners onto the lane floor, and the spies there with their shadows across the way
      g.globalCompositeOperation = 'lighter';
      for (const gx of BW.gaps) { const a = sxOf(U(gx + .32)), b = sxOf(U(gx - .32)); if (b < -fB * 2 || a > W) continue; q = g.createLinearGradient(0, yw, 0, H); q.addColorStop(0, 'rgba(255,204,140,.32)'); q.addColorStop(1, 'rgba(255,204,140,0)'); g.fillStyle = q; poly(g, [[a, yw], [b, yw], [b + fB * .9, H], [a + fB * .5, H]]); g.fill(); }
      g.globalCompositeOperation = 'source-over';
      const SPIES = [[0, .3, true], [1, -.3, true], [2, .36, false]]; // [corner, where in its mouth, seen]
      let fear = 0;
      for (const [i, du, seen] of SPIES) {
        const u = U(BW.gaps[i] + du), x = sxOf(u), h = fB * .97; if (x < -fB * 3 || x > W + fB) continue;
        castShadow(g, x, yw, h, fB * .55, (H - yw) * 1.15, .4, { bow: .15 });
        if (seen) { const a = sxOf(U(BW.gaps[i] + .32)), b = sxOf(U(BW.gaps[i] - .32)); g.save(); g.beginPath(); g.rect(a, -9999, b - a, yw + 9999); g.clip(); manT(g, x, yw - 2, h * .96, du > 0 ? 1 : -1, { bow: .15, rx: .02 }, 'rgb(14,11,12)', rimW); g.restore(); }
        fear = Math.max(fear, 1 - Math.abs(sxOf(hu) - x - fB * .4) / (fB * 1.6));
      }
      // the old man ahead; at the door he goes on, and is gone; the servant in the doorway
      const ou = Math.min(hu + U(2.1), uD + U(.9)) + U(5) * ease.in(seg(p, .468, .505));
      const owalk = seg(p, .295, .462) < 1 && hu + U(2.1) < uD + U(.9) || seg(p, .468, .505) > 0;
      elder(g, sxOf(ou), gy, fB, -1, { pose: owalk ? 1 : 0, ph: ou / fB * 2.4, rx: .02 }, dark, rimW); // he walks on out of the frame
      const sv = smooth(seg(p, .446, .46)), aside = ease.io(seg(p, .482, .498)), inDoor = (fn) => { g.save(); g.beginPath(); g.rect(dX - dw / 2, yw - dh, dw, dh + fB); g.clip(); fn(); g.restore(); };
      if (sv > 0) inDoor(() => { g.globalAlpha = sv; manT(g, dX + dw * (.06 + .3 * aside), yw - fB * .01, fB * .9, aside > .5 ? -1 : 1, { lamp: aside < .5, up: .25 * smooth(seg(p, .462, .475)), rx: -.02 }, 'rgb(22,16,13)', 'rgba(255,190,120,.45)'); g.globalAlpha = 1; });
      label(g, '«ادخل رحمك الله»', dX, yw - dh - fB * .3, Math.max(13, Math.min(19, M * .03)), smooth(seg(p, .462, .474)) * (1 - smooth(seg(p, .5, .508))));
      const into = seg(p, .48, .506), walking = seg(p, .295, .462) < 1 || (into > 0 && into < 1);
      const hx = mix(sxOf(hu), dX, ease.io(into)), hy = mix(gy, yw + fB * .02, ease.io(into));
      const hD = () => { g.globalAlpha = 1 - smooth(seg(into, .65, 1)); manT(g, hx, hy, fB * mix(1, .93, into), -1, { pose: walking ? 1 : 0, ph: hu / fB * 2.6 + into * 3, rx: .02 }, dark, into > .6 ? null : rimW); g.globalAlpha = 1; };
      into > .6 ? inDoor(hD) : hD(); // into the dark of the doorway
      // near buttresses passing in front (parallax), and the closing dark of «قد عُرضت على الموت»
      for (const pu of BW.piers) { const x = sxOf(U(pu), 1.55), w = fB * .45; if (x < -w || x > W + w) continue; q = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); q.addColorStop(0, 'rgb(20,16,14)'); q.addColorStop(.12, 'rgb(46,36,30)'); q.addColorStop(1, 'rgb(16,12,11)'); g.fillStyle = q; g.fillRect(x - w / 2, -oy - 2, w, H + oy + 4); }
      if (fear > 0) { q = g.createRadialGradient(sxOf(hu), gy - fB * .5, fB * .4, sxOf(hu), gy - fB * .5, Math.hypot(W, H) * .6); q.addColorStop(0, 'rgba(6,4,6,0)'); q.addColorStop(1, `rgba(6,4,6,${(.45 * smooth(c01(fear))).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, -oy, W, Hc); }
    } else {
      // ===================== (c) the room =====================
      const fy = wide ? H * .7 : H * .8, fC = wide ? H * .36 : W * .46, cx0 = wide ? W * .17 : W * .24;
      const dxC = wide ? W * .5 : W * .82, dw = fC * .46, dh = fC * 1.14, yS = fy + (H - fy) * .45;
      const push = smooth(seg(p, .6, .685)), z = 1 + .07 * push;
      g.save(); g.translate(cx0 + fC * .4, yS - fC * .3); g.scale(z, z); g.translate(-(cx0 + fC * .4), -(yS - fC * .3));
      const key = `${W}|${H}|${d}|${oy}`;
      if (st.rmKey !== key) {
        st.rmKey = key; const c = st.rm || (st.rm = mk(1, 1)); c.width = cv.width; c.height = Math.round((H + oy) * d);
        const q = c.getContext('2d'); q.setTransform(d, 0, 0, d, 0, 0); q.translate(0, oy);
        let qq = q.createLinearGradient(0, -oy, 0, fy); qq.addColorStop(0, '#2a211a'); qq.addColorStop(.6, '#56442f'); qq.addColorStop(1, '#4a3a2c');
        q.fillStyle = qq; q.fillRect(-W * .1, -oy - 2, W * 1.2, fy + oy + 2);
        for (const b of BLOT) { q.fillStyle = b.l ? 'rgba(255,230,190,.022)' : 'rgba(20,14,10,.04)'; q.beginPath(); q.ellipse(b.u * W, b.v * fy, fC * .07 * b.r * b.e, fC * .06 * b.r, 0, 0, TAU); q.fill(); }
        // the ceiling beams
        for (let i = 0; i < 9; i++) { const x = (i + .5) / 9 * W * 1.1 - W * .05; q.fillStyle = '#1e1712'; q.fillRect(x - fC * .03, -oy - 2, fC * .06, oy + fy * .08); }
        q.fillStyle = '#18120e'; q.fillRect(-W * .1, fy * .08 - fC * .05, W * 1.2, fC * .06);
        // a niche with a jug (art)
        const nx = cx0 + fC * .75, ny = fy - fC * .95, nw = fC * .22, nh = fC * .34;
        q.fillStyle = '#2b2018'; q.beginPath(); q.moveTo(nx - nw / 2, ny + nh); q.lineTo(nx - nw / 2, ny + nw / 2); q.arc(nx, ny + nw / 2, nw / 2, Math.PI, 0); q.lineTo(nx + nw / 2, ny + nh); q.closePath(); q.fill();
        q.fillStyle = '#6a4a2e'; q.beginPath(); q.ellipse(nx, ny + nh - fC * .07, fC * .05, fC * .065, 0, 0, TAU); q.fill(); q.fillRect(nx - fC * .018, ny + nh - fC * .17, fC * .036, fC * .06);
        // the floor and the rug he sits on
        qq = q.createLinearGradient(0, fy, 0, H); qq.addColorStop(0, '#4a3b2e'); qq.addColorStop(1, '#1e1814'); q.fillStyle = qq; q.fillRect(-W * .1, fy, W * 1.2, H - fy + 2);
        q.fillStyle = '#3a2f26'; q.fillRect(-W * .1, fy - 2, W * 1.2, 3);
        const rg = [[cx0 - fC * .55, fy + (H - fy) * .18], [cx0 + fC * 1.05, fy + (H - fy) * .18], [cx0 + fC * 1.25, H * .99], [cx0 - fC * .7, H * .99]];
        q.fillStyle = '#5a2a20'; poly(q, rg); q.fill();
        q.strokeStyle = 'rgba(190,140,70,.45)'; q.lineWidth = Math.max(1.5, fC * .012); const ins = (k) => rg.map(([x, y], i) => [mix(x, (rg[0][0] + rg[1][0] + rg[2][0] + rg[3][0]) / 4, k), mix(y, (rg[0][1] + rg[2][1]) / 2, k)]);
        poly(q, ins(.1)); q.stroke(); poly(q, ins(.16)); q.stroke();
        q.fillStyle = '#3c2a20'; q.beginPath(); q.ellipse(cx0 - fC * .3, fy + (H - fy) * .26, fC * .2, fC * .07, 0, 0, TAU); q.fill(); // a cushion behind him
        // the doorway onto the sunlit court
        q.fillStyle = '#17110c'; q.fillRect(dxC - dw / 2 - fC * .05, fy - dh - fC * .06, dw + fC * .1, dh + fC * .06);
        qq = q.createLinearGradient(0, fy - dh, 0, fy); qq.addColorStop(0, '#f2dfb8'); qq.addColorStop(.7, '#e2c08c'); qq.addColorStop(1, '#c49a66');
        q.fillStyle = qq; q.fillRect(dxC - dw / 2, fy - dh, dw, dh);
        q.fillStyle = 'rgba(150,110,70,.55)'; q.fillRect(dxC - dw / 2, fy - dh * .3, dw, dh * .3);
        q.fillStyle = '#3a2818'; poly(q, [[dxC + dw / 2, fy - dh], [dxC + dw / 2 + fC * .12, fy - dh + fC * .05], [dxC + dw / 2 + fC * .12, fy + fC * .03], [dxC + dw / 2, fy]]); q.fill();
      }
      g.drawImage(st.rm, 0, -oy, W, H + oy);
      // the door's light along the floor, reaching to him
      const lit = smooth(seg(p, .52, .55)), reach = smooth(seg(p, .56, .64));
      g.globalCompositeOperation = 'lighter';
      let q = g.createLinearGradient(dxC, fy, mix(dxC - fC * .4, cx0 + fC * .3, reach), H); q.addColorStop(0, `rgba(255,214,150,${(.38 * lit).toFixed(3)})`); q.addColorStop(1, 'rgba(255,214,150,0)');
      g.fillStyle = q; poly(g, [[dxC - dw / 2, fy], [dxC + dw / 2, fy], [dxC + dw * .3 - fC * .3 * reach, H], [mix(dxC - dw - fC * .2, cx0 + fC * .1, reach), mix(H * .96, yS + fC * .02, reach)]]); g.fill();
      glow(g, dxC, fy - dh * .5, fC * 1.3, '255,214,150', .22 * lit);
      if (!reduced) for (const m of MOTES) { const s = (m.s + T * m.sp) % 1, x = mix(dxC + (m.h - .5) * dw, mix(dxC - fC * .4, cx0 + fC * .3, reach), s), y = mix(fy - dh * (.2 + .7 * m.h), yS - fC * .1, s); g.fillStyle = `rgba(255,226,180,${(.45 * lit * Math.sin(s * Math.PI)).toFixed(3)})`; g.fillRect(x, y, 1.3, 1.3); }
      g.globalCompositeOperation = 'source-over';
      // he is seated; Hisham dark in the doorway, then in, then seated before him
      if (window.Holy) Holy.draw(g, { who: 'kazim', pose: 'sit', x: cx0, y: yS, h: fC, t: T, amb: .62 });
      const walk = ease.io(seg(p, .548, .588));
      const hx = mix(dxC, cx0 + fC * .78, walk), hy = mix(fy + 1, yS + 2, walk), hh = fC * mix(.9, .97, walk);
      if (p < .59) { g.globalAlpha = smooth(seg(p, .515, .53)); manT(g, hx, hy, hh, -1, { pose: walk > 0 && walk < 1 ? 1 : 0, ph: walk * 9, rx: .025 }, 'rgb(22,17,15)', 'rgba(255,214,150,.6)'); g.globalAlpha = 1; }
      if (p >= .59) { seated(g, hx, hy, hh, 'rgb(22,17,15)', 'rgba(255,214,150,.45)', 0); g.globalAlpha = 1; }
      g.restore();
    }
    // the cuts between the moments: a short dip
    const dk = Math.max(1 - Math.abs(p - .28) / .012, 1 - Math.abs(p - .51) / .012, 1 - Math.abs(p - .685) / .012, 0);
    if (dk > 0 && !reduced) { g.fillStyle = `rgba(14,11,9,${(.85 * smooth(dk)).toFixed(3)})`; g.fillRect(0, -oy, W, Hc); }
    const vxv = wide ? W * .3 : W * .5, q = g.createRadialGradient(vxv, H * .66, M * .3, vxv, H * .66, Math.hypot(W, H) * .78);
    q.addColorStop(0, 'rgba(8,6,5,0)'); q.addColorStop(1, 'rgba(8,6,5,.5)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
