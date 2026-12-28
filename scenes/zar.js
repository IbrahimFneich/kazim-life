(() => {
// زرع العُمَريّ (al-Irshad 2:233–234, Ibn Akhi Tahir from his grandfather «عن غير واحدٍ من أصحابه ومشايخه»: mursal, and
// Ibn Akhi Tahir is weak; the chip says so on screen). A man of 'Umar's line who reviled him farms at the edge of Medina;
// he rides into the field on his donkey, the man shouts «لا توطئ زرعنا», he rides on over the crop, dismounts, sits with
// him, asks what he spent (100) and hoped for (200), gives him a purse of 300: «هذا زرعك على حاله»; the man kisses his
// head; in the mosque that evening he says «الله أعلم حيث يجعل رسالاته». Ported from the approved draft
// (proto/preview/_script.js, drawZar). al-Kazim only by Holy.draw (who 'kazim'; the donkey is drawn as Holy's mule, and
// a note on screen says so); the 'Umari a faceless silhouette (S.sath.F.manM: shoulders, turban, sash / sit).
//   -.02–.33 (a) he rides in from the left over the crop; the 'Umari stands, an arm up: «لا توطئ زرعنا»; the trodden row
//   .33–.36 a cut     .36–.66 (b) they sit; the three stacks rise in turn: ما غرم ١٠٠، ما يرجو ٢٠٠، في الصُّرّة ٣٠٠
//   .66–.69 a cut     .69–1 (c) the 'Umari stands and bows to his head; he goes off to the left; the trodden row stands
//            again «على حاله»; the afternoon turns to dusk («وراح إلى المسجد»)
// Invented: the palms, the light and hour, the barley's colours, the swath and its rising again, the 'Umari's raised arm,
// where each one sits, the mule waiting and then walking off with him, the coin stacks, his path out, the two short dips
// to dark between the moments (.345, .675).
const R = rng(233);
const STALKS = Array.from({ length: 1100 }, () => ({ u: R(), row: R(), h: .7 + R() * .5, ph: R() * TAU, lean: (R() - .5) * .16, hue: R() }));
STALKS.sort((a, b) => a.row - b.row);
const PALMS = Array.from({ length: 11 }, (_, i) => ({ u: (i + R() * .6) / 11, h: .6 + R() * .5 }));
const COINS = Array.from({ length: 30 }, () => ({ dx: (R() - .5) * .3, r: .8 + R() * .25 }));

S.zar = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const Fk = S.sath && S.sath.F; if (!Fk) return;
    const { glow, manM, sit, beast, palm, label, mixc, rgb } = Fk;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the field keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t;
    const ph = p < .345 ? 'a' : p < .675 ? 'b' : 'c';
    const a = seg(p, 0, .3), b = seg(p, .36, .64), c = seg(p, .69, 1);
    const M = Math.min(W, H), hz = wide ? H * .5 : H * .62, py = wide ? H * .8 : H * .87, vx = wide ? W * .32 : W * .5;
    const dusk = smooth(seg(c, .35, 1));
    // the afternoon sky, warming to dusk as he leaves
    let q = g.createLinearGradient(0, 0, 0, oy + hz);
    q.addColorStop(0, rgb(mixc([22, 26, 18], [18, 14, 16], dusk))); q.addColorStop(1, rgb(mixc([116, 112, 72], [124, 72, 46], dusk)));
    g.fillStyle = q; g.fillRect(0, 0, W, oy + hz);
    g.translate(0, oy);
    g.globalCompositeOperation = 'lighter'; glow(g, wide ? W * .12 : W * .2, mix(hz * .35, hz * .9, dusk), M * .5, dusk > .5 ? '240,150,80' : '250,230,170', .32); g.globalCompositeOperation = 'source-over';
    for (const pm of PALMS) palm(g, pm.u * W, hz + 2, M * .14 * pm.h, rgb(mixc([34, 38, 24], [28, 20, 18], dusk)));
    // the field
    q = g.createLinearGradient(0, hz, 0, H); q.addColorStop(0, rgb(mixc([74, 80, 40], [62, 46, 30], dusk))); q.addColorStop(1, rgb(mixc([30, 34, 18], [22, 18, 12], dusk)));
    g.fillStyle = q; g.fillRect(0, hz, W, H - hz);
    // where things stand
    const ux = vx + M * .2, sxk = ux - M * .3; // the 'Umari; where he dismounts and sits
    const ride = ease.io(seg(a, .05, .85)), rx = mix(-M * .25, sxk, ride);
    const recover = smooth(seg(c, .05, .55));
    const rowY = (r) => mix(hz + 3, H + 12, r ** 1.25), swath = M * .05;
    const drawStalks = (front) => {
      for (const s of STALKS) {
        const y = rowY(s.row); if ((y >= py) !== front) continue;
        const k = (y - hz) / (H - hz), x = s.u * W * 1.1 - W * .05, sh = M * .19 * k * s.h + 5;
        // the row his mount trod («فتوطّأه»), and the patch where they sat; it stands again in (c) («على حاله»)
        const inSwath = Math.abs(y - py) < swath || (ph !== 'a' && ((x - (sxk + ux) / 2) / (M * .3)) ** 2 + ((y - py) / (M * .1)) ** 2 < 1);
        const trample = !inSwath ? 0 : ph === 'a' ? (x < rx + M * .05 ? 1 : 0) : (x < ux + M * .2 ? (ph === 'b' ? 1 : 1 - recover) : 0);
        const ang = mix(s.lean + .07 * Math.sin(T * 1.3 + s.ph + x * .012), 1.2, trample);
        const tx = x + Math.sin(ang) * sh, ty = y - Math.cos(ang) * sh;
        const col = mixc(mixc([92, 104, 46], [150, 132, 66], s.hue), [40, 30, 22], dusk * .6);
        g.strokeStyle = rgb(mixc(col, [14, 16, 10], 1 - k * .8)); g.lineWidth = Math.max(.7, 2.2 * k);
        g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.sin(ang) * sh * .3, y - Math.cos(ang) * sh * .6, tx, ty); g.stroke();
        g.fillStyle = rgb(mixc(mixc([200, 178, 96], [120, 100, 50], 1 - k), [70, 46, 30], dusk * .5));
        g.beginPath(); g.ellipse(tx, ty, Math.max(.8, 2.4 * k), Math.max(1.6, 8 * k), ang, 0, TAU); g.fill();
      }
    };
    drawStalks(false);
    const fh = M * .3, amb = mix(.95, .55, dusk), ls = Math.max(12, Math.min(17, M * .028));
    const umCol = rgb(mixc([22, 22, 16], [14, 12, 10], dusk)), rim = `rgba(255,226,160,${(.22 * (1 - dusk) + .1).toFixed(3)})`;
    if (ph === 'a') {
      // the 'Umari stands and shouts, an arm up; he rides on over the crop toward him
      manM(g, ux, py, fh * .9, -1, { lamp: true, up: .4 + .6 * seg(a, .4, .5), rx: -.02 }, umCol, rim);
      label(g, '«لا توطئ زرعنا»', ux, py - fh * 1.08, ls, seg(a, .45, .55) * (1 - seg(a, .92, 1)));
      if (window.Holy) Holy.draw(g, { who: 'kazim', pose: 'ride', mount: 'mule', x: rx, y: py, h: fh, t: T, phase: ride < 1 ? (T * .9) % 1 : 0, amb });
    } else {
      // the mule waits; he sits with the 'Umari (b); he stands, the 'Umari bows to his head, then he goes, the mule with him (c)
      const leave = ph === 'c' ? ease.io(seg(c, .5, 1)) : 0, go = M * .36 * leave;
      beast(g, sxk - M * .2 - go, py - 2, fh * .5, rgb(mixc([200, 192, 178], [120, 110, 100], dusk)), leave > 0 ? -1 : 1, T, leave > 0 && leave < 1 && !reduced ? 1 : 0);
      if (ph === 'b') {
        if (window.Holy) Holy.draw(g, { who: 'kazim', pose: 'sit', x: sxk, y: py, h: fh, t: T, amb });
        sit(g, ux - M * .04, py, fh * .9, umCol);
        // what he spent, what he hoped, what was in the purse (from the report; the stacks are art)
        [[100, 'ما غرم', .08], [200, 'ما يرجو', .38], [300, 'في الصُّرّة', .66]].forEach(([n, cap, at], i) => {
          const k = ease.io(seg(b, at, at + .2)); if (k <= 0) return;
          const cr = Math.max(9, Math.min(16, M * .018)), step = cr * .42, nc = Math.round(n / 20 * k);
          const cx = mix(sxk + M * .02, ux + M * .02, (i + .5) / 3), base = py - fh * .84;
          if (n === 300) { g.globalCompositeOperation = 'lighter'; glow(g, cx, base - nc * step * .5, M * .12, '243,200,110', .3 * k); g.globalCompositeOperation = 'source-over'; }
          for (let j = 0; j < nc; j++) {
            const cn = COINS[j % COINS.length];
            g.fillStyle = `rgba(214,178,90,${(.92 * k).toFixed(3)})`; g.beginPath(); g.ellipse(cx + cn.dx * cr * .6, base - j * step, cr * cn.r, cr * .34, 0, 0, TAU); g.fill();
            g.strokeStyle = 'rgba(90,64,20,.7)'; g.lineWidth = .8; g.stroke();
          }
          label(g, enNum(n), cx, base - nc * step - cr - 6, Math.max(16, Math.min(26, M * .04)), k, '243,217,143', FONT.ui, '600');
          label(g, cap, cx, base + cr + 16 + (window.EN?.on && i === 1 ? Math.max(11, Math.min(14, M * .022)) * 1.4 : 0), Math.max(11, Math.min(14, M * .022)), k * .9, '235,233,228', FONT.ui); // English: the wider middle caption a line lower, clear of its neighbours
        });
      } else {
        const bow = ease.io(seg(c, .05, .3)) * (1 - ease.io(seg(c, .38, .5)));
        const hx = sxk - go;
        if (window.Holy) Holy.draw(g, { who: 'kazim', pose: leave > 0 && leave < 1 ? 'walk' : 'stand', x: hx, y: py, h: fh, t: T, phase: (T * .8) % 1, amb, flip: leave > 0 });
        manM(g, mix(ux - M * .05, sxk + M * .1, ease.io(seg(c, 0, .2))), py, fh * .95, -1, { bow: bow * .7, rx: -.02 }, umCol, rim);
        label(g, '«على حاله»', sxk + M * .3, py - fh * .3, Math.max(13, Math.min(18, M * .03)), seg(c, .2, .35) * (1 - seg(c, .85, 1)));
      }
    }
    drawStalks(true);
    // the cuts between the three moments: a short dip
    const dk = Math.max(1 - Math.abs(p - .345) / .02, 1 - Math.abs(p - .675) / .02, 0);
    if (dk > 0 && !reduced) { g.fillStyle = `rgba(10,11,7,${(.7 * smooth(dk)).toFixed(3)})`; g.fillRect(0, -oy, W, Hc); }
    q = g.createRadialGradient(vx, py - fh * .5, M * .3, vx, py - fh * .5, Math.hypot(W, H) * .75);
    q.addColorStop(0, 'rgba(6,7,4,0)'); q.addColorStop(1, 'rgba(6,7,4,.45)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
