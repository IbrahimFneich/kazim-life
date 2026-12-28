(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  const TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (k) => (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const holy = (g, o) => (window.Holy ? window.Holy.draw(g, o) : null);
  const UI = '"IBM Plex Sans Arabic", "Geeza Pro", sans-serif', NASKH = 'Amiri, "Geeza Pro", serif';
  const arNum = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  // size a canvas to its box; never paint at 0×0 (thumbnail capture, hidden frames)
  function fit(cv) {
    const r = cv.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
    if (w < 2 || h < 2) return null;
    if (cv.width !== Math.round(w * DPR) || cv.height !== Math.round(h * DPR)) { cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR); }
    const g = cv.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, w, h);
    return { g, w, h };
  }
  function progress(sec) { const r = sec.getBoundingClientRect(), span = r.height - innerHeight; return span > 0 ? clamp(-r.top / span) : 1; }
  function visible(el) { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
  function glow(g, x, y, r, c, a) {
    if (r <= 0 || a <= 0) return;
    const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // a faceless standing silhouette; lean shifts the head (a bow)
  function person(g, x, y, hh, col, lean = 0) {
    const r = hh * .07;
    g.fillStyle = col; g.beginPath(); g.moveTo(x - hh * .16, y);
    g.quadraticCurveTo(x - hh * .14, y - hh * .55, x - r * 1.7 + lean, y - hh + r * 3.3);
    g.quadraticCurveTo(x - r * 1.35 + lean, y - hh + r * .1, x + lean, y - hh);
    g.quadraticCurveTo(x + r * 1.35 + lean, y - hh + r * .1, x + r * 1.7 + lean, y - hh + r * 3.3);
    g.quadraticCurveTo(x + hh * .14, y - hh * .55, x + hh * .16, y);
    g.closePath(); g.fill();
  }
  // a faceless seated silhouette, cross-legged; hh is the standing height
  function sitter(g, x, y, hh, col) {
    const r = hh * .072, top = y - hh * .58;
    g.fillStyle = col; g.beginPath(); g.moveTo(x - hh * .25, y);
    g.quadraticCurveTo(x - hh * .27, y - hh * .13, x - hh * .14, y - hh * .19);
    g.quadraticCurveTo(x - hh * .16, top + r * 3.2, x - r * 1.6, top + r * 2.5);
    g.quadraticCurveTo(x, top + r * 1.8, x + r * 1.6, top + r * 2.5);
    g.quadraticCurveTo(x + hh * .16, top + r * 3.2, x + hh * .14, y - hh * .19);
    g.quadraticCurveTo(x + hh * .27, y - hh * .13, x + hh * .25, y);
    g.closePath(); g.fill();
    g.beginPath(); g.ellipse(x, top + r * .9, r * 1.35, r * 1.12, 0, 0, TAU); g.fill();
  }
  function stars(g, list, w, hh, t, k = 1) {
    if (k <= 0) return;
    for (const s of list) {
      const a = s.a * k * (.65 + .35 * Math.sin(t * s.sp + s.ph));
      g.fillStyle = `rgba(232,236,226,${a})`; g.fillRect(s.x * w, s.y * hh, s.r, s.r);
    }
  }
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
    // neck and head, the head long and hanging forward
    const nx = s * .34, ny = by - s * .06, hx = s * .6, hy = by - s * (horse ? .48 : .4);
    g.lineWidth = s * .2; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(s * .46, by - s * .2, hx, hy); g.stroke();
    g.beginPath(); g.ellipse(hx + s * .1, hy + s * .07, s * .17, s * .075, .55, 0, TAU); g.fill();
    g.lineWidth = s * .035; [[-.02, .16], [.03, .14]].forEach(([ex, el]) => { g.beginPath(); g.moveTo(hx + ex * s, hy - s * .04); g.lineTo(hx + ex * s - s * .03, hy - s * (horse ? .1 : el + .04)); g.stroke(); });
    g.lineWidth = s * .04; g.beginPath(); g.moveTo(-s * .44, by - s * .05); g.quadraticCurveTo(-s * .56, by + s * .1, -s * (horse ? .54 : .5), by + s * (horse ? .36 : .3)); g.stroke();
    g.restore();
  }


  // ---------- hero: «ثوباً مطروحاً» (al-Amali p210–211): from al-Fadl b. al-Rabi's roof into the room across the court ----------
  const R0 = rng(183);
  const STARS = Array.from({ length: 160 }, () => ({ x: R0(), y: Math.pow(R0(), 1.4), r: .4 + R0(), a: .2 + R0() * .5, sp: .4 + R0() * 1.2, ph: R0() * TAU }));
  const CYC = 30;   // seconds: dawn → the cloth → the man → the sun climbs → «قد زالت الشمس!» → he rises to pray
  function label(g, txt, x, y, size, a, col = '243,217,143', font = NASKH) {
    if (a <= 0) return;
    g.font = `${size}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = 'rtl';
    g.fillStyle = `rgba(${col},${a})`; g.fillText(txt, x, y);
  }
  function drawHero(g, w, h, t) {
    const wide = w >= 820, H = Math.min(h, innerHeight - (wide ? 70 : 0));
    const U = wide ? Math.min(w * .44, H * .95) : Math.min(w * .98, h * .5);
    const vx = wide ? w * .26 : w * .46, gy = wide ? H * .8 : h * .95;
    const s = RM ? .62 : (window.__kzS ?? (t % CYC) / CYC), T = RM ? 0 : t;   // __kzS: a dev hook to freeze the day for stills
    const day = ease(seg(s, .02, .55)), zawal = seg(s, .86, .9);
    // sky: dawn to a muted midday
    const top = mixc([6, 7, 9], [33, 43, 46], day), low = mixc([36, 29, 20], [120, 110, 80], day);
    let q = g.createLinearGradient(0, 0, 0, gy); q.addColorStop(0, rgb(top)); q.addColorStop(1, rgb(low));
    g.fillStyle = q; g.fillRect(0, 0, w, gy);
    stars(g, STARS, w, gy * .7, T, 1 - day * 1.2);
    // the room (البيت) cut away so we see in, with an opening in its roof (art); the sun stands over the opening at zawal
    const rx0 = vx - U * .4, rx1 = vx + U * .16, rt = gy - U * .42, wt = U * .035, ox = lerp(rx0, rx1, .36), ow = U * .05;
    const R = U * .62, cx = ox + ow / 2 + R * .094, th = lerp(Math.PI * .96, Math.PI * .53, ease(seg(s, .04, .88)));
    const sx = cx + Math.cos(th) * R, sy = gy - Math.sin(th) * R;
    g.setLineDash([2, 6]); g.strokeStyle = 'rgba(243,217,143,.22)'; g.lineWidth = 1; g.beginPath(); g.arc(cx, gy, R, Math.PI * .96, Math.PI * .53, false); g.stroke(); g.setLineDash([]);
    glow(g, sx, sy, U * .3, '255,226,160', .3 + .25 * day);
    g.fillStyle = `rgba(255,236,190,${.7 + .3 * day})`; g.beginPath(); g.arc(sx, sy, Math.max(4, U * .022), 0, TAU); g.fill();
    const ls = clamp(U * .03, 11, 15);
    label(g, 'طلوع الشمس', cx + Math.cos(Math.PI * .96) * R + 34, gy - Math.sin(Math.PI * .96) * R - 12, ls, .6 * (1 - seg(s, .3, .4)), '243,217,143', UI);
    label(g, 'الزوال', cx + Math.cos(Math.PI * .53) * R, gy - Math.sin(Math.PI * .53) * R - 16, ls, .3 + .5 * seg(s, .6, .86), '243,217,143', UI);
    // ground
    q = g.createLinearGradient(0, gy, 0, h); q.addColorStop(0, rgb(mixc([27, 26, 20], [74, 66, 50], day))); q.addColorStop(1, '#0a0b08');
    g.fillStyle = q; g.fillRect(0, gy, w, h - gy);
    const wall = rgb(mixc([30, 27, 21], [92, 82, 62], day));
    g.fillStyle = rgb(mixc([12, 11, 9], [34, 31, 25], day)); g.fillRect(rx0, rt, rx1 - rx0, gy - rt);   // inside, in shade
    if (sy < rt - 4) {   // the shaft of sun through the roof onto the floor (art)
      const k = (gy - rt) / (rt - sy), d = (ox - sx) * k, d2 = (ox + ow - sx) * k;
      g.save(); g.beginPath(); g.rect(rx0 + wt, rt, rx1 - rx0 - wt, gy - rt); g.clip();
      g.fillStyle = `rgba(255,222,160,${.06 + .1 * day})`; g.beginPath(); g.moveTo(ox, rt); g.lineTo(ox + ow, rt); g.lineTo(ox + ow + d2, gy); g.lineTo(ox + d, gy); g.closePath(); g.fill();
      g.fillStyle = `rgba(255,226,170,${.25 + .3 * day})`; g.fillRect(ox + d, gy - 3, ow + d2 - d, 3);
      g.restore();
    }
    g.fillStyle = wall; g.fillRect(rx0, rt - wt, ox - rx0, wt); g.fillRect(ox + ow, rt - wt, rx1 + wt - ox - ow, wt);   // roof slab, open over the room
    g.fillRect(rx0, rt, wt, gy - rt);   // back-left wall
    g.fillRect(rx1, rt, wt, U * .1);   // over the doorway to the court
    for (let bx = rx0 + U * .03; bx < rx1; bx += U * .07) if (bx < ox - 4 || bx > ox + ow) g.fillRect(bx, rt - wt * 1.6, wt * .5, wt * .6);   // beam ends
    // the court, and al-Fadl's house with its roof to the right
    const hx0 = vx + U * .34, hx1 = vx + U * .58, ht = gy - U * .54;
    g.fillStyle = rgb(mixc([18, 17, 13], [70, 62, 46], day)); g.fillRect(hx0, ht, hx1 - hx0, gy - ht);
    g.fillStyle = rgb(mixc([24, 22, 17], [84, 75, 56], day)); g.fillRect(hx0 - wt * .5, ht - wt * 1.6, hx1 - hx0 + wt, wt * 1.6);   // parapet
    const sil = rgb(mixc([5, 5, 5], [24, 22, 18], day));
    sitter(g, hx0 + U * .07, ht - wt * 1.6, U * .15, sil);   // al-Fadl, sitting, looking over
    person(g, hx0 + U * .15, ht - wt * 1.6, U * .155, sil, -U * .015);   // the narrator beside him («حتّى حاذيته»)
    // the man in the room: first a cloth thrown down, then, looked at well, a man prostrating; at zawal he rises
    const fx = lerp(rx0, rx1, .6), fh = U * .33;
    const reveal = RM ? 1 : ease(seg(s, .1, .24)), rise = RM ? 0 : ease(seg(s, .9, .95));
    if (reveal < 1) {
      g.globalAlpha = 1 - reveal; g.fillStyle = '#2a2a1e';
      g.beginPath(); g.ellipse(fx + fh * .08, gy, fh * .34, fh * .09, 0, Math.PI, TAU); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(fx + fh * (.08 + i * .1), gy - fh * .08); g.lineTo(fx + fh * (.12 + i * .1), gy); g.stroke(); }
      g.globalAlpha = 1;
    }
    const amb = .32 + .35 * day;
    if (reveal > 0) holy(g, { who: 'kazim', pose: 'sujud', x: fx + fh * .3, y: gy, h: fh, t: T, amb, alpha: reveal * (1 - rise), glow: .55, flip: true });
    if (rise > 0) holy(g, { who: 'kazim', pose: 'stand', x: fx, y: gy, h: fh, t: T, amb, alpha: rise, glow: .55 });
    const lx = fx + fh * .05, ly = rt + U * .1, fs = clamp(U * .038, 12, 18);
    label(g, '«ثوباً مطروحاً»', lx, ly, fs, RM ? 0 : seg(s, .03, .06) * (1 - seg(s, .1, .13)));
    label(g, '«رجلٌ ساجد»', lx, ly, fs, RM ? .9 : seg(s, .2, .24) * (1 - seg(s, .4, .45)));
    label(g, '«قد زالت الشمس!»', lx, ly, fs, RM ? 0 : zawal * (1 - seg(s, .97, .99)));
    // each day fades in from the dark and out to it
    const fade = RM ? 0 : 1 - Math.min(seg(s, 0, .04), 1 - seg(s, .97, 1));
    if (fade > 0) { g.fillStyle = `rgba(10,11,8,${fade * .85})`; g.fillRect(0, 0, w, h); }
  }

  // ---------- scene 1: the 'Umari's field (al-Irshad 2:233–234) ----------
  const R1 = rng(233);
  const STALKS = Array.from({ length: 1100 }, () => ({ u: R1(), row: R1(), h: .7 + R1() * .5, ph: R1() * TAU, lean: (R1() - .5) * .16, hue: R1() }));
  STALKS.sort((a, b) => a.row - b.row);
  const PALMS = Array.from({ length: 11 }, (_, i) => ({ u: (i + R1() * .6) / 11, h: .6 + R1() * .5 }));
  const COINS = Array.from({ length: 30 }, () => ({ dx: (R1() - .5) * .3, r: .8 + R1() * .25 }));
  function palm(g, x, y, s, col) {
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = Math.max(1, s * .05);
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + s * .08, y - s * .5, x + s * .03, y - s); g.stroke();
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .45; g.beginPath(); g.moveTo(x + s * .03, y - s); g.quadraticCurveTo(x + s * .03 + Math.cos(a) * s * .3, y - s + Math.sin(a) * s * .3 - s * .06, x + s * .03 + Math.cos(a) * s * .42, y - s + Math.sin(a) * s * .3 + s * .12); g.stroke(); }
  }
  function drawZar(g, w, h, t, p, stage) {
    const ph = p < 1 / 3 ? 'a' : p < 2 / 3 ? 'b' : 'c'; if (stage.dataset.cur !== ph) stage.dataset.cur = ph;
    const wide = w >= 820, M = Math.min(w, h), T = RM ? 1.3 : t;
    const a = seg(p, 0, 1 / 3), b = seg(p, 1 / 3, 2 / 3), c = seg(p, 2 / 3, 1);
    const hz = wide ? h * .5 : h * .58, py = wide ? h * .8 : h * .84, vx = wide ? w * .32 : w * .5;
    const dusk = ease(seg(c, .35, 1));
    // afternoon sky, warming to dusk as he leaves («وراح إلى المسجد»)
    let q = g.createLinearGradient(0, 0, 0, hz);
    q.addColorStop(0, rgb(mixc([26, 30, 22], [20, 16, 18], dusk))); q.addColorStop(1, rgb(mixc([112, 108, 70], [120, 70, 46], dusk)));
    g.fillStyle = q; g.fillRect(0, 0, w, hz);
    glow(g, wide ? w * .12 : w * .2, lerp(hz * .35, hz * .9, dusk), M * .3, dusk > .5 ? '240,150,80' : '250,230,170', .35);
    for (const pm of PALMS) palm(g, pm.u * w, hz + 2, M * .14 * pm.h, rgb(mixc([30, 34, 22], [26, 20, 18], dusk)));
    // the field
    q = g.createLinearGradient(0, hz, 0, h); q.addColorStop(0, rgb(mixc([72, 78, 40], [60, 46, 30], dusk))); q.addColorStop(1, rgb(mixc([30, 34, 18], [22, 18, 12], dusk)));
    g.fillStyle = q; g.fillRect(0, hz, w, h - hz);
    // where things stand
    const ux = vx + M * .2;                                   // the 'Umari
    const ride = ease(seg(a, .05, .85)), rx = lerp(-M * .25, ux - M * .3, ride);
    const sxk = ux - M * .3;                                  // where he dismounts and sits
    const recover = ease(seg(c, .05, .55));
    const rowY = (r) => lerp(hz + 3, h + 12, Math.pow(r, 1.25));
    const swath = M * .05;
    const drawStalks = (front) => {
      for (const st of STALKS) {
        const y = rowY(st.row); if ((y >= py) !== front) continue;
        const k = (y - hz) / (h - hz), x = st.u * w * 1.1 - w * .05, sh = M * .19 * k * st.h + 5;
        const inSwath = Math.abs(y - py) < swath || (ph !== 'a' && Math.pow((x - (sxk + ux) / 2) / (M * .3), 2) + Math.pow((y - py) / (M * .1), 2) < 1);   // the row his mount trod («فتوطّأه»); it stands again in (c) («على حاله»)
        const trample = !inSwath ? 0 : ph === 'a' ? (x < rx + M * .05 ? 1 : 0) : (x < ux + M * .2 ? (ph === 'b' ? 1 : 1 - recover) : 0);
        const ang = lerp(st.lean + .07 * Math.sin(T * 1.3 + st.ph + x * .012), 1.2, trample);
        const tx = x + Math.sin(ang) * sh, ty = y - Math.cos(ang) * sh;
        const col = mixc(mixc([92, 104, 46], [150, 132, 66], st.hue), [40, 30, 22], dusk * .6);
        g.strokeStyle = rgb(mixc(col, [14, 16, 10], 1 - k * .8)); g.lineWidth = Math.max(.7, 2.2 * k);
        g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.sin(ang) * sh * .3, y - Math.cos(ang) * sh * .6, tx, ty); g.stroke();
        g.fillStyle = rgb(mixc(mixc([200, 178, 96], [120, 100, 50], 1 - k), [70, 46, 30], dusk * .5));
        g.beginPath(); g.ellipse(tx, ty, Math.max(.8, 2.4 * k), Math.max(1.6, 8 * k), ang, 0, TAU); g.fill();
      }
    };
    drawStalks(false);
    const fh = M * .3, amb = lerp(.95, .55, dusk);
    // the 'Umari: shouting (a), seated (b), standing to kiss his head and then sitting in the mosque's direction (c)
    const umCol = rgb(mixc([22, 22, 16], [14, 12, 10], dusk));
    if (ph === 'a') {
      person(g, ux, py, fh * .86, umCol, -fh * .03);
      g.strokeStyle = umCol; g.lineCap = 'round'; g.lineWidth = fh * .05; g.beginPath(); g.moveTo(ux - fh * .07, py - fh * .62); g.quadraticCurveTo(ux - fh * .2, py - fh * .7, ux - fh * .24, py - fh * .86); g.stroke();   // a raised arm
      label(g, '«لا توطئ زرعنا»', ux, py - fh * 1.02, clamp(M * .028, 12, 17), seg(a, .45, .55) * (1 - seg(a, .92, 1)));
      holy(g, { who: 'kazim', pose: 'ride', mount: 'mule', x: rx, y: py, h: fh, t: T, phase: (T * .9) % 1, amb });
    } else {
      // the mule waits, he sits with the 'Umari (b); he stands, the 'Umari bows to his head, then he goes (c)
      beast(g, sxk - M * .2, py - 2, fh * .5, rgb(mixc([200, 192, 178], [120, 110, 100], dusk)), 1, T, 0);
      const leave = ease(seg(c, .5, 1));
      if (ph === 'b') {
        holy(g, { who: 'kazim', pose: 'sit', x: sxk, y: py, h: fh, t: T, amb });
        sitter(g, ux - M * .04, py, fh * .9, umCol);
        // what he spent, what he hoped, what was in the purse: one hundred, two hundred, three hundred (from the report; the stacks are art)
        const cols = [[100, 'ما غرِم', .08], [200, 'ما يرجو', .38], [300, 'في الصُّرّة', .66]];
        cols.forEach(([n, cap, at], i) => {
          const k = ease(seg(b, at, at + .2)); if (k <= 0) return;
          const cr = clamp(M * .018, 9, 16), step = cr * .42, nc = Math.round(n / 20 * k);
          const cx = lerp(sxk + M * .02, ux + M * .02, (i + .5) / 3), base = py - fh * .84;
          if (n === 300) glow(g, cx, base - nc * step * .5, M * .1, '243,200,110', .28 * k);
          for (let j = 0; j < nc; j++) { const cn = COINS[j % COINS.length]; g.fillStyle = `rgba(214,178,90,${.92 * k})`; g.beginPath(); g.ellipse(cx + cn.dx * cr * .6, base - j * step, cr * cn.r, cr * .34, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(90,64,20,.7)'; g.lineWidth = .8; g.stroke(); }
          label(g, arNum(n), cx, base - nc * step - cr - 6, clamp(M * .04, 16, 26), k, '243,217,143', UI);
          label(g, cap, cx, base + cr + 16, clamp(M * .022, 11, 14), k * .9, '235,233,228', UI);
        });
      } else {
        const bow = ease(seg(c, .05, .3)) * (1 - ease(seg(c, .38, .5)));
        const hx = lerp(sxk, sxk - M * .55, leave);
        holy(g, { who: 'kazim', pose: leave > 0 ? 'walk' : 'stand', x: hx, y: py, h: fh, t: T, phase: (T * .8) % 1, amb, flip: leave > 0 });
        person(g, lerp(ux - M * .05, sxk + M * .1, ease(seg(c, 0, .2))), py, fh * .95, umCol, -fh * .16 * bow);
        label(g, '«على حاله»', sxk + M * .3, py - fh * .3, clamp(M * .03, 13, 18), seg(c, .2, .35) * (1 - seg(c, .85, 1)));
      }
    }
    drawStalks(true);
  }

  // ---------- scene 2: the two domes leave Medina by night and part (al-Irshad 2:239; al-Kafi 1:476) ----------
  const R3 = rng(179);
  const STARS3 = Array.from({ length: 200 }, () => ({ x: R3(), y: Math.pow(R3(), 1.3), r: .4 + R3(), a: .25 + R3() * .55, sp: .5 + R3(), ph: R3() * TAU }));
  const bez = (A, B, C, k) => { const m = 1 - k; return [m * m * A[0] + 2 * m * k * B[0] + k * k * C[0], m * m * A[1] + 2 * m * k * B[1] + k * k * C[1]]; };
  function road(g, A, B, C, hz, h, M) {
    const L = [], Rr = [];
    for (let i = 0; i <= 48; i++) {
      const k = i / 48, [x, y] = bez(A, B, C, k), [x2, y2] = bez(A, B, C, Math.min(1, k + .01)), [x1, y1] = bez(A, B, C, Math.max(0, k - .01));
      let nx = -(y2 - y1), ny = x2 - x1; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
      const wd = lerp(1.2, M * .03, clamp((y - hz) / (h - hz)));
      L.push([x + nx * wd, y + ny * wd]); Rr.push([x - nx * wd, y - ny * wd]);
    }
    const q = g.createLinearGradient(0, hz, 0, h); q.addColorStop(0, 'rgba(150,140,112,.08)'); q.addColorStop(1, 'rgba(150,140,112,.3)');
    g.fillStyle = q; g.beginPath(); L.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); for (let i = Rr.length - 1; i >= 0; i--) g.lineTo(...Rr[i]); g.closePath(); g.fill();
  }

  // a covered dome on a mule, two horsemen with it; nothing inside the curtains is drawn
  function qubba(g, x, y, s, T, dir, walk) {
    const moon = '200,206,214';
    beast(g, x, y, s, '#3a3833', dir, T, walk);
    const by = y - s * .55 - s * .3, bw = s * .5;
    g.fillStyle = '#3b2622'; g.fillRect(x - bw / 2, by - s * .16, bw, s * .18);
    g.beginPath(); g.ellipse(x, by - s * .16, bw * .52, s * .36, 0, Math.PI, TAU); g.fill();
    g.save(); g.beginPath(); g.ellipse(x, by - s * .16, bw * .52, s * .36, 0, Math.PI, TAU); g.rect(x - bw / 2, by - s * .16, bw, s * .18); g.clip();
    for (let i = -3; i <= 3; i++) { g.fillStyle = i % 2 ? 'rgba(120,60,44,.55)' : 'rgba(30,18,16,.5)'; g.fillRect(x + i * bw * .14 - bw * .035, by - s * .55, bw * .07, s * .6); }
    g.restore();
    g.strokeStyle = `rgba(${moon},.35)`; g.lineWidth = 1; g.beginPath(); g.ellipse(x, by - s * .16, bw * .52, s * .36, 0, Math.PI * 1.15, Math.PI * 1.6); g.stroke();   // moonlight on the dome
    g.fillStyle = '#5a4630'; g.beginPath(); g.arc(x, by - s * .53, s * .03, 0, TAU); g.fill();
    for (const [ox, oy] of [[-1.05, .06], [1.0, -.04]]) {
      const hx = x + ox * s * dir, hy = y + oy * s;
      beast(g, hx, hy, s * .95, '#141416', dir, T + ox, walk, true);
      g.fillStyle = '#101012'; g.beginPath(); g.ellipse(hx - s * .04 * dir, hy - s * 1.0, s * .1, s * .22, 0, 0, TAU); g.fill();
      g.beginPath(); g.arc(hx - s * .04 * dir, hy - s * 1.26, s * .07, 0, TAU); g.fill();
    }
  }
  function drawQubba(g, w, h, t, p, stage) {
    const ph = p < .5 ? 'a' : 'b'; if (stage.dataset.cur !== ph) stage.dataset.cur = ph;
    const wide = w >= 820, M = Math.min(w, h), T = RM ? 1.3 : t;
    const a = seg(p, 0, .5), b = seg(p, .5, 1);
    const hz = wide ? h * .3 : h * .5, vx = wide ? w * .34 : w * .5;
    let q = g.createLinearGradient(0, 0, 0, hz); q.addColorStop(0, '#040507'); q.addColorStop(1, '#141820');
    g.fillStyle = q; g.fillRect(0, 0, w, hz);
    stars(g, STARS3, w, hz * .95, T);
    const mx = wide ? w * .1 : w * .16, my = hz * .3, mr = M * .03;   // a crescent
    glow(g, mx, my, mr * 6, '200,206,214', .18);
    g.save(); g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.clip();
    g.fillStyle = '#e6e8e2'; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.arc(mx + mr * .45, my - mr * .2, mr * .92, 0, TAU); g.fill('evenodd'); g.restore();
    q = g.createLinearGradient(0, hz, 0, h); q.addColorStop(0, '#15161a'); q.addColorStop(1, '#09090a');
    g.fillStyle = q; g.fillRect(0, hz, w, h - hz);
    // the roads: from Medina's gate (near) to the parting, then one each way into the dark (layout is art)
    const G = [vx + M * .06, h + 10], F = [vx, lerp(hz, h, .48)];
    const K = [vx - (wide ? w * .2 : w * .4), hz + 4], B = [vx + (wide ? w * .17 : w * .36), hz + 4];
    const mainC = [vx + M * .1, lerp(F[1], G[1], .55)], kC = [vx - M * .2, lerp(hz, F[1], .55)], bC = [vx + M * .16, lerp(hz, F[1], .5)];
    road(g, G, mainC, F, hz, h, M); road(g, F, kC, K, hz, h, M); road(g, F, bC, B, hz, h, M);
    // Medina behind us: a low wall and palms at the bottom edge
    g.fillStyle = '#0b0b0c'; g.fillRect(0, h - M * .05, w, M * .05);
    for (let i = 0; i < 9; i++) palm(g, (i + .5) / 9 * w, h - M * .04, M * .16, '#08080a');
    const dep = (y) => clamp((y - hz) / (h - hz));
    const at = (P, k) => bez(...P, k), MAIN = [G, mainC, F], KUF = [F, kC, K], BAS = [F, bC, B];
    const walk = RM ? 0 : 1;
    const show = (P, k, dir) => { const [x, y] = at(P, k), d = dep(y); qubba(g, x, y, lerp(M * .032, M * .13, d), T, dir, walk); return [x, y, d]; };
    if (ph === 'a') {
      const k1 = lerp(.08, .97, ease(a)), k2 = Math.max(.0, k1 - .34);
      show(MAIN, k2, -1); show(MAIN, k1, -1);
    } else {
      const k = ease(seg(b, 0, .85)) * .55;
      const [kx, ky] = show(KUF, k, -1), [bx, by, bd] = show(BAS, k, 1);
      const ls = clamp(M * .026, 11, 16), la = seg(b, .25, .45);
      label(g, 'طريق الكوفة', K[0], K[1] - 12, ls, la * .8, '235,233,228', UI);
      label(g, 'طريق البصرة', B[0], B[1] - 12, ls, la * .8, '235,233,228', UI);
      label(g, 'وفيها أبو الحسن (ع)', bx, by + clamp(M * .03, 14, 22), clamp(M * .026, 12, 17), seg(b, .5, .65));
    }
  }

  // ---------- figure studio: five poses, right to left to match the captions ----------
  function drawStudio(g, w, h, t) {
    const poses = ['stand', 'walk', 'ride', 'ruku', 'sujud'], col = w / 5, fh = Math.min(h * .62, col * .95), y = h * .88;
    g.strokeStyle = 'rgba(201,165,78,.22)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, y + .5); g.lineTo(w, y + .5); g.stroke();
    poses.forEach((pose, i) => {
      const x = w - (i + .5) * col + (pose === 'sujud' ? fh * .32 : pose === 'ruku' ? fh * .1 : pose === 'ride' ? -fh * .1 : 0);
      holy(g, { who: 'kazim', pose, mount: 'mule', x, y, h: pose === 'ride' ? fh * .8 : fh, t, phase: t * .9, amb: .45, flip: pose === 'sujud' || pose === 'ruku' });
    });
  }

  const zar = document.getElementById('zar'), qub = document.getElementById('qubba');
  const scenes = [
    { cv: document.getElementById('cv-hero'), draw: drawHero },
    { cv: document.getElementById('cv-zar'), sec: zar, draw: (g, w, h, t, p) => drawZar(g, w, h, t, p, zar.querySelector('.stage')) },
    { cv: document.getElementById('cv-qubba'), sec: qub, draw: (g, w, h, t, p) => drawQubba(g, w, h, t, p, qub.querySelector('.stage')) },
    { cv: document.getElementById('cv-studio'), draw: drawStudio },
  ];
  const t0 = performance.now();
  function paint(now) {
    const t = RM ? 0 : (now - t0) / 1000;
    for (const s of scenes) {
      if (!visible(s.cv)) continue;
      const f = fit(s.cv); if (!f) continue;
      s.draw(f.g, f.w, f.h, t, RM ? 1 : (s.sec ? progress(s.sec) : 0));
    }
  }
  function loop(now) { paint(now); requestAnimationFrame(loop); }
  const start = () => { if (RM) { paint(0); addEventListener('resize', () => paint(0)); addEventListener('scroll', () => paint(0), { passive: true }); } else requestAnimationFrame(loop); };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start, start);
})();
