(() => {
// الدرب: خبر بشر الحافي. Minhaj al-Karama of al-'Allama al-Hilli (d. 726 AH) p. 59: no chain and no source named, a late
// book; every caption carries that on a dashed chip, and the band round the scene says where the report is absent.
// «اجتاز على داره ببغداد، فسمع الملاهي وأصوات الغناء والقصب تخرج من تلك الدار، فخرجت جارية وبيدها قمامة البقل، فرمت بها
// في الدرب» — the question and the answer at the door — «فلمّا دخلت قال مولاها وهو على مائدة السكر: ما أبطأكِ علينا؟ فقالت:
// حدّثني رجلٌ بكذا وكذا، فخرج حافياً حتّى لقي مولانا الكاظم عليه السلام فتاب على يده». A lane in Baghdad seen side-on at
// dusk: a brick house with a lit upper window, the sound coming out of it as arcs of light (no sound is played).
// al-Kazim only by Holy.draw (who 'kazim'); the girl a veiled silhouette with no disc (the kit's hooded man); the master
// and the piper faceless silhouettes (S.sath.F.manM / sit). Nothing from the popular telling (no kissing of feet, no
// «بقي حافياً حتّى مات»): only al-'Allama's lines. Everything follows from p; t only flickers the lamp, moves the arcs of
// sound and sways his cloak.
//   -.05–.03 the lane at dusk; the window lit, the sound coming out          .03–.31 he comes along the lane («اجتاز»)
//   .19–.225 the door opens   .21–.25 the girl steps out with the sweepings   .256–.29 she throws them into the lane
//   .31–.6 he has stopped by the door: «حرٌّ أم عبد؟» .37–.45, «بل حرّ» .44–.51, «لو كان عبداً خاف من مولاه» .51–.6
//   .6–.76 he walks on down the lane and the picture goes with him; .605–.65 she goes in and the door shuts
//   .655–.715 «ما أبطأكِ علينا؟»   .705–.765 «حدّثني رجلٌ بكذا وكذا» (she stands by him in the window); the sound stops
//   .765–.805 the man in the window rises and is gone   .8–.812 the door is thrown open   .815–.9 he runs down the lane
//   («حافياً»)   .9–1 he reaches him and bows before him («فتاب على يده»); night
// Invented: the hour and the sky, the brick houses, their parapets, beams and palms, the far roofs and dome, the upper
// window, its grille and lamp, the people seen in it (the master's raised cup, the piper), the arcs for the sound and
// their stopping, the tray she carries and where the sweepings fall, where each one stands, the sandals left at the
// threshold, his walking on before the man comes out, the man's bow and the hand he holds out, the colour of his bare
// feet, the lane going dark.
const R = rng(726);
const FHM = 1.7;                                    // a man's height, metres
const MAIN = { x0: -2.9, x1: 3.7, top: 5.3 };       // the house (metres along the lane; the door is at 0)
const DOOR = { w: 1.3, h: 2.2 };                    // jambs to h, a round arch above
const WIN = { x0: 1.3, x1: 3.05, y0: 2.9, y1: 4.25 };
const TOPM = 9.4;                                   // the wall layer's height, metres (palms stand over the roofs)
const HOUSES = [];
for (const s of [-1, 1]) {
  let x = s < 0 ? MAIN.x0 : MAIN.x1;
  while (Math.abs(x) < 30) {
    const w = 3.2 + R() * 2.8;
    HOUSES.push({ x0: s < 0 ? x - w : x, x1: s < 0 ? x : x + w, top: 3.1 + R() * 1.5, tone: R(), door: R(), win: R(), par: R() > .45, seed: R() });
    x += s * w;
  }
}
const STARS = Array.from({ length: 150 }, () => [R(), R() ** 1.6, .5 + R() * .9, .25 + R() * .6, R() * TAU]);
const FAR = Array.from({ length: 26 }, () => ({ x: -44 + R() * 96, w: 3 + R() * 6, top: 3.9 + R() * 2 }));
const BACKPALM = [[-12.8, 5.6], [-8.9, 5], [-4.4, 5.5], [6.3, 5.2], [10.9, 5.6], [15.2, 5.1], [20.4, 5.4]].map(([x, h], i) => ({ x, h, seed: i / 7 + .05 })); // behind the lower roofs
const STONES = Array.from({ length: 260 }, () => ({ x: -18 + R() * 40, k: R() ** 1.3, w: .012 + R() ** 2 * .05, d: R() }));
const CLOUDS = Array.from({ length: 6 }, () => ({ u: R(), v: .5 + R() * .34, w: .16 + R() * .22, a: .1 + R() * .12 }));
const GREENS = Array.from({ length: 16 }, (_, i) => ({ x: 1.2 + R() * 1.15, k: .06 + R() * .3, a: R() * TAU, s: .7 + R() * .6, lift: .5 + R() * .5, i }));
const bell = (k) => Math.sin(c01(k) * Math.PI);

// a date palm: a leaning trunk and hanging fronds, one colour (a silhouette behind the roofs)
function palmS(g, x, y, s, col, seed) {
  const r = rng(91 + Math.round(seed * 977)), lean = (r() - .5) * .16, tx = x + lean * s, ty = y - s;
  g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = Math.max(1, s * .022);
  g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lean * s * .2, y - s * .55, tx, ty); g.stroke();
  for (let i = 0; i < 11; i++) {
    const a = mix(-Math.PI * .98, -Math.PI * .02, (i + r() * .6) / 11), l = s * (.28 + r() * .12), dr = .45 + r() * .4;
    const ex = tx + Math.cos(a) * l, ey = ty + Math.sin(a) * l * .5 + l * dr * (1 - Math.abs(Math.sin(a)) * .5), cx = tx + Math.cos(a) * l * .55, cy = ty + Math.sin(a) * l * .6 - l * .1;
    g.lineWidth = Math.max(.8, s * .011); g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(cx, cy, ex, ey);
    for (let k = .2; k < .98; k += .09) {
      const n = 1 - k, px = n * n * tx + 2 * n * k * cx + k * k * ex, py = n * n * ty + 2 * n * k * cy + k * k * ey, ll = s * .065 * (1 - k * .6);
      g.moveTo(px, py); g.lineTo(px + Math.cos(a) * ll * .3, py + ll);
    }
    g.stroke();
  }
}

// ---------- the lane's wall of houses, painted once per size (dusk light; the night is laid over it each frame) ----------
function paintWall(c, m, wx0, wx1, F) {
  const { mixc, rgb, glow } = F, x = (X) => (X - wx0) * m, y = (Y) => (TOPM - Y) * m, Y0 = y(0);
  for (const pm of BACKPALM) if (pm.x > wx0 - 3 && pm.x < wx1 + 3) palmS(c, x(pm.x), Y0, pm.h * m, 'rgb(34,36,58)', pm.seed);
  const grille = (X0, X1, Ya, Yb, n) => { // a small dark window with a wooden grille
    c.fillStyle = 'rgb(12,10,12)'; c.fillRect(x(X0), y(Yb), (X1 - X0) * m, (Yb - Ya) * m);
    c.strokeStyle = 'rgba(70,52,36,.85)'; c.lineWidth = Math.max(.6, m * .03); c.beginPath();
    for (let k = 1; k < n; k++) { const xx = x(X0 + (X1 - X0) * k / n); c.moveTo(xx, y(Yb)); c.lineTo(xx, y(Ya)); }
    c.stroke();
    c.fillStyle = 'rgb(46,32,22)'; c.fillRect(x(X0) - m * .06, y(Ya), (X1 - X0) * m + m * .12, Math.max(1.5, m * .06));
  };
  for (const h of [...HOUSES, { ...MAIN, tone: 0, seed: .37, main: true, par: true }]) {
    if (h.x1 < wx0 || h.x0 > wx1) continue;
    const X0 = x(h.x0), X1 = x(h.x1), Y1 = y(h.top), w = X1 - X0, hh = Y0 - Y1, rr = rng(Math.round(h.seed * 9999) + 3);
    const base = h.main ? [118, 92, 76] : mixc([96, 80, 76], [70, 60, 66], h.tone);
    let q = c.createLinearGradient(0, Y1, 0, Y0);
    q.addColorStop(0, rgb(mixc(base, [168, 140, 136], .26))); q.addColorStop(.5, rgb(base)); q.addColorStop(1, rgb(mixc(base, [18, 14, 20], .52)));
    c.fillStyle = q; c.fillRect(X0, Y1, w + .5, hh);
    c.save(); c.beginPath(); c.rect(X0, Y1, w, hh); c.clip();
    const ch = .085 * m, bw = .27 * m; // the courses of baked brick
    for (let i = 0, n = w * hh / (bw * ch) * .16; i < n; i++) {
      const r = Math.floor(rr() * hh / ch), bx = X0 + Math.floor(rr() * (w / bw + 1)) * bw - (r % 2 ? bw / 2 : 0);
      c.fillStyle = rr() > .5 ? 'rgba(226,190,150,.07)' : 'rgba(0,0,0,.1)'; c.fillRect(bx, Y0 - (r + 1) * ch, bw, ch);
    }
    c.strokeStyle = 'rgba(18,10,8,.2)'; c.lineWidth = Math.max(.5, m * .009); c.beginPath();
    for (let yy = Y0 - ch; yy > Y1; yy -= ch) { c.moveTo(X0, yy); c.lineTo(X1, yy); }
    c.stroke();
    c.strokeStyle = 'rgba(18,10,8,.12)'; c.beginPath();
    for (let yy = Y0, r = 0; yy > Y1; yy -= ch, r++) for (let xx = X0 + (r % 2 ? bw / 2 : 0); xx < X1; xx += bw) { c.moveTo(xx, yy); c.lineTo(xx, yy - ch); }
    c.stroke();
    for (let i = 0; i < 8; i++) { // stains, and paler patches where the plaster has gone
      const dark = rr() > .4, ry = m * (.5 + rr() * 1.3);
      c.save(); c.translate(X0 + rr() * w, Y1 + rr() * hh); c.scale(.42, 1); glow(c, 0, 0, ry, dark ? '0,0,0' : '222,200,172', dark ? .17 : .07); c.restore();
    }
    q = c.createLinearGradient(0, Y0 - m * .8, 0, Y0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.36)'); // the damp foot of the wall
    c.fillStyle = q; c.fillRect(X0, Y0 - m * .8, w, m * .8);
    c.fillStyle = 'rgba(22,14,10,.82)'; // the roof beams' ends
    for (let xx = X0 + m * .3; xx < X1 - m * .2; xx += m * .62) c.fillRect(xx, Y1 + m * .46, m * .13, m * .13);
    c.restore();
    c.fillStyle = rgb(mixc(base, [206, 180, 168], .34)); c.fillRect(X0, Y1, w, Math.max(1.5, m * .07)); // the coping
    if (h.par) { c.fillStyle = rgb(mixc(base, [168, 140, 136], .14)); for (let xx = X0 + m * .1; xx < X1 - m * .2; xx += m * .42) c.fillRect(xx, Y1 - m * .13, m * .22, m * .13 + 1); }
    c.fillStyle = 'rgba(0,0,0,.32)'; c.fillRect(X1 - 1, Y1, 1.6, hh); // the seam between two houses
    if (h.main) continue;
    const span = h.x1 - h.x0;
    if (h.door > .4) { // a neighbour's door, shut
      const dc = h.x0 + span * (.25 + h.door * .4), dw = .95 * m, dh = 1.85 * m, dx = x(dc);
      c.fillStyle = 'rgb(20,14,12)'; c.fillRect(dx - dw / 2 - m * .06, Y0 - dh - m * .1, dw + m * .12, dh + m * .1);
      c.fillStyle = 'rgb(48,36,28)'; c.fillRect(dx - dw / 2, Y0 - dh, dw, dh);
      c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = Math.max(.5, m * .012); c.beginPath();
      for (let k = 1; k < 4; k++) { c.moveTo(dx - dw / 2 + dw * k / 4, Y0 - dh); c.lineTo(dx - dw / 2 + dw * k / 4, Y0); }
      c.stroke();
      c.fillStyle = 'rgb(58,46,40)'; c.fillRect(dx - dw / 2 - m * .1, Y0 - dh - m * .22, dw + m * .2, m * .12); // its lintel
    }
    if (h.win > .45 && h.top > 3.5) { const wc = h.x0 + span * (.2 + h.win * .55); grille(wc - .32, wc + .32, 2.35, 2.9, 4); }
  }
  // the house itself: the brick arch round its doorway, the frame of the upper window, a small high window
  const dx = x(0), ar = DOOR.w * m / 2, dh = DOOR.h * m, o = m * .09;
  c.strokeStyle = 'rgba(206,168,134,.5)'; c.lineWidth = m * .17; c.lineCap = 'butt';
  c.beginPath(); c.moveTo(dx - ar - o, Y0); c.lineTo(dx - ar - o, Y0 - dh); c.arc(dx, Y0 - dh, ar + o, Math.PI, TAU); c.lineTo(dx + ar + o, Y0); c.stroke();
  c.strokeStyle = 'rgba(18,10,8,.34)'; c.lineWidth = Math.max(.5, m * .012); c.beginPath();
  for (let a = Math.PI; a <= TAU + .001; a += Math.PI / 11) { c.moveTo(dx + Math.cos(a) * ar, Y0 - dh + Math.sin(a) * ar); c.lineTo(dx + Math.cos(a) * (ar + o * 2), Y0 - dh + Math.sin(a) * (ar + o * 2)); }
  for (let yy = Y0 - m * .2; yy > Y0 - dh; yy -= m * .2) { c.moveTo(dx - ar - o * 2, yy); c.lineTo(dx - ar, yy); c.moveTo(dx + ar, yy); c.lineTo(dx + ar + o * 2, yy); }
  c.stroke(); c.lineCap = 'round';
  c.fillStyle = 'rgba(206,168,134,.3)'; c.fillRect(x(WIN.x0) - m * .14, y(WIN.y1) - m * .14, (WIN.x1 - WIN.x0) * m + m * .28, (WIN.y1 - WIN.y0) * m + m * .2);
  grille(-2.35, -1.75, 3.25, 3.8, 4);
}

S.darb = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const F = S.sath && S.sath.F; if (!F) return;
    const { glow, man, manM, sit, label, mixc, rgb, mk, limb } = F;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the lane keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t, M = Math.min(W, H);
    const fh = M * (wide ? .2 : .25), m = fh / FHM, gy = H * (wide ? .8 : .885), ax = wide ? W * .3 : W * .5;
    const PAN = wide ? 3.2 : 2.2, XM = PAN + (wide ? 2 : 1.6);       // how far the picture goes with him; where he is met
    const cam = PAN * ease.io(seg(p, .6, .78));
    const X = (x) => ax + (x - cam) * m, Y = (y) => gy - y * m;
    const night = smooth(seg(p, .5, .95));
    const wl = .9 + .1 * Math.sin(T * 7.1) * Math.sin(T * 2.9);      // the lamp in the house
    const ls = Math.max(13, Math.min(19, M * .03));
    const lab = (txt, x, y, size, a, col, font) => { // a label kept inside the frame
      if (a <= .01) return;
      g.font = `${size.toFixed(1)}px ${font || FONT.naskh}`;
      const hw = g.measureText(enTr(txt)).width / 2;
      label(g, txt, Math.max(hw + 10, Math.min(W - hw - 10, x)), y, size, a, col, font);
    };

    // ---------- the sky: dusk going to night ----------
    let q = g.createLinearGradient(0, 0, 0, oy + gy);
    q.addColorStop(0, rgb(mixc([16, 22, 52], [4, 6, 16], night)));
    q.addColorStop(.5, rgb(mixc([58, 58, 98], [12, 16, 36], night)));
    q.addColorStop(.82, rgb(mixc([170, 110, 92], [30, 34, 60], night)));
    q.addColorStop(1, rgb(mixc([222, 154, 92], [44, 44, 66], night)));
    g.fillStyle = q; g.fillRect(0, 0, W, oy + gy + 2);
    g.translate(0, oy);
    for (const [u, v, r, a, ph] of STARS) {
      const k = a * (.22 + .78 * night) * (.75 + .25 * Math.sin(T * 1.7 + ph));
      g.fillStyle = `rgba(226,230,244,${k.toFixed(3)})`; g.fillRect(u * W, v * gy * .62, r, r);
    }
    g.globalCompositeOperation = 'lighter';
    glow(g, W * .08 - cam * m * .12, gy - m * 2.4, M * 1.05, '255,150,84', .4 * (1 - night)); // the afterglow, low on the left
    for (const cl of CLOUDS) { g.save(); g.translate(cl.u * W * 1.2 - W * .1 - cam * m * .06, cl.v * gy); g.scale(1, .1); glow(g, 0, 0, cl.w * W, mixc([255, 176, 120], [70, 76, 110], night).join(','), cl.a * (1 - night * .5)); g.restore(); } // thin evening cloud, lit from below
    g.globalCompositeOperation = 'source-over';
    // far roofs, a dome and palms beyond the lane (they move less than the lane does)
    const fx = (x) => ax + (x - cam * .45) * m * .62, fcol = rgb(mixc([56, 48, 82], [14, 16, 32], night));
    g.fillStyle = fcol;
    for (const b of FAR) {
      const x0 = fx(b.x), wpx = b.w * m * .62, top = Y(b.top);
      if (x0 > W || x0 + wpx < 0) continue;
      g.fillRect(x0, top, wpx + 1, gy - top);
    }
    { const cx = fx(-5.2), r = m * .8, by = Y(4.7); g.fillStyle = fcol; g.beginPath(); g.moveTo(cx - r, by); g.bezierCurveTo(cx - r * 1.05, by - r * 1.15, cx - r * .35, by - r * 1.5, cx, by - r * 1.72); g.bezierCurveTo(cx + r * .35, by - r * 1.5, cx + r * 1.05, by - r * 1.15, cx + r, by); g.closePath(); g.fill(); g.fillRect(cx - r * 1.15, by, r * 2.3, gy - by); }
    q = g.createLinearGradient(0, Y(8), 0, gy); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, rgb(mixc([196, 130, 96], [30, 34, 58], night), .34)); // haze over the far town
    g.fillStyle = q; g.fillRect(0, Y(8), W, gy - Y(8));

    // ---------- the wall of houses (cached), and the night over it ----------
    const key = `${W}x${H}x${d}`;
    if (st.key !== key) {
      st.key = key;
      const wx0 = -ax / m - 1.5, wx1 = (W - ax) / m + PAN + 1.5, wpx = (wx1 - wx0) * m, hpx = TOPM * m, qd = Math.min(d, Math.sqrt(7e6 / (wpx * hpx)));
      st.wall = mk(Math.round(wpx * qd), Math.round(hpx * qd)); st.wg = { wx0, wx1 };
      const c = st.wall.getContext('2d'); c.setTransform(qd, 0, 0, qd, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; paintWall(c, m, wx0, wx1, F);
      st.shade = mk(st.wall.width, st.wall.height);
      const sc = st.shade.getContext('2d'); sc.drawImage(st.wall, 0, 0); sc.globalCompositeOperation = 'source-in'; sc.fillStyle = 'rgb(5,7,20)'; sc.fillRect(0, 0, st.shade.width, st.shade.height);
    }
    const lx = X(st.wg.wx0), lw = (st.wg.wx1 - st.wg.wx0) * m;
    g.drawImage(st.wall, lx, Y(TOPM), lw, TOPM * m);
    g.globalAlpha = .2 + .4 * night; g.drawImage(st.shade, lx, Y(TOPM), lw, TOPM * m); g.globalAlpha = 1;

    // ---------- the lane's floor ----------
    q = g.createLinearGradient(0, gy, 0, H); q.addColorStop(0, rgb(mixc([96, 76, 64], [40, 38, 52], night))); q.addColorStop(1, rgb(mixc([44, 34, 32], [14, 14, 24], night)));
    g.fillStyle = q; g.fillRect(0, gy, W, H - gy + 1);
    q = g.createLinearGradient(0, gy, 0, gy + m * .34); q.addColorStop(0, 'rgba(0,0,0,.46)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, gy, W, m * .34);
    for (const s of STONES) {
      const sx = ax + (s.x - cam) * m * (1 + s.k * .5), sy = gy + (H - gy) * (.04 + s.k * .9), r = s.w * m * (1 + s.k);
      if (sx < -20 || sx > W + 20) continue;
      g.fillStyle = s.d > .5 ? `rgba(206,180,150,${(.12 * (1 - night * .6)).toFixed(3)})` : 'rgba(0,0,0,.2)';
      g.beginPath(); g.ellipse(sx, sy, r, r * .36, 0, 0, TAU); g.fill();
    }

    // ---------- the upper window: the lamp, the people seen in it, its grille; the sound coming out ----------
    const wx0 = X(WIN.x0), wx1 = X(WIN.x1), wy0 = Y(WIN.y0), wy1 = Y(WIN.y1), wcx = (wx0 + wx1) / 2, wcy = (wy0 + wy1) / 2, ww = wx1 - wx0, wh = wy0 - wy1;
    const music = 1 - smooth(seg(p, .665, .705));
    g.save(); g.beginPath(); g.rect(wx0, wy1, ww, wh); g.clip();
    g.fillStyle = 'rgb(34,18,10)'; g.fillRect(wx0, wy1, ww, wh);
    q = g.createRadialGradient(wcx, wcy + wh * .2, 0, wcx, wcy, ww * .8); q.addColorStop(0, `rgba(255,220,150,${(.98 * wl).toFixed(3)})`); q.addColorStop(1, `rgba(196,98,40,${(.9 * wl).toFixed(3)})`);
    g.fillStyle = q; g.fillRect(wx0, wy1, ww, wh);
    const ih = fh * .94, fy = wy0 + .34 * m, icol = 'rgb(30,15,9)'; // the room's floor is a little under the sill: seated, they show from the chest up
    { // the piper on the right; his reed drops when the sound stops
      const px = wx1 - m * .46, hy = fy - ih * .55, a = mix(.55, 1.2, 1 - music);
      sit(g, px, fy, ih, icol);
      if (music > 0) { g.globalAlpha = music; g.strokeStyle = icol; g.lineWidth = Math.max(1.2, m * .03); g.beginPath(); g.moveTo(px - ih * .04, hy + ih * .02); g.lineTo(px - ih * .04 - Math.sin(a) * ih * .34, hy + ih * .02 + Math.cos(a) * ih * .34); g.stroke(); g.globalAlpha = 1; }
    }
    { // the master on the left: seated with a cup raised, then he lowers it, rises and is gone
      const mx = wx0 + m * .66, rise = ease.io(seg(p, .765, .787)), gone = ease.in(seg(p, .787, .806)), cup = 1 - smooth(seg(p, .668, .7));
      if (rise <= 0) {
        sit(g, mx, fy, ih, icol);
        if (cup > 0) {
          const hx = mx + ih * .2, hy = fy - ih * (.5 + .13 * cup);
          g.fillStyle = icol; g.beginPath(); limb(g, [[mx + ih * .1, fy - ih * .43], [mx + ih * .2, fy - ih * .4], [hx, hy]], [ih * .03, ih * .026, ih * .022]); g.fill();
          g.beginPath(); g.moveTo(hx - ih * .035, hy - ih * .07); g.lineTo(hx + ih * .035, hy - ih * .07); g.lineTo(hx + ih * .02, hy); g.lineTo(hx - ih * .02, hy); g.closePath(); g.fill();
        }
      } else if (gone < 1) { g.globalAlpha = 1 - gone; manM(g, mx - gone * m * .9, fy + ih * .4 * (1 - rise), ih, -1, {}, icol); g.globalAlpha = 1; }
    }
    { // the girl, come back up, standing by him
      const ja = smooth(seg(p, .648, .668)) * (1 - seg(p, .8, .815));
      if (ja > 0) { g.globalAlpha = ja; man(g, wx0 + m * .2, fy, ih * .9, 1, {}, icol); g.globalAlpha = 1; }
    }
    g.strokeStyle = 'rgba(44,26,14,.9)'; g.lineWidth = Math.max(1, m * .028); g.beginPath(); // the grille: turned bars and a rail
    for (let k = 1; k < 9; k++) { const xx = wx0 + ww * k / 9; g.moveTo(xx, wy1); g.lineTo(xx, wy0); }
    g.moveTo(wx0, wy0 - wh * .3); g.lineTo(wx1, wy0 - wh * .3); g.stroke();
    g.restore();
    g.strokeStyle = 'rgb(48,30,18)'; g.lineWidth = Math.max(1.5, m * .07); g.strokeRect(wx0, wy1, ww, wh);
    g.fillStyle = 'rgb(56,36,22)'; g.fillRect(wx0 - m * .16, wy0, ww + m * .32, Math.max(2, m * .1));
    g.globalCompositeOperation = 'lighter';
    glow(g, wcx, wcy, m * 2.9, '255,166,86', .36 * wl); glow(g, wcx, wcy, m * 1.2, '255,214,150', .3 * wl);
    g.save(); g.translate(wcx - m * .1, gy + m * .5); g.scale(2.5, .46); glow(g, 0, 0, m * 1.5, '255,166,86', .3 * wl); g.restore(); // its light on the lane
    g.globalCompositeOperation = 'source-over';
    if (music > 0) { // «الملاهي وأصوات الغناء والقصب تخرج من تلك الدار»: drawn, never played
      g.lineWidth = Math.max(1, m * .016);
      for (let i = 0; i < 4; i++) {
        const ph = (T * .3 + i / 4) % 1, r = m * (.95 + ph * 2.5), a = music * (1 - ph) ** 1.3 * .55;
        g.strokeStyle = `rgba(255,220,160,${a.toFixed(3)})`;
        g.beginPath(); g.arc(wcx, wcy, r, Math.PI * .8, Math.PI * 1.2); g.stroke();
        g.beginPath(); g.arc(wcx, wcy, r, -Math.PI * .2, Math.PI * .2); g.stroke();
      }
    }
    lab('«ما أبطأكِ علينا؟»', wcx, wy1 - m * .34, ls, smooth(seg(p, .655, .67)) * (1 - smooth(seg(p, .705, .718))));
    lab('«حدّثني رجلٌ بكذا وكذا»', wcx, wy1 - m * .34, ls, smooth(seg(p, .716, .73)) * (1 - smooth(seg(p, .758, .772))));

    // ---------- the door: shut, opened for the girl, shut behind her, thrown open by him ----------
    const dcx = X(0), dw = DOOR.w * m, dh = DOOR.h * m, ar = dw / 2;
    const doorPath = () => { g.beginPath(); g.moveTo(dcx - ar, gy); g.lineTo(dcx - ar, gy - dh); g.arc(dcx, gy - dh, ar, Math.PI, TAU); g.lineTo(dcx + ar, gy); g.closePath(); };
    const open = Math.max(ease.out(seg(p, .19, .225)) * (1 - ease.io(seg(p, .628, .655))), ease.out(seg(p, .8, .812)));
    g.fillStyle = 'rgb(58,46,40)'; g.fillRect(dcx - ar - m * .2, gy - m * .02, dw + m * .4, m * .1); // the threshold stone
    doorPath(); g.fillStyle = 'rgb(13,9,8)'; g.fill();
    g.save(); doorPath(); g.clip();
    if (open > 0) { // lamplight in the passage
      q = g.createRadialGradient(dcx + ar * .3, gy - dh * .6, 0, dcx, gy - dh * .5, dh); q.addColorStop(0, `rgba(255,204,128,${(.92 * open * wl).toFixed(3)})`); q.addColorStop(1, `rgba(122,58,24,${(.8 * open * wl).toFixed(3)})`);
      g.fillStyle = q; g.fillRect(dcx - ar, gy - dh - ar, dw, dh + ar);
    }
    const lf = dw * (1 - .88 * open), l0 = dcx + ar - lf; // the leaf, hung on the right jamb, swings in
    g.fillStyle = rgb(mixc(mixc([92, 66, 44], [30, 22, 20], .25 + .45 * night), [150, 96, 52], open * .3)); g.fillRect(l0, gy - dh - ar, lf, dh + ar);
    g.strokeStyle = 'rgba(0,0,0,.42)'; g.lineWidth = Math.max(.6, m * .014); g.beginPath();
    for (let k = 1; k < 5; k++) { g.moveTo(l0 + lf * k / 5, gy - dh - ar); g.lineTo(l0 + lf * k / 5, gy); }
    g.stroke();
    g.fillStyle = `rgba(206,186,150,${(.5 * (1 - night * .5)).toFixed(3)})`;
    for (const yy of [.5, 1.35, 2.1]) for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(l0 + lf * (k + .5) / 4, gy - yy * m, Math.max(.7, m * .022), 0, TAU); g.fill(); }
    g.restore();
    if (open > 0) {
      g.globalCompositeOperation = 'lighter';
      glow(g, dcx, gy - dh * .55, m * 1.9, '255,180,100', .3 * open * wl);
      g.save(); g.translate(dcx, gy + m * .34); g.scale(2.1, .42); glow(g, 0, 0, m * 1.5, '255,176,96', .42 * open * wl); g.restore();
      g.globalCompositeOperation = 'source-over';
    }
    // a pair of sandals by the threshold (art)
    for (const [sx, a] of [[-.96, -.12], [-.8, .1]]) {
      g.save(); g.translate(X(sx), gy + m * .09); g.rotate(a);
      g.fillStyle = rgb(mixc([120, 90, 58], [34, 28, 30], night * .8)); g.beginPath(); g.ellipse(0, 0, m * .13, m * .04, 0, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(30,18,10,.8)'; g.lineWidth = Math.max(.6, m * .014); g.beginPath(); g.moveTo(m * .05, -m * .03); g.lineTo(-m * .01, m * .03); g.stroke();
      g.restore();
    }

    // ---------- what she throws into the lane ----------
    const jh = fh * .9, launch = [X(.5) + jh * .3, gy - jh * .78];
    const leaf = (x, y, s, a) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.fillStyle = rgb(mixc([66, 104, 48], [22, 34, 30], night * .75)); g.beginPath(); g.ellipse(0, 0, s, s * .4, 0, 0, TAU); g.fill();
      g.strokeStyle = rgb(mixc([40, 70, 30], [14, 22, 20], night * .75)); g.lineWidth = Math.max(.6, s * .16); g.beginPath(); g.moveTo(-s * 1.5, 0); g.lineTo(s * .8, 0); g.stroke();
      g.restore();
    };
    for (const gr of GREENS) {
      const k = seg(p, .262 + gr.i * .0011, .284 + gr.i * .0011); if (k <= 0) continue;
      const ex = ax + (gr.x - cam) * m, ey = gy + m * gr.k * .95;
      leaf(mix(launch[0], ex, k), mix(launch[1], ey, k * k) - Math.sin(k * Math.PI) * m * .55 * gr.lift, m * .07 * gr.s, gr.a + (1 - k) * 5);
    }

    // ---------- the girl at the door ----------
    const amb = mix(.62, .36, night);
    const ja = seg(p, .205, .225) * (1 - seg(p, .628, .648));
    if (ja > 0) {
      const xj = mix(0, .5, ease.io(seg(p, .21, .25))) * (1 - ease.io(seg(p, .605, .632))), kq = c01(xj / .5);
      const jx = X(xj), jy = gy + m * mix(.03, .17, kq), hold = p < .3, dir = p > .305 && p < .605 ? -1 : 1, toss = bell(seg(p, .256, .286));
      g.globalAlpha = ja;
      g.fillStyle = 'rgba(0,0,0,.34)'; g.beginPath(); g.ellipse(jx, jy, jh * .15, jh * .03, 0, 0, TAU); g.fill();
      const hp = man(g, jx, jy, jh, dir, hold ? { lamp: true, up: .05 + toss * .85, rx: -.02 } : { rx: -.02 * dir }, 'rgb(36,27,42)', `rgba(255,186,110,${(.55 * open * wl).toFixed(3)})`);
      const tray = (x, y, tilt, full) => { // a shallow tray of plaited palm
        g.save(); g.translate(x, y); g.rotate(tilt);
        g.fillStyle = 'rgb(126,96,56)'; g.beginPath(); g.ellipse(0, 0, jh * .11, jh * .03, 0, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(60,40,18,.7)'; g.lineWidth = Math.max(.6, jh * .008); g.stroke();
        g.restore();
        if (full) for (let i = 0; i < 9; i++) leaf(x + (i - 4) * jh * .02, y - jh * .022 - (i % 3) * jh * .012, m * .06, i * 1.3);
      };
      if (hp) tray(hp[0], hp[1], -.5 * toss * dir, p < .262);
      else tray(jx + dir * jh * .15, jy - jh * .4, 1.25 * dir, false);
      g.globalAlpha = 1;
    }

    // ---------- he comes along the lane, stops by the door, walks on, and is met ----------
    const XS = -ax / m - 1.2, XD = -1.9, yL = gy + m * .44;
    const xi = p < .6 ? mix(XS, XD, ease.io(seg(p, .03, .31))) : mix(XD, XM, ease.io(seg(p, .6, .76)));
    const walking = (p > .03 && p < .31) || (p > .6 && p < .76);
    g.fillStyle = 'rgba(0,0,0,.36)'; g.beginPath(); g.ellipse(X(xi), yL, fh * .17, fh * .034, 0, 0, TAU); g.fill();
    let head = null;
    if (window.Holy) head = Holy.draw(g, { who: 'kazim', pose: walking ? 'walk' : 'stand', x: X(xi), y: yL, h: fh, t: T, phase: ((xi * .9) % 1 + 1) % 1, amb });
    const ty = (head ? head.y - head.r * 3.3 : yL - fh * 1.2);
    lab('«حرٌّ أم عبد؟»', X(xi), ty, ls * 1.1, smooth(seg(p, .37, .385)) * (1 - smooth(seg(p, .44, .455))));
    lab('«بل حرّ»', X(.5), gy - jh * 1.12, ls * 1.1, smooth(seg(p, .445, .46)) * (1 - smooth(seg(p, .5, .515))), '235,233,228');
    lab('«لو كان عبداً خاف من مولاه»', X(xi), ty, ls * 1.1, smooth(seg(p, .512, .527)) * (1 - smooth(seg(p, .592, .605))));

    // ---------- the master of the house: out of the door, down the lane, barefoot, to him ----------
    const bIn = seg(p, .808, .822);
    if (bIn > 0) {
      const run = ease.out(seg(p, .815, .9)), xb = mix(0, XM - 1.3, run), yb = gy + m * mix(.05, .44, c01(run * 3)), running = run < 1;
      const bow = Math.max(.2 * (1 - seg(p, .875, .9)), .46 * ease.io(seg(p, .9, .955))), bh = fh * .97;
      g.globalAlpha = bIn;
      g.fillStyle = 'rgba(0,0,0,.36)'; g.beginPath(); g.ellipse(X(xb), yb, bh * .16, bh * .032, 0, 0, TAU); g.fill();
      const reach = ease.io(seg(p, .905, .955)); // he holds a hand out toward him as he bows
      manM(g, X(xb), yb, bh, 1, running ? { pose: 1, ph: xb * 7, bow, rx: -.02 } : { bow, lamp: reach > 0, up: -.35 + .3 * reach, rx: -.02 }, rgb(mixc([58, 44, 36], [42, 34, 34], night)), `rgba(255,196,128,${(.5 - .3 * c01(xb / 3)).toFixed(3)})`);
      const st = running ? Math.sin(xb * 7) : 0; // his bare feet («حافياً»)
      g.fillStyle = rgb(mixc([186, 146, 114], [128, 102, 88], night));
      for (const fx of [-.05 + st * .16, .05 - st * .16]) { g.beginPath(); g.ellipse(X(xb) + (fx + .04) * bh, yb - bh * .012, bh * .052, bh * .02, 0, 0, TAU); g.fill(); }
      g.globalAlpha = 1;
      lab('«حافياً»', X(xb), yb - bh * 1.16, ls * 1.1, smooth(seg(p, .83, .845)) * (1 - smooth(seg(p, .895, .91))));
    }

    // ---------- the near side of the lane, and the dark round the picture ----------
    q = g.createLinearGradient(0, H - M * .09, 0, H); q.addColorStop(0, 'rgba(4,4,8,0)'); q.addColorStop(1, 'rgba(4,4,8,.7)'); g.fillStyle = q; g.fillRect(0, H - M * .09, W, M * .09);
    q = g.createRadialGradient(wide ? W * .36 : W * .5, gy - fh * .9, M * .34, wide ? W * .36 : W * .5, gy - fh * .9, Math.hypot(W, H) * .78);
    q.addColorStop(0, 'rgba(4,5,12,0)'); q.addColorStop(1, 'rgba(4,5,12,.55)'); g.fillStyle = q; g.fillRect(0, -oy, W, Hc);
  },
};
})();
