(() => {
// صُرَر موسى. (a) al-Irshad 2:231–232, al-Mufid's own words, chainless (the chip says so on screen): he «يفتقد فقراء
// المدينة في الليل فيحمل إليهم فيه العين والورق والأدقّة والتمور، فيوصل إليهم ذلك، ولا يعلمون من أيّ جهةٍ هو». A moonlit
// lane seen down its length: he comes out of the far arch with a cloth bundle held to his chest and walks toward us,
// leaving one thing at each of four doors (a purse of gold, a purse of silver, a sack of flour, a basket of dates; every
// purse is closed cloth), his bundle smaller at each, and turns off into a cross lane. Only then do the doors open, one
// after another: lamplight, someone steps out with a lamp, finds what was left, and looks up and down an empty lane.
// (b) al-Irshad 2:232, al-Bakri by Ibn Akhi Tahir's chain (weak; the chip says so): by day at his estate in Naqama.
// al-Bakri rides up and gets down; he comes out of the house with his servant, who carries the منشف with the قديد
// مجزّع; they sit and eat; he asks, al-Bakri tells; he goes in, is back almost at once with a closed purse, sends the
// servant off («اذهب»), gives the purse sitting, then rises and turns away into the house; al-Bakri mounts and rides
// back toward Medina as the day goes gold. (c) the pull, al-Irshad 2:234: «وكانت صرار أبي الحسن موسى مثلاً».
// al-Kazim only by Holy.draw (who 'kazim'); everyone else a faceless silhouette from the S.sath.F kit. Everything follows
// from p; t only flickers the lamps, sways his cloak, twinkles the water.
//   -.05–.03 the empty lane under the moon; he comes out of the far arch      .03–.245 four doors: walk, set down, walk on
//   .245–.29 he turns off into the cross lane on the left and is gone          .29–.455 the doors open one by one (each .085)
//   .465–.49 a dip to dark; day at Naqama        .49–.575 al-Bakri rides in, gets down        .575–.62 he and the servant
//   come out; the cloth is spread; they sit       .62–.69 they eat («قديدٌ مجزّع»)       .71–.785 he goes in and comes
//   back with the purse      .785–.815 «اذهب»: the servant goes      .815–.84 the purse passes («ثلاثمائة دينار»)
//   .84–.865 he rises and goes into the house      .855–.88 al-Bakri mounts      .88–1 he rides off toward Medina; gold light
// Invented: the moon, the lane, its houses, arch, beams and windows, the cross lane he turns into, the four doors and the
// order of the goods, the bundle he carries, the people who come out and their lamps; the estate's house, door and
// palm-frond shade, the mat, the palms, the far hills and the town on the horizon, the track, the channel, the colours
// of al-Bakri's mount, the servant taking the cloth away, where everyone sits, the hours of the day.
const R = rng(232);
const EYE = 1.55, HW = 1.6, ZE = 34, ZN = .6, GAP = [5.8, 8]; // eye height, half the lane's width, its far end, metres
const STARS = Array.from({ length: 170 }, () => [R(), R() ** 1.7, .4 + R() * .9, .18 + R() * .55, .5 + R(), R() * TAU]);
// the houses along each side, from near to far (the left side breaks for the cross lane)
const SIDES = { '-1': [ZN, GAP[0], GAP[1], 11.2, 16.2, 21.4, 27.2, 31, ZE], '1': [ZN, 4.4, 6.9, 11.9, 16, 21.1, 25.6, 30.2, ZE] };
const HOUSES = [];
for (const s of [-1, 1]) {
  const b = SIDES[s];
  for (let i = 0; i < b.length - 1; i++) {
    if (s < 0 && b[i] === GAP[0]) continue;
    HOUSES.push({ s, z0: b[i], z1: b[i + 1], top: 3.6 + R() * 1.7, tone: R(), win: R(), crown: R() > .5 });
  }
}
const BLOTS = Array.from({ length: 900 }, () => ({ s: R() < .5 ? -1 : 1, z: 1.6 + R() * 32, y: R() * 5, w: .12 + R() * .5, h: .05 + R() * .28, d: R() - .5 }));
const STONES = Array.from({ length: 260 }, () => ({ x: (R() - .5) * 2 * HW * .95, z: 1.2 + R() ** 1.5 * 32, w: .02 + R() * .06, d: R() }));
const FARPALM = Array.from({ length: 5 }, (_, i) => ({ x: (i - 2) * 2.6 + (R() - .5) * 1.5, h: 8 + R() * 5, z: 50 + R() * 16 }));
// the four doors (s -1 left, +1 right), and what is left at each: the words are cut from the caption
const DOORS = [
  { s: -1, z: 24.2, word: 'العين' },
  { s: 1, z: 18.6, word: 'الورق' },
  { s: -1, z: 13.7, word: 'الأدقّة' },
  { s: 1, z: 9.4, word: 'التمور' },
];
const PLACE = [[.075, .095], [.125, .145], [.175, .195], [.222, .242]]; // he stands at each door and sets it down
const OPEN = DOORS.map((_, i) => .29 + i * .026);                         // each door opens after he has gone
// his walk down the lane: [p, X, z]
const PATH = [[-.1, 0, 33.4], [.03, 0, 33.4], [.075, -1, 24.6], [.095, -1, 24.6], [.125, 1, 19], [.145, 1, 19], [.175, -1, 14.1],
  [.195, -1, 14.1], [.222, 1, 9.8], [.242, 1, 9.8], [.265, -.6, 6.9], [.292, -3.2, 6.9]];
// the day at Naqama
const GROVE = Array.from({ length: 34 }, (_, i) => ({ u: (i + R() * .8) / 34, h: .55 + R() * .55, row: R() }));
const TOWN = Array.from({ length: 14 }, () => ({ u: R(), w: .4 + R() * .9, h: .2 + R() * .8, palm: R() > .6 }));
const MEAT = Array.from({ length: 11 }, () => ({ u: (R() - .5) * .8, v: (R() - .5) * .6, a: (R() - .5) * 1.6, l: .7 + R() * .5, fat: R() }));

const bell = (k) => Math.sin(c01(k) * Math.PI);

// ---------- the things that are left: closed cloth only, nothing inside is shown ----------
// kind 0 a purse of gold (ochre cloth, gold cord), 1 a purse of silver (grey cloth, pale cord), 2 a sack of flour,
// 3 a basket of dates. (x, y) the ground point, m px per metre, lit 0 moonlight .. 1 lamplight
function goods(g, kind, x, y, m, lit, dim = .5) {
  const tint = (c) => `rgb(${c.map((v, i) => Math.round(mix(mix(v, [24, 28, 42][i], dim), Math.min(255, v * 1.12 + 18), lit))).join(',')})`;
  g.save(); g.translate(x, y); g.scale(m, m);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 0, kind === 3 ? .3 : .2, .035, 0, 0, TAU); g.fill();
  if (kind < 2) {
    const w = kind ? .17 : .15, hh = kind ? .3 : .27, cl = kind ? [116, 122, 134] : [142, 104, 44], cord = kind ? [222, 228, 236] : [236, 192, 96];
    g.fillStyle = tint(cl); g.beginPath();
    g.moveTo(-w * .32, -hh * .78); g.bezierCurveTo(-w * 1.3, -hh * .55, -w * 1.25, 0, 0, 0); g.bezierCurveTo(w * 1.25, 0, w * 1.3, -hh * .55, w * .32, -hh * .78); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(-w * .3, -hh * .78); g.lineTo(-w * .6, -hh * 1.02); g.lineTo(-w * .1, -hh * .92); g.lineTo(w * .15, -hh * 1.04); g.lineTo(w * .55, -hh * .98); g.lineTo(w * .3, -hh * .78); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = .012; g.beginPath(); g.moveTo(-w * .5, -hh * .55); g.quadraticCurveTo(-w * .2, -hh * .3, -w * .3, -hh * .06); g.moveTo(w * .4, -hh * .5); g.quadraticCurveTo(w * .25, -hh * .25, w * .45, -hh * .1); g.stroke();
    g.strokeStyle = tint(cord); g.lineWidth = .026; g.beginPath(); g.moveTo(-w * .36, -hh * .8); g.lineTo(w * .36, -hh * .8); g.moveTo(w * .1, -hh * .8); g.quadraticCurveTo(w * .5, -hh * .7, w * .42, -hh * .52); g.stroke();
  } else if (kind === 2) {
    g.fillStyle = `rgba(236,232,222,${(.25 + .3 * lit).toFixed(3)})`; g.beginPath(); g.ellipse(.12, -.01, .2, .045, 0, 0, TAU); g.fill(); // a little flour spilt
    g.fillStyle = tint([206, 198, 176]); g.beginPath();
    g.moveTo(-.18, 0); g.quadraticCurveTo(-.26, -.32, -.12, -.5); g.lineTo(-.16, -.6); g.lineTo(-.04, -.55); g.lineTo(.03, -.63); g.lineTo(.1, -.54); g.lineTo(.17, -.6); g.lineTo(.13, -.5); g.quadraticCurveTo(.27, -.3, .19, 0); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = .014; g.beginPath(); g.moveTo(-.1, -.44); g.quadraticCurveTo(-.02, -.3, -.08, -.05); g.moveTo(.08, -.42); g.quadraticCurveTo(.15, -.25, .1, -.04); g.stroke();
    g.strokeStyle = tint([120, 92, 60]); g.lineWidth = .03; g.beginPath(); g.moveTo(-.13, -.5); g.lineTo(.13, -.5); g.stroke();
  } else {
    g.fillStyle = tint([62, 26, 18]); // the dates, heaped
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI, rr = .19 * (.55 + .45 * ((i * 7) % 5) / 4); g.beginPath(); g.ellipse(Math.cos(a) * .2 * (i % 2 ? .6 : 1), -.24 - Math.sin(a) * .08 * (i % 3 ? 1 : .5), .05, .032, a, 0, TAU); g.fill(); }
    g.beginPath(); g.ellipse(0, -.25, .22, .07, 0, Math.PI, TAU); g.fill();
    g.fillStyle = tint([132, 98, 52]); g.beginPath(); g.moveTo(-.26, -.25); g.lineTo(.26, -.25); g.lineTo(.2, 0); g.lineTo(-.2, 0); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(40,24,10,.45)'; g.lineWidth = .012; g.beginPath();
    for (let i = 1; i < 4; i++) { const yy = -.25 + i * .0625, k = i / 4; g.moveTo(-.26 + .06 * k, yy); g.lineTo(.26 - .06 * k, yy); }
    for (let i = -4; i <= 4; i++) { g.moveTo(i * .06, -.25); g.lineTo(i * .047, 0); }
    g.stroke();
    g.fillStyle = 'rgba(255,220,170,.35)'; g.beginPath(); g.ellipse(-.06, -.28, .04, .012, -.2, 0, TAU); g.fill();
  }
  g.restore();
}
// the cloth bundle he carries to his chest; k 1 full .. 0 empty
function bundle(g, x, y, h, k) {
  if (k <= .02) return;
  const w = h * .15 * (.45 + .55 * k), hh = h * .12 * (.5 + .5 * k);
  g.fillStyle = 'rgb(86,70,52)'; g.beginPath(); g.ellipse(x, y, w, hh, 0, 0, TAU); g.fill();
  g.beginPath(); g.moveTo(x - w * .25, y - hh * .8); g.lineTo(x - w * .5, y - hh * 1.35); g.lineTo(x, y - hh * 1.1); g.lineTo(x + w * .45, y - hh * 1.4); g.lineTo(x + w * .3, y - hh * .8); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = Math.max(.6, h * .006); g.beginPath(); g.moveTo(x - w * .7, y - hh * .2); g.quadraticCurveTo(x, y + hh * .5, x + w * .6, y - hh * .3); g.stroke();
  g.strokeStyle = 'rgba(190,200,220,.35)'; g.beginPath(); g.ellipse(x, y, w, hh, 0, Math.PI * 1.1, Math.PI * 1.6); g.stroke();
}

// a date palm with a ringed trunk and fronds of fine leaflets (the kit's palm is a plain mark; these stand close)
function palm2(g, x, y, s, col, lit, seed = 0) {
  const r = rng(77 + Math.round(seed * 1000)), lean = (r() - .5) * .16, tx = x + lean * s, ty = y - s, b0 = Math.max(1, s * .028), b1 = Math.max(.7, s * .018);
  g.fillStyle = col; g.beginPath(); g.moveTo(x - b0, y); g.quadraticCurveTo(x + lean * s * .3 - b0, y - s * .5, tx - b1, ty); g.lineTo(tx + b1, ty); g.quadraticCurveTo(x + lean * s * .3 + b0, y - s * .5, x + b0, y); g.fill();
  if (lit) { g.strokeStyle = lit; g.lineWidth = Math.max(.6, b1 * .6); g.beginPath(); g.moveTo(x - b0 * .8, y); g.quadraticCurveTo(x + lean * s * .3 - b0 * .8, y - s * .5, tx - b1 * .8, ty); g.stroke(); }
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = Math.max(.5, s * .006); g.beginPath();
  for (let k = .06; k < .96; k += .05) { const yy = y - s * k, xx = mix(x, tx, k) + lean * s * .3 * Math.sin(k * Math.PI) * .5, w = mix(b0, b1, k); g.moveTo(xx - w, yy); g.lineTo(xx + w, yy - s * .008); }
  g.stroke();
  const N = 12;
  for (let i = 0; i < N; i++) {
    const a = mix(-Math.PI * .97, -Math.PI * .03, (i + r() * .5) / N), l = s * (.34 + r() * .14), droop = .5 + r() * .35;
    const ex = tx + Math.cos(a) * l, ey = ty + Math.sin(a) * l * .55 + l * droop * (1 - Math.abs(Math.sin(a)) * .55), cx = tx + Math.cos(a) * l * .5, cy = ty + Math.sin(a) * l * .55 - l * .12;
    g.strokeStyle = lit && Math.cos(a) < 0 ? lit : col; g.lineWidth = Math.max(.6, s * .008);
    g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(cx, cy, ex, ey);
    for (let k = .15; k < .98; k += .07) { // the leaflets, both sides, hanging
      const m = 1 - k, px = m * m * tx + 2 * m * k * cx + k * k * ex, pyy = m * m * ty + 2 * m * k * cy + k * k * ey, ll = s * .085 * (1 - k * .7);
      g.moveTo(px, pyy); g.lineTo(px + Math.cos(a + .9) * ll * .5, pyy + ll); g.moveTo(px, pyy); g.lineTo(px + Math.cos(a - .9) * ll * .5, pyy + ll * .8);
    }
    g.stroke();
  }
}
// ---------- the lane: walls, floor, arch, doors and sky, painted once per size ----------
function laneGeo(W, H, wide) {
  const vx = wide ? W * .33 : W * .5, vy = wide ? H * .45 : H * .63;
  return { vx, vy, f: (H - vy) * 2.8 / EYE, M: Math.min(W, H) };
}
function paintLane(g, W, H, A, F) {
  const { vx, vy, f, M } = A, P = (X, Y, z) => [vx + X * f / z, vy + (EYE - Y) * f / z];
  const path = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  const wq = (s, z0, z1, y0, y1) => path([P(s * HW, y0, z0), P(s * HW, y0, z1), P(s * HW, y1, z1), P(s * HW, y1, z0)]);
  const fog = [52, 60, 80], fogK = (z) => .85 * smooth(c01((z - 2) / (ZE - 4)));
  const { mixc, rgb, glow, palm } = F;
  // the sky
  let q = g.createLinearGradient(0, 0, 0, vy);
  q.addColorStop(0, '#03050c'); q.addColorStop(.55, '#0a101e'); q.addColorStop(1, '#1e283c');
  g.fillStyle = q; g.fillRect(0, 0, W, H);
  for (const [x, y, r, a] of STARS) { g.fillStyle = `rgba(222,228,240,${a.toFixed(3)})`; g.fillRect(x * W, y * vy * .95, r, r); }
  // the moon over the right-hand roofs: its light falls on the left wall and the left of the floor
  const mx = vx + M * .07, my = vy * .2, mr = Math.max(9, M * .026);
  g.globalCompositeOperation = 'lighter'; glow(g, mx, my, mr * 11, '150,168,204', .3); glow(g, mx, my, mr * 3.2, '214,222,238', .4); g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#eceee9'; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.fill();
  g.fillStyle = 'rgba(150,158,176,.28)'; [[-.3, -.2, .35], [.25, .1, .28], [-.05, .38, .2]].forEach(([u, v, r]) => { g.beginPath(); g.arc(mx + u * mr, my + v * mr, r * mr, 0, TAU); g.fill(); });
  // beyond the end of the lane: far palms in the moon haze
  g.globalCompositeOperation = 'lighter'; glow(g, vx, vy - f * .05, f * .2, '90,104,140', .25); g.globalCompositeOperation = 'source-over';
  for (const fp of FARPALM) { const [x, y] = P(fp.x, 0, fp.z); palm2(g, x, y, fp.h * f / fp.z, 'rgb(46,52,70)', null, fp.h); }
  // the end wall across the lane, with the arch he comes out of
  const ET = 5.2;
  path([P(-HW * 1.6, 0, ZE), P(HW * 1.6, 0, ZE), P(HW * 1.6, ET, ZE), P(-HW * 1.6, ET, ZE)]);
  g.fillStyle = rgb(mixc([86, 86, 96], fog, .7)); g.fill();
  const [ax, ay] = P(0, 0, ZE), am = f / ZE;
  g.beginPath(); g.moveTo(ax - .72 * am, ay); g.lineTo(ax - .72 * am, ay - 2.2 * am); g.arc(ax, ay - 2.2 * am, .72 * am, Math.PI, TAU); g.lineTo(ax + .72 * am, ay); g.closePath();
  q = g.createLinearGradient(0, ay - 2.9 * am, 0, ay); q.addColorStop(0, '#05060a'); q.addColorStop(.75, '#0d1018'); q.addColorStop(1, '#262c3a');
  g.fillStyle = q; g.fill();
  g.strokeStyle = 'rgba(150,160,182,.35)'; g.lineWidth = Math.max(1, am * .08); g.beginPath(); g.arc(ax, ay - 2.2 * am, .78 * am, Math.PI * 1.05, Math.PI * 1.6); g.stroke();
  // the floor: packed earth; the right-hand houses throw their shadow over its right part
  path([P(-HW, 0, ZN), P(HW, 0, ZN), P(HW, 0, ZE), P(-HW, 0, ZE)]);
  q = g.createLinearGradient(0, P(0, 0, ZE)[1], 0, H); q.addColorStop(0, rgb(mixc([88, 86, 92], fog, .8))); q.addColorStop(.35, 'rgb(90,88,92)'); q.addColorStop(1, 'rgb(62,58,58)');
  g.fillStyle = q; g.fill();
  path([P(-.3, 0, ZN), P(HW, 0, ZN), P(HW, 0, ZE), P(-.3, 0, ZE)]); g.fillStyle = 'rgba(6,8,16,.62)'; g.fill();
  g.globalCompositeOperation = 'lighter'; g.save(); g.translate(vx, P(0, 0, ZE)[1]); g.scale(3.2, 1); glow(g, 0, 0, f * .07, '120,134,170', .22); g.restore(); g.globalCompositeOperation = 'source-over'; // mist down the lane
  for (const st of STONES) {
    const [x, y] = P(st.x, 0, st.z), m = f / st.z, lit = st.x < -.3;
    g.fillStyle = lit ? (st.d > .5 ? 'rgba(170,170,176,.22)' : 'rgba(30,30,36,.3)') : 'rgba(0,0,0,.22)';
    g.beginPath(); g.ellipse(x, y, st.w * m, st.w * m * .35, 0, 0, TAU); g.fill();
  }
  // the cross lane's mouth on the left: its dark floor and the lit corner beyond it
  path([P(-HW, 0, GAP[0]), P(-7, 0, GAP[0]), P(-7, 0, GAP[1]), P(-HW, 0, GAP[1])]); g.fillStyle = 'rgb(18,19,26)'; g.fill();
  const hb = HOUSES.find((h) => h.s < 0 && h.z0 === GAP[1]);
  path([P(-HW, 0, GAP[1]), P(-7, 0, GAP[1]), P(-7, hb.top, GAP[1]), P(-HW, hb.top, GAP[1])]);
  q = g.createLinearGradient(P(-HW, 0, GAP[1])[0], 0, P(-7, 0, GAP[1])[0], 0); q.addColorStop(0, 'rgb(70,72,84)'); q.addColorStop(1, 'rgb(22,24,32)');
  g.fillStyle = q; g.fill();
  // the walls, house by house
  const byS = (s) => HOUSES.filter((h) => h.s === s).sort((a, b) => a.z0 - b.z0);
  for (const s of [-1, 1]) {
    const hs = byS(s), base = s < 0 ? [98, 94, 96] : [36, 38, 50];
    hs.forEach((h, i) => {
      const c0 = mixc(mixc(base, [base[0] * .84, base[1] * .8, base[2] * .76].map(Math.round), h.tone), fog, fogK(h.z0)), c1 = mixc(c0, fog, fogK(h.z1) - fogK(h.z0));
      wq(s, h.z0, h.z1, 0, h.top);
      q = g.createLinearGradient(P(s * HW, 0, h.z0)[0], 0, P(s * HW, 0, h.z1)[0], 0); q.addColorStop(0, rgb(c0)); q.addColorStop(1, rgb(c1));
      g.fillStyle = q; g.fill();
      g.save(); g.clip();
      const zm = Math.max(1.6, (h.z0 + h.z1) / 2), [, ty] = P(s * HW, h.top, zm), [, by] = P(s * HW, 0, zm);
      q = g.createLinearGradient(0, ty, 0, by); q.addColorStop(0, s < 0 ? 'rgba(210,216,232,.1)' : 'rgba(120,130,160,.05)'); q.addColorStop(.6, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.2)');
      g.fillStyle = q; g.fillRect(0, 0, W, H);
      for (const b of BLOTS) {
        if (b.s !== s || b.z < h.z0 || b.z > h.z1 || b.y > h.top) continue;
        const [x, y] = P(s * HW, b.y, b.z), m = f / b.z; if (b.h * m > M * .045) continue;
        const rx = Math.max(.5, b.w * HW * m / b.z), ry = b.h * m * 1.4; // a soft stain or a paler patch in the plaster
        if (ry < 5) continue;
        g.save(); g.translate(x, y); g.scale(rx / ry, 1); glow(g, 0, 0, ry, b.d > 0 ? '214,208,198' : '0,0,0', (b.d > 0 ? .05 : .16) * (1 - fogK(b.z))); g.restore();
      }
      wq(s, h.z0, h.z1, 0, .5); g.fillStyle = 'rgba(0,0,0,.22)'; g.fill(); // the damp foot of the wall
      wq(s, h.z0, h.z1, h.top - .16, h.top); g.fillStyle = s < 0 ? 'rgba(220,226,236,.12)' : 'rgba(0,0,0,.2)'; g.fill(); // the coping
      for (let z = h.z0 + .35; z < h.z1 - .2; z += .62) { // the roof beams' ends, and a stain run down from each
        wq(s, z + .02, z + .1, h.top - 1.5 - (z * 7 % 1) * .8, h.top - .62); g.fillStyle = `rgba(0,0,0,${(.07 * (1 - fogK(z))).toFixed(3)})`; g.fill();
        wq(s, z, z + .13, h.top - .62, h.top - .48); g.fillStyle = 'rgba(28,20,14,.75)'; g.fill();
      }
      if (h.win > .3 && h.z1 - h.z0 > 3.4) { // a small high window with a wooden grille
        const zc = (h.z0 + h.z1) / 2 + (h.win - .6) * 1.2;
        wq(s, zc - .3, zc + .3, 2.45, 3.05); g.fillStyle = 'rgb(10,10,14)'; g.fill();
        g.strokeStyle = 'rgba(70,56,40,.8)'; g.lineWidth = Math.max(.5, f / zc * .04); g.beginPath();
        for (let k = 1; k < 4; k++) { const [x0, y0] = P(s * HW, 2.45, zc - .3 + k * .15), [, y1] = P(s * HW, 3.05, zc - .3 + k * .15); g.moveTo(x0, y0); g.lineTo(x0, y1); }
        g.stroke();
      }
      g.restore();
      if (h.crown) { const [x, y] = P(s * (HW + 2.5), h.top, (h.z0 + h.z1) / 2); palm2(g, x, y + 2, 3.4 * f / ((h.z0 + h.z1) / 2), rgb(mixc([18, 20, 26], fog, fogK(h.z1) * .7)), null, h.z0); }
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(...P(s * HW, 0, h.z0)); g.lineTo(...P(s * HW, h.top, h.z0)); g.stroke(); // the seam between houses
    });
  }
  // the doors, shut (their frames, leaves and threshold stones)
  for (const D of DOORS) {
    const { s, z } = D, m = f / z, lit = s < 0;
    path([P(s * HW, 0, z - .52), P(s * (HW - .24), 0, z - .52), P(s * (HW - .24), 0, z + .52), P(s * HW, 0, z + .52)]); g.fillStyle = lit ? 'rgba(170,170,176,.5)' : 'rgba(70,72,84,.5)'; g.fill();
    wq(s, z - .7, z + .7, 2.1, 2.32); g.fillStyle = 'rgb(34,26,18)'; g.fill();
    wq(s, z - .56, z + .56, 0, 2.12); g.fillStyle = 'rgb(20,16,12)'; g.fill();
    wq(s, z - .48, z + .48, 0, 2.04); g.fillStyle = lit ? 'rgb(78,60,42)' : 'rgb(34,28,24)'; g.fill();
    g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = Math.max(.5, m * .02); g.beginPath();
    for (let k = 1; k < 5; k++) { const zz = z - .48 + k * .192; g.moveTo(...P(s * HW, 0, zz)); g.lineTo(...P(s * HW, 2.04, zz)); }
    g.stroke();
    g.fillStyle = lit ? 'rgba(200,190,170,.5)' : 'rgba(120,120,130,.35)';
    for (const yy of [.55, 1.5]) for (let k = 0; k < 4; k++) { const [x, y] = P(s * HW, yy, z - .36 + k * .24); g.beginPath(); g.arc(x, y, Math.max(.6, m * .018), 0, TAU); g.fill(); }
  }
}

// ---------- a rider for al-Bakri: his mount (the kit's beast) and a cloaked man astride, faceless ----------
function rider(g, F, x, y, s, dir, T, walk, col, mount, ra = 1) {
  F.beast(g, x, y, s, mount, dir, T, walk);
  if (ra <= 0) return;
  g.save(); g.globalAlpha *= ra;
  const bx = x - s * .06 * dir, sy = y - s * .84;
  g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  g.lineWidth = s * .08; g.beginPath(); g.moveTo(bx, sy - s * .02); g.quadraticCurveTo(bx + s * .1 * dir, sy + s * .18, bx + s * .05 * dir, sy + s * .36); g.stroke();
  g.beginPath(); g.moveTo(bx - s * .17, sy + s * .04); g.quadraticCurveTo(bx - s * .19, sy - s * .34, bx - s * .07, sy - s * .52); g.lineTo(bx + s * .07, sy - s * .52); g.quadraticCurveTo(bx + s * .18, sy - s * .32, bx + s * .16, sy + s * .04); g.closePath(); g.fill();
  g.beginPath(); g.arc(bx, sy - s * .63, s * .09, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(bx - s * .02 * dir, sy - s * .67, s * .11, s * .06, 0, 0, TAU); g.fill();
  g.restore();
}

S.surra = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const F = S.sath && S.sath.F; if (!F) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the picture keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t, M = Math.min(W, H);
    if (p < .475) night(g, F, p, T, W, H, oy, wide, d, st); else day(g, F, p, T, W, H, oy, wide, M, d, st);
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    // the cut from night to day: a short dip
    const dk = Math.max(0, 1 - Math.abs(p - .475) / .022);
    if (dk > 0 && !reduced) { g.fillStyle = `rgba(4,5,8,${smooth(dk).toFixed(3)})`; g.fillRect(0, 0, W, Hc); }
  },
};

// ---------- (a) the night lane ----------
function night(g, F, p, T, W, H, oy, wide, d, st) {
  const A = laneGeo(W, H, wide), { vx, vy, f, M } = A, key = `${W}x${H}x${d}`;
  if (st.key !== key) {
    st.key = key; st.lane = F.mk(Math.round(W * d), Math.round(H * d));
    const c = st.lane.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; paintLane(c, W, H, A, F);
  }
  g.fillStyle = '#03050c'; g.fillRect(0, 0, W, oy + 2);
  g.translate(0, oy);
  const zoom = 1 + .05 * smooth(seg(p, 0, .46));
  g.translate(vx, vy); g.scale(zoom, zoom); g.translate(-vx, -vy);
  g.drawImage(st.lane, 0, 0, W, H);
  const P = (X, Y, z) => [vx + X * f / z, vy + (EYE - Y) * f / z];
  const path = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  const { glow, man, label } = F;
  // where he is: along the path, standing at each door to set something down
  let i = 0; while (i < PATH.length - 2 && p > PATH[i + 1][0]) i++;
  const [p0, X0, z0] = PATH[i], [p1, X1, z1] = PATH[i + 1], k = ease.io(seg(p, p0, p1));
  const hX = mix(X0, X1, k), hz = mix(z0, z1, k), moving = (X0 !== X1 || z0 !== z1) && k > 0 && k < 1;
  const placed = PLACE.map(([a, b]) => c01((p - mix(a, b, .55)) / .004));
  const nPlaced = placed.reduce((s, v) => s + (v >= 1 ? 1 : 0), 0);
  // the doors: shut until he has gone, then each opens after the one before
  const lamp = (j) => .9 + .1 * Math.sin(T * 7.3 + j * 2.1) * Math.sin(T * 3.1 + j);
  const items = [];
  DOORS.forEach((D, j) => {
    const Fq = seg(p, OPEN[j], OPEN[j] + .085), open = ease.out(seg(Fq, 0, .22)), { s, z } = D, m = f / z;
    if (open > 0) {
      const li = open * lamp(j);
      // the doorway full of lamplight, the leaf swung in on its far hinge
      path([P(s * HW, 0, z - .48), P(s * HW, 0, z + .48), P(s * HW, 2.04, z + .48), P(s * HW, 2.04, z - .48)]);
      const [cx, cy] = P(s * HW, 1, z);
      let q = g.createRadialGradient(cx, cy, 0, cx, cy, m * 1.3); q.addColorStop(0, `rgba(255,206,130,${(.95 * li).toFixed(3)})`); q.addColorStop(1, `rgba(150,80,30,${(.85 * li).toFixed(3)})`);
      g.fillStyle = 'rgb(20,14,10)'; g.fill(); g.fillStyle = q; g.fill();
      const a = open * 1.25, ex = s * (HW + .96 * Math.sin(a)), ez = z + .48 - .96 * Math.cos(a);
      g.save(); path([P(s * HW, 0, z - .48), P(s * HW, 0, z + .48), P(s * HW, 2.04, z + .48), P(s * HW, 2.04, z - .48)]); g.clip(); // the leaf is inside: seen only through the doorway
      path([P(s * HW, 0, z + .48), P(ex, 0, ez), P(ex, 2.04, ez), P(s * HW, 2.04, z + .48)]); g.fillStyle = 'rgb(40,28,18)'; g.fill(); g.restore();
      // the light thrown across the lane and onto the far wall
      g.globalCompositeOperation = 'lighter';
      path([P(s * HW, 0, z - .48), P(s * HW, 0, z + .48), P(-s * HW, 0, z + 1.5), P(-s * HW, 0, z - 1.1)]);
      const [fx, fy] = P(s * HW, 0, z);
      q = g.createRadialGradient(fx, fy, 0, fx, fy, m * 3.4); q.addColorStop(0, `rgba(255,170,90,${(.5 * li).toFixed(3)})`); q.addColorStop(1, 'rgba(255,170,90,0)');
      g.fillStyle = q; g.fill();
      const [ox, oy2] = P(-s * HW, 1.1, z + .2);
      glow(g, ox, oy2, m * 1.6, '255,170,90', .22 * li);
      glow(g, cx, cy, m * 1.4, '255,196,120', .35 * li);
      g.globalCompositeOperation = 'source-over';
    }
    items.push({ z: z - .05, j, D, Fq, open });
  });
  // draw far to near: what was left, the people who come out, and him
  const actors = items.map((o) => ({ z: o.z, draw: () => {
    const { D, j, Fq, open } = o, { s, z } = D, m = f / z;
    const taken = Fq >= .5, [gx, gy] = P(s * 1.32, 0, z - .3);
    if (placed[j] > 0 && !taken) {
      goods(g, j, gx, gy, m * 1.25, open * lamp(j));
      const [wx, wy] = P(s * HW, 2.5, z);
      label(g, D.word, wx, wy, Math.max(12, Math.min(18, M * .028)), placed[j] * (1 - seg(Fq, .38, .48)));
    }
    if (Fq <= .12) return;
    // he or she who comes out: from the doorway to the threshold, bends to it, lifts it, holds up the lamp and looks
    const out = ease.io(seg(Fq, .12, .4)), step = ease.io(seg(Fq, .55, .72));
    const X = s * mix(HW + .25, 1.25, out) - s * .45 * step, ph = Fq > .72 ? (Fq < .86 ? 1 : -1) : -1;
    const [x, y] = P(X, 0, z - .3 * out), hh = (j === 2 ? 1.55 : 1.66) * f / (z - .3 * out);
    const bow = bell(seg(Fq, .38, .6)) * .75, up = .25 + .6 * seg(Fq, .6, .7);
    g.globalAlpha = seg(Fq, .12, .26);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(x, y, hh * .14, hh * .03, 0, 0, TAU); g.fill();
    const lp = man(g, x, y, hh, -s * ph, { lamp: true, up, bow, rx: -.02 }, 'rgb(12,11,12)', `rgba(255,190,110,${(.5 * open).toFixed(3)})`);
    if (taken) { const kk = Math.min(1, (Fq - .5) * 8); goods(g, j, x - s * ph * hh * .05, y - hh * .32, m * .9 * (1 - .3 * kk), .8, .3); }
    if (lp) {
      const li = lamp(j + 3) * seg(Fq, .2, .3);
      g.globalCompositeOperation = 'lighter';
      glow(g, lp[0], lp[1], hh * .55, '255,180,100', .45 * li); glow(g, lp[0], lp[1], hh * .1, '255,236,190', .8 * li);
      glow(g, x, y, hh * .5, '255,170,90', .14 * li);
      g.globalCompositeOperation = 'source-over';
      g.fillStyle = 'rgb(60,40,24)'; g.beginPath(); g.ellipse(lp[0], lp[1] + hh * .02, hh * .035, hh * .014, 0, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
  } }));
  // he: the bundle in his arms, one sleeve down to the ground at each door; gone into the cross lane at the end
  actors.push({ z: hz, draw: () => {
    const [x, y] = P(hX, 0, hz), hh = 1.78 * f / hz, alpha = seg(p, -.02, .03) * (1 - seg(hX, -1.9, -2.9));
    if (alpha <= 0) return;
    const at = PLACE.findIndex(([a, b]) => p > a && p < b), reach = at >= 0 ? bell(seg(p, PLACE[at][0], PLACE[at][1])) : 0;
    const side = at >= 0 ? DOORS[at].s : 1, full = 1 - nPlaced / 4;
    const arms = full > 0 ? [[-side * .1, -.53], [side * mix(.1, .22, reach), mix(-.53, -.12, reach)]] : [];
    g.save();
    if (hX < -1.2) { const ex = P(-HW, 0, GAP[0])[0]; g.beginPath(); g.rect(ex, -H, W * 2, H * 3); g.clip(); } // the near corner hides him
    g.globalAlpha = alpha;
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x, y, hh * .2, hh * .04, 0, 0, TAU); g.fill();
    if (window.Holy) Holy.draw(g, { who: 'kazim', pose: moving ? 'walk' : 'stand', x, y, h: hh, t: T, phase: moving ? (p * 46) % 1 : 0, amb: .32, arms });
    if (full > 0) bundle(g, x - side * hh * .01, y - hh * .5, hh, full);
    if (reach > .4 && placed[at] < 1) goods(g, at, x + side * hh * .22, y - hh * .1, f / hz * .9, 0, .4);
    g.restore();
  } });
  actors.sort((a, b) => b.z - a.z).forEach((a) => a.draw());
  g.setTransform(d, 0, 0, d, 0, oy * d);
  // the edges darken
  const q = g.createRadialGradient(vx, vy + H * .1, M * .3, vx, vy + H * .1, Math.hypot(W, H) * .8);
  q.addColorStop(0, 'rgba(2,3,8,0)'); q.addColorStop(1, 'rgba(2,3,8,.55)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
}

// ---------- (b) the day at Naqama, (c) the ride home ----------
function dayGeo(W, H, wide, M) {
  const hz = wide ? H * .55 : H * .66, py = wide ? H * .84 : H * .9, vx = wide ? W * .34 : W * .5, fh = M * (wide ? .27 : .3);
  const G = { hz, py, vx, fh, M, xT: vx - M * .42, xB: vx - M * .2, xC: vx - M * .095, xK: vx, xS: vx + M * .15, xD: vx + M * .25, tx0: wide ? W * .02 : W * .01, tw: wide ? W * .2 : W * .34 };
  G.hx0 = vx + M * .1; G.hx1 = vx + M * .66; G.hb = py - fh * .08; G.ht = G.hb - fh * 1.05;
  G.s0 = vx - M * .34; G.s1 = G.hx0 + M * .02; G.sy0 = py - fh * 1.18;
  // the track home: u 0 at the tethered mount .. 1 at the town on the horizon; k is its nearness (1 at the mat's line)
  G.track = (u) => { const y = mix(py + fh * .03, hz + (py - hz) * .1, 1 - (1 - u) ** 1.7), k = (y - hz) / (py - hz); return [mix(G.xT + M * .04, G.tx0 + G.tw * .55, u) + Math.sin(u * Math.PI) * M * .14, y, k]; };
  return G;
}
// the estate by day, painted once per size in plain daylight (the gold of the end is laid over it per frame)
function paintEstate(g, W, H, G, F) {
  const { hz, py, fh, M, tx0, tw, hx0, hx1, hb, ht, s0, s1, sy0, xB, xK, xD, track } = G, { palm, rgb } = F, r = rng(234);
  const ridge = (amp, seed, jag) => {
    const rr = rng(seed), A = Array.from({ length: 5 }, () => [1 + rr() * 7, rr() * TAU, .4 + rr() * .6]), J = Array.from({ length: 3 }, () => [25 + rr() * 40, rr() * TAU]);
    return (x) => { let y = 0; for (const [f, ph, a] of A) y += Math.sin(x / W * f + ph) * a; for (const [f, ph] of J) y += Math.sin(x / W * f + ph) * jag; return amp * (.6 + .45 * y / 3); };
  };
  // the hills round Medina (art): far and hazy, then nearer, darker, lower toward the town
  const far = ridge(M * .12, 11, .1), mid = ridge(M * .06, 23, .25);
  g.beginPath(); g.moveTo(0, hz + 2); for (let x = 0; x <= W + 6; x += 6) g.lineTo(x, hz - far(x)); g.lineTo(W, hz + 2); g.closePath();
  let q = g.createLinearGradient(0, hz - M * .2, 0, hz); q.addColorStop(0, 'rgb(146,142,164)'); q.addColorStop(1, 'rgb(196,188,186)'); g.fillStyle = q; g.fill();
  g.beginPath(); g.moveTo(0, hz + 2); for (let x = 0; x <= W + 6; x += 6) g.lineTo(x, hz - mid(x) * mix(.25, 1, smooth(c01((x - tx0 - tw * .6) / (tw * .8))))); g.lineTo(W, hz + 2); g.closePath();
  q = g.createLinearGradient(0, hz - M * .1, 0, hz); q.addColorStop(0, 'rgb(96,86,92)'); q.addColorStop(1, 'rgb(150,138,128)'); g.fillStyle = q; g.fill();
  // Medina far off on the horizon to the left: low roofs and palms in the haze
  for (const b of TOWN) { const x = tx0 + b.u * tw, bw = M * .03 * b.w, bh = M * .02 * b.h + 2; g.fillStyle = 'rgb(150,140,136)'; g.fillRect(x, hz - bh, bw, bh + 1); g.fillStyle = 'rgba(255,246,226,.25)'; g.fillRect(x, hz - bh, Math.max(1, bw * .3), bh); if (b.palm) palm(g, x + bw / 2, hz - bh, M * .035, 'rgb(130,128,120)'); }
  q = g.createLinearGradient(0, hz - M * .09, 0, hz + 2); q.addColorStop(0, 'rgba(238,230,212,0)'); q.addColorStop(1, 'rgba(238,230,212,.6)'); g.fillStyle = q; g.fillRect(0, hz - M * .09, W, M * .09 + 2);
  // the ground, with soft rises and hollows
  q = g.createLinearGradient(0, hz, 0, H); q.addColorStop(0, 'rgb(192,172,130)'); q.addColorStop(.35, 'rgb(170,144,102)'); q.addColorStop(1, 'rgb(118,94,64)'); g.fillStyle = q; g.fillRect(0, hz, W, H - hz);
  for (let i = 0; i < 30; i++) { const x = r() * W, y = mix(hz, H, r() ** .8), k = (y - hz) / (H - hz); g.fillStyle = r() > .5 ? 'rgba(96,72,40,.09)' : 'rgba(246,232,196,.09)'; g.beginPath(); g.ellipse(x, y, M * (.08 + r() * .22) * (.4 + k), M * (.008 + r() * .02) * (.4 + k), 0, 0, TAU); g.fill(); }
  // the grove behind the estate wall: far palms in haze, near ones darker, lit on the sun side
  const gx0 = tx0 + tw * 1.1;
  for (const far2 of [true, false]) for (const pm of GROVE) {
    if ((pm.row < .55) !== far2 || pm.u * W < gx0) continue;
    const x = pm.u * W, y = hz + (far2 ? M * .012 : M * .045), s = M * (far2 ? .12 : .21) * pm.h;
    palm2(g, x, y, s, far2 ? 'rgb(128,136,116)' : 'rgb(54,64,42)', far2 ? null : 'rgba(170,166,104,.9)', pm.u);
  }
  const wy = hz + M * .045, wt = wy - M * .024; // the estate's mud wall
  g.fillStyle = 'rgb(178,150,108)'; g.fillRect(gx0 - M * .02, wt, W, wy - wt);
  g.fillStyle = 'rgba(255,240,206,.35)'; g.fillRect(gx0 - M * .02, wt, W, Math.max(1, M * .003));
  g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(gx0 - M * .02, wy - M * .006, W, M * .006);
  for (let i = 0; i < 40; i++) { const x = gx0 + r() * (W - gx0), w = M * (.012 + r() * .03); g.fillStyle = 'rgba(64,74,42,.8)'; g.beginPath(); g.ellipse(x, wy, w, w * .55, 0, Math.PI, TAU); g.fill(); }
  // the track from the town to the estate
  for (let u = -.06; u <= 1; u += .003) { const [x, y, k] = track(u), w = mix(.8, fh * .09, k); g.fillStyle = 'rgba(222,204,162,.45)'; g.beginPath(); g.ellipse(x, y, w * 1.6, w * .5, 0, 0, TAU); g.fill(); }
  // grass tufts and stones
  for (let i = 0; i < 150; i++) {
    const x = r() * W, y = mix(hz + M * .05, H, r() ** .9), k = (y - hz) / (H - hz), s = M * .02 * (.3 + k * 1.4);
    if (y > py - fh * .1 && y < py + fh * .12 && x > s0 - fh * .2 && x < hx1) continue;
    if (r() > .35) { g.strokeStyle = r() > .5 ? 'rgba(126,120,60,.55)' : 'rgba(176,156,90,.5)'; g.lineWidth = Math.max(.6, s * .08); g.beginPath(); for (let j = -2; j <= 2; j++) { g.moveTo(x, y); g.quadraticCurveTo(x + j * s * .2, y - s * .5, x + j * s * .35, y - s * (.6 + .2 * (j & 1))); } g.stroke(); }
    else { g.fillStyle = r() > .4 ? 'rgba(60,48,40,.35)' : 'rgba(230,214,176,.3)'; g.beginPath(); g.ellipse(x, y, s * .3, s * .12, 0, 0, TAU); g.fill(); }
  }
  // the water channel along the estate
  const cy = py + fh * .2, cx0 = xB - M * .14;
  const chan = (off, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(cx0, cy + off + fh * .03); g.quadraticCurveTo(G.vx + M * .2, cy + off - fh * .02, W + 4, cy + off + fh * .02); g.stroke(); };
  chan(-fh * .02, Math.max(2, fh * .02), 'rgba(80,60,36,.5)'); chan(0, Math.max(2, fh * .03), 'rgb(120,150,160)'); chan(fh * .02, Math.max(1, fh * .01), 'rgba(250,236,200,.35)');
  // the house: mud brick, a lit end, a raised room, beams, a high window, a spout; its shadow to the right
  g.fillStyle = 'rgba(70,46,22,.28)'; g.beginPath(); g.moveTo(hx0, hb); g.lineTo(hx1, hb); g.lineTo(hx1 + fh * .7, hb + fh * .07); g.lineTo(hx0 + fh * .7, hb + fh * .07); g.closePath(); g.fill();
  const rx0 = hx0 + (hx1 - hx0) * .62, rt = ht - fh * .2;
  q = g.createLinearGradient(hx0, 0, hx1, 0); q.addColorStop(0, 'rgb(200,164,118)'); q.addColorStop(1, 'rgb(166,128,90)'); g.fillStyle = q;
  g.fillRect(hx0, ht, hx1 - hx0, hb - ht); g.fillRect(rx0, rt, hx1 - rx0, ht - rt + 1);
  g.fillStyle = 'rgb(212,180,134)'; g.beginPath(); g.moveTo(hx0, ht - fh * .07); g.lineTo(hx0 - fh * .05, ht - fh * .05); g.lineTo(hx0 - fh * .05, hb + fh * .015); g.lineTo(hx0, hb); g.closePath(); g.fill(); // the lit end
  g.strokeStyle = 'rgba(90,60,30,.08)'; g.lineWidth = 1; g.beginPath();
  for (let y = ht + fh * .06, i = 0; y < hb; y += fh * .065, i++) { g.moveTo(hx0, y); g.lineTo(hx1, y); for (let x = hx0 + (i % 2 ? fh * .06 : 0); x < hx1; x += fh * .13) { g.moveTo(x, y); g.lineTo(x, y + fh * .065); } }
  g.stroke();
  for (let i = 0; i < 14; i++) { g.fillStyle = r() > .5 ? 'rgba(255,240,210,.08)' : 'rgba(80,50,20,.07)'; g.beginPath(); g.ellipse(mix(hx0, hx1, r()), mix(ht, hb, r()), fh * (.05 + r() * .12), fh * (.03 + r() * .06), 0, 0, TAU); g.fill(); }
  q = g.createLinearGradient(0, hb - fh * .16, 0, hb); q.addColorStop(0, 'rgba(60,36,16,0)'); q.addColorStop(1, 'rgba(60,36,16,.3)'); g.fillStyle = q; g.fillRect(hx0, hb - fh * .16, hx1 - hx0, fh * .16);
  for (const [x0, x1, y] of [[hx0, rx0, ht], [rx0, hx1, rt]]) { // parapets, notched
    g.fillStyle = 'rgb(186,150,106)'; g.fillRect(x0, y - fh * .07, x1 - x0, fh * .07);
    g.fillStyle = 'rgba(255,244,214,.35)'; g.fillRect(x0, y - fh * .07, x1 - x0, Math.max(1, fh * .01));
    g.fillStyle = 'rgb(150,140,100)'; for (let x = x0 + fh * .05; x < x1 - fh * .05; x += fh * .14) g.fillRect(x, y - fh * .07, fh * .045, fh * .03);
  }
  g.fillStyle = 'rgb(58,40,26)'; for (let x = hx0 + fh * .1; x < hx1 - fh * .05; x += fh * .16) { g.fillRect(x, ht + fh * .09, fh * .045, fh * .04); g.fillStyle = 'rgba(70,40,20,.15)'; g.fillRect(x, ht + fh * .13, fh * .045, fh * .08); g.fillStyle = 'rgb(58,40,26)'; }
  g.fillStyle = 'rgb(26,20,18)'; g.fillRect(hx0 + (hx1 - hx0) * .76, rt + fh * .07, fh * .16, fh * .13);
  g.strokeStyle = 'rgb(92,66,42)'; g.lineWidth = Math.max(1, fh * .012); g.beginPath(); for (let k = 1; k < 4; k++) { const x = hx0 + (hx1 - hx0) * .76 + fh * .04 * k; g.moveTo(x, rt + fh * .07); g.lineTo(x, rt + fh * .2); } g.stroke();
  g.strokeStyle = 'rgb(70,50,32)'; g.lineWidth = Math.max(2, fh * .03); g.beginPath(); g.moveTo(hx0 + fh * .3, ht - fh * .02); g.lineTo(hx0 + fh * .22, ht + fh * .02); g.stroke(); // the spout
  g.fillStyle = 'rgba(70,40,20,.14)'; g.fillRect(hx0 + fh * .18, ht + fh * .03, fh * .05, fh * .5);
  // the door: lintel, frame, planks with studs, a stone step (opened per frame)
  const dw = fh * .26, dh = fh * .66, dX = xD - dw / 2;
  g.fillStyle = 'rgb(60,42,28)'; g.fillRect(dX - fh * .07, hb - dh - fh * .07, dw + fh * .14, fh * .05);
  g.fillStyle = 'rgb(30,22,16)'; g.fillRect(dX - fh * .025, hb - dh - fh * .025, dw + fh * .05, dh + fh * .025);
  g.fillStyle = 'rgb(176,160,132)'; g.fillRect(dX - fh * .05, hb - fh * .005, dw + fh * .1, fh * .03);
  // the shade of palm fronds before the house: its dappled shadow, the mat, the posts and the roof
  q = g.createLinearGradient(0, py - fh * .1, 0, py + fh * .12); q.addColorStop(0, 'rgba(60,40,20,0)'); q.addColorStop(.4, 'rgba(60,40,20,.24)'); q.addColorStop(1, 'rgba(60,40,20,0)');
  g.fillStyle = q; g.beginPath(); g.moveTo(s0 + fh * .15, py - fh * .1); g.lineTo(s1 + fh * .25, py - fh * .1); g.lineTo(s1 + fh * .45, py + fh * .12); g.lineTo(s0 + fh * .35, py + fh * .12); g.closePath(); g.fill();
  for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,240,200,.14)'; g.beginPath(); g.ellipse(mix(s0 + fh * .2, s1 + fh * .35, r()), py + mix(-fh * .08, fh * .1, r()), fh * .03, fh * .008, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgb(204,180,128)'; g.beginPath(); g.moveTo(xB - fh * .34, py + fh * .075); g.lineTo(xK + fh * .4, py + fh * .075); g.lineTo(xK + fh * .32, py - fh * .07); g.lineTo(xB - fh * .26, py - fh * .07); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(110,80,40,.28)'; g.lineWidth = 1; g.beginPath(); for (let k = 1; k < 16; k++) { const x = mix(xB - fh * .32, xK + fh * .38, k / 16); g.moveTo(x, py + fh * .075); g.lineTo(x + fh * .02, py - fh * .07); } g.stroke();
  g.strokeStyle = 'rgba(150,110,60,.45)'; g.lineWidth = Math.max(1, fh * .012); g.beginPath(); g.moveTo(xB - fh * .34, py + fh * .075); g.lineTo(xK + fh * .4, py + fh * .075); g.stroke();
  for (const x of [s0 + fh * .05, (s0 + s1) / 2, s1 - fh * .02]) {
    const w = Math.max(3, fh * .045);
    g.fillStyle = 'rgb(84,62,40)'; g.beginPath(); g.moveTo(x - w * .6, py - fh * .05); g.lineTo(x - w * .45, sy0); g.lineTo(x + w * .45, sy0); g.lineTo(x + w * .6, py - fh * .05); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,230,180,.3)'; g.fillRect(x - w * .5, sy0, w * .25, py - fh * .05 - sy0);
    g.strokeStyle = 'rgba(40,26,14,.4)'; g.lineWidth = 1; g.beginPath(); for (let y = sy0 + fh * .05; y < py - fh * .06; y += fh * .05) { g.moveTo(x - w * .5, y); g.lineTo(x + w * .5, y + fh * .01); } g.stroke();
  }
  g.fillStyle = 'rgb(96,70,44)'; g.fillRect(s0 - fh * .08, sy0 - fh * .03, s1 - s0 + fh * .16, fh * .04);
  for (let i = 0; i < 140; i++) { // the fronds over the beams, some hanging over the edge
    const u = r(), x = mix(s0 - fh * .1, s1 + fh * .1, u), dry = r() > .4, l = fh * (.12 + r() * .16), a = (r() - .5) * .9, hang = r() > .82 ? fh * (.08 + r() * .1) : 0;
    g.strokeStyle = dry ? 'rgba(178,154,98,.9)' : 'rgba(118,118,66,.9)'; g.lineWidth = Math.max(1, fh * .012);
    g.beginPath(); g.moveTo(x, sy0 - fh * .05 + r() * fh * .04); g.quadraticCurveTo(x + Math.sin(a) * l * .6, sy0 - fh * .02, x + Math.sin(a) * l, sy0 + hang + fh * .01); g.stroke();
  }
  g.fillStyle = 'rgba(40,26,12,.35)'; g.fillRect(s0 - fh * .06, sy0, s1 - s0 + fh * .12, fh * .02);
  // low shrubs at the near corners
  for (const [x, s] of [[-M * .02, M * .1], [M * .06, M * .06], [W - M * .05, M * .09]]) { g.fillStyle = 'rgba(46,50,30,.92)'; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + (k - 2.5) * s * .25, H - s * (.2 + .25 * Math.sin(k * 2.3) ** 2), s * .32, s * .26, 0, 0, TAU); g.fill(); } }
}
function day(g, F, p, T, W, H, oy, wide, M, d, st) {
  const { glow, man, sit, label, mixc, rgb } = F, G = dayGeo(W, H, wide, M), key = `${W}x${H}x${d}`;
  const { hz, py, vx, fh, xT, xB, xC, xK, xS, xD, tx0, tw, track, hb } = G;
  if (st.dkey !== key) { st.dkey = key; st.est = F.mk(Math.round(W * d), Math.round(H * d)); const c = st.est.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; paintEstate(c, W, H, G, F); }
  const L = smooth(seg(p, .8, 1.02)); // the day turns gold as he rides home
  // the sky, the sun, a few thin clouds
  let q = g.createLinearGradient(0, 0, 0, oy + hz);
  q.addColorStop(0, rgb(mixc([66, 102, 140], [44, 50, 84], L))); q.addColorStop(.65, rgb(mixc([164, 178, 186], [206, 140, 100], L))); q.addColorStop(1, rgb(mixc([236, 224, 196], [248, 190, 120], L)));
  g.fillStyle = q; g.fillRect(0, 0, W, oy + hz + 2);
  g.translate(0, oy);
  const sx = wide ? W * .14 : W * .2, sy = mix(hz * .2, hz * .8, L);
  g.globalCompositeOperation = 'lighter';
  for (const [u, v, w, a] of [[.06, .2, .26, .5], [.3, .14, .2, .4], [.5, .3, .3, .35], [.78, .22, .24, .3]]) { g.save(); g.translate(u * W, v * hz); g.scale(1, .12); glow(g, 0, 0, w * W, L > .4 ? '255,170,130' : '250,250,255', a * .35); g.restore(); }
  glow(g, sx, sy, M * .75, L > .5 ? '250,150,70' : '255,236,190', .32); glow(g, sx, sy, M * .1, '255,246,220', .75);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = 'rgba(255,250,236,.92)'; g.beginPath(); g.arc(sx, sy, Math.max(6, M * .018), 0, TAU); g.fill();
  // a slow push in on the estate
  const zm = 1 + .035 * smooth(seg(p, .48, 1)), zx = vx, zy = py - fh * .5;
  g.translate(zx, zy); g.scale(zm, zm); g.translate(-zx, -zy);
  g.drawImage(st.est, 0, 0, W, H);
  if (L > 0) { g.globalCompositeOperation = 'multiply'; q = g.createLinearGradient(0, hz - M * .2, 0, H); q.addColorStop(0, `rgba(255,170,110,${(.3 * L).toFixed(3)})`); q.addColorStop(1, `rgba(200,110,60,${(.5 * L).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, hz - M * .2, W, H); g.globalCompositeOperation = 'source-over'; }
  g.globalCompositeOperation = 'lighter'; glow(g, sx, hz, M * .7, '255,206,140', .16 + .22 * L); g.globalCompositeOperation = 'source-over';
  // the water's glints
  const cy = py + fh * .2; g.fillStyle = 'rgba(255,246,220,.6)';
  for (let k = 0; k < 10; k++) { const u = (k / 10 + T * .015) % 1, x = mix(xB - M * .1, W, u); g.fillRect(x, cy - fh * .005 + fh * .01 * Math.sin(u * 9 + k), fh * .05 * (.5 + .5 * Math.sin(T * 2 + k)), 1.3); }
  // the door: open while he goes in and out
  const doorOpen = Math.max(smooth(seg(p, .565, .575)) * (1 - smooth(seg(p, .6, .61))), seg(p, .728, .736) * (1 - seg(p, .776, .784)), seg(p, .848, .856) * (1 - seg(p, .866, .874)));
  const dw = fh * .26, dh = fh * .66, dX = xD - dw / 2;
  g.fillStyle = 'rgb(12,9,8)'; g.fillRect(dX, hb - dh, dw, dh);
  g.fillStyle = 'rgba(60,40,26,.6)'; g.fillRect(dX, hb - fh * .1, dw, fh * .1);
  const lw = dw * (1 - .82 * doorOpen);
  g.fillStyle = 'rgb(98,68,42)'; g.fillRect(dX, hb - dh, lw, dh);
  g.fillStyle = 'rgba(255,230,180,.18)'; g.fillRect(dX, hb - dh, Math.max(1, lw * .12), dh);
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.beginPath(); for (let k = 1; k < 4; k++) { const x = dX + lw * k / 4; g.moveTo(x, hb - dh); g.lineTo(x, hb); } g.stroke();
  g.fillStyle = 'rgba(40,30,20,.8)'; for (const yy of [.25, .7]) for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(dX + lw * (k + .5) / 3, hb - dh * yy, Math.max(.8, fh * .008), 0, TAU); g.fill(); }
  // ----- the people -----
  const amb = mix(1, .78, L), rimC = `rgba(255,${Math.round(mix(232, 186, L))},${Math.round(mix(180, 120, L))},.5)`, bk = rgb(mixc([44, 34, 30], [36, 24, 20], L)), sv = rgb(mixc([30, 28, 26], [26, 20, 18], L));
  const shadow = (x, w, y = py) => { g.fillStyle = 'rgba(40,24,10,.3)'; g.beginPath(); g.ellipse(x + w * (.25 + L * 1.2), y + 1, w * (1 + L), w * .18, 0, 0, TAU); g.fill(); };
  const mount = rgb(mixc([112, 84, 58], [98, 64, 42], L)), walkPh = p * 260;
  // al-Bakri: rides in, gets down, walks to the mat, sits; at the end walks back, mounts and rides home toward the town
  const arrive = ease.io(seg(p, .49, .555)), toMat = ease.io(seg(p, .572, .598)), back = ease.io(seg(p, .858, .872)), go = ease.io(seg(p, .88, 1));
  const up = seg(p, .872, .88), ra = p < .555 ? 1 : p < .57 ? 1 - seg(p, .555, .57) : up, manA = p < .555 ? 0 : p < .57 ? seg(p, .555, .57) : 1 - up; // he gets down and up again, crossfaded
  let x = xT, y = py, sc = 1;
  if (p < .555) x = mix(-M * .3, xT, arrive);
  if (p > .88) { const [tx, ty, k] = track(go * .9); x = mix(xT, tx, smooth(c01(go * 8))); y = ty; sc = Math.max(k, 16 / (fh * .62)); }
  shadow(x, fh * .3 * sc, y);
  rider(g, F, x, y, fh * .62 * sc, p > .876 ? -1 : 1, p * 55, (p < .555 && arrive < 1) || (p > .88 && go < 1) ? 1 : 0, bk, mount, ra);
  if (manA > 0) {
    const standX = p < .8 ? mix(xT + M * .05, xB, toMat) : mix(xB, xT + M * .05, back), seated = p >= .598 && p < .855;
    if (seated) { shadow(xB, fh * .28); sit(g, xB - fh * .012, py - fh * .006, fh * .95, rimC); sit(g, xB, py, fh * .95, bk); }
    else {
      const walking = (toMat > 0 && toMat < 1) || (back > 0 && back < 1), dir = p > .8 ? -1 : 1;
      g.globalAlpha = manA;
      shadow(standX, fh * .16);
      man(g, standX, py, fh * .96, dir, { pose: walking ? 1 : 0, ph: walkPh, rx: -.02 * dir }, bk, rimC);
      g.globalAlpha = 1;
    }
  }
  // the servant: out with him carrying the folded cloth, spreads it, stands by; «اذهب»: takes it up and goes
  const sOut = seg(p, .582, .603), sSpread = seg(p, .6, .615), sGo = seg(p, .79, .815);
  const cloth = p < .6 ? 0 : p < .79 ? ease.out(sSpread) : 1 - seg(p, .788, .796);
  if (p > .575 && sGo < 1) {
    let x = mix(xD + fh * .2, xC + fh * .2, ease.io(sOut)), bow = 0;
    if (p > .6) x = mix(xC + fh * .2, xS, ease.io(seg(p, .615, .632)));
    if (p > .6 && p < .615) bow = bell(sSpread) * .6;
    if (p > .78) { x = mix(xS, xC + fh * .2, ease.io(seg(p, .78, .788))); bow = bell(seg(p, .784, .796)) * .6; if (p > .796) x = mix(xC + fh * .2, W + M * .1, ease.io(seg(p, .796, .815))); }
    const walking = (sOut > 0 && sOut < 1) || (p > .615 && p < .632) || (p > .78 && p < .788) || (p > .796 && sGo < 1), dir = p > .796 ? 1 : -1;
    g.globalAlpha = seg(p, .578, .588) * (1 - seg(x, W - M * .05, W + M * .05));
    shadow(x, fh * .15, py - fh * .03);
    man(g, x, py - fh * .03, fh * .9, dir, { pose: walking ? 1 : 0, ph: walkPh + 1, bow, rx: -.02 * dir }, sv, rimC);
    if (p < .6 || p > .796) { g.fillStyle = 'rgb(226,218,198)'; g.fillRect(x + dir * fh * .07 - fh * .06, py - fh * .03 - fh * .5, fh * .12, fh * .06); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x + dir * fh * .07 - fh * .06, py - fh * .03 - fh * .455, fh * .12, fh * .015); }
    g.globalAlpha = 1;
  }
  // the منشف spread on the mat, a napped cloth, the قديد on it in pieces, white and red; fewer as they eat
  if (cloth > 0) {
    const cw = fh * .3 * cloth, cd = fh * .075;
    g.fillStyle = 'rgba(60,40,20,.2)'; g.beginPath(); g.ellipse(xC + fh * .03, py + cd * .4, cw * 1.05, cd * .5, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgb(232,224,204)'; g.beginPath(); g.moveTo(xC - cw, py + cd * .3); g.lineTo(xC + cw, py + cd * .3); g.lineTo(xC + cw * .88, py - cd); g.lineTo(xC - cw * .88, py - cd); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(160,148,124,.5)'; g.lineWidth = 1; g.beginPath();
    for (let k = 0; k <= 16; k++) { const x = mix(xC - cw, xC + cw, k / 16); g.moveTo(x, py + cd * .3); g.lineTo(x + fh * .004, py + cd * .3 + fh * .022); }
    for (let k = 1; k < 4; k++) { const y = mix(py - cd, py + cd * .3, k / 4); g.moveTo(xC - cw * .9, y); g.lineTo(xC + cw * .9, y); }
    g.stroke();
    const left = Math.round(MEAT.length * (1 - .7 * seg(p, .63, .69)));
    if (cloth > .9) MEAT.slice(0, left).forEach((m) => {
      g.save(); g.translate(xC + m.u * cw * .85, py - cd * .35 + m.v * cd * .9); g.scale(1, .5); g.rotate(m.a);
      const l = fh * .05 * m.l;
      g.fillStyle = 'rgb(128,40,30)'; g.beginPath(); g.ellipse(0, 0, l, l * .4, 0, 0, TAU); g.fill();
      g.fillStyle = 'rgb(236,220,200)'; g.beginPath(); g.ellipse(0, -l * .18 + l * .2 * (m.fat - .5), l * .85, l * .13, 0, 0, TAU); g.fill();
      g.restore();
    });
    label(g, 'قديدٌ مجزّع', xC - fh * .02, py + fh * .2, Math.max(12, Math.min(17, M * .028)), seg(p, .615, .63) * (1 - seg(p, .68, .69)));
  }
  // he: out of the door, sits and eats; goes in a little while; back with the purse; «اذهب»; gives it sitting; rises and goes in
  if (window.Holy) {
    const out1 = ease.io(seg(p, .575, .603)), in1 = ease.io(seg(p, .712, .734)), out2 = ease.io(seg(p, .778, .796)), in2 = ease.io(seg(p, .842, .862));
    let x = xK, pose = 'sit', alpha = 1, arms;
    if (p < .575) alpha = 0;
    else if (p < .605) { x = mix(xD, xK, out1); pose = out1 < 1 ? 'walk' : 'stand'; alpha = seg(p, .575, .582); }
    else if (p < .712) { const e = seg(p, .625, .69), b = bell((e * 6) % 1); arms = e > 0 && e < 1 ? [[-.17 - .05 * b, mix(-.05, -.22, b)]] : undefined; }
    else if (p < .778) { x = mix(xK, xD, in1); pose = in1 < 1 ? 'walk' : 'stand'; alpha = p > .736 && p < .776 ? 0 : 1 - seg(p, .73, .736) + seg(p, .776, .782); }
    else if (p < .842) {
      if (p < .798) { x = mix(xD, xK, out2); pose = out2 < 1 ? 'walk' : 'stand'; }
      const give = ease.io(seg(p, .815, .832)) * (1 - ease.io(seg(p, .834, .842)));
      arms = [[mix(.1, -.34, give), mix(-.42, -.3, give)]];
    } else { x = mix(xK, xD, in2); pose = in2 < 1 ? 'walk' : 'stand'; alpha = 1 - seg(p, .858, .864); }
    if (alpha > 0) {
      shadow(x, fh * .2);
      Holy.draw(g, { who: 'kazim', pose, x, y: py, h: fh, t: T, phase: (p * 70) % 1, amb, alpha, arms });
      // the purse: in his hand as he comes back, then held out to al-Bakri
      if (p > .778 && p < .836) { const A = arms[0]; g.globalAlpha = alpha; goods(g, 0, x + A[0] * fh, py + A[1] * fh + fh * .05, fh * .42, .6, 0); g.globalAlpha = 1; }
    }
    if (p > .834 && p < .876) goods(g, 0, xB + fh * .12, py - fh * .2, fh * .4, .6, 0); // in al-Bakri's lap; he takes it with him
  }
  const ls = Math.max(13, Math.min(20, M * .032));
  label(g, 'ثلاثمائة دينار', xC - fh * .05, py - fh * .78, ls, seg(p, .818, .828) * (1 - seg(p, .868, .878)), '243,217,143', FONT.ui, '600');
  label(g, 'اذهب', xK + fh * .12, py - fh * .74, ls, seg(p, .784, .79) * (1 - seg(p, .806, .812)));
  label(g, 'نقمى', (G.s0 + G.hx0) / 2, G.sy0 - fh * .3, Math.max(12, Math.min(16, M * .026)), seg(p, .49, .505) * (1 - seg(p, .56, .575)), '235,233,228', FONT.ui);
  label(g, 'المدينة', tx0 + tw * .5, hz - M * .07, Math.max(11, Math.min(15, M * .024)), Math.max(seg(p, .495, .51) * (1 - seg(p, .56, .575)), seg(p, .9, .93) * .9), '235,233,228', FONT.ui);
  // the edges darken
  g.setTransform(d, 0, 0, d, 0, oy * d);
  q = g.createRadialGradient(vx, py - fh * .5, M * .35, vx, py - fh * .5, Math.hypot(W, H) * .78);
  q.addColorStop(0, 'rgba(10,8,6,0)'); q.addColorStop(1, `rgba(10,8,6,${(.38 + .17 * L).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, H);
}
})();
