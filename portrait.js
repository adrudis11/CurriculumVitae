// Retrat viu: formes planes, expressió i milers de pèls amb física de molla.
// Coordenades en un llenç de 900 × 900, preses de la foto.
'use strict';
// Pinta els pèls amb la targeta gràfica: una fulla corba per pèl. Torna null si no hi ha WebGL2 i llavors es pinten en 2D.
function HairGL(hairs, rgb) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { antialias: true, premultipliedAlpha: true, failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  const prog = gl.createProgram(), add = (type, src) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh) };
  add(gl.VERTEX_SHADER, `#version 300 es
    layout(location=0) in vec2 k; layout(location=1) in vec3 root; layout(location=2) in vec3 col; layout(location=3) in vec4 bend;
    uniform vec3 view; uniform vec2 size; out vec3 c;
    void main() { vec2 a = root.xy, m = bend.xy, e = bend.zw, d = e - a; vec2 n = vec2(-d.y, d.x) / max(length(d), .001) * root.z * 1.9;
      float q = k.x; vec2 p = (1. - q) * (1. - q) * a + 2. * q * (1. - q) * (m + n * k.y) + q * q * e;
      p = (p * view.z + view.xy) / size * 2. - 1.; gl_Position = vec4(p.x, -p.y, 0., 1.); c = col; }`);
  add(gl.FRAGMENT_SHADER, `#version 300 es
    precision mediump float; in vec3 c; out vec4 o; void main() { o = vec4(c, 1.); }`);
  gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const attr = (i, n, data, each, use) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, use || gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(i, each); return b };
  const strip = [0, .14, .32, .55, .8, 1].flatMap(q => [q, -1, q, 1]), bend = new Float32Array(hairs.length * 4);
  attr(0, 2, new Float32Array(strip), 0); attr(1, 3, new Float32Array(hairs.flatMap(h => [h.x, h.y, h.w])), 1); attr(2, 3, new Float32Array(rgb.flat()), 1);
  attr(3, 4, bend, 1, gl.DYNAMIC_DRAW);
  const view = gl.getUniformLocation(prog, 'view'), size = gl.getUniformLocation(prog, 'size');
  return { canvas, bend, lost: () => gl.isContextLost(), draw: (w, h, x, y, z) => {
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform3f(view, x, y, z); gl.uniform2f(size, w, h);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, bend); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, strip.length / 2, hairs.length);
  } };
}
function Portrait(canvas, opts = {}) {
  const ctx = canvas.getContext('2d'), still = opts.still;
  const P = d => new Path2D(d);
  const S = {
    neck: P('M268 560 L262 720 Q300 850 318 980 L566 980 Q590 840 628 720 L622 560Z'),
    neckSh: P('M268 640 Q300 800 440 806 Q590 800 628 640 L628 720 Q606 806 590 862 Q470 872 420 846 Q320 810 262 720Z'),
    shirt: P('M262 650 Q232 688 120 730 Q30 764 0 850 L-20 990 L920 990 L900 850 Q872 764 786 726 Q668 690 622 640 Q640 760 560 990 L322 990 Q262 800 262 650Z'),
    shirtSh: P('M786 726 Q872 764 900 850 L920 990 L690 990 Q742 840 712 704Z'),
    colL: P('M264 636 Q236 660 214 700 Q236 800 300 902 Q322 872 330 846 Q270 742 264 636Z'),
    colR: P('M624 628 Q662 662 690 700 Q664 806 586 912 Q560 880 552 850 Q616 742 624 628Z'),
    earL: P('M262 372 Q226 356 232 410 Q238 470 258 500 Q272 500 272 480Z'),
    earR: P('M622 368 Q664 350 656 408 Q650 466 630 498 Q614 498 614 478Z'),
    face: P('M262 300 Q262 150 330 110 Q440 70 550 112 Q622 160 620 300 Q630 420 620 540 Q590 700 446 708 Q302 700 270 540 Q256 420 262 300Z'),
    faceSh: P('M550 112 Q622 160 620 300 Q630 420 622 540 Q600 690 470 716 Q566 620 572 500 Q560 430 590 380 Q598 340 584 300 Q596 190 550 112Z'),
    nose: P('M452 300 Q470 380 492 424 Q496 452 470 452 Q446 464 420 452 Q440 446 462 440 Q470 430 462 404 Q448 350 452 300Z'),
    nostril: P('M402 438 Q410 428 424 440 Q432 452 446 452 Q460 452 468 440 Q482 428 488 440 Q478 460 446 462 Q412 460 402 438Z'),
    socL: P('M300 350 Q350 312 404 344 Q398 322 348 316 Q310 320 300 350Z'),
    socR: P('M478 344 Q530 310 582 346 Q574 320 530 314 Q488 320 478 344Z'),
    eyeL: P('M314 358 Q350 326 400 360 Q358 380 314 358Z'),
    eyeR: P('M480 358 Q526 324 568 354 Q526 378 480 358Z'),
    beard: P('M262 440 Q280 500 292 552 Q326 564 352 548 Q350 486 400 468 Q446 456 494 468 Q540 486 536 548 Q564 564 600 550 Q612 500 628 440 Q636 536 612 600 Q566 694 446 706 Q326 694 282 600 Q254 536 262 440Z M380 528 Q374 562 402 578 Q446 590 488 578 Q518 562 512 528 Q446 514 380 528Z'),
    hair: P('M246 384 Q212 300 226 220 Q246 150 298 112 Q336 40 440 34 Q540 32 586 104 Q650 160 664 236 Q676 310 644 384 Q630 388 622 372 Q618 300 606 244 Q592 198 548 168 Q490 136 420 142 Q340 150 300 192 Q272 232 270 372 Q258 394 246 384Z'),
    browL: P('M288 322 Q308 284 348 278 Q384 276 408 294 Q404 310 388 307 Q346 296 288 322Z'),
    browR: P('M478 294 Q504 276 546 275 Q582 280 598 320 Q560 296 502 307 Q484 310 478 294Z')
  };
  const C = Object.assign({ skin: '#f3b894', shade: '#d9835f', deep: '#8f3f2c', line: '#3a1b18', hair: '#3b2420', shirt: '#2f5fae', shirtSh: '#21468a', shirtHi: '#4b7fd0', iris: '#3c7fc4',
    beard: ['#47240f', '#643517', '#82481f', '#9f5f2a', '#b97a3d'], top: ['#2a1714', '#3d241d', '#553426', '#704731'] }, opts.colors);

  // --- pèls ---
  const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(opts.seed || 77);
  const hit = document.createElement('canvas').getContext('2d');
  const strands = [];
  const sow = (path, n, box, make) => { let k = 0, guard = n * 60; while (k < n && guard--) { const x = box[0] + rnd() * box[2], y = box[1] + rnd() * box[3]; if (hit.isPointInPath(path, x, y, 'evenodd')) { strands.push(make(x, y)); k++ } } };
  const mk = (x, y, a, len, w, pal, curl, row) => ({ x, y, len, tx: Math.cos(a) * len, ty: Math.sin(a) * len, cx: Math.cos(a - curl) * len * .5, cy: Math.sin(a - curl) * len * .5, w, pal, dx: 0, dy: 0, vx: 0, vy: 0, k: .05 + rnd() * .05, ph: rnd() * 6.28, row });
  const dens = opts.density || 1;
  sow(S.beard, 3000 * dens, [250, 430, 390, 300], (x, y) => {
    const u = (x - 446) / 180, v = (y - 450) / 330, stache = y < 540 && Math.abs(u) < .56;
    let a = Math.PI / 2 - u * (.35 + .35 * v) + (rnd() - .5) * .42, len = 10 + 6 * Math.max(0, v) + rnd() * 8;
    if (stache) { a = u > 0 ? .95 - u * .2 : Math.PI - .95 - u * .2; a += (rnd() - .5) * .3; len = 18 + rnd() * 13 }
    const light = .62 - u * .45 + v * .12 - Math.pow(Math.abs(u), 3) * .5 + (rnd() - .5) * .62;
    return mk(x, y, a, len, 1.9 + rnd() * 1.3, ['beard', Math.max(0, Math.min(4, Math.floor(light * 5)))], (rnd() - .5) * .8, y + rnd() * 30);
  });
  sow(S.hair, 1050 * dens, [205, 25, 480, 370], (x, y) => {
    const side = y > 235, u = (x - 440) / 220;
    const a = side ? Math.PI / 2 + (u < 0 ? .12 : -.12) + (rnd() - .5) * .3 : -1.2 + (x - 230) / 430 * 2.15 + (rnd() - .5) * .3;
    return mk(x, y, a, side ? 18 + rnd() * 16 : 40 + rnd() * 34, 2.4 + rnd() * 2, ['top', Math.floor(Math.max(0, Math.min(3.9, (1 - (x - 210) / 460) * 2.4 + rnd() * 1.7)))], (rnd() - .5) * .7 - .25, side ? y - 1000 : 900 - y - 2000);
  });
  strands.sort((a, b) => a.row - b.row);
  // Lots per fila i color: poques crides de dibuix
  const lots = [], N = 60;
  { const per = Math.ceil(strands.length / N);
    for (let i = 0; i < strands.length; i += per) {
      const g = {}; for (const s of strands.slice(i, i + per)) (g[s.pal] ??= []).push(s);
      const ks = Object.keys(g).sort(() => rnd() - .5);
      for (const k of ks) { const [p, n] = k.split(','); lots.push([p, n, g[k]]) }
    } }
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);
  let brush = null; try { brush = HairGL(lots.flatMap(l => l[2]), lots.flatMap(([p, n, list]) => list.map(() => hex(C[p][n])))) } catch {}
  const look = { smile: .3, brows: 0, wind: 1 }, now = { ...look };

  // --- cara fixa ---
  let base, scale = 1, W = 0, H = 0, ox = 0, oy = 0, dpr = 1;
  const fill = (c, p, col, rule) => { c.fillStyle = col; c.fill(S[p], rule || 'nonzero') };
  const size = () => {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    dpr = Math.min(devicePixelRatio || 1, opts.dpr || 2); W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr;
    const f = opts.fit ? opts.fit(W, H) : { s: Math.min(W, H) / 900, x: 0, y: 0 };
    scale = f.s; ox = f.x; oy = f.y;
    base = document.createElement('canvas'); base.width = canvas.width; base.height = canvas.height;
    const c = base.getContext('2d'); c.setTransform(dpr * scale, 0, 0, dpr * scale, ox * dpr, oy * dpr);
    fill(c, 'neck', C.skin); fill(c, 'neckSh', C.shade); fill(c, 'shirt', C.shirt); fill(c, 'shirtSh', C.shirtSh); fill(c, 'colL', C.shirtHi); fill(c, 'colR', C.shirt);
    c.strokeStyle = C.shirtSh; c.lineWidth = 3; c.setLineDash([11, 8]); c.stroke(P('M150 742 Q166 850 160 980')); c.setLineDash([]);
    fill(c, 'earL', C.shade); fill(c, 'earR', C.deep); fill(c, 'face', C.skin); fill(c, 'faceSh', C.shade);
    fill(c, 'socL', C.shade); fill(c, 'socR', C.shade); fill(c, 'nose', C.shade); fill(c, 'nostril', C.deep);
    fill(c, 'beard', C.beard[1], 'evenodd'); fill(c, 'hair', C.top[1]);
  };
  // --- interacció ---
  let px = -9999, py = -9999, mvx = 0, mvy = 0, lookX = 0, lookY = 0, tlx = 0, tly = 0, blink = 0, nextBlink = 2600, raf, t0 = 0, seen = true;
  const move = e => {
    const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left - ox) / scale, y = (e.clientY - r.top - oy) / scale;
    if (px > -9000) { mvx += Math.max(-60, Math.min(60, x - px)); mvy += Math.max(-60, Math.min(60, y - py)) }
    px = x; py = y; tlx = Math.max(-1, Math.min(1, (x - 440) / 520)); tly = Math.max(-1, Math.min(1, (y - 355) / 420));
  };
  const eyes = () => {
    for (const [k, x, y] of [['eyeL', 357, 355], ['eyeR', 525, 352]]) {
      const open = (1 - blink) * (1 - now.smile * .16 + now.brows * .1); ctx.save(); ctx.translate(0, y); ctx.scale(1, Math.max(.06, open)); ctx.translate(0, -y);
      ctx.fillStyle = '#fff6ec'; ctx.fill(S[k]); ctx.save(); ctx.clip(S[k]);
      const ex = x + lookX * 13, ey = y + lookY * 6;
      ctx.fillStyle = C.iris; ctx.beginPath(); ctx.arc(ex, ey, 16.5, 0, 7); ctx.fill();
      ctx.fillStyle = C.line; ctx.beginPath(); ctx.arc(ex, ey, 7.5, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex - 5, ey - 6, 3.4, 0, 7); ctx.fill(); ctx.restore();
      ctx.strokeStyle = C.line; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke(k === 'eyeL' ? P('M312 358 Q350 325 401 360') : P('M479 358 Q526 323 570 354')); ctx.restore();
    }
  };
  const mood = () => {
    const k = now.smile, w = 62 + 14 * k, cy = 526 - 11 * k, low = 556 + 11 * k, x = 446, gap = Math.max(0, k - .4) * 24;
    ctx.fillStyle = '#d4705c'; ctx.fill(P(`M${x - w} ${cy}Q${x} ${530 + 8 * k} ${x + w} ${cy}Q${x + w * .62} ${low + 8} ${x} ${low + 10}Q${x - w * .62} ${low + 8} ${x - w} ${cy}Z`));
    ctx.fillStyle = C.line; ctx.fill(P(`M${x - w - 4} ${cy - 2}Q${x} ${532 + 8 * k} ${x + w + 4} ${cy - 2}Q${x + w * .55} ${536 + 8 * k + gap} ${x} ${535 + 8 * k + gap}Q${x - w * .55} ${536 + 8 * k + gap} ${x - w - 4} ${cy - 2}Z`));
    if (k > .45) { ctx.fillStyle = '#fff6ec'; const q = (k - .45) * 15; ctx.fill(P(`M${x - w * .72} ${532 + k * 2}Q${x} ${534 + 8 * k} ${x + w * .72} ${532 + k * 2}Q${x} ${536 + 8 * k + q * 1.6} ${x - w * .72} ${532 + k * 2}Z`)) }
    ctx.fillStyle = C.hair;
    for (const [b, cx, r] of [['browL', 348, -1], ['browR', 540, 1]]) { ctx.save(); ctx.translate(cx, 300 - now.brows * 26); ctx.rotate(r * -now.brows * .07); ctx.translate(-cx, -300); ctx.fill(S[b]); ctx.restore() }
  };
  const frame = t => {
    if (!base) return;
    const g = Math.hypot(mvx, mvy);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(base, 0, 0);
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, ox * dpr, oy * dpr);
    if (t > nextBlink) { const q = (t - nextBlink) / 170; blink = q < 1 ? Math.sin(q * Math.PI) : 0; if (q >= 1) nextBlink = t + 2200 + Math.random() * 4200 }
    lookX += (tlx - lookX) * .12; lookY += (tly - lookY) * .12; for (const k in look) now[k] += (look[k] - now[k]) * (still ? 1 : .14); eyes(); mood();
    const wind = still ? 0 : Math.sin(t / 1900) * .5 + Math.sin(t / 730) * .25;
    const gpu = brush && !brush.lost() ? brush.bend : null; let at = 0;
    for (const [pal, n, list] of lots) {
      if (!gpu) { ctx.fillStyle = C[pal][n]; ctx.beginPath() }
      for (const s of list) {
        if (!still) {
          let fx = wind * now.wind * .22 * Math.sin(t / 900 + s.y / 60 + s.ph * .3), fy = 0;
          if (g > .5) { const ddx = s.x + s.tx * .6 - px, ddy = s.y + s.ty * .6 - py, d2 = ddx * ddx + ddy * ddy; if (d2 < 26000) { const f = Math.exp(-d2 / 7000) * .34; fx += mvx * f; fy += mvy * f } }
          s.vx = (s.vx + fx - s.dx * s.k) * .88; s.vy = (s.vy + fy - s.dy * s.k) * .88; s.dx += s.vx; s.dy += s.vy;
          const m = Math.hypot(s.dx, s.dy), lim = s.len * .55; if (m > lim) { s.dx *= lim / m; s.dy *= lim / m }
        }
        const ex = s.x + s.tx + s.dx, ey = s.y + s.ty + s.dy, mx = s.x + s.cx + s.dx * .35, my = s.y + s.cy + s.dy * .35;
        if (gpu) { gpu[at++] = mx; gpu[at++] = my; gpu[at++] = ex; gpu[at++] = ey; continue }
        const l = Math.hypot(ex - s.x, ey - s.y) || 1, nx = -(ey - s.y) / l * s.w, ny = (ex - s.x) / l * s.w;
        ctx.moveTo(s.x, s.y); ctx.quadraticCurveTo(mx - nx * 1.9, my - ny * 1.9, ex, ey); ctx.quadraticCurveTo(mx + nx * 1.9, my + ny * 1.9, s.x, s.y);
      }
      if (!gpu) ctx.fill();
    }
    if (gpu) { brush.draw(canvas.width, canvas.height, ox * dpr, oy * dpr, dpr * scale); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(brush.canvas, 0, 0) }
    mvx *= .55; mvy *= .55;
  };
  // Si l’ordinador no pot seguir el ritme, baixa la resolució
  let slow = 0, last = 0;
  const pace = t => { const d = t - last; last = t; if (d > 30 && d < 200) slow++; else if (slow) slow -= .25; if (slow > 50 && dpr > 1) { slow = 0; opts.dpr = 1; size() } };
  let scrolled = -1e4; addEventListener('scroll', () => scrolled = performance.now(), { passive: true }); // mentre la pàgina es mou, el retrat aguanta el fotograma
  const loop = t => { raf = 0; if (t - scrolled < 140) { last = t; if (seen) raf = requestAnimationFrame(loop); return } if (t - last < 12) { raf = requestAnimationFrame(loop); return } pace(t); frame(t); if (seen && !still) raf = requestAnimationFrame(loop) };
  size(); frame(0); if (!still) { raf = requestAnimationFrame(loop); addEventListener('pointermove', move, { passive: true });
    new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(loop) }).observe(canvas) }
  new ResizeObserver(() => { size(); frame(performance.now()) }).observe(canvas);
  const set = o => { if (o.shirt) { [C.shirt, C.shirtSh, C.shirtHi] = o.shirt; size() } for (const k in look) if (k in o) look[k] = o[k]; if (still) frame(0) };
  return { set };
}
