(() => {
// على الجسر (al-Irshad 2:242–243, from al-Mufid's combined report, with Ibn 'Uqda the Zaydi and Ibn Akhi Tahir in its
// chains: the dashed chip on every caption). When he died al-Sindi b. Shahik brought in the fuqaha' and the notables of
// Baghdad, al-Haytham b. 'Adi among them; they looked at him, «لا أثر به من جراحٍ ولا خنق», and he made them witness that
// he died «حتف أنفه»; then he was brought out and set on the bridge at Baghdad, and it was cried «هذا موسى بن جعفر قد
// مات فانظروا إليه»; «فجعل الناس يتفرّسون في وجهه وهو ميّت»; al-Mufid's sentence on those who called him the Qa'im and
// Yahya b. Khalid's crier. al-Tusi's «ونودي عليه ببغداد على الجسر» and the 'Uyun 2:93 account (Sulayman b. Abi Ja'far, a
// different account) stay in the prose. No body is drawn: one draped bier (the spec in dev/phase2-brief.md, the same
// drawing as shafir's; S.nida.bier). Nothing is uncovered anywhere in this scene (owner decision; shafir keeps the only
// lift, its source says «كشف»): in the room the witnesses bend toward the head of the closed drape, on the bridge the
// people lean toward it.
// Everyone is a faceless silhouette with a small turban (zuqaq's manT), al-Sindi with a sword (never Harun's tall cap).
//   -.05–.29 (a) a room by day: the door's light, a high window; the bier on the floor; al-Sindi at its foot; six men
//            come in (.02–.13) and stand at its head; they bend toward the head of the closed drape (.125–.22):
//            «لا أثر به من جراحٍ ولا خنق»; they raise a hand (.215–.26): «فشهدوا على ذلك»
//   .29      a dip to dark
//   .295–.6  (b) the Tigris by day, seen from the near bank; a bridge of boats into the haze; four bearers set the bier
//            down on it crosswise (.3–.35) and step back (.35–.39); the crier comes to its foot (.34–.38) and calls
//            (.38–.57): «فانظروا إليه»; people gather on both banks and walk out onto the bridge from both ends (.33–.62)
//   .6–.8    (c) the camera comes down onto the bridge among the people (.58–.7): they lean toward the closed drape
//            (.61–.69); nothing is uncovered
//   .8–1.05  (d) back up and out over the bank (.8–.9): the crier calls again (.84–.97), more people on the bank, the sun
//            a little warmer (still day)
// Invented: the room, its door and window and their light, the number of witnesses (6) and where they stand, their
// raised hands (a witness's gesture), al-Sindi's sword and gesture, the bier's shape and drape (the shared spec), the 4 bearers, the bridge of
// boats and its rails, the river's width, the two boats, the far bank's houses and palms, the birds, the number of
// people and where they stand, the crier's place and raised hand and the rings of his voice, the hour and the light,
// the sun's track on the water, the slow push-in in the room, the camera's moves, the short dip to dark at .29.
const R = rng(242);
const ZN = 16, ZF = 100, DECK = 1.3, ZB = 24, BL = 2.2, DW = 2.5; // near bank's edge, far bank's waterline, deck top, the bier's place, its length (m)
const bell = (k) => Math.sin(c01(k) * Math.PI);
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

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

// a man on foot, made to read as a man: bayt's manM, copied below (only its sash changed, marked) (the kit's figure with broad shoulders, a
// turban wound over the kit's head and the turn of its cloth, a sash at the waist); then, when he is large enough to see
// them (h > 70 px), the flare of his robe's hem and his near arm in its sleeve (none when that hand is busy: o.lamp, the
// kit's raised arm; o.noArm, the witness's raised hand). Same units and pose as the kit's man(); returns its hand point.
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
  g.save(); g.translate(0, -.48); g.rotate(bow * .5); g.translate(0, .48); // nida: the sash tilts a little with a bow, in a darker cloth, so a row of men never reads as a rail
  g.fillStyle = kit.sash || 'rgba(58,44,30,.8)'; g.fillRect(-.136 - sw * .02, -.535, .27 + sw * .04, .046); // the sash
  g.beginPath(); g.moveTo(.09, -.49); g.lineTo(.135, -.37); g.lineTo(.1, -.36); g.lineTo(.07, -.48); g.closePath(); g.fill(); // its knotted end
  g.fillStyle = 'rgba(255,214,150,.1)'; g.fillRect(-.136 - sw * .02, -.535, .27 + sw * .04, .007);
  g.restore();
  if (kit.keys) { // a ring of iron keys at the sash
    g.strokeStyle = '#8a8274'; g.lineWidth = .009; g.beginPath(); g.arc(.115, -.455, .024, 0, TAU); g.stroke();
    for (const [dx, ln] of [[-.012, .09], [.006, .11], [.022, .08]]) {
      g.beginPath(); g.moveTo(.115 + dx, -.432); g.lineTo(.118 + dx * 1.6, -.432 + ln); g.lineTo(.135 + dx * 1.6, -.432 + ln); g.stroke();
    }
  }
  g.restore();
  return hp;
}
function manT(g, x, y, h, dir, o, col, rim) {
  const Fk = S.sath.F, big = h > 70, walk = o.pose === 1, bow = (o.bow || 0) * .9, sw = walk ? Math.sin(o.ph || 0) : 0, arm = !o.lamp && !o.noArm;
  const extra = (fill, dx, dy) => {
    g.save(); g.translate(x, y); g.scale(h * dir, h); g.translate(dx, dy); g.fillStyle = fill;
    if (!walk) { g.beginPath(); g.moveTo(-.135, -.17); g.quadraticCurveTo(-.155, -.06, -.178, 0); g.lineTo(.182, 0); g.quadraticCurveTo(.162, -.06, .14, -.17); g.closePath(); g.fill(); } // the robe's hem, flaring
    if (arm) { // the near arm in its sleeve, and the hand
      g.translate(0, -.48); g.rotate(bow); g.translate(0, .48);
      g.beginPath(); Fk.limb(g, [[.07, -.8], [.125 + sw * .03, -.64], [.145 + sw * .07, -.48]], [.056, .05, .046]); g.fill();
      g.beginPath(); g.ellipse(.148 + sw * .07, -.452, .026, .034, .2, 0, TAU); g.fill();
    }
    g.restore();
  };
  if (big && rim) extra(rim, o.rx || 0, o.ry ?? -.016);
  const hp = manM(g, Fk, x, y, h, dir, o, col, rim);
  if (big) {
    extra(col, 0, 0);
    g.save(); g.translate(x, y); g.scale(h * dir, h); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,226,180,.14)'; g.lineWidth = .008;
    if (!walk) { g.beginPath(); g.moveTo(-.172, -.014); g.lineTo(.176, -.014); g.stroke(); } // the hem's edge
    if (arm) { g.translate(0, -.48); g.rotate(bow); g.translate(0, .48); g.beginPath(); g.moveTo(.03, -.76); g.quadraticCurveTo(.085, -.63, .108, -.5); g.stroke(); } // the sleeve's back edge
    g.restore();
  }
  return hp;
}
// al-Sindi: a turbaned man with a sword at his side, its scabbard out behind him (his mark here; Harun's tall cap is not his)
function sindi(g, x, y, h, dir, o, col, rim) {
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.lineCap = 'round';
  const sw = (c, w, dx = 0, dy = 0) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-.02 + dx, -.5 + dy); g.quadraticCurveTo(-.2 + dx, -.4 + dy, -.31 + dx, -.27 + dy); g.stroke(); };
  if (rim) sw(rim, .034, o.rx || 0, o.ry ?? -.016);
  sw('#2a2018', .028); sw('rgba(150,120,80,.5)', .006, 0, -.008);
  g.fillStyle = '#5a4a32'; g.fillRect(-.03, -.53, .02, .05); // the hilt
  g.restore();
  return manT(g, x, y, h, dir, o, col, rim);
}
// a right hand raised from the elbow, open, beside the head (their witness, «فشهدوا»: the gesture is art); k 0..1
function oath(g, x, y, h, dir, k, col, rim, rx, ry) {
  if (k <= .01) return;
  const P = [[.05, -.78], [.21, -.64], [mix(.25, .23, k), mix(-.66, -.88, k)]], Wd = [.036, .028, .024];
  for (const [c, dx, dy] of rim ? [[rim, rx, ry], [col, 0, 0]] : [[col, 0, 0]]) {
    g.save(); g.translate(x, y); g.scale(h * dir, h); g.translate(dx, dy); g.fillStyle = c;
    g.beginPath(); S.sath.F.limb(g, P, Wd); g.fill(); g.beginPath(); g.ellipse(P[2][0], P[2][1] - .016, .02, .032, -.15, 0, TAU); g.fill();
    g.restore();
  }
}
const shadowE = (g, x, y, w, a) => { g.fillStyle = `rgba(6,6,4,${a.toFixed(3)})`; g.beginPath(); g.ellipse(x, y, w, w * .16, 0, 0, TAU); g.fill(); };

// ---------- (a) the room ----------
const BLOTS = Array.from({ length: 60 }, () => ({ u: R(), v: R(), r: .4 + R(), l: R() > .5 }));
const DUST = Array.from({ length: 50 }, () => ({ u: R(), v: R(), sp: .02 + R() * .04, ph: R() * TAU }));
// the six men: [x from the head end in bier-lengths, row 0 front | 1 back, when he comes in]
const WIT = [[-.16, 0, .03], [-.05, 1, .045], [-.4, 0, .06], [-.3, 1, .075], [-.64, 0, .09], [-.54, 1, .1]];

function room(g, Fk, p, T, W, H, wide) {
  const { glow, label } = Fk;
  const s = wide ? Math.min(W * .27, H * .42) : W * .5, bx = wide ? W * .37 : W * .53, fy = wide ? H * .82 : H * .87;
  const wy = fy - s * .1, h = s * .8, hd = -1, headX = bx - s * .5;
  const doorL = wide ? bx - s * 1.35 : -W * .1, doorR = doorL + s * .42, doorT = wy - h * 1.32;
  // a slow push-in through the moment
  const zm = 1 + .07 * smooth(seg(p, -.05, .28)), zx = bx - s * .2, zy = fy - h * .5;
  g.save(); g.translate(zx, zy); g.scale(zm, zm); g.translate(-zx, -zy);
  // the back wall: plaster over brick courses, the light falling off from the door; a darker dado; the ceiling's shade
  let q = g.createLinearGradient(0, 0, W, 0);
  q.addColorStop(0, '#62563f'); q.addColorStop(.32, '#4b4234'); q.addColorStop(1, '#2a251e');
  g.fillStyle = q; g.fillRect(-W * .1, -H * .1, W * 1.2, wy + H * .1);
  for (const b of BLOTS) { g.fillStyle = b.l ? 'rgba(255,236,200,.022)' : 'rgba(0,0,0,.045)'; g.beginPath(); g.ellipse(b.u * W, b.v * wy, s * .5 * b.r, s * .2 * b.r, 0, 0, TAU); g.fill(); }
  const ch = s * .085; g.lineWidth = 1;
  for (let i = 1, y = wy - ch; y > 0; i++, y -= ch) {
    g.strokeStyle = 'rgba(0,0,0,.08)'; g.beginPath(); g.moveTo(-W * .1, y); g.lineTo(W * 1.1, y); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,.06)'; g.beginPath(); for (let x = (i % 2) * s * .14 - W * .1; x < W * 1.1; x += s * .28) { g.moveTo(x, y); g.lineTo(x, y + ch); } g.stroke();
  }
  g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(-W * .1, wy - h * .38, W * 1.2, h * .38);
  g.fillStyle = 'rgba(255,236,200,.06)'; g.fillRect(-W * .1, wy - h * .38, W * 1.2, Math.max(1, s * .006));
  q = g.createLinearGradient(0, -H * .1, 0, wy - h * 1.2); q.addColorStop(0, 'rgba(8,7,5,.75)'); q.addColorStop(1, 'rgba(8,7,5,0)');
  g.fillStyle = q; g.fillRect(-W * .1, -H * .1, W * 1.2, wy - h * 1.2 + H * .1);
  // the floor: packed earth with a seam of tiles toward us
  q = g.createLinearGradient(0, wy, 0, H); q.addColorStop(0, '#41382c'); q.addColorStop(1, '#14110d');
  g.fillStyle = q; g.fillRect(-W * .1, wy, W * 1.2, H * 1.1 - wy);
  g.strokeStyle = 'rgba(0,0,0,.18)'; g.beginPath();
  for (let k = 1; k < 7; k++) { const y = wy + (H - wy) * (k / 7) ** 1.6; g.moveTo(-W * .1, y); g.lineTo(W * 1.1, y); }
  for (let k = -8; k <= 8; k++) { g.moveTo(bx + k * s * .2, wy); g.lineTo(bx + k * s * .2 * 2.6, H * 1.1); }
  g.stroke();
  g.strokeStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.moveTo(-W * .1, wy); g.lineTo(W * 1.1, wy); g.stroke();
  // the door: daylight beyond it, its light spilling over the floor toward us
  q = g.createLinearGradient(0, doorT, 0, wy); q.addColorStop(0, '#f6e7c6'); q.addColorStop(.7, '#ecd2a0'); q.addColorStop(1, '#c9a874');
  g.fillStyle = q; g.fillRect(doorL, doorT, doorR - doorL, wy - doorT);
  g.fillStyle = '#17120d'; g.fillRect(doorL - s * .03, doorT - s * .04, doorR - doorL + s * .06, s * .045); g.fillRect(doorL - s * .03, doorT, s * .03, wy - doorT); g.fillRect(doorR, doorT, s * .03, wy - doorT);
  g.globalCompositeOperation = 'lighter';
  q = g.createLinearGradient(0, wy, 0, H); q.addColorStop(0, 'rgba(236,206,150,.3)'); q.addColorStop(1, 'rgba(236,206,150,0)');
  g.fillStyle = q; g.beginPath(); g.moveTo(doorL, wy); g.lineTo(doorR, wy); g.lineTo(doorR + s * .9, H); g.lineTo(doorL - s * .3, H); g.closePath(); g.fill();
  glow(g, (doorL + doorR) / 2, wy - h * .5, s * 1.1, '240,214,160', .28);
  // a high window: its shaft falls across the room onto the floor where the men stand (not on the bier)
  const wx = headX - s * .35, wyy = wy - h * 1.62;
  q = g.createLinearGradient(wx, wyy, wx + s * .2, fy); q.addColorStop(0, 'rgba(250,226,180,.16)'); q.addColorStop(1, 'rgba(250,226,180,.02)');
  g.fillStyle = q; g.beginPath(); g.moveTo(wx - s * .06, wyy); g.lineTo(wx + s * .06, wyy); g.lineTo(wx + s * .02, fy + s * .05); g.lineTo(wx - s * .3, fy + s * .05); g.closePath(); g.fill();
  for (const m of DUST) {
    const v = (m.v + T * m.sp) % 1, xx = mix(wx, wx - s * .14, v) + (m.u - .5) * s * .16 * (.4 + v), yy = mix(wyy, fy, v) + Math.sin(T + m.ph) * 3;
    g.fillStyle = `rgba(255,236,200,${(.35 * (.5 + .5 * Math.sin(T * 1.3 + m.ph))).toFixed(3)})`; g.fillRect(xx, yy, 1.4, 1.4);
  }
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#14100c'; g.fillRect(wx - s * .07, wyy - s * .14, s * .14, s * .14);
  g.fillStyle = 'rgba(248,226,186,.85)'; for (let i = 0; i < 3; i++) g.fillRect(wx - s * .055 + i * s * .042, wyy - s * .125, s * .028, s * .11);
  // the bier on the floor, side-on, its head to the left; the drape stays closed (owner decision): they bend toward its head
  const bend = smooth(seg(p, .125, .16)) * (1 - smooth(seg(p, .195, .22)));
  shadowE(g, bx, fy + s * .005, s * .62, .35);
  // the back row first, then the bier, then the front row
  const silB = 'rgb(24,20,17)', silF = 'rgb(17,14,12)', rimc = 'rgba(244,214,160,.42)';
  const witness = (row) => WIT.forEach(([dx, r, a], i) => {
    if (r !== row) return;
    const k = ease.io(seg(p, a, a + .04)); if (p < a - .002) return;
    const x1 = headX + dx * s - (r ? s * .04 : 0), x0 = doorL + (doorR - doorL) * .5, xx = mix(x0, x1, k);
    const hh = h * (r ? .93 : 1) * (.96 + (i % 3) * .025), yy = fy - (r ? s * .05 : 0);
    const hand = seg(p, .215 + i * .006, .235 + i * .006) * (1 - seg(p, .27, .285));
    const o = { pose: k > 0 && k < 1 ? 1 : 0, ph: k * 9 + i, bow: bend * (r ? .22 : .5) * (dx > -.5 ? 1 : .6), noArm: hand > .01, rx: -2 / hh, ry: -1.5 / hh };
    g.globalAlpha = c01((xx - doorL) / (s * .12)) * .3 + .7;
    if (!r) shadowE(g, xx + h * .02, yy + 2, h * .16, .3);
    oath(g, xx, yy, hh, 1, ease.out(hand), r ? silB : silF, rimc, o.rx, o.ry); // under the body, so its edge never crosses it
    manT(g, xx, yy, hh, 1, o, r ? silB : silF, rimc);
    g.globalAlpha = 1;
  });
  witness(1);
  bier(g, bx, fy, s, { head: hd, amb: .62, rim: .55, rc: '244,214,160', top: .35, t: T });
  witness(0);
  // al-Sindi at the foot, turned to them: his hand out as they come in, and again when he makes them witness
  const sg = Math.max(seg(p, .03, .05) * (1 - seg(p, .11, .13)), seg(p, .2, .22) * (1 - seg(p, .27, .285)));
  const sx = bx + s * .76;
  shadowE(g, sx, fy + 2, h * .16, .3);
  sindi(g, sx, fy, h * 1.02, -1, { lamp: sg > 0, up: sg * .25, rx: 2 / h, ry: -1.5 / h }, 'rgb(16,15,18)', 'rgba(244,214,160,.32)');
  // the words cut from the caption
  const ls = Math.max(14, Math.min(22, s * .06));
  label(g, '«لا أثر به من جراحٍ ولا خنق»', bx, fy - s * .78, ls, seg(p, .15, .165) * (1 - seg(p, .2, .215)));
  label(g, '«فشهدوا على ذلك»', headX - s * .3, fy - h * 1.32, ls, seg(p, .225, .24) * (1 - seg(p, .27, .285)));
  g.restore();
  q = g.createRadialGradient(bx, fy - h * .5, s * .5, bx, fy - h * .5, Math.hypot(W, H) * .8);
  q.addColorStop(0, 'rgba(6,5,4,0)'); q.addColorStop(1, 'rgba(6,5,4,.62)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
}

// ---------- (b–d) the river: a pinhole camera in metres; x right, y up, z away; the water at y 0 ----------
const FARB = Array.from({ length: 90 }, () => ({ x: (R() - .5) * 300, z: ZF + 4 + R() ** 1.4 * 60, w: 5 + R() * 12, h: 2.8 + R() * 4.6, c: R(), win: R() > .55 })).sort((a, b) => b.z - a.z);
const FARP = Array.from({ length: 46 }, () => ({ x: (R() - .5) * 300, z: ZF + 3 + R() ** 1.2 * 60, h: 7 + R() * 6 })).sort((a, b) => b.z - a.z);
const RIP = Array.from({ length: 300 }, () => ({ x: (R() - .5) * 140, z: ZN + 1 + R() ** 1.6 * (ZF - ZN - 1), l: .8 + R() * 2.6, lt: R() > .45, sp: .3 + R() * .5, a: R() }));
const GLIT = Array.from({ length: 150 }, () => ({ z: ZN + 2 + R() ** 1.8 * (ZF - ZN - 2), u: (R() - .5) * 2, ph: R() * TAU, f: 1 + R() * 2 }));
const HULLS = Array.from({ length: 24 }, (_, i) => ZN + 2 + i * 3.6).filter((z) => z < ZF - 2);
const WEAR = Array.from({ length: 60 }, () => ({ x: (R() - .5) * 4.4, z: ZN + 1 + R() * (ZF - ZN - 3), r: .25 + R() * .6, l: R() > .6 }));
const STONES = Array.from({ length: 140 }, () => ({ x: (R() - .5) * 60, z: -8 + R() * 22.5, r: .04 + R() * .14, l: R() > .5 }));
const BIRDS = Array.from({ length: 5 }, () => ({ y: .12 + R() * .3, sp: .012 + R() * .012, ph: R(), s: .7 + R() * .5 }));
// people: on the far bank (small, in the haze), on the near bank (large, from behind), on the bridge (from both ends)
const gauss = () => (R() + R() + R() - 1.5) / 1.5;
const FARC = Array.from({ length: 170 }, (_, i) => ({ x: gauss() * (i % 3 ? 26 : 60), z: ZF + 2.6 + R() * 4.5, a: .32 + (i / 170) * .28 + R() * .02, h: .9 + R() * .14, d: R() > .5 ? 1 : -1, c: R() })).sort((a, b) => b.z - a.z);
// the near bank: they stand along the quay, off the line from us to the bier (x 2–7.5 kept clear)
const NEARC = [];
for (let i = 0; i < 46; i++) {
  const cl = [-3.5, 0, 9.5, 13, 17.5, 22][i % 6]; let x = cl + gauss() * 2.2; if (x > 1.6 && x < 7.8) x = x < 4.7 ? 1.6 - R() * 2 : 7.8 + R() * 2;
  NEARC.push({ x, z: 9.6 + R() * 4.8, a: i >= 30 ? .82 + R() * .07 : .34 + (i / 30) * .2, h: .9 + R() * .16, d: x < 4.5 ? 1 : -1, bow: R() * .14, c: R() });
}
NEARC.sort((a, b) => b.z - a.z);
// the bridge: from the far end, a crowd behind the bier; from the near end, people on its left side and at its ends
const DECKC = [];
for (let i = 0; i < 34; i++) {
  const kind = i % 6 < 3 ? 'far' : i % 6 < 5 ? 'left' : 'end', late = i >= 26;
  let x, z;
  if (kind === 'far') { x = (R() - .5) * 4.4; z = ZB + 1.3 + R() ** 1.3 * 9; }
  else if (kind === 'left') { x = -1.2 - R() * 1.1; z = ZB - 1.4 - R() * 5; }
  else { x = R() > .5 ? -1.85 - R() * .3 : 1.85 + R() * .3; z = ZB + (R() - .5) * 1.2; if (x > 0 && z < ZB) z = ZB + .4; }
  DECKC.push({ x, z, zs: kind === 'far' ? ZF - 1.5 : ZN + 1.2, a: late ? .82 + R() * .06 : .35 + R() * .2, dur: kind === 'far' ? .07 : .05, h: .92 + R() * .13, bow: .28 + R() * .24, c: R(), ph: R() * 5 });
}
const BEAR = [[-1.45, -.45], [1.45, -.45], [-1.45, .45], [1.45, .45]]; // x, z offset from the bier's centre

// the camera along p: [p, x, y, z, vx (fraction of W), hy (fraction of H)]
const CAMD = [[.29, 10.5, 7.2, -1.5, .62, .36], [.58, 10.2, 6.9, 1, .62, .36], [.7, .8, 2.5, 17.2, .46, .5], [.79, .78, 2.47, 17.6, .46, .5], [.9, 14, 10.5, -8, .6, .34], [1.05, 14.1, 10.6, -8.5, .6, .34]];
const CAMM = [[.29, 5.2, 6.6, 1, .8, .54], [.58, 5, 6.3, 3, .8, .54], [.7, .5, 2.4, 15.6, .53, .62], [.79, .48, 2.38, 16, .53, .62], [.9, 7, 9, -6, .78, .52], [1.05, 7.1, 9.1, -6.5, .78, .52]];
function camAt(p, K) {
  if (p <= K[0][0]) return K[0].slice(1);
  for (let i = 1; i < K.length; i++) if (p <= K[i][0]) { const k = ease.io(seg(p, K[i - 1][0], K[i][0])); return K[i].slice(1).map((v, j) => mix(K[i - 1][j + 1], v, k)); }
  return K[K.length - 1].slice(1);
}

function river(g, Fk, p, T, W, H, wide) {
  const { glow, palm, label } = Fk;
  const [cx, cy, cz, vxf, hyf] = camAt(p, wide ? CAMD : CAMM);
  const F = wide ? W * .82 : H * .64, vx = W * vxf, hy = H * hyf;
  const SC = (z) => F / Math.max(.3, z - cz), PX = (x, z) => vx + (x - cx) * SC(z), PY = (y, z) => hy + (cy - y) * SC(z);
  const warm = smooth(seg(p, .8, 1)) * .55;
  const HZ = mixc([212, 204, 180], [222, 196, 160], warm), SUN = mixc([255, 240, 206], [255, 214, 158], warm);
  const fog = (z) => 1 - Math.exp(-Math.max(0, z - cz) / 95);
  const fc = (c, z, k = .85) => mixc(c, HZ, fog(z) * k);
  const sunX = wide ? W * .18 : W * .22, sunY = wide ? hy * .3 : hy * .5;
  const rimA = (z) => (.48 * (1 - fog(z))).toFixed(3), RC = `${SUN[0]},${SUN[1]},${SUN[2]}`;
  // ----- the sky -----
  let q = g.createLinearGradient(0, 0, 0, hy);
  q.addColorStop(0, rgb(mixc([86, 118, 150], [96, 116, 140], warm))); q.addColorStop(.62, rgb(mixc([164, 178, 184], [178, 176, 168], warm))); q.addColorStop(1, rgb(HZ));
  g.fillStyle = q; g.fillRect(0, 0, W, hy + 2);
  g.globalCompositeOperation = 'lighter';
  glow(g, sunX, sunY, Math.min(W, H) * .9, `${SUN[0]},${SUN[1] - 20},${SUN[2] - 50}`, .26); glow(g, sunX, sunY, Math.min(W, H) * .05, '255,250,236', .95); glow(g, sunX, sunY, Math.min(W, H) * .2, '255,244,220', .22);
  g.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 6; i++) { // long thin clouds (art)
    const y = hy * (.12 + i * .1), x = ((i * .37 + T * .002) % 1.4 - .2) * W;
    g.fillStyle = `rgba(250,246,236,${(.08 + (i % 3) * .03).toFixed(3)})`; g.beginPath(); g.ellipse(x, y, W * (.16 + (i % 2) * .1), hy * .012, 0, 0, TAU); g.fill();
  }
  for (const b of BIRDS) { // a few birds crossing (art)
    const x = (((b.ph + T * b.sp) % 1.2) - .1) * W, y = hy * b.y + Math.sin(T * .7 + b.ph * 9) * 6, s = 5 * b.s * (wide ? 1.2 : 1), fl = Math.sin(T * 7 + b.ph * 20) * .5;
    g.strokeStyle = 'rgba(40,40,40,.55)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - s, y - s * fl); g.quadraticCurveTo(x - s * .4, y - s * .5, x, y); g.quadraticCurveTo(x + s * .4, y - s * .5, x + s, y - s * fl); g.stroke();
  }
  // ----- the far bank: land in the haze, houses, palms, people -----
  const yFb = PY(2.2, ZF + 2.5), yFw = PY(0, ZF);
  q = g.createLinearGradient(0, hy - 2, 0, yFb); q.addColorStop(0, rgb(fc([150, 132, 100], ZF + 200, .95))); q.addColorStop(1, rgb(fc([128, 110, 82], ZF + 2, .8)));
  g.fillStyle = q; g.fillRect(0, hy - 2, W, yFb - hy + 3);
  let pi = 0;
  const palmTo = (zmin) => { while (pi < FARP.length && FARP[pi].z > zmin) { const pm = FARP[pi++]; palm(g, PX(pm.x, pm.z), PY(2.2, pm.z), pm.h * SC(pm.z), rgb(fc([46, 52, 34], pm.z, .9))); } };
  for (const b of FARB) {
    palmTo(b.z);
    const x0 = PX(b.x, b.z), x1 = PX(b.x + b.w, b.z), y0 = PY(2.2, b.z), y1 = PY(2.2 + b.h, b.z);
    if (x1 < -20 || x0 > W + 20) continue;
    const c = fc(mixc([136, 112, 80], [160, 136, 100], b.c), b.z, .82);
    g.fillStyle = rgb(c); g.fillRect(x0, y1, x1 - x0, y0 - y1);
    g.fillStyle = rgb(mixc(c, [255, 240, 210], .25)); g.fillRect(x0, y1, x1 - x0, Math.max(1, (y0 - y1) * .05)); // the sun on the parapet
    if (b.win && x1 - x0 > 8) { g.fillStyle = rgb(mixc(c, [30, 26, 20], .45)); const ww = Math.max(1, (x1 - x0) * .08); for (let k = .25; k < .8; k += .25) g.fillRect(mix(x0, x1, k), mix(y1, y0, .35), ww, Math.max(1, (y0 - y1) * .16)); }
  }
  palmTo(-1e9);
  g.fillStyle = rgb(fc([104, 88, 64], ZF + 1, .7)); g.fillRect(0, yFb, W, yFw - yFb + 1); // the bank's slope into the water
  g.fillStyle = 'rgba(255,244,220,.18)'; g.fillRect(0, yFb, W, 1);
  if (!wide) { // on a phone the far bank's people are one crowd, its heads along the top (no figure under 22 px)
    const k = seg(p, .32, .6), z = ZF + 4.2, y0 = PY(2.2, z), hh = 1.7 * SC(z);
    if (k > 0) {
      g.fillStyle = rgb(fc([40, 36, 30], z, .66)); g.beginPath(); g.moveTo(PX(-52, z), y0);
      for (let x = -52; x <= 52; x += .45) { const on = c01((46 * k - Math.abs(x + 3)) / 4), n = .5 * Math.sin(x * 3.3) + .3 * Math.sin(x * 7.1 + 1) + .2 * Math.sin(x * 1.3); g.lineTo(PX(x, z), y0 - on * hh * (.8 + .16 * n)); }
      g.lineTo(PX(52, z), y0); g.closePath(); g.fill();
    }
  }
  if (wide) for (const c of FARC) { // the people on the far bank
    const k = seg(p, c.a, c.a + .03); if (k <= 0) continue;
    const hh = 1.72 * c.h * SC(c.z), xx = PX(c.x, c.z); if (xx < -20 || xx > W + 20) continue;
    g.globalAlpha = k; manT(g, xx, PY(2.2, c.z), hh, c.d, { bow: .05 }, rgb(fc(mixc([38, 34, 30], [58, 48, 40], c.c), c.z, .72)), null); g.globalAlpha = 1;
  }
  // ----- the water: the haze on it far off, the sky's blue near; the far bank's reflection; ripples drifting downstream -----
  const yNw = PY(0, ZN);
  q = g.createLinearGradient(0, yFw, 0, Math.max(yFw + 1, yNw)); q.addColorStop(0, rgb(mixc(HZ, [150, 150, 130], .25))); q.addColorStop(.4, rgb(mixc([108, 120, 110], HZ, .2 * (1 - warm)))); q.addColorStop(1, rgb([52, 66, 64]));
  g.fillStyle = q; g.fillRect(0, yFw, W, H - yFw);
  g.save(); g.beginPath(); g.rect(0, yFw, W, H - yFw); g.clip();
  g.fillStyle = rgb(fc([92, 84, 64], ZF, .6), .5); g.fillRect(0, yFw, W, (yFw - yFb) * 2.2);
  for (const b of FARB) { // the houses upside down in the water, faint
    if (b.z > ZF + 30) continue;
    const x0 = PX(b.x, b.z), x1 = PX(b.x + b.w, b.z), y0 = PY(-2.2, b.z), y1 = PY(-2.2 - b.h, b.z);
    g.fillStyle = rgb(fc([120, 100, 72], b.z, .75), .22); g.fillRect(x0, y0, x1 - x0, (y1 - y0) * .8);
  }
  for (const r of RIP) {
    const x = r.x + ((T * r.sp * .6 + r.a * 9) % 9) - 4.5, z = r.z; if (z <= cz + .5) continue;
    const y = PY(0, z), x0 = PX(x, z), x1 = PX(x + r.l, z); if (x1 < 0 || x0 > W) continue;
    const near = 1 - fog(z);
    g.strokeStyle = r.lt ? `rgba(236,232,214,${(.1 + .16 * near).toFixed(3)})` : `rgba(26,34,34,${(.12 + .2 * near).toFixed(3)})`;
    g.lineWidth = Math.max(.6, .05 * SC(z)); g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  }
  g.globalCompositeOperation = 'lighter'; // the sun's track on the water, glinting
  for (const s of GLIT) {
    if (s.z <= cz + .5) continue;
    const y = PY(0, s.z), sp = (y - hy) * .55, x = sunX + s.u * sp, f = Math.max(0, Math.sin(T * s.f + s.ph)) ** 6;
    if (f < .02) continue;
    g.fillStyle = `rgba(${SUN[0]},${SUN[1]},${SUN[2]},${(.7 * f).toFixed(3)})`; g.fillRect(x - .03 * SC(s.z), y, .06 * SC(s.z) + 1, 1.2);
  }
  glow(g, sunX, yFw + (yNw - yFw) * .15, (yNw - yFw) * .6, `${SUN[0]},${SUN[1]},${SUN[2]}`, .12);
  g.globalCompositeOperation = 'source-over';
  g.restore(); // the water's clip
  // two boats (art): one with a furled sail out on the water, one moored by the near bank
  const boat = (x, z, len, mast) => {
    if (z <= cz + 1) return;
    const s = SC(z), xx = PX(x, z), yy = PY(0, z), c = rgb(fc([34, 28, 22], z, .7));
    g.fillStyle = 'rgba(20,26,26,.25)'; g.beginPath(); g.ellipse(xx, yy + s * .25, len * s * .5, s * .22, 0, 0, TAU); g.fill();
    g.fillStyle = c; g.beginPath(); g.moveTo(xx - len * s * .55, yy - s * .55); g.quadraticCurveTo(xx - len * s * .3, yy + s * .2, xx, yy + s * .15); g.quadraticCurveTo(xx + len * s * .3, yy + s * .2, xx + len * s * .55, yy - s * .55); g.lineTo(xx + len * s * .4, yy - s * .3); g.lineTo(xx - len * s * .4, yy - s * .3); g.closePath(); g.fill();
    if (mast) { g.strokeStyle = c; g.lineWidth = Math.max(1, s * .1); g.beginPath(); g.moveTo(xx, yy - s * .3); g.lineTo(xx, yy - s * 5); g.stroke(); g.lineWidth = Math.max(1, s * .18); g.beginPath(); g.moveTo(xx - s * 1.2, yy - s * 4.4); g.lineTo(xx + s * 1.4, yy - s * 4.8); g.stroke(); }
  };
  boat(-34 + Math.sin(T * .05) * .6, 56, 7, true); boat(19, 19.5, 6, false);
  // ----- the bridge of boats: the hulls, far first; the deck on them; its rails -----
  const dz0 = Math.max(ZN - 1, cz + .9);
  const hullA = c01((cx - DW - .3) / 2.5); if (hullA > 0) g.globalAlpha = hullA;
  if (hullA > 0) for (let i = HULLS.length - 1; i >= 0; i--) { // each boat lies across the stream; its prow comes out past the deck on our side
    const z = HULLS[i] - 1.1, z2 = HULLS[i] + 1.1; if (z <= cz + 2.5) continue;
    const s = SC(z), c = fc([38, 30, 24], z, .75), yw = PY(0, z), ye = PY(DECK - .1, z);
    const xl = PX(-3.4, z), xr = PX(3.2, z), xp = PX(4.1, HULLS[i]), yp = PY(1.5, HULLS[i]), xr2 = PX(3.2, z2), yw2 = PY(0, z2);
    g.fillStyle = 'rgba(16,22,22,.28)'; g.beginPath(); g.moveTo(xl, yw); g.lineTo(xr, yw); g.lineTo(xp, PY(0, HULLS[i])); g.lineTo(xp, PY(0, HULLS[i]) + s * .7); g.lineTo(xl, yw + s * .6); g.closePath(); g.fill(); // its shadow and reflection
    g.fillStyle = rgb(c); g.beginPath(); g.moveTo(xl, ye); g.lineTo(xr, ye); g.quadraticCurveTo(PX(3.9, HULLS[i] - .6), PY(1.1, HULLS[i] - .6), xp, yp); // the near side up to the prow
    g.quadraticCurveTo(PX(3.8, HULLS[i] + .4), PY(.5, HULLS[i] + .4), xr2, yw2); g.lineTo(PX(2.8, z), yw); g.lineTo(xl, yw); g.closePath(); g.fill();
    g.fillStyle = rgb(mixc(c, [0, 0, 0], .3)); g.beginPath(); g.moveTo(xp, yp); g.quadraticCurveTo(PX(3.8, HULLS[i] + .4), PY(.5, HULLS[i] + .4), xr2, yw2); g.lineTo(PX(3.4, HULLS[i] + .2), PY(.2, HULLS[i] + .2)); g.closePath(); g.fill();
    g.strokeStyle = `rgba(${RC},${(.42 * (1 - fog(z))).toFixed(3)})`; g.lineWidth = Math.max(.6, s * .05); g.beginPath(); g.moveTo(PX(DW, z), ye); g.lineTo(xr, ye); g.quadraticCurveTo(PX(3.9, HULLS[i] - .6), PY(1.1, HULLS[i] - .6), xp, yp); g.stroke(); // the sun on its gunwale
    g.strokeStyle = 'rgba(230,236,226,.18)'; g.lineWidth = Math.max(.6, s * .03); g.beginPath(); g.moveTo(xl, yw); g.lineTo(PX(2.8, z), yw); g.stroke(); // the waterline
  }
  g.globalAlpha = 1;
  const dz1 = ZF - 1.5;
  if (dz1 > dz0) {
    const corner = (x, y, z) => [PX(x, z), PY(y, z)];
    const A = corner(-DW, DECK, dz0), B = corner(DW, DECK, dz0), C = corner(DW, DECK, dz1), D = corner(-DW, DECK, dz1);
    if (cx > DW) { const E = corner(DW, DECK - .32, dz1), Fp = corner(DW, DECK - .32, dz0); g.fillStyle = rgb([36, 28, 20]); g.beginPath(); g.moveTo(...B); g.lineTo(...C); g.lineTo(...E); g.lineTo(...Fp); g.closePath(); g.fill(); }
    q = g.createLinearGradient(0, A[1], 0, D[1]); q.addColorStop(0, rgb([104, 86, 62])); q.addColorStop(1, rgb(fc([132, 112, 84], dz1, .8)));
    g.fillStyle = q; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...C); g.lineTo(...D); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(30,22,14,.3)'; g.lineWidth = 1; g.beginPath();
    for (let z = Math.ceil(dz0 / 1.1) * 1.1; z < dz1; z += 1.1) { g.moveTo(PX(-DW, z), PY(DECK, z)); g.lineTo(PX(DW, z), PY(DECK, z)); }
    g.stroke();
    for (let z = Math.ceil(dz0 / 2.2) * 2.2; z < dz1 - 1.1; z += 2.2) { g.fillStyle = 'rgba(30,22,14,.07)'; g.beginPath(); g.moveTo(PX(-DW, z), PY(DECK, z)); g.lineTo(PX(DW, z), PY(DECK, z)); g.lineTo(PX(DW, z + 1.1), PY(DECK, z + 1.1)); g.lineTo(PX(-DW, z + 1.1), PY(DECK, z + 1.1)); g.closePath(); g.fill(); } // every other plank a shade darker
    for (const w of WEAR) { const z = w.z; if (z <= dz0 + .3 || z > dz1) continue; const s = SC(z); if (w.l) continue; g.fillStyle = 'rgba(30,22,14,.1)'; g.beginPath(); g.ellipse(PX(w.x, z), PY(DECK, z), w.r * s, w.r * s * c01((cy - DECK) / (z - cz)) , 0, 0, TAU); g.fill(); }
    q = g.createLinearGradient(0, A[1], 0, D[1]); q.addColorStop(0, 'rgba(20,14,8,.35)'); q.addColorStop(.35, 'rgba(20,14,8,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...C); g.lineTo(...D); g.closePath(); g.fill();
  }
  const rails = (xr) => { // posts every 5 m and a rope between them
    g.strokeStyle = rgb([44, 34, 24]); g.lineCap = 'round';
    let prev = null;
    for (let z = ZN + 1; z <= ZF - 1; z += 5) {
      if (z <= cz + .9) { prev = null; continue; }
      const x = PX(xr, z), y0 = PY(DECK, z), y1 = PY(DECK + 1, z), s = SC(z);
      g.strokeStyle = rgb(fc([44, 34, 24], z, .7)); g.lineWidth = Math.max(.8, s * .09); g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke();
      if (prev) { g.lineWidth = Math.max(.6, s * .035); g.beginPath(); g.moveTo(prev[0], prev[1]); g.quadraticCurveTo((prev[0] + x) / 2, (prev[1] + y1) / 2 + s * .25, x, y1); g.stroke(); }
      prev = [x, y1];
    }
  };
  rails(-DW + .1);
  // ----- on the deck, far first: the people, the bearers, the bier, the crier -----
  const items = [], dim = (z) => (1 - fog(z));
  const fig = (x, z, hm, dir, o, col) => {
    if (z <= cz + .8) return; const s = SC(z), xx = PX(x, z); if (xx < -s * 2 || xx > W + s * 2) return;
    const fa = wide ? 1 : c01((hm * s - 20) / 4); if (fa <= 0) return; // on a phone no figure under 20 px: it fades in from 20 to 24
    o.rx = -Math.min(.012, 1.8 / (hm * s)) * dir; o.ry = -Math.min(.009, 1.4 / (hm * s)); items.push([z, () => { g.globalAlpha = fa; shadowE(g, xx, PY(DECK, z) + s * .05, hm * .3 * s, .22 * dim(z)); manT(g, xx, PY(DECK, z), hm * s, dir, o, rgb(fc(col, z, .7)), `rgba(${RC},${rimA(z)})`); g.globalAlpha = 1; }]); };
  const set = ease.io(seg(p, .3, .35)), back = ease.io(seg(p, .35, .39)), lean = smooth(seg(p, .61, .69)) * (1 - .55 * smooth(seg(p, .8, .88)));
  const bLift = mix(1.0, 0, set);
  BEAR.forEach(([bx2, bz], i) => {
    const x = bx2 + Math.sign(bx2) * .45 * back, z = ZB + bz + (bz > 0 ? .6 : -.1) * back + (bz > 0 ? 0 : 1.6) * back;
    fig(x, z, 1.74, bx2 > 0 ? -1 : 1, { bow: set * (1 - back) * .45 + lean * .2, rx: -.012 * (bx2 > 0 ? -1 : 1), ry: -.009 }, [24, 21, 18]);
  });
  if (ZB > cz + .8) items.push([ZB, () => {
    const s = SC(ZB), y = PY(DECK + bLift, ZB);
    shadowE(g, PX(0, ZB), PY(DECK, ZB) + s * .06, BL * s * .55, .3 * dim(ZB));
    bier(g, PX(0, ZB), y, BL * s, { head: -1, amb: .9, rim: .7, rc: RC, top: c01((cy - DECK - .6) / (ZB - cz) * 5), t: T });
  }]);
  // the crier: he comes to the bier's foot, raises his hand and calls (twice); the rings of his voice (art)
  const cin = ease.io(seg(p, .34, .38)), call = Math.max(seg(p, .38, .4) * (1 - seg(p, .56, .58)), seg(p, .84, .86) * (1 - seg(p, .96, .99)));
  const crx = mix(2.1, 1.95, cin), crz = mix(ZB - 5, ZB - .75, cin);
  if (cin > 0) {
    fig(crx, crz, 1.8, 1, { pose: cin < 1 ? 1 : 0, ph: cin * 10, lamp: call > 0, up: call, rx: -.012, ry: -.009 }, [20, 18, 16]);
    if (call > 0 && crz > cz + .8) items.push([crz - .01, () => {
      const s = SC(crz), hx = PX(crx, crz) + s * .4, hyy = PY(DECK + 1.62, crz);
      for (let i = 0; i < 3; i++) { const k = (T * .55 + i / 3) % 1; g.strokeStyle = `rgba(255,246,226,${(.3 * call * (1 - k) * (reduced ? .6 : 1)).toFixed(3)})`; g.lineWidth = Math.max(1, s * .03); g.beginPath(); g.arc(hx, hyy, s * (.3 + k * 1.6), -.55, .55); g.stroke(); }
    }]);
  }
  for (const c of DECKC) { // the people walking out onto the bridge from both ends, then standing round the bier
    if (p < c.a) continue;
    const k = ease.io(seg(p, c.a, c.a + c.dur)), z = mix(c.zs, c.z, k), x = mix(c.x * .6, c.x, k);
    const dir = k < 1 ? (c.zs < c.z ? (c.x > 0 ? 1 : -1) : (c.x > 0 ? -1 : 1)) : (c.x > 0 ? -1 : 1);
    const nearB = Math.abs(z - ZB) < 5 ? 1 : .5;
    fig(x, z, 1.72 * c.h, dir, { pose: k > 0 && k < 1 ? 1 : 0, ph: Math.abs(z - c.zs) * 2.2 + c.ph, bow: lean * c.bow * nearB + .04, rx: -.012 * dir, ry: -.009 }, mixc([22, 20, 18], [48, 40, 34], c.c));
  }
  items.sort((a, b) => b[0] - a[0]); for (const [, f] of items) f();
  rails(DW - .1);
  // ----- the near bank (we stand on it), the ramp down onto the bridge, the people on it from behind -----
  if (ZN - 1 > cz + .6) {
    const yE = PY(2.2, ZN - 1);
    q = g.createLinearGradient(0, yE, 0, H); q.addColorStop(0, rgb([86, 72, 52])); q.addColorStop(.25, rgb([60, 50, 38])); q.addColorStop(1, rgb([30, 25, 19]));
    g.fillStyle = q; g.fillRect(0, yE, W, H - yE);
    g.fillStyle = `rgba(${RC},.28)`; g.fillRect(0, yE - 1, W, 1.5);
    for (const st of STONES) { if (st.z <= cz + .6 || st.z > ZN - 1.2) continue; const s = SC(st.z); g.fillStyle = st.l ? 'rgba(150,126,92,.35)' : 'rgba(14,11,8,.35)'; g.beginPath(); g.ellipse(PX(st.x, st.z), PY(2.2, st.z), st.r * s, st.r * s * .35, 0, 0, TAU); g.fill(); }
    const r0 = Math.max(ZN - 3.5, cz + .7), A = [PX(-DW, r0), PY(2.2, r0)], B = [PX(DW, r0), PY(2.2, r0)], C = [PX(DW, ZN + 1.6), PY(DECK, ZN + 1.6)], D = [PX(-DW, ZN + 1.6), PY(DECK, ZN + 1.6)];
    g.fillStyle = rgb([92, 76, 56]); g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...C); g.lineTo(...D); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(30,22,14,.35)'; g.lineWidth = 1; g.beginPath(); for (let z = r0 + .6; z < ZN + 1.6; z += .6) { const yy = mix(2.2, DECK, c01((z - (ZN - 1)) / 2.6)); g.moveTo(PX(-DW, z), PY(yy, z)); g.lineTo(PX(DW, z), PY(yy, z)); } g.stroke();
    for (const c of NEARC) {
      const k = seg(p, c.a, c.a + .04); if (k <= 0 || c.z <= cz + .8) continue;
      const nx = wide ? c.x : c.x > 7.8 ? 4.6 + (c.x - 7.8) * .4 : c.x; // a phone's narrower view keeps its own line to the bier clear
      const s = SC(c.z), x = nx + (1 - k) * 2.5 * Math.sign(nx || 1), xx = PX(x, c.z); if (xx < -s * 2 || xx > W + s * 2) continue;
      g.globalAlpha = c01(k * 6);
      shadowE(g, xx, PY(2.2, c.z) + s * .05, s * .5, .3);
      manT(g, xx, PY(2.2, c.z), 1.74 * c.h * s, c.d, { pose: k < 1 ? 1 : 0, ph: k * 8, bow: c.bow + lean * .1, rx: -Math.min(.01, 1.8 / (1.74 * c.h * s)) * c.d, ry: -Math.min(.008, 1.4 / (1.74 * c.h * s)) }, rgb(mixc([16, 14, 12], [30, 26, 22], c.c)), `rgba(${RC},.4)`);
      g.globalAlpha = 1;
    }
  }
  // the haze, the words, the vignette
  q = g.createLinearGradient(0, hy - H * .12, 0, yFw + H * .04); q.addColorStop(0, rgb(HZ, 0)); q.addColorStop(.6, rgb(HZ, .22)); q.addColorStop(1, rgb(HZ, 0));
  g.fillStyle = q; g.fillRect(0, hy - H * .12, W, yFw - hy + H * .16);
  if (crz > cz + .8 && cin > 0) {
    const s = SC(crz), ls = Math.max(15, Math.min(28, s * .55));
    label(g, '«فانظروا إليه»', Math.min(W - 80, PX(crx, crz) + s * .6), PY(DECK + 2.35, crz), ls, reduced ? .9 : seg(p, .4, .43) * (1 - seg(p, .56, .58)) + seg(p, .86, .89) * (1 - seg(p, .96, .99)), '250,240,214');
  }
  q = g.createRadialGradient(W * .4, hy, Math.min(W, H) * .35, W * .4, hy, Math.hypot(W, H) * .8);
  q.addColorStop(0, 'rgba(10,10,8,0)'); q.addColorStop(1, 'rgba(10,10,8,.42)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
}

S.nida = {
  bier,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.sath && S.sath.F; if (!Fk) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the picture keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t;
    g.fillStyle = '#0b0c0a'; g.fillRect(0, 0, W, Hc);
    g.save(); g.translate(0, oy);
    if (p < .29) room(g, Fk, p, T, W, H, wide); else river(g, Fk, p, T, W, H, wide);
    g.restore(); g.save(); g.translate(0, oy);
    const dk = 1 - Math.abs(p - .29) / .018; // the cut from the room to the river: a short dip
    if (dk > 0 && !reduced) { g.fillStyle = `rgba(11,12,10,${(.92 * smooth(c01(dk))).toFixed(3)})`; g.fillRect(0, -oy, W, Hc); }
    g.restore();
  },
};
})();
