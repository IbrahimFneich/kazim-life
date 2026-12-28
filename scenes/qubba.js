(() => {
// القبّتان (al-Irshad 2:239, from al-Mufid's combined chain, with Ibn 'Uqda the Zaydi and Ibn Akhi Tahir in it; the chip
// says so on screen). Harun at the grave by night; he is taken from the mosque and bound («فقيّده»: told, never drawn);
// two litters (قبّتان), each on a mule and covered, leave Harun's house, horsemen with each; at a fork they part, one
// on the Basra road and one on the Kufa road, and he is in the Basra one, «ليعمّي على الناس الأمر». The gloss gives
// al-Kafi 1:476 in al-Kulayni's words (no litters; the date; the Basra road). Ported from the approved draft
// (proto/preview/_script.js, drawQubba). Nothing inside a litter is drawn; the horsemen are faceless silhouettes.
//   -.05–.47 (a) the night over Medina; the two litters come out from the town at the foot and go up the road, one behind
//            the other, to the fork (.1–.48)
//   .5–.95 (b) they part: one turns to the Kufa road, the other to the Basra road; the roads' names (.55–.62), then
//            «وفيها أبو الحسن (ع)» under the Basra litter (.62–.7); held to the end
// Invented: the crescent moon and the stars, the hills,
// the town's wall and palms, where the fork is and how the roads run, two horsemen with each litter, the litters'
// striped curtains, the mules' and horses' colours and pace.
const R = rng(179);
const STARS = Array.from({ length: 220 }, () => [R(), R() ** 1.3, .4 + R(), .25 + R() * .55, .5 + R(), R() * TAU]);
const HILLS = Array.from({ length: 7 }, (_, i) => ({ u: (i + R() * .5) / 7, h: .4 + R() * .6, w: .12 + R() * .14 }));
const bez = (A, B, C, k) => { const m = 1 - k; return [m * m * A[0] + 2 * m * k * B[0] + k * k * C[0], m * m * A[1] + 2 * m * k * B[1] + k * k * C[1]]; };

// a covered litter on a mule, two horsemen with it; nothing inside the curtains is drawn
function litter(g, Fk, x, y, s, T, dir, walk) {
  const { beast } = Fk;
  rider(g, Fk, x - 1.15 * s * dir, y - .05 * s, s * .95, T - 1.15, dir, walk); // the horseman behind (further)
  beast(g, x, y, s, '#4a4740', dir, T, walk);
  const by = y - s * .85, bw = s * .54;
  g.fillStyle = '#3b2622'; g.fillRect(x - bw / 2, by - s * .16, bw, s * .2);
  g.beginPath(); g.ellipse(x, by - s * .16, bw * .52, s * .38, 0, Math.PI, TAU); g.fill();
  g.save(); g.beginPath(); g.ellipse(x, by - s * .16, bw * .52, s * .38, 0, Math.PI, TAU); g.rect(x - bw / 2, by - s * .16, bw, s * .2); g.clip();
  for (let i = -3; i <= 3; i++) { g.fillStyle = i % 2 ? 'rgba(128,64,46,.6)' : 'rgba(30,18,16,.5)'; g.fillRect(x + i * bw * .14 - bw * .035, by - s * .6, bw * .07, s * .7); }
  g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x - bw / 2, by - s * .02, bw, s * .06); // the curtains' hem, closed
  g.restore();
  g.strokeStyle = 'rgba(205,212,222,.42)'; g.lineWidth = Math.max(1, s * .012); g.beginPath(); g.ellipse(x, by - s * .16, bw * .52, s * .38, 0, Math.PI * 1.12, Math.PI * 1.55); g.stroke(); // moonlight on the dome
  g.fillStyle = '#6a5436'; g.beginPath(); g.arc(x, by - s * .55, Math.max(1, s * .03), 0, TAU); g.fill();
  rider(g, Fk, x + 1.05 * s * dir, y + .06 * s, s * .98, T + 1.05, dir, walk); // the horseman beside (nearer)
}
// a horseman, faceless, with a thin moonlit edge on his upper left (drawn first, a little up and left, under the fill)
function rider(g, Fk, x, y, s, T, dir, walk) {
  const e = Math.max(.7, s * .018);
  riderShape(g, Fk, x - e, y - e, s, T, dir, walk, 'rgba(150,160,182,.55)');
  riderShape(g, Fk, x, y, s, T, dir, walk, '#16161c');
}
function riderShape(g, Fk, x, y, s, T, dir, walk, col) {
  Fk.beast(g, x, y, s, col, dir, T, walk, true);
  const bx = x - s * .04 * dir, sy = y - s * .72;
  g.fillStyle = col;
  g.beginPath(); g.moveTo(bx - s * .12, sy); g.quadraticCurveTo(bx - s * .13, sy - s * .3, bx - s * .05, sy - s * .42); g.lineTo(bx + s * .06, sy - s * .42); g.quadraticCurveTo(bx + s * .13, sy - s * .28, bx + s * .12, sy); g.closePath(); g.fill();
  g.beginPath(); g.arc(bx, sy - s * .5, s * .075, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(bx, sy - s * .54, s * .09, s * .05, 0, 0, TAU); g.fill();
}

S.qubba = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.sath && S.sath.F; if (!Fk) return;
    const { glow, palm, label } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the roads keep one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t, walk = reduced ? 0 : 1;
    const M = Math.min(W, H), hz = wide ? H * .44 : H * .6, vx = wide ? W * .34 : W * .5;
    // ----- the night -----
    let q = g.createLinearGradient(0, 0, 0, oy + hz); q.addColorStop(0, '#03040a'); q.addColorStop(.75, '#0c1020'); q.addColorStop(1, '#1a2030');
    g.fillStyle = q; g.fillRect(0, 0, W, oy + hz);
    g.translate(0, oy);
    for (const [x, y, r, a, sw, ph] of STARS) { g.fillStyle = `rgba(226,232,240,${(a * (.65 + .35 * Math.sin(T * sw + ph))).toFixed(3)})`; g.fillRect(x * W, y * hz * .92, r, r); }
    // a crescent, as in the approved draft (art; the moon's phase is not in the report)
    const mx = wide ? W * .1 : W * .16, my = hz * .24, mr = Math.max(9, M * .028);
    g.globalCompositeOperation = 'lighter'; glow(g, mx, my, mr * 7, '200,206,214', .18); g.globalCompositeOperation = 'source-over';
    g.save(); g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.clip();
    g.fillStyle = '#e6e8e2'; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.arc(mx + mr * .45, my - mr * .2, mr * .92, 0, TAU); g.fill('evenodd'); g.restore();
    // far hills on the horizon, then the plain
    g.fillStyle = '#10131b';
    for (const h of HILLS) { const x = h.u * W * 1.2 - W * .1, w = W * h.w, hh = M * .05 * h.h; g.beginPath(); g.moveTo(x - w, hz + 1); g.quadraticCurveTo(x, hz - hh * 2, x + w, hz + 1); g.fill(); }
    q = g.createLinearGradient(0, hz, 0, H); q.addColorStop(0, '#171a20'); q.addColorStop(1, '#0a0a0c');
    g.fillStyle = q; g.fillRect(0, hz, W, H - hz);
    // ----- the roads: from the town at the foot to the fork, then one each way into the dark (their run is art) -----
    const dep = (y) => c01((y - hz) / (H - hz));
    const G = [vx + M * .12, H + 14], F = [vx, mix(hz, H, .42)];
    const K = [vx - (wide ? W * .24 : W * .42), hz + 2], B = [vx + (wide ? W * .2 : W * .38), hz + 2];
    const MAIN = [G, [vx + M * .06, mix(F[1], G[1], .5)], F], KUF = [F, [mix(F[0], K[0], .3), mix(hz, F[1], .45)], K], BAS = [F, [mix(F[0], B[0], .3), mix(hz, F[1], .45)], B];
    g.beginPath(); // the three roads in one path, filled once (nonzero), so the fork has no brighter overlap
    const road = (P) => {
      const A = [], Bk = [], N = 56;
      for (let i = 0; i <= N; i++) {
        const k = i / N, [x, y] = bez(...P, k), [x1, y1] = bez(...P, Math.max(0, k - .01)), [x2, y2] = bez(...P, Math.min(1, k + .01));
        let nx = -(y2 - y1), ny = x2 - x1; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
        const w = mix(.8, M * .075, dep(y) ** 1.15);
        A.push([x + nx * w, y + ny * w]); Bk.push([x - nx * w, y - ny * w]);
      }
      A.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); for (let i = Bk.length - 1; i >= 0; i--) g.lineTo(Bk[i][0], Bk[i][1]); g.closePath();
    };
    road(KUF); road(BAS); road(MAIN);
    q = g.createLinearGradient(0, hz, 0, H); q.addColorStop(0, 'rgba(150,145,128,.05)'); q.addColorStop(.5, 'rgba(150,145,128,.14)'); q.addColorStop(1, 'rgba(150,145,128,.2)');
    g.fillStyle = q; g.fill('nonzero');
    // ----- the litters: the Basra one leads, the Kufa one follows; they part at the fork -----
    const at = (s, branch) => { const P = s < 1 ? MAIN : branch, k = s < 1 ? Math.max(0, s) : s - 1, [x, y] = bez(...P, k), [x2] = bez(...P, Math.min(1, k + .02)), [x0] = bez(...P, Math.max(0, k - .02)); return [x, s < 0 ? y + (-s) * M * .6 : y, x2 - x0 < 0 ? -1 : 1]; };
    const sB = p < .49 ? mix(-.08, 1, smooth(seg(p, .1, .48))) : 1 + .62 * ease.io(seg(p, .5, .95)), sK = sB - .26;
    const L = [[sK, KUF], [sB, BAS]].map(([s, br]) => { const [x, y, dr] = at(s, br); return { x, y, dr, s: mix(M * .026, M * .14, dep(y)) }; });
    [...L].sort((u, v) => u.y - v.y).forEach((o) => litter(g, Fk, o.x, o.y, o.s, T, o.dr, walk)); // far first
    // the town at the foot: a low wall and palms (we look out from it)
    g.fillStyle = '#07070a'; g.fillRect(0, H - M * .045, W, M * .045);
    for (let i = 0; i < 9; i++) palm(g, (i + .5) / 9 * W, H - M * .035, M * .16, '#060609');
    // ----- the names of the roads, and the one he is in -----
    const ls = Math.max(11, Math.min(16, M * .026)), la = reduced ? .8 : seg(p, .55, .62) * .8;
    label(g, 'طريق الكوفة', Math.max(60, K[0] + 20), K[1] - 12, ls, la, '235,233,228', FONT.ui);
    label(g, 'طريق البصرة', Math.min(W - 60, B[0] - 20), B[1] - 12, ls, la, '235,233,228', FONT.ui);
    const bL = L[1];
    label(g, 'وفيها أبو الحسن (ع)', bL.x, bL.y + Math.max(16, Math.min(24, M * .032)), Math.max(12, Math.min(17, M * .026)), reduced ? 1 : seg(p, .62, .7));
    q = g.createRadialGradient(vx, H * .7, M * .3, vx, H * .7, Math.hypot(W, H) * .75);
    q.addColorStop(0, 'rgba(2,3,6,0)'); q.addColorStop(1, 'rgba(2,3,6,.5)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
