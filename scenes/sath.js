(() => {
// ---------- the figure kit: faceless silhouettes, beasts and labels for sath, zar and qubba (S.sath.F; this file loads first) ----------
// man/limb/blob/SIT/glow from sadiq-life/scenes/suruj.js (units: a man = 1 = his standing height; y up is negative;
// facing +x); beast/palm/label from the approved draft (proto/preview/_script.js). No face is ever drawn; al-Kazim is
// drawn only by Holy.draw (scenes/holy.js, who 'kazim'), never by this kit.
const L = (a, b, k) => a + (b - a) * k;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
    A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]);
  }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]);
  for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  g.closePath();
}
// a man on foot. pose 0 standing, 1 walking (ph); o.lamp: a hand held out and up (o.up 0..1 raises it; returns its
// point in px); o.bow 0..1 bends him forward from the hips (a bow, a man leaning to look); rim: a light edge laid under
// the fill, offset (o.rx, o.ry) units toward the light
function man(g, x, y, h, dir, o, col, rim) {
  const pose = o.pose || 0, s = pose === 1 ? Math.sin(o.ph || 0) : 0, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  const hx = .02, hy = -.92;
  if (pose === 1) { limb(P(), [[-.02, -.4], [-.04 + s * .1, -.2], [-.05 + s * .16, 0]], [.05, .04, .035]); limb(P(), [[.02, -.4], [.03 - s * .1, -.2], [.05 - s * .16, 0]], [.05, .04, .035]); }
  const up = [], P2 = () => { const q = new Path2D(); up.push(q); return q; }; // the upper body turns about the hips for a bow
  blob(P(), [[-.13 - s * .02, pose === 1 ? -.3 : 0], [-.15, -.35], [-.14, -.5], [.14, -.5], [.14, -.32], [.13 + s * .02, pose === 1 ? -.3 : 0]]);
  blob(P2(), [[-.15, -.46], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.46]]);
  P2().arc(hx, hy, .068, 0, TAU);
  blob(P2(), [[hx - .04, hy - .06], [hx - .12, hy + .02], [hx - .12, hy + .14], [hx - .06, hy + .1], [hx - .02, hy + .03]]);
  let lp = null;
  if (o.lamp) { const u = o.up || 0; limb(P2(), [[.06, -.8], [.2, -.7 - u * .14], [.29, -.62 - u * .3]], [.04, .035, .03]); lp = [.3, -.64 - u * .3]; }
  const bow = (o.bow || 0) * .9;
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  const paint = (fill) => {
    g.fillStyle = fill; parts.forEach((q) => g.fill(q));
    g.save(); g.translate(0, -.48); g.rotate(bow); g.translate(0, .48); up.forEach((q) => g.fill(q)); g.restore();
  };
  if (rim) { g.save(); g.translate(o.rx || 0, o.ry ?? -.016); paint(rim); g.restore(); }
  paint(col);
  g.restore();
  if (!lp) return null;
  const c = Math.cos(bow), sn = Math.sin(bow), ly = lp[1] + .48;
  return [x + (lp[0] * c - ly * sn) * h * dir, y + (lp[0] * sn + ly * c - .48) * h];
}
// man() made to read as a man and not a veiled woman (bayt's manM, the look of the Phase 2 scenes): broad shoulders, a
// turban wound over the head (the hood hangs as its tail) with the turn of its cloth, and a sash, all turning with the
// bow. Same units, pose and return as man(); for every standing or walking man (seated men stay sit/SIT).
const SHOULDERS = [[-.17, -.7], [-.165, -.79], [-.12, -.845], [-.04, -.865], [.07, -.865], [.13, -.84], [.165, -.79], [.17, -.7], [.13, -.66], [-.13, -.66]];
function manM(g, x, y, h, dir, o, col, rim) {
  const hp = man(g, x, y, h, dir, o, col, rim), sw = o.pose === 1 ? Math.sin(o.ph || 0) : 0;
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.translate(0, -.48); g.rotate((o.bow || 0) * .9); g.translate(0, .48);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); blob(g, SHOULDERS); g.fill();
    g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.fill(); // the turban's wound band
    g.beginPath(); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill(); // its crown
    g.restore();
  };
  if (rim) shape(rim, o.rx || 0, o.ry ?? -.016);
  shape(col, 0, 0);
  g.strokeStyle = 'rgba(160,134,98,.78)'; g.lineWidth = .011; g.lineCap = 'round'; // the turn of the cloth
  g.beginPath(); g.moveTo(-.058, -.95); g.quadraticCurveTo(.02, -.99, .105, -.965); g.moveTo(-.05, -.928); g.quadraticCurveTo(.03, -.955, .108, -.94); g.stroke();
  g.fillStyle = '#3a2c1e'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .052); // the sash
  g.beginPath(); g.moveTo(.09, -.49); g.lineTo(.135, -.37); g.lineTo(.1, -.36); g.lineTo(.07, -.48); g.closePath(); g.fill(); // its knotted end
  g.fillStyle = 'rgba(255,214,150,.18)'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .008);
  g.restore();
  return hp;
}
// a seated man, cross-legged (front or back alike), one Path2D made once and placed by setTransform; h = standing height
const SIT = new Path2D();
blob(SIT, [[-.27, 0], [-.3, -.08], [-.2, -.16], [-.17, -.3], [-.17, -.4], [-.13, -.47], [-.05, -.5], [.05, -.5], [.13, -.47], [.17, -.4], [.17, -.3], [.2, -.16], [.3, -.08], [.27, 0]]);
SIT.moveTo(.072, -.55); SIT.arc(0, -.55, .072, 0, TAU);
SIT.moveTo(.088, -.585); SIT.ellipse(0, -.585, .088, .05, 0, 0, TAU);
const sit = (g, x, y, h, col) => { g.save(); g.translate(x, y); g.scale(h, h); g.fillStyle = col; g.fill(SIT); g.restore(); };
// a soft round light, made once per colour, drawn with 'lighter'
const glows = {};
function glowSprite(c) {
  if (glows[c]) return glows[c];
  const cv = mk(128, 128), g = cv.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.25, `rgba(${c},.42)`); q.addColorStop(.6, `rgba(${c},.1)`); q.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return (glows[c] = cv);
}
const glow = (g, x, y, r, c, a) => { if (r <= 0 || a <= 0) return; g.globalAlpha = Math.min(1, a); g.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
// a side-on equid (mule by default; horse: shorter ears, longer neck); faces +x, dir -1 mirrors; s = height at the withers
function beast(g, x, y, s, col, dir = 1, T = 0, walk = 0, horse = false) {
  g.save(); g.translate(x, y); g.scale(dir, 1); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  const legH = s * .52, by = -legH - s * .17;
  [[-.32, 0], [-.2, Math.PI], [.2, Math.PI], [.32, 0]].forEach(([lx, ph]) => {
    const sw = walk * Math.sin(T * 6 + ph) * s * .07;
    g.lineWidth = s * .075; g.beginPath(); g.moveTo(lx * s, by + s * .06); g.lineTo(lx * s + sw * .5, -legH * .45); g.stroke();
    g.lineWidth = s * .05; g.beginPath(); g.moveTo(lx * s + sw * .5, -legH * .45); g.lineTo(lx * s + sw, -s * .02); g.stroke();
  });
  g.beginPath(); g.ellipse(0, by, s * .46, s * .2, 0, 0, TAU); g.fill();
  const nx = s * .34, ny = by - s * .06, hx = s * .6, hy = by - s * (horse ? .48 : .4);
  g.lineWidth = s * .2; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(s * .46, by - s * .2, hx, hy); g.stroke();
  g.beginPath(); g.ellipse(hx + s * .1, hy + s * .07, s * .17, s * .075, .55, 0, TAU); g.fill();
  g.lineWidth = s * .035; [[-.02, .16], [.03, .14]].forEach(([ex, el]) => { g.beginPath(); g.moveTo(hx + ex * s, hy - s * .04); g.lineTo(hx + ex * s - s * .03, hy - s * (horse ? .1 : el + .04)); g.stroke(); });
  g.lineWidth = s * .04; g.beginPath(); g.moveTo(-s * .44, by - s * .05); g.quadraticCurveTo(-s * .56, by + s * .1, -s * (horse ? .54 : .5), by + s * (horse ? .36 : .3)); g.stroke();
  g.restore();
}
function palm(g, x, y, s, col) {
  g.strokeStyle = col; g.fillStyle = col; g.lineWidth = Math.max(1, s * .05); g.lineCap = 'round';
  g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + s * .08, y - s * .5, x + s * .03, y - s); g.stroke();
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .45; g.beginPath(); g.moveTo(x + s * .03, y - s); g.quadraticCurveTo(x + s * .03 + Math.cos(a) * s * .3, y - s + Math.sin(a) * s * .3 - s * .06, x + s * .03 + Math.cos(a) * s * .42, y - s + Math.sin(a) * s * .3 + s * .12); g.stroke(); }
}
// a canvas label (plain words from the draft, or words cut from a checked caption), with a soft dark shadow under it
function label(g, txt, x, y, size, a, col = '243,217,143', font = FONT.naskh, weight = '') {
  if (a <= .01) return;
  g.font = `${weight}${weight ? ' ' : ''}${size.toFixed(1)}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt), tx = enFit(g, s, x);
  g.fillStyle = `rgba(0,0,0,${(.6 * a).toFixed(3)})`; g.fillText(s, tx + 1, y + 1.5);
  g.fillStyle = `rgba(${col},${Math.min(1, a).toFixed(3)})`; g.fillText(s, tx, y);
}
const F = { L, mk, mixc, rgb, blob, limb, man, manM, SIT, sit, glow, glowSprite, beast, palm, label };

// ---------- الغلاف «ثوبٌ مطروح»: from al-Fadl b. al-Rabi''s roof into the room in the house (the cover) ----------
// al-Amali of al-Saduq pp210–211 (and 'Uyun 2:98, the same chain): the narrator goes up to al-Fadl on his roof, is told
// to look down into the room in the house: «ثوباً مطروحاً» — «انظر حسناً» — «رجلٌ ساجد». al-Fadl: he prays the dawn, sits
// in ta'qib until the sun rises, then prostrates once and stays prostrate until the sun passes the meridian; a boy is set
// to watch for it, and at «قد زالت الشمس!» he springs up to pray without renewing his wudu'. A pinned cover: the day runs
// on scroll progress, not a clock. al-Kazim only by Holy.draw (who 'kazim'); the others are faceless silhouettes.
//   -.05–.25 the title; dawn; the sun comes up on the left («طلوع الشمس»); in the room a cloth thrown down
//   .25–.49 the narrator leans over the parapet («أشرف»); the camera comes in a little; «ثوباً مطروحاً» (.27–.37), the
//            cloth gives way to a man in sujud (.36–.44, «فتأمّلت ونظرت فتيقّنت»), «رجلٌ ساجد» (.41–.56)
//   .04–.84 the sun climbs its arc to zawal; its shaft through the roof opening walks across the floor toward him
//   .84–.87 the boy in the court lifts his arm: «قد زالت الشمس!»; .87–.92 he rises and stands to pray; held to the end
// Invented: the opening in the roof and the shaft of sun, the room cut away to show it, the court and its boy's place
// and gesture, the parapet, al-Fadl seated and the narrator standing and leaning, the cloth's folds, the stars, the sky's
// colours, the far roofs and palms, the camera's push.
const R = rng(210);
const STARS = Array.from({ length: 150 }, () => [R(), R() ** 1.4, .4 + R(), .2 + R() * .5, .4 + R() * 1.2, R() * TAU]);
const ROOFS = Array.from({ length: 16 }, (_, i) => ({ u: (i + R() * .7) / 16, h: .3 + R() * .7, w: .5 + R() * .8, palm: R() > .72 }));
const TH0 = Math.PI * .97, TH1 = Math.PI * .5; // the sun's arc: sunrise (left, on the horizon) to zawal (overhead)

S.sath = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#0a0b08'; g.fillRect(0, 0, W, Hc);
    // a still page lets the stage grow with its stacked captions: the room keeps one screen at the stage's foot
    const H = Math.min(Hc, innerHeight), oy = Hc - H;
    g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t;
    // ----- the day, from p -----
    const day = smooth(seg(p, .02, .6)), th = mix(TH0, TH1, ease.io(seg(p, .04, .84)));
    const reveal = reduced ? 1 : smooth(seg(p, .36, .44)), zw = seg(p, .84, .87), rise = reduced ? 0 : ease.io(seg(p, .87, .92));
    const lean = smooth(seg(p, .26, .33)) * (1 - .4 * smooth(seg(p, .6, .7)));
    // ----- the layout: the room on the left, al-Fadl's house and roof to its right, the court between -----
    const U = wide ? Math.min(W * .4, H * .86) : Math.min(W * .86, H * .44);
    const vx = wide ? Math.max(U * .46, W * .27) : W * .45, gy = wide ? H * .8 : H * .9;
    const rx0 = vx - U * .42, rx1 = vx + U * .14, rt = gy - U * .4, wt = U * .035, rw = rx1 - rx0;
    const hx0 = vx + U * .3, hx1 = vx + U * .58, ht = gy - U * .52;
    const ow = U * .06, ocx = rx0 + rw * .52, ox = ocx - ow / 2; // the roof opening (art)
    // the sun's arc: an ellipse over the opening (desktop) or over the screen's middle (phones, where it is narrow)
    const acx = wide ? ocx : W * .5, Rx = wide ? Math.min(U * .62, acx - 34) : W * .42, Ry = Math.min(U * .9, gy - 60);
    const sxy = (a) => [acx + Math.cos(a) * Rx, gy - Math.sin(a) * Ry];
    const [sx, sy] = sxy(th), [zx, zy] = sxy(TH1);
    // where the shaft falls at zawal: he is placed there, so the light reaches him when the boy calls
    const fall = (sx0, sy0) => ocx + (ocx - sx0) * (gy - rt) / Math.max(1, rt - sy0);
    const fh = U * .33, fx = Math.max(rx0 + rw * .3, Math.min(rx1 - rw * .3, fall(zx, zy)));
    // the camera comes in a little as he is told «انظر حسناً»
    const K = mix(1, wide ? 1.08 : 1.06, ease.io(seg(p, .26, .42))), kx = mix(rx0, hx1, .45), ky = gy - U * .2;
    // ----- the sky: night to dawn to a muted midday; stars go out -----
    let q = g.createLinearGradient(0, 0, 0, gy);
    q.addColorStop(0, rgb(mixc([5, 6, 8], [44, 56, 54], day))); q.addColorStop(.7, rgb(mixc([16, 16, 14], [104, 108, 84], day))); q.addColorStop(1, rgb(mixc([46, 34, 22], [150, 140, 104], day)));
    g.fillStyle = q; g.fillRect(0, -oy, W, gy + oy);
    const sa = 1 - smooth(seg(p, .02, .3));
    if (sa > 0) for (const [x, y, r, a, sw, ph] of STARS) { g.fillStyle = `rgba(232,236,226,${(a * sa * (.65 + .35 * Math.sin(T * sw + ph))).toFixed(3)})`; g.fillRect(x * W, y * gy * .8, r, r); }
    const dawn = seg(p, -.05, .06) * (1 - smooth(seg(p, .1, .4)));
    g.globalCompositeOperation = 'lighter'; glow(g, sxy(TH0)[0], gy, U * .9, '231,150,80', .32 * dawn); g.globalCompositeOperation = 'source-over';
    g.save(); g.translate(kx, ky); g.scale(K, K); g.translate(-kx, -ky);
    // the sun's path, its two names, the sun
    g.setLineDash([2, 6]); g.strokeStyle = `rgba(243,217,143,${(.16 + .1 * day).toFixed(3)})`; g.lineWidth = 1;
    g.beginPath(); g.ellipse(acx, gy, Rx, Ry, 0, -TH0, -TH1, false); g.stroke(); g.setLineDash([]);
    const ls = Math.max(11, Math.min(15, U * .03));
    const [r0x, r0y] = sxy(TH0);
    label(g, 'طلوع الشمس', Math.max(44, r0x + 30), r0y - 14, ls, .75 * seg(p, -.05, .02) * (1 - seg(p, .3, .4)), '243,217,143', FONT.ui);
    label(g, 'الزوال', zx, zy - Math.max(18, U * .04), ls, .3 + .55 * seg(p, .55, .84), '243,217,143', FONT.ui);
    const sr = Math.max(4, U * .02);
    g.globalCompositeOperation = 'lighter'; glow(g, sx, sy, U * .34, '255,226,160', .28 + .3 * day); g.globalCompositeOperation = 'source-over';
    g.fillStyle = `rgba(255,238,196,${(.75 + .25 * day).toFixed(3)})`; g.beginPath(); g.arc(sx, sy, sr, 0, TAU); g.fill();
    // far roofs and palms of the town, low against the sky
    const far = rgb(mixc([20, 19, 15], [116, 116, 92], day));
    g.fillStyle = far;
    for (const r of ROOFS) {
      const x = r.u * W * 1.2 - W * .1, w = U * .1 * r.w, hgt = U * .045 * r.h;
      g.fillRect(x, gy - U * .025 - hgt, w, hgt + U * .025);
      if (r.palm) palm(g, x + w * .5, gy - U * .025 - hgt, U * .13 * (.7 + r.h * .4), far);
    }
    // the ground and the court
    q = g.createLinearGradient(0, gy, 0, H); q.addColorStop(0, rgb(mixc([26, 24, 18], [92, 82, 60], day))); q.addColorStop(1, '#0a0b08');
    g.fillStyle = q; g.fillRect(-W, gy, W * 3, H - gy + 2);
    // ----- the room (البيت), its front cut away so we see in -----
    const wall = rgb(mixc([30, 27, 21], [104, 92, 68], day)), shade = rgb(mixc([13, 12, 9], [60, 54, 41], day));
    g.fillStyle = shade; g.fillRect(rx0, rt, rw, gy - rt);
    q = g.createLinearGradient(0, rt, 0, gy); q.addColorStop(0, 'rgba(0,0,0,.4)'); q.addColorStop(1, `rgba(255,220,160,${(.03 + .05 * day).toFixed(3)})`); g.fillStyle = q; g.fillRect(rx0, rt, rw, gy - rt);
    // the shaft of sun through the roof opening onto the floor (art); clipped to the room
    if (sy < rt - 4) {
      const kk = (gy - rt) / (rt - sy), d0 = (ox - sx) * kk, d1 = (ox + ow - sx) * kk;
      g.save(); g.beginPath(); g.rect(rx0 + wt, rt, rw - wt, gy - rt); g.clip();
      const sh = .05 + .12 * day;
      g.globalCompositeOperation = 'lighter';
      g.fillStyle = `rgba(255,222,160,${sh.toFixed(3)})`; g.beginPath(); g.moveTo(ox, rt); g.lineTo(ox + ow, rt); g.lineTo(ox + ow + d1, gy); g.lineTo(ox + d0, gy); g.closePath(); g.fill();
      const px0 = ox + d0, px1 = ox + ow + d1;
      g.fillStyle = `rgba(255,226,170,${(.22 + .3 * day).toFixed(3)})`; g.beginPath(); g.ellipse((px0 + px1) / 2, gy - 1, Math.max(2, (px1 - px0) / 2), Math.max(1.5, U * .008), 0, 0, TAU); g.fill();
      glow(g, (px0 + px1) / 2, gy - U * .02, U * .14, '255,214,150', .12 + .16 * day);
      g.globalCompositeOperation = 'source-over';
      g.restore();
    }
    // the cloth thrown down, then (looked at well) a man prostrating; at zawal he springs up and stands to pray
    const amb = .3 + .4 * day + .15 * zw;
    if (reveal < 1) {
      const ca = 1 - reveal, cx0 = fx;
      g.globalAlpha = ca;
      q = g.createLinearGradient(cx0 - fh * .3, 0, cx0 + fh * .3, 0); q.addColorStop(0, '#2a2a22'); q.addColorStop(.55, '#4a4a3c'); q.addColorStop(1, '#2e2e25');
      g.fillStyle = q; g.beginPath(); g.moveTo(cx0 - fh * .36, gy);
      g.quadraticCurveTo(cx0 - fh * .34, gy - fh * .05, cx0 - fh * .27, gy - fh * .1);
      g.bezierCurveTo(cx0 - fh * .24, gy - fh * .24, cx0 - fh * .12, gy - fh * .3, cx0 - fh * .03, gy - fh * .27);
      g.bezierCurveTo(cx0 + fh * .08, gy - fh * .24, cx0 + fh * .14, gy - fh * .2, cx0 + fh * .2, gy - fh * .16);
      g.bezierCurveTo(cx0 + fh * .3, gy - fh * .12, cx0 + fh * .32, gy - fh * .04, cx0 + fh * .4, gy - fh * .01);
      g.lineTo(cx0 + fh * .42, gy); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = Math.max(1, fh * .008);
      for (const [a, b] of [[-.18, -.06], [-.04, .06], [.1, .2]]) { g.beginPath(); g.moveTo(cx0 + fh * a, gy - fh * .2); g.quadraticCurveTo(cx0 + fh * (a + b) / 2, gy - fh * .1, cx0 + fh * b, gy - fh * .01); g.stroke(); }
      g.globalAlpha = 1;
    }
    if (window.Holy) {
      if (reveal > 0 && rise < 1) Holy.draw(g, { who: 'kazim', pose: 'sujud', x: fx, y: gy, h: fh, t: T, amb, alpha: reveal * (1 - rise), glow: .5 });
      if (rise > 0) Holy.draw(g, { who: 'kazim', pose: 'stand', x: fx + fh * .05, y: gy, h: fh, t: T, amb, alpha: rise, glow: .5 });
    }
    // walls, the roof slab open over the room, beam ends, the lintel of the door to the court
    g.fillStyle = wall;
    g.fillRect(rx0 - wt * .5, rt - wt, ox - rx0 + wt * .5, wt); g.fillRect(ox + ow, rt - wt, rx1 + wt - ox - ow, wt);
    g.fillRect(rx0 - wt * .5, rt, wt, gy - rt);
    g.fillRect(rx1, rt, wt, gy - rt - U * .2); // the side wall over the door
    g.fillStyle = rgb(mixc([22, 20, 16], [80, 70, 52], day)); g.fillRect(rx1, gy - U * .2, wt, U * .2); // the door's jamb in shade
    for (let bx = rx0 + U * .03; bx < rx1; bx += U * .07) if (bx < ox - 4 || bx > ox + ow) { g.fillStyle = wall; g.fillRect(bx, rt - wt * 1.7, wt * .5, wt * .7); }
    g.fillStyle = 'rgba(255,230,180,.1)'; g.fillRect(rx0 - wt * .5, rt - wt, rx1 - rx0 + wt * 1.5, 1);
    g.strokeStyle = `rgba(255,230,180,${(.08 + .08 * day).toFixed(3)})`; g.lineWidth = 1; g.strokeRect(rx0 + wt * .5, rt, rw - wt * .5, gy - rt); // the cut-away's edge
    // ----- al-Fadl's house, its roof and parapet; the two men on it -----
    g.fillStyle = rgb(mixc([16, 15, 12], [74, 66, 50], day)); g.fillRect(hx0, ht, hx1 - hx0, gy - ht);
    g.fillStyle = rgb(mixc([9, 9, 8], [40, 36, 28], day)); g.fillRect(hx0 + (hx1 - hx0) * .4, gy - U * .17, (hx1 - hx0) * .22, U * .17); // its door
    g.fillStyle = rgb(mixc([24, 22, 17], [92, 82, 62], day)); g.fillRect(hx0 - wt * .5, ht - wt * 1.4, hx1 - hx0 + wt, wt * 1.4);
    const sil = rgb(mixc([6, 6, 5], [26, 24, 20], day)), rimc = `rgba(255,214,150,${(.1 + .25 * day).toFixed(3)})`;
    const roofY = ht - wt * 1.4, mh = U * .17;
    sit(g, hx0 + (hx1 - hx0) * .62, roofY, mh, sil); // al-Fadl, seated
    manM(g, hx0 + (hx1 - hx0) * .28, roofY, mh, -1, { bow: lean * .55, rx: .02, ry: -.012 }, sil, rimc); // the narrator beside him, leaning to look («أشرف»)
    // ----- the boy set to watch for zawal, in the court; at zawal he lifts his arm and calls -----
    const bx = mix(rx1 + wt, hx0, .5), bh = U * .14;
    manM(g, bx, gy, bh, -1, { lamp: zw > 0 || p > .8, up: zw, rx: .02, ry: -.012 }, sil, rimc);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(bx, gy, bh * .18, bh * .03, 0, 0, TAU); g.fill();
    // ----- words cut from the captions -----
    const fs = Math.max(12, Math.min(19, U * .036)), lx = fx, ly = rt + Math.min(U * .1, (gy - rt) * .3);
    label(g, '«ثوباً مطروحاً»', lx, ly, fs, seg(p, .27, .31) * (1 - seg(p, .34, .38)));
    label(g, '«رجلٌ ساجد»', lx, ly, fs, reduced ? .9 : seg(p, .41, .45) * (1 - seg(p, .54, .58)));
    label(g, '«قد زالت الشمس!»', Math.min(bx, W - 70), gy - bh * 1.45, fs, reduced ? 0 : seg(p, .845, .87));
    g.restore();
    // grain and a vignette
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .08; g.fillStyle = st.pat; g.fillRect(0, -oy, W, Hc); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    q = g.createRadialGradient(kx, gy - U * .2, Math.min(W, H) * .3, kx, gy - U * .2, Math.hypot(W, H) * .7);
    q.addColorStop(0, 'rgba(4,5,3,0)'); q.addColorStop(1, 'rgba(4,5,3,.5)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
