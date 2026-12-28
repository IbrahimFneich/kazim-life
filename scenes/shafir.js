(() => {
// على شفير القبر (al-Kafi 1:476, al-Kulayni's words: «ودُفن ببغداد في مقبرة قريش»; al-Irshad 2:243 from the combined
// report: «ثمّ حُمل فدُفن في مقابر قريش في باب التبن…»; al-Ghayba pp23–24 from Yunus b. 'Abd al-Rahman, no chain to him
// there: al-Rawwasi at the funeral, the bier set on the edge of the grave, al-Sindi's messenger to Abu al-Mada his deputy,
// «أن اكشف وجهه للناس…», and al-Rawwasi: «وكشف عن وجه مولاي حتّى رأيته وعرفته، ثمّ غطّى وجهه وأُدخل قبره»).
// No body is drawn: one draped bier only (the brief's bier, shared with nida). The bier is seen side-on, in elevation:
// when the face is uncovered the head of the drape turns up toward Abu al-Mada and the men at the head, and the viewer
// sees only the cloth's outer face and edge, never under it. «وأُدخل قبره»: the men close round the grave between us and
// it and bend, dust rises, then a fresh mound; no shrouded form goes in. al-Kazim is not drawn by Holy.draw here: he is
// in the bier. Everyone is a faceless silhouette in a turban (bayt's manM over S.sath.F.man: shoulders, turban, sash, hem).
// A pinhole camera in metres (x right, y up, z away), its eye low (1.25 m), so the men stand against the sunset; the
// sun is low on the left and goes down as p runs.
//   -.05–.02  sunset over Maqabir Quraysh: the wall and the gate of Bab al-Tibn, palms, old graves; an open grave in the
//             foreground, its earth heaped, one man waiting by it
//   .02–.30   the bier on four bearers' shoulders comes out of the gate and across the cemetery to the grave; Abu al-Mada
//             walks before it, al-Rawwasi and one more behind it
//   .305–.345 set down on the grave's far edge («على شفير القبر»); the bearers step back (.345–.39)
//   .37–.455  the messenger hurries in from the right; .455–.53 he stands before Abu al-Mada, hand raised: «اكشف وجهه
//             للناس»; he steps aside to watch (.53–.57)
//   .53–.575  Abu al-Mada goes to the head of the bier; al-Rawwasi and the other come to the head (.55–.6)
//   .6–.645   the head of the drape turns up toward him; .645–.7 held, the men at the head bow to look; .7–.742 lowered
//   .765–.8   four men come round to the near side of the grave, the rest behind it; .8–.865 all bend; dust rises; the
//             bier fades behind them and a veil of dust (.828–.856); the pit becomes a mound (.835–.865)
//   .865–.93  they stand and step back: the fresh mound; .9–1.05 dusk, the first stars; the messenger goes (.93–1.04)
// Invented (art; the gloss says so on screen): the hour and the sun, the palms, the wall and the gate's form, the old
// graves, the path, the bier and its drape (the brief's spec), the number of men (4 bearers, Abu al-Mada, al-Rawwasi and
// one more, one man at the grave, the messenger), which man is al-Rawwasi, the messenger on foot from the right and his
// going, the head's side, the pit and its earth, the spade, the dust, the mound; and, not in the gloss: the clouds, the
// far roofs, the near palm, Abu al-Mada's pale sash and his walking before the bier, the messenger's turban tail and
// raised hand, the camera's push, the name labels.
const R = rng(1832);
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mixc = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const mulc = (a, l) => [a[0] * l[0] / 255, a[1] * l[1] / 255, a[2] * l[2] / 255];
const keyAt = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => (Array.isArray(v) ? v.map((w, n) => w + (B[j + 1][n] - w) * k) : v + (B[j + 1] - v) * k)); };
const bell = (k) => Math.sin(c01(k) * Math.PI);
const EYE = 1.25, BLM = 2.2; // the camera's eye height; the bier's length (m), as in nida

// ---------- the bier, side-on: the drawing nida and shafir share (kz-j copies this function verbatim) ----------
// (x, y): the ground under its centre; s: the frame's length in px. o.head -1 (head on the left, default) | 1;
// o.amb 0..1 the light on it; o.rim 0..1 a light edge along the top, o.rc its 'r,g,b'; o.top 0..1 how much of the top
// face shows (a camera above); o.t seconds (the hem stirs); o.lift 0..1 the head of the drape turned up toward the head
// side about a fold a third from the head, side-on: only the cloth's outer face and edge are seen, never under it.
// Low dark wood (#3a2a1c), four handles, one dark olive drape (#343a22) to near the ground, a pale linen edge at the
// foot (#d9d1bc), the head end a little higher. No gold, no writing, no flowers.
// Returns { rail, top, hands: [[x, y] head, [x, y] foot] } (the near handles, for the bearers).
function bier(g, x, y, s, o = {}) {
  const hd = o.head ?? -1, T = o.t || 0, lift = c01(o.lift || 0), top = c01(o.top ?? .4), rim = o.rim || 0, rc = o.rc || '255,226,178';
  const kk = .42 + .58 * c01(o.amb ?? 1);
  const lit = (c, m = 1) => `rgb(${c.map((v) => Math.round(Math.min(255, v * kk * m))).join(',')})`;
  const WOOD = [58, 42, 28], CLOTH = [52, 58, 34], LINEN = [217, 209, 188];
  const X = (u) => x + u * s * hd; // u: -.5 the foot … .5 the head
  const rail = y - .17 * s, hem = y - .03 * s, uf = .2, cr = .085, ue = .5;
  const top0 = (u) => rail - (.2 + .065 * (u + .5) + .03 * Math.sin(c01(u + .5) * Math.PI) ** .6) * s; // a soft mound, the head end higher
  g.save(); g.globalAlpha *= o.alpha ?? 1; g.lineCap = 'round'; g.lineJoin = 'round';
  // the far pole and legs, a shade darker and a little up
  const bk = .016 * s;
  g.strokeStyle = lit(WOOD, .62); g.lineWidth = Math.max(1, .034 * s);
  g.beginPath(); g.moveTo(X(-.66) + bk, rail - bk); g.lineTo(X(.66) + bk, rail - bk); g.stroke();
  g.lineWidth = Math.max(1, .026 * s);
  for (const u of [-.44, .44]) { g.beginPath(); g.moveTo(X(u) + bk, rail - bk); g.lineTo(X(u) + bk, y - bk * .8); g.stroke(); }
  // the near legs and pole (its two ends are the near handles, worn paler)
  g.strokeStyle = lit(WOOD, .95); g.lineWidth = Math.max(1, .03 * s);
  for (const u of [-.44, .44]) { g.beginPath(); g.moveTo(X(u), rail); g.lineTo(X(u), y); g.stroke(); }
  g.lineWidth = Math.max(1.2, .04 * s); g.beginPath(); g.moveTo(X(-.66), rail); g.lineTo(X(.66), rail); g.stroke();
  g.strokeStyle = lit(WOOD, 1.5); g.lineWidth = Math.max(.6, .012 * s);
  g.beginPath(); g.moveTo(X(-.66), rail - .012 * s); g.lineTo(X(-.56), rail - .012 * s); g.moveTo(X(.56), rail - .012 * s); g.lineTo(X(.66), rail - .012 * s); g.stroke();
  if (rim > .02) { g.strokeStyle = `rgba(${rc},${(.4 * rim).toFixed(3)})`; g.beginPath(); g.moveTo(X(-.66), rail - .02 * s); g.lineTo(X(-.56), rail - .02 * s); g.moveTo(X(.56), rail - .02 * s); g.lineTo(X(.66), rail - .02 * s); g.stroke(); }
  // the drape's outline: a soft mound over the frame, its ends flaring a little to the hem; it hangs in shallow scallops
  const outline = (P) => {
    P.moveTo(X(-ue - .035), hem); P.lineTo(X(-ue), top0(-ue) + cr * s * 1.1);
    P.quadraticCurveTo(X(-ue + .004), top0(-ue) - .004 * s, X(-ue + cr), top0(-ue + cr));
    for (let i = 1; i <= 26; i++) { const u = mix(-ue + cr, ue - cr, i / 26); P.lineTo(X(u), top0(u)); }
    P.quadraticCurveTo(X(ue - .004), top0(ue) - .004 * s, X(ue), top0(ue) + cr * s * 1.1); P.lineTo(X(ue + .035), hem);
    for (let i = 20; i >= 0; i--) { const u = mix(-ue - .035, ue + .035, i / 20); P.lineTo(X(u), hem + .008 * s * Math.abs(Math.sin(u * 7.2)) + .004 * s * Math.sin(i * 1.7 + T * 1.2)); }
    P.closePath();
  };
  // the linen at the foot: a pale edge below the drape's foot corner and along its hem toward the foot
  g.fillStyle = lit(LINEN, .95);
  g.beginPath(); g.moveTo(X(-ue - .05), hem + .016 * s); g.lineTo(X(-.28), hem + .016 * s); g.quadraticCurveTo(X(-.25), hem, X(-.28), hem - .02 * s);
  g.lineTo(X(-ue - .03), hem - .02 * s); g.lineTo(X(-ue - .012), top0(-ue) + cr * s * 1.3); g.lineTo(X(-ue - .028), top0(-ue) + cr * s * 1.5); g.closePath(); g.fill();
  // the top face, seen from above: a soft lighter band along the mound (less of it under the lifted head cloth)
  if (top > .01) {
    const bh = (u) => top * .07 * s * (u > uf ? 1 - lift : 1) * Math.sin(c01((ue - Math.abs(u)) / .12) * Math.PI / 2);
    g.beginPath();
    for (let i = 0; i <= 28; i++) { const u = mix(-ue + .02, ue - .02, i / 28); g.lineTo(X(u) + .012 * s * top, top0(u) - bh(u)); }
    for (let i = 28; i >= 0; i--) { const u = mix(-ue + .02, ue - .02, i / 28); g.lineTo(X(u), top0(u) + .015 * s); }
    g.closePath(); g.fillStyle = lit(CLOTH, 1.36); g.fill();
  }
  const d = new Path2D(); outline(d);
  // the cloth: light and shade running along it (the hang of the folds), darker toward the hem
  let q = g.createLinearGradient(X(-ue - .04), 0, X(ue + .04), 0);
  [[0, .7], [.05, .92], [.13, .78], [.22, 1.02], [.31, .86], [.42, 1.06], [.5, .9], [.6, 1.04], [.7, .84], [.8, 1.0], [.9, .8], [.96, .95], [1, .72]].forEach(([k, m]) => q.addColorStop(k, lit(CLOTH, m)));
  g.fillStyle = q; g.fill(d);
  g.save(); g.clip(d);
  q = g.createLinearGradient(0, top0(.5), 0, hem); q.addColorStop(0, 'rgba(255,250,224,.1)'); q.addColorStop(.3, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(6,8,4,.42)');
  g.fillStyle = q; g.fillRect(Math.min(X(-.6), X(.6)), top0(.5) - s * .1, s * 1.2, hem - top0(.5) + s * .2);
  // where it hangs over the pole: a soft ridge
  g.fillStyle = 'rgba(255,248,220,.05)'; g.fillRect(Math.min(X(-.6), X(.6)), rail - .03 * s, s * 1.2, .016 * s);
  // folds: from each top corner down and outward, and a few long ones hanging between
  g.lineWidth = Math.max(.6, .012 * s);
  const fold = (u0, y0, u1, y1, a, bend) => { // a soft shadow and a thin crease
    for (const [lw, aa] of [[.034, a * .32], [.011, a * .7]]) { g.lineWidth = Math.max(.6, lw * s); g.strokeStyle = `rgba(8,10,4,${aa.toFixed(3)})`; g.beginPath(); g.moveTo(X(u0), y0); g.quadraticCurveTo(X(mix(u0, u1, .5) + bend), mix(y0, y1, .45), X(u1), y1); g.stroke(); }
  };
  for (const sd of [-1, 1]) {
    const uc = sd * (ue - cr * .7);
    fold(uc, top0(uc) + .02 * s, sd * (ue + .02), hem, .42, sd * .01);
    fold(uc - sd * .05, top0(uc) + .015 * s, sd * (ue - .06), hem, .22, sd * .02);
    fold(uc - sd * .1, top0(uc) + .03 * s, sd * (ue - .14), hem, .14, sd * .015);
  }
  for (const [fu, a, l] of [[-.2, .22, 1], [.02, .16, .7], [.2, .22, 1], [.33, .12, .6]]) fold(fu, rail - .02 * s - (1 - l) * -.06 * s, fu - .02, hem, a, .02);
  g.restore();
  // its top edge, and the light along it
  g.strokeStyle = 'rgba(10,12,6,.35)'; g.lineWidth = Math.max(.5, .007 * s);
  g.beginPath(); for (let i = 0; i <= 26; i++) { const u = mix(-ue + cr, ue - cr, i / 26); i ? g.lineTo(X(u), top0(u)) : g.moveTo(X(u), top0(u)); } g.stroke();
  if (rim > .02) {
    g.strokeStyle = `rgba(${rc},${(.55 * rim).toFixed(3)})`; g.lineWidth = Math.max(.7, .013 * s);
    g.beginPath(); for (let i = 0; i <= 26; i++) { const u = mix(-ue + cr, lift > .02 ? uf : ue - cr, i / 26), yy = top0(u) - (top > .01 ? top * .07 * s * Math.sin(c01((ue - Math.abs(u)) / .12) * Math.PI / 2) : 0); i ? g.lineTo(X(u) + .012 * s * top, yy) : g.moveTo(X(u) + .012 * s * top, yy); } g.stroke();
  }
  // the head of the drape, turned back about a fold toward the head side: a soft arc of cloth whose edge hangs; seen
  // side-on, the drape's near side still hangs below it, so nothing under the lifted cloth is drawn or seen
  if (lift > .01) {
    const th = lift * .8, Lc = (ue - uf + .07) * s, hx0 = X(uf), hy0 = top0(uf) - (top > .01 ? top * .05 * s : 0);
    const vx = hd * Math.cos(th), vy = -Math.sin(th), nx = vy * hd, ny = -vx * hd;
    const ex = hx0 + vx * Lc, ey = hy0 + vy * Lc, w = .085 * s * (.4 + .6 * lift), lip = .12 * s * (.5 + .5 * lift);
    const cx1 = hx0 + vx * Lc * .45 + nx * Lc * .22, cy1 = hy0 + vy * Lc * .45 + ny * Lc * .22; // the arc's bulge
    g.beginPath(); g.moveTo(hx0, hy0);
    g.quadraticCurveTo(cx1, cy1, ex, ey);                                                       // its outer face, in an arc
    g.quadraticCurveTo(ex + vx * w * .8, ey + w * .2, ex + vx * w * .5 - hd * .004 * s, ey + lip); // over the edge: the hanging lip
    g.quadraticCurveTo(ex - vx * w * .3, ey + lip * .7, ex - vx * w * .6, ey + w * .5);
    g.quadraticCurveTo(cx1 - nx * w * .9, cy1 - ny * w * .9 + w * .6, hx0 + vx * .04 * s, hy0 + .02 * s); // its underside, back to the fold
    g.closePath();
    q = g.createLinearGradient(hx0, hy0, ex, ey); q.addColorStop(0, lit(CLOTH, 1.0)); q.addColorStop(.6, lit(CLOTH, 1.22)); q.addColorStop(1, lit(CLOTH, 1.05));
    g.fillStyle = q; g.fill();
    g.strokeStyle = 'rgba(8,10,4,.45)'; g.lineWidth = Math.max(.6, .012 * s);
    g.beginPath(); g.moveTo(hx0 + vx * .06 * s, hy0 + .016 * s); g.quadraticCurveTo(cx1 - nx * w * .7, cy1 - ny * w * .7 + w * .5, ex - vx * w * .5, ey + w * .55); g.stroke(); // the underside's shade
    g.strokeStyle = 'rgba(8,10,4,.3)'; g.beginPath(); g.moveTo(ex - vx * w * .1, ey + w * .3); g.quadraticCurveTo(ex + vx * w * .3, ey + lip * .5, ex + vx * w * .35, ey + lip * .92); g.stroke(); // a crease in the lip
    if (rim > .02) { g.strokeStyle = `rgba(${rc},${(.6 * rim).toFixed(3)})`; g.lineWidth = Math.max(.6, .012 * s); g.beginPath(); g.moveTo(hx0 + vx * Lc * .12 + nx * Lc * .06, hy0 + vy * Lc * .12 + ny * Lc * .06); g.quadraticCurveTo(cx1, cy1, ex, ey); g.stroke(); }
  }
  g.restore();
  return { rail, top: top0(.5), hands: [[X(.66), rail], [X(-.66), rail]] };
}

// where the lifted head of the drape hangs its lip, in screen px (the geometry of bier() above; flat: the head corner)
const lipOf = (x, y, s, hd, top, lift) => {
  const X = (u) => x + u * s * hd, rail = y - .17 * s, uf = .2, ue = .5;
  const top0 = (u) => rail - (.2 + .065 * (u + .5) + .03 * Math.sin(c01(u + .5) * Math.PI) ** .6) * s;
  if (lift <= .01) return [X(ue - .02), top0(ue) + .02 * s];
  const th = lift * .8, Lc = (ue - uf + .07) * s, hx0 = X(uf), hy0 = top0(uf) - (top > .01 ? top * .05 * s : 0);
  const vx = hd * Math.cos(th), vy = -Math.sin(th), ex = hx0 + vx * Lc, ey = hy0 + vy * Lc, w = .085 * s * (.4 + .6 * lift), lip = .12 * s * (.5 + .5 * lift);
  return [ex + vx * w * .3, ey + lip * .6];
};

// a man (bayt's manM, so a standing silhouette reads as a man and not as stacked pills): the kit's figure with broad
// shoulders, a turban wound over its head with the turn of its cloth, and a sash. kit.sash: the sash's colour (Abu
// al-Mada's is pale); kit.tail: a turban's tail (the messenger); kit.arm: a near arm hanging forward, turning with the
// bow (the men close to us); kit.hem: a flared robe hem and the toes under it (standing). Same units as the kit's man().
const SHOULDERS = [[-.17, -.7], [-.165, -.79], [-.12, -.845], [-.04, -.865], [.07, -.865], [.13, -.84], [.165, -.79], [.17, -.7], [.13, -.66], [-.13, -.66]];
function manM(g, Fk, x, y, h, dir, o, col, rim, kit = {}) {
  const hp = Fk.man(g, x, y, h, dir, o, col, rim), bow = (o.bow || 0) * .9, sw = o.pose === 1 ? Math.sin(o.ph || 0) : 0;
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  const up = (fn) => { g.save(); g.translate(0, -.48); g.rotate(bow); g.translate(0, .48); fn(); g.restore(); };
  const hem = (fill, dx, dy) => { // the robe's hem, flaring a little, and the toes of the near foot
    g.save(); g.translate(dx, dy); g.fillStyle = fill; g.beginPath(); g.moveTo(-.14, -.12); g.lineTo(.14, -.12); g.quadraticCurveTo(.16, -.05, .175, 0);
    for (let i = 6; i >= 0; i--) g.lineTo(mix(-.165, .175, i / 6), -.004 - .008 * (i % 2)); g.quadraticCurveTo(-.155, -.05, -.14, -.12); g.closePath(); g.fill();
    g.beginPath(); g.ellipse(.17, -.01, .05, .016, 0, 0, TAU); g.fill(); g.restore();
  };
  if (kit.hem && o.pose !== 1) { if (rim) hem(rim, o.rx || 0, o.ry ?? -.016); hem(col, 0, 0); }
  const shape = (fill, dx, dy) => up(() => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); Fk.blob(g, SHOULDERS); g.fill();
    g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.fill(); // the turban's wound band
    g.beginPath(); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill(); // its crown
    if (kit.tail) { g.beginPath(); g.moveTo(-.06, -.965); g.quadraticCurveTo(-.13, -.88, -.11, -.74); g.lineTo(-.075, -.75); g.quadraticCurveTo(-.085, -.87, -.03, -.95); g.fill(); }
    if (kit.arm) { g.beginPath(); Fk.limb(g, [[.1, -.8], [.17, -.67], [.2, -.53]], [.05, .042, .036]); g.fill(); g.beginPath(); g.ellipse(.205, -.51, .03, .024, .4, 0, TAU); g.fill(); } // the near arm and hand
    g.restore();
  });
  if (rim) shape(rim, o.rx || 0, o.ry ?? -.016);
  shape(col, 0, 0);
  up(() => { // the turn of the cloth
    g.strokeStyle = 'rgba(150,126,94,.6)'; g.lineWidth = .011; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-.058, -.95); g.quadraticCurveTo(.02, -.99, .105, -.965); g.moveTo(-.05, -.928); g.quadraticCurveTo(.03, -.955, .108, -.94); g.stroke();
    g.fillStyle = kit.sash || '#3a2c1e'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .052); // the sash
    g.beginPath(); g.moveTo(.09, -.49); g.lineTo(.135, -.37); g.lineTo(.1, -.36); g.lineTo(.07, -.48); g.closePath(); g.fill(); // its knotted end
    g.fillStyle = 'rgba(255,214,150,.16)'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .008);
  });
  g.restore();
  return hp;
}

// a palm: trunk, crown of fronds with hanging leaflets (fine) or plain blades (far); the fronds toward the light lit
function palmS(g, x, y, s, col, lit, seed, sway, fine) {
  const r = rng(seed), lean = (r() - .5) * .2, tx = x + lean * s, ty = y - s, b0 = Math.max(.8, s * .028), b1 = Math.max(.6, s * .017);
  g.fillStyle = col; g.beginPath(); g.moveTo(x - b0, y); g.quadraticCurveTo(x + lean * s * .3 - b0, y - s * .5, tx - b1, ty); g.lineTo(tx + b1, ty); g.quadraticCurveTo(x + lean * s * .3 + b0, y - s * .5, x + b0, y); g.fill();
  if (lit) { g.strokeStyle = lit; g.lineWidth = Math.max(.6, b1 * .5); g.beginPath(); g.moveTo(x - b0 * .8, y); g.quadraticCurveTo(x + lean * s * .3 - b0 * .8, y - s * .5, tx - b1 * .8, ty); g.stroke(); }
  if (fine) { g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = Math.max(.5, s * .005); g.beginPath(); for (let k = .05; k < .96; k += .045) { const yy = y - s * k, xx = mix(x, tx, k) + lean * s * .15 * Math.sin(k * Math.PI), w = mix(b0, b1, k); g.moveTo(xx - w, yy); g.lineTo(xx + w, yy - s * .007); } g.stroke(); }
  const N = fine ? 14 : 10;
  for (let i = 0; i < N; i++) {
    const a = mix(-Math.PI * 1.04, Math.PI * .04, (i + .5 + (r() - .5) * .5) / N) + sway * Math.sin(i * 1.7 + seed), l = s * (.33 + r() * .14), droop = .45 + r() * .4;
    const ca = Math.cos(a), ex = tx + ca * l, ey = ty + Math.sin(a) * l * .5 + l * droop * (1 - Math.abs(Math.sin(a)) * .5), cx = tx + ca * l * .5, cy = ty + Math.sin(a) * l * .5 - l * .14;
    const c = lit && ca < -.2 ? lit : col;
    if (!fine) { const w = s * .05; g.fillStyle = c; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(cx, cy - w, ex, ey); g.quadraticCurveTo(cx, cy + w, tx, ty); g.fill(); continue; }
    g.strokeStyle = c; g.lineWidth = Math.max(.6, Math.min(2.4, s * .008)); g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(cx, cy, ex, ey);
    for (let k = .14; k < .98; k += .06) {
      const m = 1 - k, qx = m * m * tx + 2 * m * k * cx + k * k * ex, qy = m * m * ty + 2 * m * k * cy + k * k * ey, ll = s * .09 * (1 - k * .65);
      g.moveTo(qx, qy); g.lineTo(qx + Math.cos(a + .9) * ll * .45, qy + ll); g.moveTo(qx, qy); g.lineTo(qx + Math.cos(a - .9) * ll * .45, qy + ll * .8);
    }
    g.stroke();
  }
  if (fine) { g.strokeStyle = col; g.lineWidth = Math.max(.6, Math.min(3, s * .01)); g.beginPath(); for (let i = 0; i < 6; i++) { const a = (i - 2.5) * .35; g.moveTo(tx, ty + s * .02); g.quadraticCurveTo(tx + Math.sin(a) * s * .1, ty + s * .08, tx + Math.sin(a) * s * .12, ty + s * .2); } g.stroke(); } // the old fronds hanging under the crown
}

// ---------- the place (metres) ----------
const WALL = { z: 32, x0: -28, x1: -1.5, h: 3.6 }, GATE = { x: -7, w: 3, h: 2.9 };
const PATH = [[-7, 37.5], [-7, 31], [-6.3, 24.5], [-4.8, 17.5], [-2.8, 12.4], [-1, 9.7], [0, 8.75], [2.2, 8.85], [4.6, 9.1]];
const PL = [0]; for (let i = 1; i < PATH.length; i++) PL.push(PL[i - 1] + Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]));
const along = (s) => { s = Math.max(0, Math.min(PL[PL.length - 1], s)); let i = 1; while (i < PATH.length - 1 && PL[i] < s) i++; const a = PATH[i - 1], b = PATH[i], k = (s - PL[i - 1]) / ((PL[i] - PL[i - 1]) || 1); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
const SBIER = PL[6];                                   // the bier's place, on the far edge of the grave
const BZ = 8.75, PIT = { x0: -1.15, x1: 1.15, z0: 7.2, z1: 8.3 }, HEAP = { x0: -3.1, x1: -1.45, z: 8.1 };
const near = (x, z, d) => { for (let i = 1; i < PATH.length; i++) { const [ax, az] = PATH[i - 1], [bx, bz] = PATH[i], dx = bx - ax, dz = bz - az, k = c01(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)); if (Math.hypot(x - ax - dx * k, z - az - dz * k) < d) return true; } return false; };
const PALMS = [];
const addP = (x, z, h) => { if (!near(x, z, 2.2) && !(Math.abs(x) < 5 && z < 13.5)) PALMS.push({ x, z, h, seed: (R() * 9999) | 0 }); };
for (let i = 0; i < 12; i++) addP(-27 + R() * 25, 37 + R() * 24, 9 + R() * 5);      // inside the wall
for (let i = 0; i < 13; i++) addP(4 + R() * 30, 24 + R() * 34, 8.5 + R() * 5);      // the grove on the right
for (let i = 0; i < 8; i++) addP(-1 + R() * 12, 55 + R() * 35, 9 + R() * 5);        // far, between
const GRAVES = [];
for (let i = 0; i < 60 && GRAVES.length < 30; i++) {
  const x = -13 + R() * 30, z = 9.8 + R() ** 1.3 * 24;
  if (near(x, z, 1.9) || (Math.abs(x) < 4 && z < 11.5) || GRAVES.some((o) => Math.abs(o.x - x) < 2.4 && Math.abs(o.z - z) < 1.3)) continue;
  GRAVES.push({ x, z, l: 1.6 + R() * .5, ht: .2 + R() * .14, st: R() > .35, age: R() });
}
const STONES = Array.from({ length: 140 }, () => ({ x: -16 + R() * 34, z: 5 + R() ** 1.6 * 30, r: .05 + R() * .1, l: R() }));
const STARS = Array.from({ length: 140 }, () => [R(), R() ** 1.5, .5 + R() * .9, .25 + R() * .6, .5 + R(), R() * TAU]);
const CLOUD = Array.from({ length: 8 }, () => ({ u: R() * 1.2 - .1, v: .12 + R() * .5, w: .14 + R() * .22, h: .01 + R() * .016 }));
const CITY = Array.from({ length: 70 }, (_, i) => ({ u: (i + R() * .8) / 70, h: .2 + R() * .8, w: .6 + R() * .9, palm: R() > .84, ps: .5 + R() * .7 }));
const MOTES = Array.from({ length: 46 }, () => ({ x: R(), y: R(), sp: .2 + R() * .5, ph: R() * TAU, r: .6 + R() * 1.1 }));
const DUST = Array.from({ length: 9 }, () => ({ x: -1 + R() * 2, y: .2 + R() * 1.2, r: .5 + R() * .9, ph: R() * TAU }));

// ---------- who stands where (X, z, bow, facing) after the procession; before .3 they walk with the bier ----------
const BEAR = { nl: [-1.45, -.4], nr: [1.45, -.4], fl: [-1.45, .4], fr: [1.45, .4] }; // at the handles, as in nida
const LEAD = { am: [2.5, -.1], rw: [-2.7, .5], fo: [-3.5, -.35] }; // along the path from the bier, and aside
const at0 = (k) => { const [x, z] = along(SBIER + LEAD[k][0]); return [x, z + LEAD[k][1]]; };
const bk = (k) => [BEAR[k][0], BZ + BEAR[k][1]];
const TR = {
  nl: [[.3, ...bk('nl'), 0, 1], [.345, ...bk('nl'), .6, 1], [.39, -2.3, 9.7, 0, 1], [.765, -2.3, 9.7, 0, 1], [.8, -1.12, 6.9, 0, 1], [.82, -1.12, 6.9, .62, 1], [.865, -1.12, 6.9, .62, 1], [.885, -1.12, 6.9, 0, 1], [.93, -2.35, 7.1, .14, 1]],
  nr: [[.3, ...bk('nr'), 0, 1], [.345, ...bk('nr'), .6, 1], [.39, 2.7, 10.7, 0, -1], [.765, 2.7, 10.7, 0, -1], [.8, 1.12, 6.95, 0, -1], [.82, 1.12, 6.95, .62, -1], [.865, 1.12, 6.95, .62, -1], [.885, 1.12, 6.95, 0, -1], [.93, 2.45, 7.35, 0, -1]],
  fl: [[.3, ...bk('fl'), 0, 1], [.345, ...bk('fl'), .6, 1], [.39, -1.05, 10.4, 0, 1], [.765, -1.05, 10.4, 0, 1], [.782, -1.95, 8.95, 0, 1], [.8, .38, 6.85, 0, -1], [.82, .38, 6.85, .62, -1], [.865, .38, 6.85, .62, -1], [.885, .38, 6.85, 0, -1], [.93, 1.6, 6.75, .12, -1]],
  fr: [[.3, ...bk('fr'), 0, 1], [.345, ...bk('fr'), .6, 1], [.39, -1.85, 11.0, 0, 1], [.765, -1.85, 11.0, 0, 1], [.8, -.3, 9.9, 0, 1], [.82, -.3, 9.9, .5, 1], [.865, -.3, 9.9, .5, 1], [.885, -.3, 9.9, 0, 1]],
  gd: [[-.05, -3.55, 8.5, 0, 1], [.765, -3.55, 8.5, 0, 1], [.8, -.38, 6.8, 0, 1], [.82, -.38, 6.8, .62, 1], [.865, -.38, 6.8, .62, 1], [.885, -.38, 6.8, 0, 1], [.93, -1.6, 6.65, 0, 1]],
  am: [[.3, ...at0('am'), 0, 1], [.34, 2.3, 9.3, 0, -1], [.44, 2.3, 9.3, 0, -1], [.455, 2.3, 9.3, 0, 1], [.53, 2.3, 9.3, 0, 1], [.575, 1.62, 8.5, 0, -1], [.59, 1.62, 8.5, 0, -1], [.61, 1.62, 8.5, .42, -1], [.7, 1.62, 8.5, .48, -1], [.745, 1.62, 8.5, 0, -1], [.8, 1.65, 8.45, 0, -1], [.82, 1.65, 8.45, .55, -1], [.865, 1.65, 8.45, .55, -1], [.885, 1.65, 8.45, 0, -1], [.93, 1.3, 9.2, .16, -1]],
  rw: [[.3, ...at0('rw'), 0, 1], [.36, -.9, 10.9, 0, 1], [.55, -.9, 10.9, 0, 1], [.6, 2.25, 9.3, 0, -1], [.64, 2.25, 9.3, 0, -1], [.665, 2.25, 9.3, .34, -1], [.71, 2.25, 9.3, .34, -1], [.735, 2.25, 9.3, 0, -1], [.8, 2.25, 9.3, 0, -1], [.82, 2.25, 9.3, .4, -1], [.865, 2.25, 9.3, .4, -1], [.885, 2.25, 9.3, 0, -1], [.93, 2.15, 9.7, 0, -1]],
  fo: [[.3, ...at0('fo'), 0, 1], [.36, -1.7, 11.3, 0, 1], [.56, -1.7, 11.3, 0, 1], [.61, 2.75, 9.85, 0, -1], [.65, 2.75, 9.85, 0, -1], [.675, 2.75, 9.85, .25, -1], [.71, 2.75, 9.85, .25, -1], [.735, 2.75, 9.85, 0, -1], [.82, 2.75, 9.85, 0, -1], [.835, 2.75, 9.85, .3, -1], [.865, 2.75, 9.85, .3, -1], [.885, 2.75, 9.85, 0, -1]],
  ms: [[.37, 16, 12.8, 0, -1], [.455, 3.1, 9.4, 0, -1], [.53, 3.1, 9.4, 0, -1], [.57, 3.55, 10.05, 0, -1], [.93, 3.55, 10.05, 0, -1], [1.04, 16, 12.8, 0, 1]],
};
const PRO = (p) => SBIER * smooth(seg(p, .02, .3));
function place(k, p) {
  if (p < .3 && BEAR[k]) { const [x, z] = along(PRO(p)); return [x + BEAR[k][0], z + BEAR[k][1], 0, 1]; }
  if (p < .3 && LEAD[k]) { const [x, z] = along(PRO(p) + LEAD[k][0]); return [x, z + LEAD[k][1], 0, 1]; }
  return keyAt(TR[k], p);
}

S.shafir = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.sath && S.sath.F; if (!Fk) return;
    const { glow, label } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the cemetery keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t, M = Math.min(W, H);
    const hz = wide ? H * .6 : H * .68, f = wide ? H * 1.0 : W * 1.35, vx = wide ? W * .32 : W * .44;
    const PX = (X, z) => vx + X * f / z, PY = (Y, z) => hz + (EYE - Y) * f / z, SC = (z) => f / z;

    // ---------- the light, from p: the sun goes down on the left; afterglow; dusk ----------
    const sunK = ease.io(seg(p, -.05, .8)), sunI = 1 - smooth(seg(p, .48, .8)), night = .78 * smooth(seg(p, .74, 1.03));
    const [top, mid, low] = keyAt([[-.05, [46, 60, 106], [170, 130, 142], [252, 194, 124]], [.4, [38, 48, 94], [172, 116, 126], [250, 168, 100]],
      [.72, [26, 32, 70], [128, 80, 98], [222, 118, 74]], [.88, [18, 22, 50], [76, 54, 82], [150, 80, 66]], [1.05, [12, 15, 36], [46, 38, 66], [104, 60, 60]]], p);
    const sunC = mixc([255, 222, 160], [255, 140, 84], sunK), amb = keyAt([[-.05, [255, 222, 190]], [.6, [236, 176, 146]], [.85, [150, 120, 126]], [1.05, [110, 104, 128]]], p)[0];
    const fogC = mixc(mixc(low, mid, .45), [20, 18, 26], .25), fogK = (z) => .82 * (1 - Math.exp(-Math.max(0, z - 6) / 40));
    const sil = mixc([30, 23, 21], [14, 14, 20], night), rimA = .62 * sunI + .12 * (1 - night);
    const rimC = (z) => rgb(mixc(sunC, fogC, fogK(z) * .6), (rimA * (1 - fogK(z) * .7)).toFixed(3));
    const silC = (z) => rgb(mixc(sil, fogC, fogK(z) * .78));
    const sx = wide ? W * .1 : W * .12, sy = mix(hz - (wide ? H * .2 : H * .11), hz + H * .03, sunK), sr = Math.max(7, M * .024);

    // ---------- the sky ----------
    let q = g.createLinearGradient(0, 0, 0, oy + hz);
    q.addColorStop(0, rgb(top)); q.addColorStop(.62, rgb(mid)); q.addColorStop(1, rgb(low));
    g.fillStyle = q; g.fillRect(0, 0, W, oy + hz + 2);
    g.translate(0, oy);
    const sa = smooth(seg(p, .82, 1.02));
    if (sa > 0) for (const [x, y, r, a, sw, ph] of STARS) { g.fillStyle = `rgba(236,236,226,${(a * sa * (.65 + .35 * Math.sin(T * sw + ph))).toFixed(3)})`; g.fillRect(x * W, y * hz * .85, r, r); }
    g.globalCompositeOperation = 'lighter';
    glow(g, sx, Math.min(sy, hz), M * .9, `${sunC.map(Math.round)}`, .34 * (1 - night * .8));
    glow(g, sx, hz, W * .5, '255,150,90', .16 * (1 - night) + .06);
    g.globalCompositeOperation = 'source-over';
    for (const c of CLOUD) { // long thin clouds, their undersides lit from below the horizon as it goes down
      const x = c.u * W, y = c.v * hz, w = c.w * W, h = Math.max(3, c.h * H), nearS = Math.exp(-Math.abs(x - sx) / (W * .5));
      g.save(); g.translate(x, y); g.scale(w, h); q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      const cc = mixc(mixc(mid, low, .4 + .4 * nearS), [255, 190, 150], .25 * (1 - night) * nearS);
      q.addColorStop(0, rgb(cc, .55 * (1 - night * .5))); q.addColorStop(1, rgb(cc, 0)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    }
    if (sy < hz + sr) { // the sun
      g.save(); g.beginPath(); g.rect(0, -oy, W, hz + oy); g.clip();
      g.fillStyle = rgb(mixc(sunC, [255, 250, 230], .4)); g.beginPath(); g.arc(sx, sy, sr, 0, TAU); g.fill(); g.restore();
    }
    // the far side of the city: low roofs and palms on the horizon (no domes)
    const farC = rgb(mixc(fogC, [40, 30, 36], .42));
    g.fillStyle = farC;
    for (const b of CITY) {
      const x = b.u * W * 1.1 - W * .05, w = M * .03 * b.w, h = M * .022 * b.h;
      g.fillRect(x, hz - h, w, h + 2);
      if (b.palm) Fk.palm(g, x + w * .5, hz - h, M * .04 * b.ps, farC);
    }
    // the ground: haze at the horizon, the earth darkening toward us; the long light across it
    q = g.createLinearGradient(0, hz, 0, H);
    q.addColorStop(0, rgb(mixc(fogC, low, .25))); q.addColorStop(.18, rgb(mixc(mulc([120, 92, 66], amb), fogC, .3))); q.addColorStop(1, rgb(mulc([44, 34, 27], amb)));
    g.fillStyle = q; g.fillRect(0, hz - 1, W, H - hz + 2);
    q = g.createRadialGradient(sx, hz, 0, sx, hz, W * .9); q.addColorStop(0, rgb(sunC, .22 * sunI)); q.addColorStop(1, rgb(sunC, 0));
    g.fillStyle = q; g.fillRect(0, hz, W, H - hz);

    // ---------- the camera comes in a little for the uncovering, and eases back for the mound ----------
    const K = 1 + (wide ? .22 : .14) * ease.io(seg(p, .53, .62)) - (wide ? .17 : .1) * ease.io(seg(p, .87, .95));
    const kx = PX(wide ? .9 : .4, BZ), ky = PY(.45, BZ);
    g.save(); g.translate(kx, ky); g.scale(K, K); g.translate(-kx, -ky);

    // the path, trodden paler; stones; shadows
    g.fillStyle = rgb(mulc([170, 140, 104], amb), .16);
    g.beginPath();
    const side = (sg) => { const out = []; for (let i = 1; i < 7; i++) { const [x, z] = PATH[i], [x0, z0] = PATH[i - 1], l = Math.hypot(x - x0, z - z0), nx = -(z - z0) / l, nz = (x - x0) / l, w = .9 + (i === 6 ? .6 : 0); out.push([PX(x + nx * w * sg, z + nz * w * sg * .3), PY(0, z + nz * w * sg * .3)]); } return out; };
    const A1 = side(1), A2 = side(-1).reverse();
    g.moveTo(PX(GATE.x - 1.2, WALL.z), PY(0, WALL.z)); A1.forEach(([x, y]) => g.lineTo(x, y)); A2.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(PX(GATE.x + 1.2, WALL.z), PY(0, WALL.z)); g.closePath(); g.fill();
    for (const o of STONES) { if (o.z < 2) continue; const x = PX(o.x, o.z), y = PY(0, o.z), r = o.r * SC(o.z); if (x < -9 || x > W + 9) continue; g.fillStyle = rgb(mixc(mulc(o.l > .5 ? [110, 92, 72] : [58, 46, 38], amb), fogC, fogK(o.z)), .8); g.beginPath(); g.ellipse(x, y, r, r * .4, 0, 0, TAU); g.fill(); }
    const shLen = mix(2.2, 4.6, sunK), shA = .3 * sunI;
    const shadow = (X, z, h, w = .3) => { if (shA < .01) return; const x = PX(X, z), y = PY(0, z), L = h * shLen * SC(z), ww = w * SC(z); g.fillStyle = `rgba(30,18,16,${shA.toFixed(3)})`; g.beginPath(); g.ellipse(x + L * .5, y + ww * .08, L * .5, ww * .2, 0, 0, TAU); g.fill(); };

    // the open grave on the near side (a pit, its far wall in shade), until the earth fills it
    const pitA = 1 - smooth(seg(p, .835, .865)), heapA = 1 - smooth(seg(p, .83, .862)), moundA = smooth(seg(p, .835, .865));
    if (pitA > 0) {
      const a = [PX(PIT.x0, PIT.z0), PY(0, PIT.z0)], b = [PX(PIT.x1, PIT.z0), PY(0, PIT.z0)], c = [PX(PIT.x1, PIT.z1), PY(0, PIT.z1)], e = [PX(PIT.x0, PIT.z1), PY(0, PIT.z1)];
      g.globalAlpha = pitA;
      g.fillStyle = rgb(mulc([60, 46, 36], amb)); g.beginPath(); g.moveTo(a[0] - 3, a[1] + 1); g.lineTo(b[0] + 3, b[1] + 1); g.lineTo(c[0] + 2, c[1] - 1); g.lineTo(e[0] - 2, e[1] - 1); g.closePath(); g.fill(); // its lip of trodden earth
      q = g.createLinearGradient(0, e[1], 0, a[1]); q.addColorStop(0, rgb(mulc([92, 68, 50], amb))); q.addColorStop(.45, rgb(mulc([34, 24, 20], amb))); q.addColorStop(1, '#0c0908');
      g.fillStyle = q; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(e[0], e[1]); g.closePath(); g.fill();
      g.globalAlpha = 1;
    }

    // ---------- the things in the scene, far to near ----------
    const items = [];
    const fineP = SC(30) * 10 > 60;
    for (const o of PALMS) {
      const x = PX(o.x, o.z), s = o.h * SC(o.z); if (x < -s * .6 || x > W + s * .6) continue;
      const k = fogK(o.z), cS = mixc(mixc(sil, [26, 24, 18], .3), fogC, k * .85), lS = mixc(cS, sunC, .42 * rimA * (1 - k * .7));
      items.push([o.z, () => palmS(g, x, PY(0, o.z), s, rgb(cS), rimA > .04 ? rgb(lS) : null, o.seed, .04 * Math.sin(T * .5 + o.seed), s > 60 && fineP)]);
    }
    // a near palm framing the left edge
    for (const [fx, z, h, sd] of [[wide ? .03 : .02, 4.6, 8.5, 41]]) {
      const X = (fx * W - vx) * z / f;
      const cS = mixc(sil, [20, 16, 12], .4);
      items.push([z, () => palmS(g, PX(X, z), PY(0, z), h * SC(z), rgb(cS), rimA > .04 ? rgb(mixc(cS, sunC, .5 * rimA)) : null, sd, .03 * Math.sin(T * .45 + sd), true)]);
    }
    for (const o of GRAVES) { // the old graves of the cemetery: low mounds, a stone at the head of some
      const x = PX(o.x, o.z), s = SC(o.z); if (x < -s * 2 || x > W + s * 2) continue;
      items.push([o.z, () => {
        const y = PY(0, o.z), k = fogK(o.z), w = o.l * s * .5, h = o.ht * s, dp = .7 * s * (EYE / o.z) * .5;
        g.fillStyle = rgb(mixc(mulc(mixc([112, 92, 72], [86, 72, 60], o.age), amb), fogC, k));
        g.beginPath(); g.ellipse(x, y, w, Math.max(1, dp), 0, 0, Math.PI); g.ellipse(x, y, w, h, 0, Math.PI, TAU); g.fill();
        if (rimA > .04) { g.strokeStyle = rgb(mixc(sunC, fogC, k * .6), (rimA * .6 * (1 - k)).toFixed(3)); g.lineWidth = Math.max(.6, s * .02); g.beginPath(); g.ellipse(x, y, w, h, 0, Math.PI * 1.05, Math.PI * 1.45); g.stroke(); }
        if (o.st) { g.fillStyle = rgb(mixc(mulc([70, 60, 52], amb), fogC, k)); g.fillRect(x + w * .78, y - h - s * .22, s * .1, s * .26); }
      }]);
    }
    // the wall with the gate of Bab al-Tibn (its form is art); the light beyond seen through the gate
    items.push([WALL.z + 6, () => {
      const x0 = PX(GATE.x - GATE.w / 2, WALL.z), x1 = PX(GATE.x + GATE.w / 2, WALL.z), y0 = PY(GATE.h, WALL.z), y1 = PY(0, WALL.z), r = (x1 - x0) / 2;
      q = g.createLinearGradient(0, y0 - r, 0, y1); q.addColorStop(0, rgb(mixc(low, mid, .2))); q.addColorStop(1, rgb(mixc(mulc([170, 130, 96], amb), low, .4)));
      g.fillStyle = q; g.beginPath(); g.moveTo(x0, y1); g.lineTo(x0, y0); g.arc((x0 + x1) / 2, y0, r, Math.PI, TAU); g.lineTo(x1, y1); g.closePath(); g.fill();
    }]);
    items.push([WALL.z, () => {
      const z = WALL.z, s = SC(z), y1 = PY(0, z), yt = PY(WALL.h, z), wc = rgb(mixc(mulc([82, 64, 50], amb), fogC, fogK(z) * .7)), lit = rgb(sunC, (.5 * rimA).toFixed(3));
      const gx0 = PX(GATE.x - GATE.w / 2, z), gx1 = PX(GATE.x + GATE.w / 2, z), gy = PY(GATE.h, z), r = (gx1 - gx0) / 2;
      g.save(); g.beginPath(); g.rect(-W, -H, W * 3, H * 3); g.moveTo(gx0, y1 + 1); g.lineTo(gx0, gy); g.arc((gx0 + gx1) / 2, gy, r, Math.PI, TAU); g.lineTo(gx1, y1 + 1); g.closePath(); g.clip('evenodd'); // the gate stays open
      g.fillStyle = wc; g.beginPath();
      g.rect(PX(WALL.x0, z), yt, PX(WALL.x1, z) - PX(WALL.x0, z), y1 - yt + 1);
      for (const tx of [GATE.x - 2.6, GATE.x + 2.6, WALL.x1 - .4]) g.rect(PX(tx - .9, z), PY(WALL.h + 1.2, z), 1.8 * s, (WALL.h + 1.2) * s + 1); // towers
      g.rect(PX(GATE.x - 1.75, z), PY(GATE.h + GATE.w / 2 + .5, z), 3.5 * s, (GATE.h + GATE.w / 2 + .5) * s + 1); // the gate's own block
      g.fill();
      g.fillStyle = rgb(mixc(mulc([56, 42, 34], amb), fogC, fogK(z) * .7)); g.beginPath(); for (let u = WALL.x0; u < WALL.x1; u += .9) g.rect(PX(u, z), yt - .45 * s, .5 * s, .45 * s); g.fill(); // its parapet
      g.fillStyle = lit; g.fillRect(PX(WALL.x0, z), yt - .45 * s, PX(WALL.x1, z) - PX(WALL.x0, z), Math.max(1, s * .04));
      g.restore();
      g.strokeStyle = rgb(mulc([40, 30, 24], amb)); g.lineWidth = Math.max(1, s * .12); g.beginPath(); g.moveTo(gx0, y1); g.lineTo(gx0, gy); g.arc((gx0 + gx1) / 2, gy, r, Math.PI, TAU); g.lineTo(gx1, y1); g.stroke();
    }]);
    // the earth taken from the grave, heaped at its foot end, and a spade in it (art)
    if (heapA > 0) items.push([HEAP.z, () => {
      const s = SC(HEAP.z), x0 = PX(HEAP.x0, HEAP.z), x1 = PX(HEAP.x1, HEAP.z), y = PY(0, HEAP.z), h = .55 * s;
      g.globalAlpha = heapA;
      g.strokeStyle = rgb(mulc([50, 40, 30], amb)); g.lineWidth = Math.max(1, s * .03); g.beginPath(); g.moveTo(x0 + (x1 - x0) * .4, y - h * .7); g.lineTo(x0 + (x1 - x0) * .32, y - h * 1.9); g.stroke();
      g.fillStyle = rgb(mulc([50, 40, 30], amb)); g.fillRect(x0 + (x1 - x0) * .3 - s * .06, y - h * 2.05, s * .12, s * .05);
      q = g.createLinearGradient(x0, 0, x1, 0); q.addColorStop(0, rgb(mulc([150, 114, 82], mixc(amb, sunC, .3)))); q.addColorStop(1, rgb(mulc([92, 70, 52], amb)));
      g.fillStyle = q; g.beginPath(); g.moveTo(x0 - s * .1, y + s * .05); g.quadraticCurveTo(x0 + (x1 - x0) * .2, y - h * 1.1, x0 + (x1 - x0) * .5, y - h); g.quadraticCurveTo(x1 - (x1 - x0) * .15, y - h * .9, x1 + s * .1, y + s * .05); g.closePath(); g.fill();
      g.fillStyle = rgb(mulc([60, 46, 36], amb), .6); for (let i = 0; i < 7; i++) { const u = (i + .5) / 7; g.beginPath(); g.ellipse(mix(x0, x1, u), y - h * Math.sin(u * Math.PI) * .7 + s * .02, s * .05, s * .025, 0, 0, TAU); g.fill(); }
      g.globalAlpha = 1;
    }]);
    // the fresh mound: plain earth, darker where it is new
    if (moundA > 0) items.push([(PIT.z0 + PIT.z1) / 2, () => {
      const z = (PIT.z0 + PIT.z1) / 2, s = SC(z), x0 = PX(PIT.x0 - .05, z), x1 = PX(PIT.x1 + .05, z), y = PY(0, z), h = .4 * s, dp = (PY(0, PIT.z0) - PY(0, PIT.z1)) * .6;
      g.globalAlpha = moundA;
      q = g.createLinearGradient(0, y - h, 0, y + dp); q.addColorStop(0, rgb(mulc([150, 112, 80], mixc(amb, sunC, .2 * sunI)))); q.addColorStop(1, rgb(mulc([66, 48, 36], amb)));
      const cx = (x0 + x1) / 2, rw = (x1 - x0) / 2;
      g.fillStyle = q; g.beginPath(); g.ellipse(cx, y, rw, Math.max(1, dp * .5), 0, 0, Math.PI); g.ellipse(cx, y, rw, h, 0, Math.PI, TAU); g.fill();
      g.strokeStyle = rgb(mixc(sunC, [200, 170, 150], night), (.25 + .25 * rimA).toFixed(3)); g.lineWidth = Math.max(.8, s * .012); g.beginPath(); g.ellipse(cx, y, rw, h, 0, Math.PI * 1.04, Math.PI * 1.62); g.stroke();
      g.fillStyle = rgb(mulc([70, 52, 40], amb), .5); for (let i = 0; i < 9; i++) { const u = (i + .5) / 9 * 2 - 1; g.beginPath(); g.ellipse(cx + u * rw * .85, y - h * Math.sqrt(1 - u * u * .72) * .55, s * .035, s * .016, 0, 0, TAU); g.fill(); } // clods
      g.globalAlpha = 1;
    }]);

    // the bier: carried (.02–.3), set down on the grave's far edge (.305–.345), uncovered toward the head (.6–.742), gone
    // into the grave behind the bowed men (.82–.85)
    const sB = PRO(p), [bxw, bzw] = p < .3 ? along(sB) : [0, BZ], walking = p > .02 && p < .3, bierA = 1 - smooth(seg(p, .828, .856));
    const liftM = p < .3 ? 1.36 : mix(1.36, .17 * BLM, ease.io(seg(p, .305, .345))), ph0 = sB * 3.1, bob = walking ? Math.abs(Math.sin(ph0)) * .025 : 0; // the rail's height (m)
    const flap = p < .7 ? ease.io(seg(p, .6, .645)) : 1 - ease.io(seg(p, .7, .742));
    const ambS = c01((amb[0] + amb[1] + amb[2]) / 765 * 1.08), topS = c01((EYE - liftM - .55) / bzw * 5);
    let lipPt = null;
    if (bierA > 0) {
      items.push([bzw, () => {
        const s = BLM * SC(bzw), x = PX(bxw, bzw), y = PY(liftM + bob - .17 * BLM, bzw);
        bier(g, x, y, s, { head: 1, amb: ambS, rim: rimA, rc: sunC.map(Math.round).join(','), top: topS, t: T, lift: flap, alpha: bierA });
        lipPt = lipOf(x, y, s, 1, topS, flap);
      }]);
      shadow(bxw - 1, bzw, liftM * .6 + .3, 1.2); shadow(bxw + .2, bzw, liftM * .6 + .3, 1.2);
    }
    // the men
    const MEN = [['gd'], ['nl'], ['nr'], ['fl'], ['fr'], ['am', { sash: '#6e6250' }], ['rw'], ['fo'], ['ms', { tail: true }]];
    const where = {};
    for (const [k, kit] of MEN) {
      if (k === 'ms' && (p < .37 || p > 1.04)) continue;
      const [X, z, bow, dk] = place(k, p), [X1, z1] = place(k, p + .004), [X0, z0] = place(k, p - .004);
      const v = Math.hypot(X1 - X0, z1 - z0) / .008, moving = v > 4 && !reduced, dir = moving && Math.abs(X1 - X0) > .004 ? Math.sign(X1 - X0) : dk >= 0 ? 1 : -1;
      const h = 1.7 * SC(z), x = PX(X, z), y = PY(0, z);
      const carry = BEAR[k] && p < .345, o = { pose: moving ? 1 : 0, ph: (X * 1.1 + z * .9) * (k === 'ms' ? 4.2 : 3.2), bow, rx: -.018 * dir, ry: -.012 }, kt = { ...kit, hem: !moving, arm: !moving && !(BEAR[k] && p < .345) };
      if (carry) { o.lamp = true; o.up = .55; }
      if (k === 'ms' && p > .455 && p < .535) { o.lamp = true; o.up = .5 * bell(seg(p, .455, .535)); }
      where[k] = [x, y, h, z];
      const reach = k === 'am' ? smooth(seg(p, .585, .602)) * (1 - smooth(seg(p, .742, .758))) : 0;
      items.push([z, () => {
        manM(g, Fk, x, y, h, dir, o, silC(z), rimC(z), reach > 0 ? { ...kt, arm: false } : kt);
        if (reach > 0 && lipPt) { // his arm from the shoulder (turned with the bow) to the lip of the drape
          const b = bow * .9, c = Math.cos(b), sn = Math.sin(b), shx = x + (.06 * c + .32 * sn) * h * dir, shy = y + (-.48 + .06 * sn - .32 * c) * h;
          const tx = mix(shx + .04 * h * dir, lipPt[0], reach), ty = mix(shy + .3 * h, lipPt[1], reach), ex = (shx + tx) / 2 + .02 * h * dir, ey = (shy + ty) / 2 + .06 * h;
          for (const [col, ox, oy2] of [[rimC(z), -.018 * h, -.012 * h], [silC(z), 0, 0]]) { g.fillStyle = col; g.beginPath(); Fk.limb(g, [[shx + ox, shy + oy2], [ex + ox, ey + oy2], [tx + ox, ty + oy2]], [.045 * h, .036 * h, .03 * h]); g.fill(); }
        }
      }]);
      shadow(X, z, 1.7);
    }
    // the dust of the earth going back in (.8–.89): dull earth-coloured smears, darker than the sky behind them, rising
    // low from the ground between the bowed men and the bier, and clods thrown in; no light comes from the grave
    const du = bell(seg(p, .8, .89));
    if (du > 0) items.push([7.7, () => {
      const dc = mixc(mulc([118, 92, 70], amb), fogC, .25);
      for (const o of DUST) {
        const x = PX(o.x * 1.3, 7.7) + Math.sin(T * .4 + o.ph) * 5, y = PY(o.y * .55 + .25 + .08 * Math.sin(T * .3 + o.ph), 7.7), r = (o.r + .5) * SC(7.7);
        g.save(); g.translate(x, y); g.scale(1.5, .62); q = g.createRadialGradient(0, 0, 0, 0, 0, r);
        q.addColorStop(0, rgb(dc, .62 * du)); q.addColorStop(.6, rgb(dc, .4 * du)); q.addColorStop(1, rgb(dc, 0));
        g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore();
      }
      if (!reduced) { g.fillStyle = rgb(mulc([64, 48, 36], amb), .85); for (let i = 0; i < 16; i++) { // clods in flight, from the near side into the pit
        const k = ((p - .8) * 55 + i / 16) % 1, sx0 = i % 2 ? -1.1 : 1.1, X = mix(sx0 * (.4 + (i % 4) * .15), (i % 5 - 2) * .25, k), Yh = .9 + 1.1 * k * (1 - k) * 2 - .9 * k * k;
        if (k > .05 && du > .15) { const sc = SC(7.6); g.beginPath(); g.ellipse(PX(X, 7.6), PY(Yh, 7.6), Math.max(1, .035 * sc), Math.max(.8, .026 * sc), k * 3, 0, TAU); g.fill(); } } }
    }]);
    items.sort((a, b) => b[0] - a[0]);
    for (const [, fn] of items) fn();

    // ---------- words cut from the captions, and the names ----------
    const fs = Math.max(12, Math.min(19, M * .026)), ls = Math.max(10.5, Math.min(14, M * .02));
    const lab = (txt, x, y, size, a, col, font) => { // a label kept inside the frame (the camera's push is undone for the test)
      if (a <= .01) return; g.font = `${size.toFixed(1)}px ${font || FONT.naskh}`; const hw = g.measureText(enTr(txt)).width / 2 + 6, sx0 = (x - kx) * K + kx;
      label(g, txt, x + (Math.max(hw, Math.min(W - hw, sx0)) - sx0) / K, y, size, a, col, font);
    };
    const gx = Math.max(44, PX(GATE.x, WALL.z)), gyy = PY(WALL.h + 1.9, WALL.z);
    lab('باب التبن', gx, gyy - SC(WALL.z) * .9, ls * 1.15, (reduced ? 0 : 1) * seg(p, -.05, .0) * (1 - seg(p, .2, .26)) * .9, '243,232,210', FONT.ui);
    lab('مقابر قريش', PX(wide ? 6 : 2.6, 18), PY(3.2, 18), ls * 1.15, (reduced ? 0 : seg(p, -.05, 0) * (1 - seg(p, .2, .26))) * .9, '243,232,210', FONT.ui);
    lab('مقابر قريش', PX(0, PIT.z0), PY(0, PIT.z0) + fs * 1.5, ls, reduced ? 0 : seg(p, .94, 1) * .85, '243,232,210', FONT.ui);
    lab('«شفير القبر»', PX(-.1, PIT.z0), PY(0, PIT.z0) + fs * 1.3, fs, reduced ? 0 : seg(p, .335, .36) * (1 - seg(p, .5, .53)));
    const nm = (k, txt, a, dy = 0) => { const w = where[k]; if (w && a > .01) lab(txt, w[0], w[1] - w[2] * 1.12 - dy, ls, a, '238,230,214', FONT.ui); };
    nm('am', 'أبو المضا', reduced ? .9 : seg(p, .1, .14) * (1 - seg(p, .25, .29)) + seg(p, .36, .4) * (1 - seg(p, .76, .8)));
    nm('ms', 'رسول السنديّ', reduced ? 0 : seg(p, .42, .45) * (1 - seg(p, .57, .6)), ls * 1.5);
    nm('rw', 'الرّوّاسيّ', reduced ? .9 : seg(p, .6, .63) * (1 - seg(p, .76, .8)), ls * 1.5);
    if (where.ms && where.am) lab('«اكشف وجهه للناس»', (where.ms[0] + where.am[0]) / 2, Math.min(where.ms[1] - where.ms[2] * 1.38, where.am[1] - where.am[2] * 1.38) - ls * 1.2, fs, reduced ? 0 : seg(p, .465, .485) * (1 - seg(p, .54, .56)));
    g.restore();

    // ---------- the air: rays of the low sun, motes, grain, vignette ----------
    g.globalCompositeOperation = 'lighter';
    const rayA = .03 * sunI, Lr = Math.hypot(W, H) * 1.2;
    if (rayA > .003) for (let i = 0; i < 7; i++) {
      const a0 = -.32 + i * .07 + Math.sin(i * 5.1) * .02, a1 = a0 + .025 + (i % 3) * .015;
      q = g.createRadialGradient(sx, sy, 0, sx, sy, Lr); q.addColorStop(0, rgb(sunC, rayA * 2)); q.addColorStop(.5, rgb(sunC, rayA * .5)); q.addColorStop(1, rgb(sunC, 0));
      g.fillStyle = q; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + Math.cos(a0) * Lr, sy + Math.sin(a0) * Lr); g.lineTo(sx + Math.cos(a1) * Lr, sy + Math.sin(a1) * Lr); g.closePath(); g.fill();
    }
    for (const m of MOTES) {
      const x = ((m.x + T * m.sp * .01 + p * .2) % 1) * W, y = hz * (.55 + m.y * .55) + Math.sin(T * .6 + m.ph) * 6, nearS = Math.exp(-Math.abs(x - sx) / (W * .4));
      g.fillStyle = rgb(sunC, (.45 * nearS * (sunI * .8 + .2) * (.5 + .5 * Math.sin(T * 1.3 + m.ph))).toFixed(3)); g.fillRect(x, y, m.r, m.r);
    }
    g.globalCompositeOperation = 'source-over';
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .07; g.fillStyle = st.pat; g.fillRect(0, -oy, W, Hc); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    q = g.createRadialGradient(vx, hz, M * .35, vx, hz, Math.hypot(W, H) * .75);
    q.addColorStop(0, 'rgba(8,6,10,0)'); q.addColorStop(1, `rgba(8,6,10,${(.48 + .2 * night).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
