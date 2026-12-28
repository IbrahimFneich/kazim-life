(() => {
// الحائط (al-Irshad 2:227–229, Muhammad b. Isma'il ← Muhammad b. al-Fadl, al-Mufid gives no chain to him: mursal; the
// dashed chip says so on every caption). The first letter («والذي آمرك به…»), 'Ali b. Yaqtin's «ممتثلٌ أمره»; the
// informers before Harun («إنّ الرافضة… تخالف الجماعة في الوضوء»); at prayer time Harun stands behind the wall of the
// room where 'Ali is alone («بحيث يرى عليّ بن يقطين ولا يراه هو»), 'Ali calls for water and washes, three by three;
// Harun leans in over the wall: «كذب، يا عليّ بن يقطين، من زعم أنّك من الرافضة»; then the second letter «ابتدئ من
// الآن…», and the water in the basin goes still. al-Kazim is not drawn: only his letters come. Everyone is a faceless
// silhouette; Harun is seen only from behind (tall black cap). One set, a palace seen in section: the hall on the left,
// the wall in the middle (a lattice high in it, a stone bench under it), 'Ali's room on the right.
//   -.05–.22 (A) night, the room: he reads the first letter by the lamp; its lines come onto the wall; «وأنا ممتثلٌ أمره»
//   .225 a cut   .23–.4 (B) day, the hall: Harun on his dais (from behind), two informers speak; «تخالف الجماعة في الوضوء»
//   .405 a cut   .41–.47 (C) dusk: Harun crosses to the bench and looks through the lattice; water is brought («فدعا بالماء»)
//   .476–.713 the washing: mouth, nose, face (١ ٢ ٣ each), the beard, the arms «إلى المرفقين» (١ ٢ ٣), head and ears,
//            the feet (١ ٢ ٣); his shadow on the wall; the counts tick on the wall's lines and under the floor
//   .725–.86 (D) Harun leans in at the lattice; 'Ali looks up; «كذب، يا عليّ بن يقطين» / «من زعم أنّك من الرافضة»
//   .865 a cut   .87–1.05 (E) night: the second letter; its lines replace the first; he holds it out over the basin and
//            the water goes still under the lamp (the last image: the letter and still water)
// Invented: the palace and its rooms, the lattice and the bench, the dais, the iwan and its garden, the far dome and
// palms, the lamp on its stand, the ewer and basin («فدعا بالماء» only says water), the hours and their light, the
// two informers' places and gestures, Harun's black and his tall cap, the counts, the lines on the wall, the shadows,
// how 'Ali sits and moves, the reflection in the basin, the camera.
const F = S.sath && S.sath.F;
if (!F) return;
const { mixc, rgb } = F;
const R = rng(2228);
const STARS = Array.from({ length: 170 }, () => [R(), R() ** 1.4, .4 + R(), .2 + R() * .55, .5 + R() * 1.2, R() * TAU]);
const MOTES = Array.from({ length: 36 }, () => ({ u: R() * 2 - 1, v: R(), sp: .012 + R() * .025, ph: R() * TAU, r: .6 + R() }));
const ROOFS = Array.from({ length: 30 }, (_, i) => ({ x: -4.6 + i * .32 + R() * .2, w: .18 + R() * .3, h: .06 + R() * .26 }));
const PALMS = [[-3.2, 1.05], [-2.55, 1.25], [.32, 1.2], [1.95, .98], [2.45, 1.15], [3.4, 1.1]];
const LEN = Array.from({ length: 8 }, () => .55 + R() * .4);
const P2 = (parts) => () => { const q = new Path2D(); parts.push(q); return q; };
const rot = (o, a) => { const c = Math.cos(a), s = Math.sin(a); return (q) => [o[0] + (q[0] - o[0]) * c - (q[1] - o[1]) * s, o[1] + (q[0] - o[0]) * s + (q[1] - o[1]) * c]; };
const lerp2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
const bell = (k) => Math.sin(Math.PI * c01(k));
// two-bone arm: the elbow sits below the shoulder→hand line; the hand is pulled in to the arm's reach
function arm(s, h, l1, l2) {
  let dx = h[0] - s[0], dy = h[1] - s[1], L = Math.hypot(dx, dy) || 1e-6;
  if (L > l1 + l2 - 1e-3) { const k = (l1 + l2 - 1e-3) / L; dx *= k; dy *= k; L = l1 + l2 - 1e-3; }
  const a = (l1 * l1 - l2 * l2 + L * L) / (2 * L), e = Math.sqrt(Math.max(0, l1 * l1 - a * a)), ux = dx / L, uy = dy / L;
  let px = -uy, py = ux; if (py < 0) { px = -px; py = -py; }
  return [s, [s[0] + ux * a + px * e, s[1] + uy * a + py * e], [s[0] + dx, s[1] + dy]];
}
function keyAt(K, p) {
  if (p <= K[0][0]) return K[0].slice(1);
  for (let i = 1; i < K.length; i++) if (p <= K[i][0]) { const a = K[i - 1], b = K[i], k = smooth((p - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * k); }
  return K[K.length - 1].slice(1);
}

// ---------- the set, in world units (a standing man = 1; x to the right, y down, the floor at 0) ----------
const WT = .12, HX0 = -2.05, HC = -1.82, JX1 = 1.85, JC = -1.46, GY0 = -1.06, GY1 = -1.4, BX0 = -.5, BH = .3;
const AX = 1.06, LAMP = [1.5, -.8], HXB = -.27, HZ = -.8; // 'Ali's stool; the lamp's flame; Harun's place on the bench; the far horizon
const DAIS = [-1.62, -.88, .1], ARCH = [-1.72, -.98, -1.4], WIN = [1.24, 1.5, -1.38, -1.18];
const W0 = [-2.7, 2.6, -2.2, .34]; // the cached layer's world rect
// the camera: [p, centre x, centre y, zoom] (desktop, phone); the moves between moments sit in the cuts
const CAMD = [[-.05, .92, -.62, 1.38], [.2, .78, -.68, 1.22], [.219, .78, -.68, 1.22], [.231, -1.12, -.74, 1.22], [.398, -1.02, -.76, 1.12],
  [.412, -.12, -.8, 1], [.71, -.08, -.8, 1.02], [.76, .02, -.95, 1.12], [.858, .05, -.95, 1.14], [.872, .9, -.62, 1.3], [1.05, .72, -.34, 1.62]];
const CAMM = [[-.05, 1, -.62, 1.9], [.2, .92, -.66, 1.65], [.219, .92, -.66, 1.65], [.231, -1.15, -.72, 1.7], [.398, -1.08, -.74, 1.6],
  [.412, -.1, -.78, 1], [.71, -.08, -.78, 1], [.76, .08, -.92, 1.25], [.858, .1, -.92, 1.27], [.872, .95, -.6, 1.75], [1.05, .76, -.36, 2.1]];
// the washing: limb, strokes, p per stroke, words cut from the caption, the line of the first letter it answers
const LIMB = [['mouth', 3, .011, 'تمضمض', 0], ['nose', 3, .011, 'استنشق', 1], ['face', 3, .012, 'غسل وجهه', 2], ['beard', 1, .01, 'خلّل شعر لحيته', 2],
  ['arms', 3, .013, 'غسل يديه إلى المرفقين', 3], ['head', 1, .02, 'مسح رأسه وأذنيه', 4], ['feet', 3, .015, 'غسل رجليه', 5]];
const SPANS = [], STROKES = [];
{ let s = .476; for (const [key, n, du, lab, li] of LIMB) { SPANS.push({ key, n, a: s, b: s + n * du, lab, li }); for (let i = 0; i < n; i++) STROKES.push({ key, i, n, a: s + i * du, b: s + (i + 1) * du }); s += n * du + .003; } }
const WASH0 = STROKES[0].a, WASH1 = STROKES[STROKES.length - 1].b;
// the two letters' lines on the wall (cut from the captions)
const L1 = ['أن تتمضمض ثلاثاً', 'وتستنشق ثلاثاً', 'وتغسل وجهك ثلاثاً', 'وتغسل يدك إلى المرفقين ثلاثاً', 'وتمسح رأسك كلّه', 'وتغسل رجليك إلى الكعبين ثلاثاً'];
const L2 = ['اغسل وجهك مرّةً فريضةً وأخرى إسباغاً', 'واغسل يديك من المرفقين كذلك', 'وامسح بمقدّم رأسك وظاهر قدميك', 'فقد زال ما كان يُخاف عليك'];

// ---------- the figures (local units: a standing man = 1, y up negative) ----------
// 'Ali b. Yaqtin seated on a low stool, in profile, facing +x (he is drawn mirrored, facing the wall)
const TOR = [[-.13, -.26], [-.15, -.38], [-.14, -.5], [-.11, -.6], [-.05, -.645], [.05, -.645], [.1, -.6], [.12, -.48], [.13, -.36], [.12, -.26]];
const LAP = [[-.15, -.24], [-.13, -.34], [.02, -.36], [.19, -.355], [.23, -.31], [.22, -.24], [.17, -.22], [-.05, -.22]];
const TURB = [[-.07, -.72], [-.066, -.765], [-.03, -.792], [.02, -.795], [.06, -.775], [.074, -.735], [.04, -.742], [-.02, -.738]];
const STOOL = [];
{ const P = P2(STOOL); P().rect(-.17, -.27, .27, .035); F.limb(P(), [[-.15, -.24], [-.165, 0]], [.014, .016]); F.limb(P(), [[.07, -.24], [.085, 0]], [.014, .016]); F.limb(P(), [[-.158, -.1], [.08, -.1]], [.008, .008]); }
function skel(lean, look) {
  const H0 = [-.04, -.29], T = rot(H0, lean), Nk = T([.0, -.65]), Hr = rot(Nk, look), Hd = (q) => Hr(T(q));
  return { T, Hd, sN: T([.035, -.6]), sF: T([.0, -.6]), C: Hd([.012, -.715]) };
}
function aliParts(sk, hN, hF, lift) {
  const body = [], farA = [], nearA = [], P = P2(body);
  const fa = arm(sk.sF, hF, .2, .19);
  { const Q = P2(farA); F.limb(Q(), fa, [.04, .036, .03]); Q().arc(fa[2][0], fa[2][1], .03, 0, TAU); }
  F.limb(P(), [[.17, -.3], [.18, -.15], [.185, -.03]], [.042, .036, .03]); // the far shin and foot
  F.blob(P(), [[.15, 0], [.16, -.035], [.22, -.03], [.26, -.008], [.26, 0]]);
  const kn = [.2, -.31 - .03 * lift], an = [mix(.205, .3, lift), mix(-.03, -.11, lift)];
  F.limb(P(), [kn, [mix(kn[0], an[0], .5) + .012, mix(kn[1], an[1], .5)], an], [.048, .04, .032]); // the near shin, lifted to the basin's rim for the feet
  F.blob(P(), [[an[0] - .03, an[1] + .03], [an[0] - .02, an[1] - .01], [an[0] + .04, an[1] - .005], [an[0] + .08, an[1] + .02], [an[0] + .075, an[1] + .03]]);
  F.blob(P(), LAP);
  F.blob(P(), TOR.map(sk.T));
  P().arc(sk.C[0], sk.C[1], .062, 0, TAU);
  const turb = new Path2D(); F.blob(turb, TURB.map(sk.Hd));
  const na = arm(sk.sN, hN, .2, .19);
  { const Q = P2(nearA); F.limb(Q(), na, [.044, .038, .032]); Q().arc(na[2][0], na[2][1], .033, 0, TAU); }
  return { body, farA, nearA, turb, hand: na[2], elbow: na[1], fhand: fa[2] };
}
// the ewer (world units, about .2 high): its paths about the handle's grip, spout to +x; tilt t (rad) tips the spout down
const EW_GRIP = [-.08, -.115], EW_TIP = [.115, -.16];
function ewerPath(q) {
  F.blob(q, [[-.055, 0], [-.07, -.045], [-.065, -.1], [-.04, -.13], [-.018, -.14], [.018, -.14], [.04, -.13], [.065, -.1], [.07, -.045], [.055, 0]]);
  q.rect(-.016, -.19, .032, .055); q.ellipse(0, -.195, .03, .009, 0, 0, TAU);
  F.limb(q, [[.045, -.07], [.085, -.1], [.115, -.16]], [.013, .009, .006]);
}
function ewerHandle(g) { g.beginPath(); g.moveTo(-.012, -.175); g.quadraticCurveTo(-.11, -.17, -.05, -.05); g.stroke(); }
const tipRel = (t) => { const dx = EW_TIP[0] - EW_GRIP[0], dy = EW_TIP[1] - EW_GRIP[1], c = Math.cos(t), s = Math.sin(t); return [dx * c - dy * s, dx * s + dy * c]; };
// Harun from behind: a long black robe, wide sleeves, a turban band round the foot of a tall cap
const UPB = [[-.16, -.46], [-.155, -.6], [-.16, -.72], [-.12, -.8], [-.05, -.835], [.05, -.835], [.12, -.8], [.16, -.72], [.155, -.6], [.16, -.46]];
const CAPB = [[-.06, -.045], [-.063, -.12], [-.05, -.2], [-.025, -.235], [.025, -.235], [.05, -.2], [.063, -.12], [.06, -.045]];
function harunStand(o) {
  const parts = [], P = P2(parts), sw = o.sway || 0, T = rot([0, -.48], o.lean || 0);
  F.blob(P(), [[-.2 + sw, 0], [-.185 + sw * .6, -.2], [-.165, -.4], [-.155, -.52], [.155, -.52], [.165, -.4], [.185 + sw * .6, -.2], [.2 + sw, 0]]);
  F.blob(P(), UPB.map(T));
  F.limb(P(), [T([-.15, -.76]), T([-.19, -.6]), T([-.19, -.44])], [.05, .05, .06]);
  const sR = T([.15, -.76]), ar = o.hand ? arm(sR, o.hand, .21, .2) : [sR, T([.19, -.6]), T([.19, -.44])];
  F.limb(P(), ar, o.hand ? [.045, .036, .028] : [.05, .05, .058]); if (o.hand) P().arc(ar[2][0], ar[2][1], .028, 0, TAU);
  const hc = T([(o.turn || 0) * .014, -.905]), Th = rot(hc, (o.lean || 0) * .3 + (o.turn || 0) * .12);
  P().arc(hc[0], hc[1], .068, 0, TAU);
  F.blob(P(), CAPB.map((q) => Th([hc[0] + q[0], hc[1] + q[1]])));
  const band = new Path2D(); const bc = Th([hc[0], hc[1] - .04]); band.ellipse(bc[0], bc[1], .09, .032, (o.lean || 0) * 1.3, 0, TAU);
  return { parts, band, head: hc, hem: [[-.2 + sw, 0], [.2 + sw, 0]] };
}
function harunSit(turn, nod) {
  const parts = [], P = P2(parts), hx = turn * .016, hy = -.548 + nod * .012;
  F.blob(P(), [[-.33, 0], [-.31, -.08], [-.21, -.13], [-.18, -.25], [-.18, -.37], [-.14, -.45], [-.05, -.48], [.05, -.48], [.15, -.45], [.2, -.38], [.24, -.27], [.3, -.16], [.33, -.08], [.34, 0]]);
  P().arc(hx, hy, .066, 0, TAU);
  const Th = rot([hx, hy], turn * .12 + nod * .1);
  F.blob(P(), CAPB.map((q) => Th([hx + q[0], hy + q[1]])));
  const band = new Path2D(); const bc = Th([hx, hy - .04]); band.ellipse(bc[0], bc[1], .09, .032, 0, 0, TAU);
  return { parts, band, hem: [[-.3, -.004], [.3, -.004]] };
}
function fillParts(g, parts, col) { g.fillStyle = col; for (const q of parts) g.fill(q); }
// paint paths with a light edge laid under the fill, offset (rx, ry) toward the light
function rimmed(g, parts, col, rim, rx, ry = -.006) {
  if (rim) { g.save(); g.translate(rx, ry); fillParts(g, parts, rim); g.restore(); }
  fillParts(g, parts, col);
}
// a sheet of paper (abstract writing, no readable text), lit 0..1, back 0..1 the lamp shining through it
function sheet(g, x, y, w, h, r, lit, back, sy = 1) {
  g.save(); g.translate(x, y); g.rotate(r); g.scale(1, sy);
  g.fillStyle = `rgb(${Math.round(mix(40, 236, lit))},${Math.round(mix(34, 222, lit))},${Math.round(mix(28, 190, lit))})`;
  g.fillRect(-w / 2, -h / 2, w, h);
  if (back > 0) { g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,190,110,${(.4 * back).toFixed(3)})`; g.fillRect(-w / 2, -h / 2, w, h); g.globalCompositeOperation = 'source-over'; }
  g.strokeStyle = `rgba(40,26,14,${(.75 * Math.max(lit, back)).toFixed(3)})`; g.lineWidth = h * .035;
  for (let i = 0; i < 7; i++) {
    const yy = -h / 2 + h * (.16 + i * .11), x0 = w * .38, len = w * .76 * LEN[i % LEN.length];
    g.beginPath(); g.moveTo(x0, yy); for (let k = 1; k <= 6; k++) g.lineTo(x0 - len * k / 6, yy + Math.sin(i * 3 + k * 2.1) * h * .015); g.stroke();
  }
  g.restore();
}

// ---------- the building, painted once per size in its own colours (light comes later, per frame) ----------
const archPath = (q, x0, x1, yb, yt) => { const xm = (x0 + x1) / 2, sp = yt + (x1 - x0) * .55; q.moveTo(x0, yb); q.lineTo(x0, sp); q.quadraticCurveTo(x0, yt + (sp - yt) * .2, xm, yt); q.quadraticCurveTo(x1, yt + (sp - yt) * .2, x1, sp); q.lineTo(x1, yb); q.closePath(); };
const SECT = [[HX0 - .12, HC - .1, .12, 1.9 + .22], [HX0 - .12, HC - .1, -HX0 + .12 + WT, .1], [0, HC - .1, WT, GY1 - HC + .1], [0, GY0, WT, -GY0 + .22],
  [WT, JC - .08, JX1 - WT + .12, .08], [JX1, JC - .08, .12, -JC + .08 + .22], [HX0 - .12, .08, JX1 - HX0 + .24, .14]];
function paintSet(ps) {
  const c = F.mk(Math.ceil((W0[1] - W0[0]) * ps), Math.ceil((W0[3] - W0[2]) * ps)), q = c.getContext('2d'), r = rng(229);
  q.setTransform(ps, 0, 0, ps, -W0[0] * ps, -W0[2] * ps); q.lineCap = 'round';
  const plaster = (x0, x1, y0, y1, top, bot) => {
    let gr = q.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, top); gr.addColorStop(1, bot); q.fillStyle = gr; q.fillRect(x0, y0, x1 - x0, y1 - y0);
    for (let i = 0; i < 60; i++) { const x = mix(x0, x1, r()), y = mix(y0, y1, r()), rr = .1 + r() * .35, a = .04 + r() * .06, lt = r() > .5;
      gr = q.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, lt ? `rgba(255,240,215,${a})` : `rgba(60,44,28,${a})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
    for (let i = 0, n = (x1 - x0) * (y1 - y0) * 900; i < n; i++) { q.fillStyle = r() > .5 ? `rgba(255,246,228,${(.04 + r() * .06).toFixed(3)})` : `rgba(40,30,20,${(.05 + r() * .06).toFixed(3)})`; q.fillRect(mix(x0, x1, r()), mix(y0, y1, r()), .006, .006); }
  };
  // the hall: plaster, a stucco frieze under the beams, a painted dado; the iwan's reveal round the opening
  plaster(HX0, 0, HC, 0, '#8c7a5f', '#a48d6a');
  q.fillStyle = '#5a4430'; q.fillRect(HX0, HC, -HX0, .07); for (let x = HX0 + .08; x < 0; x += .22) { q.fillStyle = '#3e2e20'; q.fillRect(x, HC + .07, .06, .04); }
  const fy = HC + .14; q.fillStyle = '#b39d78'; q.fillRect(HX0, fy, -HX0, .08); q.strokeStyle = 'rgba(70,52,32,.45)'; q.lineWidth = .006;
  for (let x = HX0; x < 0; x += .08) { q.beginPath(); q.arc(x, fy + .04, .028, 0, TAU); q.stroke(); q.beginPath(); q.arc(x + .04, fy + .04, .028, 0, TAU); q.stroke(); }
  let gr = q.createLinearGradient(0, -.34, 0, 0); gr.addColorStop(0, '#5e3426'); gr.addColorStop(1, '#43241b'); q.fillStyle = gr; q.fillRect(HX0, -.34, -HX0, .34);
  q.fillStyle = '#26304a'; q.fillRect(HX0, -.34, -HX0, .025); q.fillStyle = '#c4ae86'; q.fillRect(HX0, -.315, -HX0, .006);
  q.fillStyle = '#c6b088'; q.beginPath(); archPath(q, ARCH[0] - .07, ARCH[1] + .07, 0, ARCH[2] - .07); q.fill();
  q.fillStyle = '#7b6950'; q.beginPath(); archPath(q, ARCH[0] - .025, ARCH[1] + .025, 0, ARCH[2] - .025); q.fill();
  q.globalCompositeOperation = 'destination-out'; q.beginPath(); archPath(q, ARCH[0], ARCH[1], .001, ARCH[2]); q.fill(); q.globalCompositeOperation = 'source-over';
  // 'Ali's room: warmer plaster, a tiled dado, the small window's reveal
  plaster(WT, JX1, JC, 0, '#957f60', '#ae9570');
  q.fillStyle = '#4a3322'; q.fillRect(WT, JC, JX1 - WT, .05);
  gr = q.createLinearGradient(0, -.28, 0, 0); gr.addColorStop(0, '#2f4a46'); gr.addColorStop(1, '#22352f'); q.fillStyle = gr; q.fillRect(WT, -.28, JX1 - WT, .28);
  q.strokeStyle = 'rgba(210,196,150,.3)'; q.lineWidth = .005;
  for (let x = WT + .07; x < JX1; x += .14) { q.beginPath(); q.moveTo(x, -.21); q.lineTo(x + .05, -.14); q.lineTo(x, -.07); q.lineTo(x - .05, -.14); q.closePath(); q.stroke(); }
  q.fillStyle = '#c9b48c'; q.fillRect(WT, -.285, JX1 - WT, .008);
  q.fillStyle = '#c8b28a'; q.fillRect(WIN[0] - .04, WIN[2] - .04, WIN[1] - WIN[0] + .08, WIN[3] - WIN[2] + .07);
  q.fillStyle = '#7a684e'; q.fillRect(WIN[0] - .015, WIN[2] - .015, WIN[1] - WIN[0] + .03, WIN[3] - WIN[2] + .03);
  q.globalCompositeOperation = 'destination-out'; q.fillRect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]); q.globalCompositeOperation = 'source-over';
  q.strokeStyle = '#3a2c1e'; q.lineWidth = .012; for (let x = WIN[0] + .065; x < WIN[1]; x += .065) { q.beginPath(); q.moveTo(x, WIN[2]); q.lineTo(x, WIN[3]); q.stroke(); }
  // the floor seen a little from above: stone in the hall, a reed mat in the room
  gr = q.createLinearGradient(0, 0, 0, .08); gr.addColorStop(0, '#5c4d3b'); gr.addColorStop(1, '#43382b'); q.fillStyle = gr; q.fillRect(HX0, 0, JX1 - HX0, .08);
  q.strokeStyle = 'rgba(30,24,18,.5)'; q.lineWidth = .004; for (let x = HX0; x < 0; x += .16) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x - .03, .08); q.stroke(); }
  q.fillStyle = '#8a7444'; q.fillRect(WT + .08, .004, JX1 - WT - .16, .07); q.strokeStyle = 'rgba(60,46,22,.55)';
  for (let x = WT + .1; x < JX1 - .08; x += .025) { q.beginPath(); q.moveTo(x, .006); q.lineTo(x - .012, .072); q.stroke(); }
  // the dais and its carpet; the stone bench under the wall
  q.fillStyle = '#3c2c1f'; q.fillRect(DAIS[0], -DAIS[2], DAIS[1] - DAIS[0], DAIS[2]); q.fillStyle = '#6a1f1c'; q.fillRect(DAIS[0] - .02, -DAIS[2] - .015, DAIS[1] - DAIS[0] + .04, .07);
  q.fillStyle = '#23284a'; q.fillRect(DAIS[0] - .02, -DAIS[2] + .045, DAIS[1] - DAIS[0] + .04, .012);
  q.fillStyle = 'rgba(214,180,120,.3)'; for (let x = DAIS[0]; x < DAIS[1]; x += .05) q.fillRect(x, -DAIS[2] + .01, .018, .018);
  gr = q.createLinearGradient(0, -BH, 0, 0); gr.addColorStop(0, '#9a8a70'); gr.addColorStop(1, '#6e604c'); q.fillStyle = gr; q.fillRect(BX0, -BH, -BX0, BH);
  q.fillStyle = '#b9aa8c'; q.fillRect(BX0 - .015, -BH - .02, -BX0 + .015, .025); q.fillStyle = 'rgba(0,0,0,.25)'; q.fillRect(BX0, -BH + .005, -BX0, .02);
  // the lamp-stand in the room (brass; its flame is lit per frame)
  q.strokeStyle = '#6a5230'; q.fillStyle = '#6a5230'; q.lineWidth = .016;
  for (const s of [-1, 0, 1]) { q.beginPath(); q.moveTo(LAMP[0], -.06); q.quadraticCurveTo(LAMP[0] + s * .05, -.03, LAMP[0] + s * .08, 0); q.stroke(); }
  q.lineWidth = .02; q.beginPath(); q.moveTo(LAMP[0], -.06); q.lineTo(LAMP[0], LAMP[1] + .08); q.stroke();
  for (const ky of [-.3, -.55]) { q.beginPath(); q.ellipse(LAMP[0], ky, .03, .012, 0, 0, TAU); q.fill(); }
  q.beginPath(); q.ellipse(LAMP[0], LAMP[1] + .075, .07, .016, 0, 0, TAU); q.fill();
  q.fillStyle = '#7a5c34'; q.beginPath(); q.moveTo(LAMP[0] - .06, LAMP[1] + .06); q.quadraticCurveTo(LAMP[0], LAMP[1] + .1, LAMP[0] + .07, LAMP[1] + .045); q.lineTo(LAMP[0] + .02, LAMP[1] + .04); q.closePath(); q.fill();
  // the section: the cut walls, roofs and floor slab; the hall roof's merlons
  q.fillStyle = '#2b251f'; for (const [x, y, w, h] of SECT) q.fillRect(x, y, w, h);
  for (let x = HX0 - .1; x < WT - .05; x += .17) { q.beginPath(); q.moveTo(x, HC - .1); q.lineTo(x, HC - .17); q.lineTo(x + .035, HC - .2); q.lineTo(x + .07, HC - .17); q.lineTo(x + .07, HC - .1); q.fill(); }
  q.strokeStyle = 'rgba(232,214,180,.16)'; q.lineWidth = .006; for (const [x, y, w, h] of SECT) q.strokeRect(x, y, w, h);
  return c;
}
// ---------- the hour: sky, the far town, the light in each room (by p) ----------
function hour(p) {
  const ph = p < .225 ? 0 : p < .405 ? 1 : p < .865 ? 2 : 3, k = seg(p, .42, .86);
  if (ph === 1) return { ph, sky: [[74, 100, 126], [148, 162, 166], [212, 202, 176]], stars: 0, town: [118, 124, 120], ground: [[150, 146, 120], [64, 58, 44]],
    hall: { amb: [72, 70, 70], col: [255, 246, 222], at: [-1.35, -.72], r: 2.5 }, room: { amb: [74, 70, 66], col: [196, 190, 172], at: [1.37, -1.25], r: 1.6 }, lamp: 0, ext: [196, 190, 176] };
  if (ph === 2) return { ph, sky: [mixc([24, 32, 62], [8, 10, 24], k), mixc([96, 80, 100], [34, 32, 58], k), mixc([228, 140, 82], [116, 62, 48], k)], stars: .7 * seg(p, .6, .86), town: mixc([84, 60, 66], [24, 22, 36], k),
    ground: [mixc([120, 86, 70], [44, 36, 44], k), mixc([40, 30, 28], [16, 14, 18], k)], hall: { amb: mixc([60, 50, 58], [26, 26, 40], k), col: mixc([236, 150, 98], [110, 70, 72], k), at: [-1.35, -.78], r: 2.2 },
    room: { amb: mixc([42, 34, 36], [22, 20, 28], k), col: [255, 214, 160], at: LAMP, r: 2.1 }, lamp: 1, ext: mixc([150, 104, 90], [52, 48, 64], k) };
  return { ph, sky: [[3, 5, 11], [9, 12, 24], [24, 28, 46]], stars: 1, town: [12, 14, 24], ground: [[30, 32, 42], [10, 10, 14]],
    hall: { amb: [18, 21, 34], col: [52, 62, 92], at: [-1.35, -.7], r: 2 }, room: { amb: [15, 15, 22], col: [255, 214, 160], at: LAMP, r: 2.1 }, lamp: 1, ext: [34, 38, 56] };
}

// ---------- where everyone is at p ----------
const U = [.33, -.46], BXL = .42, EWF = [.12, 0], RN = [.17, -.36], RF = [.15, -.37], GRIP0 = [.135, -.515];
// 'Ali (local units, facing +x; drawn mirrored at AX): lean, look, lifted foot, hands, the ewer, the stream, the letter
function aliAt(p) {
  const o = { show: true, lean: .03, look: 0, lift: 0, hN: RN, hF: RF, ew: 0, grip: null, tilt: 0, pour: 0, tgt: null, wet: 0, letter: null, span: null, ewA: 0 };
  if (p >= .225 && p < .405) { o.show = false; return o; }
  const reading = (k0) => { o.hN = [.25, -.55]; o.hF = [.21, -.565]; o.look = .14; o.letter = { c: [.235, -.6], w: .12, h: .16, r: -.25, sy: 1, fold: 0 }; };
  if (p < .225) {
    reading();
    const k = smooth(seg(p, .15, .18));
    o.hN = lerp2(o.hN, [.18, -.42], k); o.hF = lerp2(o.hF, [.15, -.43], k); o.look = mix(.14, .32, k);
    Object.assign(o.letter, { c: lerp2([.235, -.6], [.19, -.44], k), r: mix(-.25, -1.3, k), w: mix(.12, .085, k), fold: k });
    return o;
  }
  if (p >= .865) {
    reading();
    const k = smooth(seg(p, .93, .962));
    o.lean = mix(.03, .22, k); o.hN = lerp2(o.hN, [.37, -.4], k); o.hF = lerp2(o.hF, [.31, -.42], k); o.look = mix(.14, .45, k);
    Object.assign(o.letter, { c: lerp2([.235, -.6], [.37, -.44], k), r: mix(-.25, .12, k), sy: mix(1, .6, k), w: mix(.12, .2, k), h: mix(.16, .2, k) });
    o.ew = 0; o.ewA = 1; return o;
  }
  // C and D: the ewer and basin are brought (.43–.45); he takes up the ewer, washes, sets it down; in D he looks up
  o.ewA = smooth(seg(p, .43, .45));
  const pick = smooth(seg(p, .462, .476)), put = smooth(seg(p, WASH1, WASH1 + .01));
  const floorGrip = [EWF[0] + EW_GRIP[0], EWF[1] + EW_GRIP[1]];
  o.ew = p < WASH0 ? pick : 1 - put; // 0: on the floor, 1: in his hand
  o.grip = lerp2(floorGrip, GRIP0, o.ew); o.hF = o.ew > 0 ? o.grip : RF; o.lean = .03 + .3 * bell(seg(p, .462, .476)) + .3 * bell(seg(p, WASH1, WASH1 + .01));
  if (o.ew > 0 && o.ew < 1) o.hF = lerp2(RF, o.grip, Math.min(1, o.ew * 3));
  if (p > WASH0 && p < WASH1 + .001) {
    const s = STROKES.find((x) => p >= x.a && p < x.b) || STROKES[STROKES.length - 1], k = seg(p, s.a, s.b);
    const span = SPANS.find((x) => x.key === s.key), sk0 = seg(p, span.a, span.b);
    o.span = span; o.stroke = s; o.k = k;
    let hN = U, tip = [U[0], U[1] - .1], tilt = 0, pour = 0, w = 1;
    if (s.key === 'feet') { w = Math.min(smooth(seg(sk0, 0, .1)), 1 - smooth(seg(sk0, .93, 1))); o.lean = .03 + .67 * w; o.lift = w; }
    if (s.key === 'head') w = Math.min(smooth(seg(sk0, 0, .15)), 1 - smooth(seg(sk0, .85, 1)));
    const sk = skel(o.lean, 0), H = sk.Hd;
    if (s.key === 'mouth' || s.key === 'nose' || s.key === 'face' || s.key === 'beard') {
      pour = s.key === 'beard' ? 0 : bell(seg(k, .04, .36));
      const c = s.key === 'beard' ? bell(seg(k, 0, 1)) ** .5 : smooth(seg(k, .34, .52)) * (1 - smooth(seg(k, .8, .98)));
      let tg = s.key === 'mouth' ? H([.078, -.69]) : s.key === 'nose' ? H([.082, -.72]) : s.key === 'face' ? lerp2(H([.068, -.78]), H([.062, -.66]), smooth(seg(k, .48, .78))) : H([.06, -.655]);
      if (s.key === 'beard') tg = [tg[0] + Math.sin(k * Math.PI * 6) * .01, tg[1]];
      hN = lerp2(U, tg, c); o.wet = s.key === 'beard' ? 0 : c;
    } else if (s.key === 'arms') {
      const hold = smooth(seg(k, 0, .14)) * (1 - smooth(seg(k, .86, 1)));
      hN = lerp2(U, [.37, -.48], hold);
      const na = arm(sk.sN, hN, .2, .19);
      pour = bell(seg(k, .12, .88)); tip = lerp2(na[2], na[1], seg(k, .16, .84)); tip = [tip[0], tip[1] - .1]; o.wet = hold;
    } else if (s.key === 'head') {
      const a = seg(k, .05, .55), path = [H([.07, -.78]), H([.01, -.81]), H([-.07, -.76])];
      const onHead = a < .5 ? lerp2(path[0], path[1], smooth(a * 2)) : lerp2(path[1], path[2], smooth(a * 2 - 1));
      const ear = H([.0, -.715]), e = smooth(seg(k, .55, .7)) * (1 - smooth(seg(k, .9, 1)));
      hN = lerp2(U, k < .55 ? onHead : lerp2(path[2], ear, e), w); tip = [GRIP0[0] + .195, GRIP0[1] - .045];
    } else { // feet: he leans to the foot on the basin's rim; the ewer pours over it, the hand rubs
      pour = bell(seg(k, .08, .85)) * w;
      hN = lerp2(U, [.31 + Math.sin(k * Math.PI * 5) * .018, -.135], w); tip = lerp2([U[0], U[1] - .1], [.33, -.22], w); o.wet = w;
    }
    tilt = .85 * pour;
    const tr = tipRel(tilt);
    o.grip = [tip[0] - tr[0], tip[1] - tr[1]]; o.hF = o.grip; o.tilt = tilt; o.pour = pour; o.hN = hN;
    o.tgt = s.key === 'arms' ? [tip[0], tip[1] + .1] : s.key === 'feet' ? [.33, -.12] : U;
  }
  if (p > .725) o.look = -.5 * smooth(seg(p, .738, .758)) * (1 - smooth(seg(p, .83, .855)));
  return o;
}
// Harun (world): sat on the dais in B; in C he crosses to the bench and stands at the lattice; in D he leans in
function harunAt(p) {
  if (p >= .225 && p < .405) return { mode: 'sit', x: (DAIS[0] + DAIS[1]) / 2, y: -DAIS[2], turn: smooth(seg(p, .31, .335)) * .9 - .25 * (1 - smooth(seg(p, .24, .27))), nod: bell(seg(p, .352, .378)) };
  if (p < .405 || p >= .865) return null;
  const walk = seg(p, .42, .452), up = seg(p, .452, .472);
  let x = mix(-1.25, -.68, smooth(walk)), y = 0, sway = walk > 0 && walk < 1 ? Math.sin(walk * Math.PI * 7) * .022 : 0;
  if (up > 0) { x = mix(-.68, HXB, smooth(up)); y = -BH * smooth(up) - .07 * bell(up); }
  if (walk > 0 && walk < 1) y -= Math.abs(Math.sin(walk * Math.PI * 7)) * .012;
  const lk = smooth(seg(p, .728, .756)) * (1 - smooth(seg(p, .83, .856)));
  const lean = .05 + .07 * bell(seg(p, .655, .712)) + .5 * lk;
  x += .13 * lk; y -= .04 * lk;
  const atW = smooth(seg(p, .466, .48));
  const hw = lerp2([-.025, -1.12], [.03, GY0 + .01], lk);
  return { mode: 'stand', x, y, sway, lean, turn: .6 * atW, hand: atW > .01 ? lerp2([.19 + x, y - .44], hw, atW).map((v, i) => v - (i ? y : x)) : null };
}

S.hait = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640, T = reduced && t === 0 ? 1.3 : t;
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the house keeps one screen at the stage's foot
    const u = wide ? Math.min(W * .145, H * .235) : Math.min(W / 4.15, H * .13);
    const ps = u * (wide ? 1.64 : 2.12) * d, key = `${cv.width}x${cv.height}x${ps.toFixed(1)}`;
    if (st.key !== key) { st.key = key; st.set = paintSet(ps); st.sb = F.mk(Math.max(1, cv.width >> 2), Math.max(1, cv.height >> 2)); st.sq = st.sb.getContext('2d'); }
    const [cx, cy, Z] = keyAt(wide ? CAMD : CAMM, p), kk = u * Z;
    const ax = wide ? W * .3 : W * .5, ay = oy + (wide ? H * .6 : H * .84 + cy * kk); // phones: the floor stays at .84 of the screen, the camera grows upward
    const toW = () => g.setTransform(d * kk, 0, 0, d * kk, d * (ax - cx * kk), d * (ay - cy * kk));
    const toS = () => g.setTransform(d, 0, 0, d, 0, 0);
    const w2s = (x, y) => [ax + (x - cx) * kk, ay + (y - cy) * kk];
    const hr = hour(p), A = aliAt(p), Hn = harunAt(p), lampK = hr.lamp, fl = .93 + .045 * Math.sin(T * 9.1) + .025 * Math.sin(T * 23.7 + 1.3);
    toS(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    // ----- 1. the sky, its stars; a crescent on the night (desktop) -----
    const [, hzS] = w2s(0, HZ);
    let q = g.createLinearGradient(0, 0, 0, hzS);
    q.addColorStop(0, rgb(hr.sky[0])); q.addColorStop(.6, rgb(hr.sky[1])); q.addColorStop(1, rgb(hr.sky[2]));
    g.fillStyle = q; g.fillRect(0, 0, W, Hc);
    if (hr.stars > 0) for (const [x, y, r, a, sw, ph] of STARS) { g.fillStyle = `rgba(228,232,240,${(a * hr.stars * (.65 + .35 * Math.sin(T * sw + ph))).toFixed(3)})`; g.fillRect(x * W, y * hzS * .9, r, r); }
    if (wide && hr.ph !== 1) {
      const mx = W * .055, my = oy + H * .1, mr = Math.max(8, H * .016), ma = hr.ph === 2 ? seg(p, .7, .86) * .8 : 1;
      g.globalCompositeOperation = 'lighter'; F.glow(g, mx, my, mr * 7, '200,206,214', .16 * ma); g.globalCompositeOperation = 'source-over';
      g.save(); g.globalAlpha = ma; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.clip(); g.fillStyle = '#e6e8e2'; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.arc(mx + mr * .45, my - mr * .2, mr * .92, 0, TAU); g.fill('evenodd'); g.restore();
    }
    // ----- 2. the far town at the horizon: the plain, roofs, a dome, palms; a band of haze -----
    toW();
    q = g.createLinearGradient(0, HZ, 0, .3); q.addColorStop(0, rgb(hr.ground[0])); q.addColorStop(1, rgb(hr.ground[1]));
    g.fillStyle = q; g.fillRect(-8, HZ, 16, 9);
    const town = rgb(hr.town);
    g.fillStyle = town; for (const r of ROOFS) g.fillRect(r.x, HZ - r.h, r.w, r.h + .01);
    g.fillRect(1.02, -1.5, .46, HZ + 1.51); g.beginPath(); g.ellipse(1.25, -1.5, .25, .3, 0, Math.PI, TAU); g.fill();
    g.fillRect(1.243, -1.86, .014, .07);
    for (const [x, h] of PALMS) { g.save(); g.translate(x, HZ); g.scale(.01, .01); F.palm(g, 0, 0, h * 100, town); g.restore(); }
    const near = rgb(mixc(hr.town, [0, 0, 0], .35));
    g.fillStyle = near; g.fillRect(-2.2, -.32, 1.6, .32);
    for (const [x, h] of [[-1.55, 1.25], [-1.12, 1.05]]) { g.save(); g.translate(x, -.3); g.scale(.01, .01); F.palm(g, 0, 0, h * 100, near); g.restore(); }
    g.globalCompositeOperation = 'lighter'; q = g.createLinearGradient(0, HZ - .35, 0, HZ + .1); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.7, rgb(mixc(hr.sky[2], [0, 0, 0], .72))); q.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = q; g.fillRect(-8, HZ - .35, 16, .45); g.globalCompositeOperation = 'source-over';
    // ----- 3. the house, in its own colours -----
    g.imageSmoothingQuality = 'high';
    g.drawImage(st.set, W0[0], W0[2], W0[1] - W0[0], W0[3] - W0[2]);
    // ----- 4. 'Ali's shadow on the room's wall: his paths scaled about the flame into a quarter-size buffer -----
    st.ewer = st.ewer || (() => { const e = new Path2D(); ewerPath(e); return e; })();
    let AP = null, SK = null;
    if (A.show) { SK = skel(A.lean, A.look); AP = aliParts(SK, A.hN, A.hF, A.lift); }
    const ewerXf = (c) => { if (A.ew > 0 && A.grip) { c.translate(A.grip[0], A.grip[1]); c.rotate(A.tilt); c.translate(-EW_GRIP[0], -EW_GRIP[1]); } else c.translate(EWF[0], EWF[1]); };
    if (AP && lampK > 0) {
      const sq = st.sq, ss = st.sb.width / W, kS = 1.6, m = ss * kk * kS;
      sq.setTransform(1, 0, 0, 1, 0, 0); sq.clearRect(0, 0, st.sb.width, st.sb.height);
      sq.setTransform(m, 0, 0, m, ss * (ax - cx * kk + kk * LAMP[0] * (1 - kS)), ss * (ay - cy * kk + kk * LAMP[1] * (1 - kS)));
      sq.translate(AX, 0); sq.scale(-1, 1); sq.fillStyle = '#000';
      for (const part of [STOOL, AP.farA, AP.body, AP.nearA]) for (const q2 of part) sq.fill(q2);
      sq.fill(AP.turb);
      if (A.ewA > 0) { sq.save(); ewerXf(sq); sq.fill(st.ewer); sq.restore(); }
      toW(); g.save(); g.beginPath(); g.rect(WT, JC, JX1 - WT, -JC); g.rect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]); g.clip('evenodd');
      toS(); g.globalAlpha = .5 * lampK; g.drawImage(st.sb, 0, 0, W, Hc); g.globalAlpha = 1; g.restore();
    }
    // ----- 5. the light: one multiply pass per room (the lamp, or the day through the iwan and the window) -----
    toW();
    const light = (x0, x1, y0, y1, hole, L, sx) => {
      g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); hole(); g.clip('evenodd');
      g.translate(L.at[0], L.at[1]); g.scale(sx, 1);
      const rr = L.r * (L.at === LAMP ? fl : 1), gq = g.createRadialGradient(0, 0, 0, 0, 0, rr);
      gq.addColorStop(0, rgb(L.col)); gq.addColorStop(.22, rgb(mixc(L.col, L.amb, .32))); gq.addColorStop(.55, rgb(mixc(L.col, L.amb, .72))); gq.addColorStop(1, rgb(L.amb));
      g.globalCompositeOperation = 'multiply'; g.fillStyle = gq; g.fillRect(-6, -6, 12, 12); g.restore();
    };
    light(HX0, 0, HC, .08, () => archPath(g, ARCH[0], ARCH[1], .001, ARCH[2]), hr.hall, 1.25);
    light(WT, JX1, JC, .08, () => g.rect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]), hr.room, 1.3);
    g.globalCompositeOperation = 'multiply'; g.fillStyle = rgb(hr.ext); for (const [x, y, w, h] of SECT) g.fillRect(x, y, w, h);
    g.globalCompositeOperation = 'source-over';
    // ----- 6. the lattice high in the wall: light through it from the lamp; in D a panel swings open -----
    const open = smooth(seg(p, .726, .742)) * (p < .865 ? 1 : 0), gh = GY0 - GY1;
    g.save(); g.beginPath(); g.rect(0, GY1, WT, gh); g.clip();
    g.fillStyle = hr.ph === 1 ? 'rgba(150,140,120,.55)' : `rgba(255,190,120,${(.28 * lampK * fl).toFixed(3)})`; g.fillRect(0, GY1, WT, gh);
    g.strokeStyle = '#1e1813'; g.lineWidth = .012;
    for (let i = -8; i < 12; i++) {
      const y0 = GY1 + i * .045;
      if (y0 > GY1 + gh * (1 - .65 * open) + .05) continue;
      g.beginPath(); g.moveTo(0, y0); g.lineTo(WT, y0 + .07); g.stroke(); g.beginPath(); g.moveTo(WT, y0); g.lineTo(0, y0 + .07); g.stroke();
    }
    g.restore();
    if (open > 0) { // the panel, hinged at its top on the hall side, swung out toward him
      g.save(); g.translate(0, GY1 + gh * .35); g.rotate(-open * 1.2); g.fillStyle = '#251c14'; g.fillRect(-.02, 0, .02, gh * .65); g.restore();
    }
    // the lamp's light through the lattice into the hall, in combs (dusk and D)
    if (hr.ph === 2) {
      const s0 = (GY0 - LAMP[1]) / -LAMP[0], s1 = (GY1 - LAMP[1]) / -LAMP[0], n = 7, a = .1 * fl;
      g.save(); g.beginPath(); g.rect(HX0, HC, -HX0, -HC); g.clip(); g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < n; i++) {
        if (i % 2) continue;
        const ya = mix(GY1, GY0, i / n), yb = mix(GY1, GY0, (i + 1) / n), sa = mix(s1, s0, i / n), sb2 = mix(s1, s0, (i + 1) / n);
        const gq = g.createLinearGradient(0, 0, HX0, 0); gq.addColorStop(0, `rgba(255,196,128,${(a * (1 + open)).toFixed(3)})`); gq.addColorStop(1, 'rgba(255,196,128,0)');
        g.fillStyle = gq; g.beginPath(); g.moveTo(0, ya); g.lineTo(0, yb); g.lineTo(HX0, yb + sb2 * HX0); g.lineTo(HX0, ya + sa * HX0); g.closePath(); g.fill();
      }
      g.restore();
    }
    // ----- 7. lights: the day in the iwan and through the window (B), dusk or moon in the iwan, the lamp's flame -----
    g.globalCompositeOperation = 'lighter';
    const ac = [(ARCH[0] + ARCH[1]) / 2, -.75];
    if (hr.ph === 1) {
      F.glow(g, ac[0], ac[1], 1.3, '255,244,214', .28);
      g.fillStyle = 'rgba(255,244,220,.07)'; g.beginPath(); g.moveTo(WIN[0], WIN[3]); g.lineTo(WIN[1], WIN[2]); g.lineTo(WIN[1] - .55, 0); g.lineTo(WIN[0] - .75, 0); g.closePath(); g.fill();
      g.save(); g.translate(WIN[0] - .4, .03); g.scale(1, .12); F.glow(g, 0, 0, .5, '255,240,210', .25); g.restore();
    } else if (hr.ph === 2) F.glow(g, ac[0], ac[1], 1.2, '236,150,98', .2 * (1 - seg(p, .42, .86)) + .04);
    else F.glow(g, ac[0], ac[1], 1, '150,170,210', .08);
    if (lampK > 0) {
      const fx = LAMP[0], fy = LAMP[1] + .045, fh = .075 * fl, fw = .016, tip = fx + Math.sin(T * 3.3) * .006;
      F.glow(g, fx, fy - .04, 1.4 * fl, '255,170,90', .22);
      F.glow(g, fx, fy - .03, .16, '255,220,160', .7);
      g.save(); g.translate(fx, 0); g.scale(1, .12); F.glow(g, 0, 0, 1.3, '255,170,100', .3); g.restore();
      const tear = (w, h, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(fx - w, fy - h * .25); g.bezierCurveTo(fx - w, fy + h * .12, fx + w, fy + h * .12, fx + w, fy - h * .25); g.bezierCurveTo(fx + w * .9, fy - h * .6, tip + w * .2, fy - h * .8, tip, fy - h); g.bezierCurveTo(tip - w * .2, fy - h * .8, fx - w * .9, fy - h * .6, fx - w, fy - h * .25); g.fill(); };
      tear(fw * .9, fh * .35, 'rgba(90,120,255,.35)'); tear(fw, fh, 'rgba(255,150,50,.85)'); tear(fw * .6, fh * .7, 'rgba(255,226,170,.9)'); tear(fw * .3, fh * .4, 'rgba(255,255,240,.9)');
      for (const m of MOTES) { const v = (m.v + T * m.sp) % 1, x = fx + (m.u + Math.sin(T * .3 + m.ph) * .15) * .55, y = fy + .2 - v * .9, a = (1 - Math.hypot(x - fx, y - fy) / .6) * Math.sin(v * Math.PI); if (a > 0) { g.fillStyle = `rgba(255,214,160,${(.45 * a).toFixed(3)})`; g.fillRect(x, y, .006 * m.r, .006 * m.r); } }
    }
    g.globalCompositeOperation = 'source-over';
    // ----- 8. the letters' lines on the room's wall (cut from the captions; art): the first in A and as the count in C,
    // the second in E, its last line in gold -----
    const doneOf = (key) => STROKES.reduce((n, s) => n + (s.key === key && p > s.a + .55 * (s.b - s.a) ? 1 : 0), 0);
    const wall = (lines, y0, pitch, fsW, look) => {
      let fs = fsW * kk; const vis = seg(fs, 7, 10.5); if (vis <= 0) return;
      toS(); g.save(); g.font = `700 ${fs.toFixed(1)}px ${FONT.naskh}`; g.textBaseline = 'middle'; g.direction = enDir();
      if (window.EN?.on) { // English is wider: the longest line and its count kept on the room's wall, right of the middle wall
        const room = w2s(1.17, 0)[0] - w2s(WT + .04, 0)[0], wd = Math.max(...lines.map((l) => g.measureText(enTr(l)).width)) / fs + 3.7;
        if (wd * fs > room) { fs = room / wd; g.font = `700 ${fs.toFixed(1)}px ${FONT.naskh}`; }
      }
      lines.forEach((ln, i) => {
        const o = look(i); if (!o || o.a * vis <= .01 || o.rev < .005) return;
        const s = enTr(ln), [xr, y] = w2s(1.17, y0 + i * pitch), tw = g.measureText(s).width;
        g.save(); g.beginPath(); g.rect(window.EN?.on ? xr - tw - 2 : xr - tw * o.rev - 2, y - fs, tw * o.rev + 4, fs * 2); g.clip(); g.textAlign = 'right'; // English is written from its left end
        if (o.gold) { g.globalCompositeOperation = 'lighter'; F.glow(g, xr - tw / 2, y, tw * .6, '255,186,110', .22 * o.a * vis); g.globalCompositeOperation = 'source-over'; }
        if (o.gold) { g.fillStyle = `rgba(0,0,0,${(.4 * o.a * vis).toFixed(3)})`; g.fillText(s, xr + 1, y + 1.3); }
        g.fillStyle = o.gold ? `rgba(255,214,140,${(o.a * vis).toFixed(3)})` : `rgba(${o.cur ? '74,26,14' : '36,22,12'},${(o.a * vis).toFixed(3)})`;
        g.fillText(s, xr, y); g.restore();
        if (o.n) for (let j = 0; j < o.n; j++) { // the count after the line: ١ ٢ ٣
          const on = j < o.done, x = xr - tw - fs * (.8 + (window.EN?.on ? o.n - 1 - j : j) * .95); // English: 1 2 3 from left to right
          g.save(); g.font = `600 ${(fs * 1.15).toFixed(1)}px ${FONT.ui}`; g.textAlign = 'center';
          if (on) { g.globalCompositeOperation = 'lighter'; F.glow(g, x, y, fs * 1.1, '255,196,110', .3 * vis * o.a); g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(0,0,0,.45)'; g.fillText(enNum(j + 1), x + 1, y + 1.2); }
          g.fillStyle = on ? `rgba(255,222,150,${(.98 * vis * Math.min(1, o.a * 1.6)).toFixed(3)})` : `rgba(36,22,12,${(.25 * vis * o.a).toFixed(3)})`; g.fillText(enNum(j + 1), x, y); g.restore();
        }
      });
      g.restore(); toW();
    };
    if (p < .225) wall(L1, -1.36, .092, .066, (i) => ({ a: .9 * (1 - seg(p, .19, .215)), rev: seg(p, .01 + i * .02, .035 + i * .02) }));
    else if (p >= .405 && p < .865) {
      const keys = ['mouth', 'nose', 'face', 'arms', 'head', 'feet'], cur = A.span ? A.span.li : -1, fade = seg(p, .44, .47) * (1 - .45 * seg(p, .72, .74));
      wall(L1, -1.36, .092, .066, (i) => ({ a: fade * (i === cur ? .95 : .55), rev: 1, cur: i === cur, n: i === 4 ? 0 : 3, done: doneOf(keys[i]) }));
    } else if (p >= .865) {
      wall(L2, -1.34, .105, .056, (i) => ({ a: .92, rev: seg(p, .89 + i * .013, .905 + i * .013), gold: i === 3 && p > .945, n: i < 2 ? 2 : 0, done: i < 2 ? 2 * seg(p, .935, .936) : 0 }));
    }
    // ----- 9. the people: the informers and Harun in the hall; 'Ali, the ewer and basin in the room -----
    const shadowAt = (x, w, a = .35) => { g.fillStyle = `rgba(0,0,0,${a})`; g.beginPath(); g.ellipse(x, .012, w, .022, 0, 0, TAU); g.fill(); };
    if (hr.ph === 1) {
      const col = '#1d1a16', rim = 'rgba(255,236,200,.34)';
      shadowAt(-1.9, .14); shadowAt(-.6, .14);
      F.man(g, -1.9, -.03, .86, 1, { lamp: true, up: .15 + .75 * bell(seg(p, .25, .31)), bow: .1 + .1 * bell(seg(p, .25, .31)), rx: .008 }, col, rim);
      F.man(g, -.6, -.03, .86, -1, { lamp: p > .3, up: .2 + .7 * bell(seg(p, .31, .37)), bow: .22, rx: .008 }, col, rim);
    }
    if (Hn) {
      g.save(); g.beginPath(); g.rect(-9, -9, 9, 18); g.rect(0, GY1, WT, GY0 - GY1); g.clip(); g.translate(Hn.x, Hn.y);
      const fig = Hn.mode === 'sit' ? harunSit(Hn.turn, Hn.nod) : harunStand(Hn);
      if (Hn.mode === 'sit') { g.strokeStyle = 'rgba(255,240,205,.32)'; g.lineWidth = .01; for (const q2 of fig.parts) g.stroke(q2); }
      else { shadowAt(0, .2, .4); }
      const rim = hr.ph === 2 ? `rgba(255,186,110,${(.55 * fl).toFixed(3)})` : null;
      rimmed(g, fig.parts, '#09090b', rim, .012, -.01);
      g.fillStyle = '#2a2620'; g.fill(fig.band);
      g.strokeStyle = 'rgba(196,160,80,.7)'; g.lineWidth = .008; g.beginPath(); g.moveTo(fig.hem[0][0], fig.hem[0][1] - .006); g.lineTo(fig.hem[1][0], fig.hem[1][1] - .006); g.stroke();
      g.restore();
    }
    if (A.show) {
      g.save(); g.translate(AX, 0); g.scale(-1, 1);
      const lit = lampK, rimA = (.6 * lit).toFixed(3), rim = `rgba(255,170,92,${rimA})`;
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(.0, .012, .3, .024, 0, 0, TAU); g.fill();
      // the basin and its water (brought at «فدعا بالماء»)
      if (A.ewA > 0) {
        g.globalAlpha = A.ewA;
        const bx = BXL, by = -.075;
        let gq = g.createLinearGradient(bx - .17, 0, bx + .17, 0); gq.addColorStop(0, '#6e4f22'); gq.addColorStop(.35, '#b88a3e'); gq.addColorStop(1, '#4a3416');
        g.fillStyle = gq; g.beginPath(); g.moveTo(bx - .17, by); g.quadraticCurveTo(bx - .16, -.01, bx - .09, 0); g.lineTo(bx + .09, 0); g.quadraticCurveTo(bx + .16, -.01, bx + .17, by); g.closePath(); g.fill();
        g.fillStyle = '#c99a4c'; g.beginPath(); g.ellipse(bx, by, .17, .028, 0, 0, TAU); g.fill();
        g.save(); g.beginPath(); g.ellipse(bx, by + .004, .148, .021, 0, 0, TAU); g.clip();
        gq = g.createLinearGradient(0, by - .02, 0, by + .025); gq.addColorStop(0, '#1d2226'); gq.addColorStop(1, '#3a4448'); g.fillStyle = gq; g.fillRect(bx - .16, by - .03, .32, .06);
        // ripples from each pour and drip; in E they die away and the water goes still
        let energy = 0;
        g.lineWidth = .004;
        for (const s of STROKES) {
          if (s.key === 'head' || s.key === 'beard') continue;
          for (const f of [.12, .6]) {
            const pk = s.a + f * (s.b - s.a), age = (p - pk) / .03; if (age <= 0 || age >= 1 || p > .865) continue;
            const rr = .015 + .14 * age, al = .5 * (1 - age) ** 1.5; energy = Math.max(energy, 1 - age);
            g.strokeStyle = `rgba(255,214,160,${(al * lit).toFixed(3)})`; g.beginPath(); g.ellipse(bx - .09 + (s.i % 2) * .02, by + .004, rr, rr * .15, 0, 0, TAU); g.stroke();
          }
        }
        const settle = p >= .865 ? 1 - smooth(seg(p, .875, .95)) : 0;
        if (settle > 0) for (let i = 0; i < 3; i++) { const a = (T * .32 + i / 3) % 1, rr = .015 + .13 * a; energy = Math.max(energy, settle * .8); g.strokeStyle = `rgba(255,214,160,${(.32 * (1 - a) * settle).toFixed(3)})`; g.beginPath(); g.ellipse(bx - .05, by + .004, rr, rr * .15, 0, 0, TAU); g.stroke(); }
        // the lamp in the water: broken while it moves, one clear point when it is still; and (E) the letter's pale glimmer
        g.globalCompositeOperation = 'lighter';
        const rx0 = bx - .07, still = 1 - Math.min(1, energy);
        if (still > .02) { F.glow(g, rx0, by + .004, .05, '255,214,150', .8 * still * lit); g.fillStyle = `rgba(255,236,200,${(.9 * still * lit).toFixed(3)})`; g.beginPath(); g.ellipse(rx0, by + .004, .012, .004, 0, 0, TAU); g.fill(); }
        if (energy > 0) for (let j = 0; j < 4; j++) { g.fillStyle = `rgba(255,220,170,${(.45 * energy * lit).toFixed(3)})`; g.fillRect(rx0 - .02 + Math.sin(T * 7 + j * 2) * .02, by - .004 + j * .004, .016 + .01 * Math.sin(T * 5 + j), .002); }
        if (A.letter && p >= .865) { const lk = smooth(seg(p, .94, .97)); g.fillStyle = `rgba(236,222,190,${(.16 * lk).toFixed(3)})`; g.fillRect(bx - .1, by - .002, .1, .012); }
        g.globalCompositeOperation = 'source-over';
        g.restore();
        g.globalAlpha = 1;
      }
      // the far arm, the stool, the body, the ewer, the letter, the near arm
      rimmed(g, AP.farA, '#0c0a08', null);
      rimmed(g, STOOL, '#1a120c', rim, -.01);
      rimmed(g, AP.body, '#120f0c', rim, -.012);
      g.fillStyle = rgb(mixc([40, 38, 34], [150, 138, 118], .55 * lit)); g.fill(AP.turb);
      if (A.ewA > 0) {
        g.save(); g.globalAlpha = A.ewA; ewerXf(g);
        const gq = g.createLinearGradient(-.07, 0, .07, 0); gq.addColorStop(0, '#5a3f1c'); gq.addColorStop(.4, '#b98a3c'); gq.addColorStop(1, '#3e2b12');
        g.fillStyle = gq; g.fill(st.ewer); g.strokeStyle = '#7a5a28'; g.lineWidth = .009; ewerHandle(g);
        g.globalCompositeOperation = 'lighter'; F.glow(g, -.03, -.09, .05, '255,214,150', .35 * lit); g.restore();
      }
      if (A.letter) { const L = A.letter; if (p >= .865) { g.globalCompositeOperation = 'lighter'; F.glow(g, L.c[0], L.c[1], .2, '255,214,150', .3 * smooth(seg(p, .93, .96))); g.globalCompositeOperation = 'source-over'; } sheet(g, L.c[0], L.c[1], L.w, L.h * (1 - .45 * L.fold), L.r, .86 * Math.max(.3, lit), .35 * lit, L.sy); }
      rimmed(g, AP.nearA, '#1f1914', `rgba(255,178,104,${(.75 * lit).toFixed(3)})`, -.01, -.008);
      g.globalCompositeOperation = 'lighter';
      if (A.wet > 0) F.glow(g, AP.hand[0], AP.hand[1], .045, '255,226,180', .5 * A.wet * lit);
      // the stream from the spout, and the drops falling into the basin
      if (A.pour > .02 && A.grip) {
        const tr = tipRel(A.tilt), tip = [A.grip[0] + tr[0], A.grip[1] + tr[1]], tg = A.tgt;
        g.strokeStyle = `rgba(255,232,196,${(.7 * A.pour).toFixed(3)})`; g.lineWidth = .007;
        g.beginPath(); g.moveTo(tip[0], tip[1]); g.quadraticCurveTo(tip[0] + .02, tip[1] + .02, tg[0], tg[1]); g.stroke();
        F.glow(g, tg[0], tg[1], .04, '255,226,180', .5 * A.pour);
      }
      if (A.pour > .02 || A.wet > .3) for (let j = 0; j < 4; j++) {
        const v = (T * 1.6 + j / 4) % 1, x0 = A.tgt ? A.tgt[0] : AP.hand[0], y0 = (A.tgt ? A.tgt[1] : AP.hand[1]) + .02, y = mix(y0, -.07, v * v);
        if (x0 < BXL - .16 || x0 > BXL + .16) continue;
        g.fillStyle = `rgba(255,226,180,${(.6 * (1 - v) * Math.max(A.pour, A.wet * .5)).toFixed(3)})`; g.fillRect(x0 + Math.sin(j * 2.3) * .008, y, .005, .009);
      }
      g.globalCompositeOperation = 'source-over';
      g.restore();
    }
    // ----- 10. words cut from the captions: under the floor of each side, and the cry in the dusk over the roof -----
    toS();
    const ls = Math.max(13, Math.min(19, kk * .085)), yRow = Math.min(w2s(0, .22)[1] + ls * 1.45, oy + H * (wide ? .93 : .885));
    const row = (txt, xw, a, col) => F.label(g, txt, w2s(xw, 0)[0], yRow, ls, a, col);
    row('«وأنا ممتثلٌ أمره»', .9, seg(p, .155, .17) * (1 - seg(p, .205, .22)));
    row('«تخالف الجماعة في الوضوء»', -1.25, seg(p, .262, .28) * (1 - seg(p, .372, .39)));
    row('«فدعا بالماء»', .9, seg(p, .432, .445) * (1 - seg(p, .462, .474)));
    row('«والرشيد ينظر إليه»', -.85, seg(p, .52, .54) * (1 - seg(p, .69, .71)), '235,233,228');
    if (A.span) { // the limb, and its count ١ ٢ ٣ (art for «ثلاثاً»)
      const sp = A.span, a = seg(p, sp.a - .002, sp.a + .004) * (1 - seg(p, sp.b - .002, sp.b + .002)), x = w2s(.9, 0)[0], y = yRow - ls * 1.45;
      F.label(g, `«${sp.lab}»`, x, yRow, ls, a);
      if (sp.n > 1) {
        const dn = doneOf(sp.key), fs = ls * 1.15;
        for (let j = 0; j < sp.n; j++) F.label(g, enNum(j + 1), x + (j - 1) * fs * 1.5 * (enDir() === 'rtl' ? -1 : 1), y + ls * 1.45 + fs * 1.45, fs, a * (j < dn ? 1 : .28), j < dn ? '243,217,143' : '235,233,228', FONT.ui, '600');
      }
      const s = A.stroke, pk = seg(A.k, .5, 1); // the count pops by the hands
      if (s.n > 1 && pk > 0 && pk < 1) { const [hx, hy] = w2s(AX - AP.hand[0], AP.hand[1] - .2); F.label(g, enNum(s.i + 1), hx, hy, Math.max(16, Math.min(30, kk * .13)) * (1 + .15 * pk), bell(pk) * .95, '243,217,143', FONT.ui, '700'); }
    }
    const cs = Math.max(17, Math.min(30, kk * .12)), [kx, ky] = w2s(.82, -1.78);
    F.label(g, '«كذب، يا عليّ بن يقطين»', kx, ky, cs, seg(p, .755, .772) * (1 - seg(p, .845, .86)));
    F.label(g, '«من زعم أنّك من الرافضة»', kx, ky + cs * 1.5, cs * .85, seg(p, .772, .79) * (1 - seg(p, .845, .86)));
    // ----- 11. the cuts between the moments; grain and a vignette -----
    const dk = Math.max(1 - Math.abs(p - .225) / .016, 1 - Math.abs(p - .405) / .016, 1 - Math.abs(p - .865) / .016, 0);
    if (dk > 0 && !reduced) { g.fillStyle = `rgba(6,7,9,${(.94 * smooth(dk)).toFixed(3)})`; g.fillRect(0, 0, W, Hc); }
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.fillStyle = st.pat; g.fillRect(0, 0, W, Hc); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const [vx, vy] = w2s(cx, cy);
    q = g.createRadialGradient(vx, vy, Math.min(W, H) * .3, vx, vy, Math.hypot(W, H) * .78);
    q.addColorStop(0, 'rgba(4,4,6,0)'); q.addColorStop(1, 'rgba(4,4,6,.55)'); g.fillStyle = q; g.fillRect(0, 0, W, Hc);
  },
};
})();
