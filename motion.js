// Moviment lligat a l'scroll. Cada escena té un progrés de 0 a 1 que persegueix l'scroll amb una mica d'inèrcia.
// Només transform i opacity; l'scroll del navegador no es toca. Sense JS o amb moviment reduït, tot surt al seu lloc.
'use strict';
function Motion() {
  const scenes = []; let raf = 0, last = 0, vh = 0, max = 0;
  const clamp = v => Math.max(0, Math.min(1, v)), out = v => 1 - (1 - v) ** 2;
  const top = el => { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y };
  const measure = () => {
    vh = innerHeight; max = document.documentElement.scrollHeight - vh;
    for (const s of scenes) {
      if (s.leave) { s.a = 0; s.b = Math.max(1, s.el.offsetHeight); continue }
      const y = top(s.el); s.a = y - vh * s.from; s.b = Math.min(y - vh * s.to, max);
      s.fixed = s.a < 0; // si ja es veu en obrir la pàgina, no s'anima
      if (s.b <= s.a) s.a = s.b - 1;
    }
  };
  const goal = s => s.fixed || s.done?.() ? 1 : clamp((scrollY - s.a) / (s.b - s.a));
  const paint = s => s.draw(s.leave || s.linear ? s.p : out(s.p));
  const tick = t => {
    raf = 0; const k = 1 - Math.exp(-Math.min(50, last ? t - last : 16) / 85); last = t; let busy = false;
    for (const s of scenes) {
      const g = goal(s); if (s.p === g) continue;
      s.p = s.p === undefined || Math.abs(g - s.p) < .0006 ? g : s.p + (g - s.p) * k;
      paint(s); if (s.p !== g) busy = true;
    }
    if (busy) raf = requestAnimationFrame(tick);
  };
  const kick = () => { if (!raf) { last = 0; raf = requestAnimationFrame(tick) } };
  const redraw = () => { measure(); kick() };
  return {
    kick, add: s => scenes.push(s), repaint: s => { if (s.p !== undefined) paint(s) },
    start: () => { measure(); tick(performance.now()); addEventListener('scroll', kick, { passive: true }); addEventListener('resize', redraw); new ResizeObserver(redraw).observe(document.body) }
  };
}
