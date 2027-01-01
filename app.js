// Web de l’Albert Drudis. Sense llibreries.
'use strict';
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs = {}, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent?.append(n); return n };
// El moviment està activat per a tothom; qui té les animacions desactivades al sistema té un botó per aturar-lo
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
let wants; try { wants = sessionStorage.getItem('moviment') } catch {}
wants = new URLSearchParams(location.search).get('motion') || wants;
const calm = quiet && wants === 'off';
document.documentElement.classList.toggle('move', !calm);
const phone = matchMedia('(max-width: 760px)');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------- idiomes: el català és a l’HTML ---------- */
const TXT = {
  ca: {},
  es: {
    skip: 'Saltar al contenido', n1: 'Trabajo', n2: 'Trayectoria', n3: 'Contacto', who: 'Team lead y desarrollador Android, de Lleida.', cv: 'Descargar el CV', write: 'Escríbeme',
    say: 'Lidero el equipo de cuatro personas que hace Movilidad Iberdrola, la app de recarga de coches eléctricos. Tiene más de 500.000 descargas y un 4,7 en Google Play.',
    plug: 'Enchúfalo', p1: 'En Viewnext gestiono su desarrollo, de la planificación a la entrega. Este coche no es la app: es una demo que he puesto aquí para que lo puedas enchufar.', l1: 'La app en Google Play',
    p2: 'Una IA lee las noticias de la semana y dice qué acciones se moverán. Un mes después, el proyecto comprueba solo si acertó. Cada rayo es una predicción real: lila si acertó, naranja si no.', l2: 'Abrir el panel', code: 'Código',
    show: 'Enséñamelo', p3: 'Mi app Android para aprender chino. Estos son los cinco primeros caracteres que enseña: repasa los trazos con el cursor o con el dedo.',
    p4: 'Veinticuatro herramientas para desarrolladores, cada una en su cajón. Todo se procesa en el navegador, así que los datos no salen de tu ordenador. Abre uno.', l4: 'Todas las herramientas',
    bh: 'Este retrato es código', bp: 'Escrito como lo haría en Jetpack Compose. Cambia los valores y mírame la cara.', b1: 'Sonrisa', b2: 'Cejas', b3: 'Viento',
    e1: 'Máster en Inteligencia Artificial', e1b: 'UNIR. En curso, hasta junio de 2027.', e2: 'Team lead y desarrollador sénior Android', e2b: 'Viewnext, hasta hoy. Lidero el equipo con metodologías Agile e integro herramientas de IA en el desarrollo.',
    e3: 'Desarrollador de software full stack', e3b: 'Indra, hasta 2023. Soluciones en Java y Oracle, y optimización de aplicaciones en funcionamiento.', e4: 'Ingeniería Informática', e5: 'Técnico en Desarrollo de Aplicaciones Web',
    m1: 'Trabajo con Kotlin, Jetpack Compose, Java, Python, Oracle y CI/CD. También integro modelos de lenguaje en aplicaciones y automatizo procesos con Python y GitHub Actions.', m2: 'Hablo español, catalán e inglés fluido (B2 First).',
    talk: '¿Hablamos?', cvca: 'CV en catalán', cves: 'CV en español', fine: 'Ilustraciones dibujadas con código, sin librerías. Trazos chinos:'
  },
  en: {
    skip: 'Skip to content', n1: 'Work', n2: 'Experience', n3: 'Contact', who: 'Android team lead and developer from Lleida, Spain.', cv: 'Download CV (Spanish)', write: 'Email me',
    say: 'I lead the team of four behind Movilidad Iberdrola, an app for charging electric cars. It has over 500,000 downloads and a 4.7 rating on Google Play.',
    plug: 'Plug it in', p1: 'At Viewnext I manage its development, from planning to delivery. This car isn’t the app: it’s a demo I put here for you to plug in.', l1: 'The app on Google Play',
    p2: 'An AI reads the week’s news and says which stocks will move. A month later, the project checks by itself whether it was right. Each ray is a real prediction: purple if it was right, orange if it wasn’t.', l2: 'Open the dashboard', code: 'Code',
    show: 'Show me', p3: 'My Android app for learning Chinese. These are the first five characters it teaches: trace the strokes with your cursor or finger.',
    p4: 'Twenty-four developer tools, each in its own drawer. Everything runs in the browser, so your data never leaves your computer. Open one.', l4: 'All the tools',
    bh: 'This portrait is code', bp: 'Written the way I’d do it in Jetpack Compose. Change the values and watch my face.', b1: 'Smile', b2: 'Eyebrows', b3: 'Wind',
    e1: 'Master’s in Artificial Intelligence', e1b: 'UNIR. In progress, until June 2027.', e2: 'Android team lead and senior developer', e2b: 'Viewnext, to date. I lead the team using Agile and bring AI tools into how we build.',
    e3: 'Full-stack software developer', e3b: 'Indra, until 2023. Java and Oracle solutions, and optimisation of live applications.', e4: 'Computer Engineering', e5: 'Diploma in Web Application Development',
    m1: 'I work with Kotlin, Jetpack Compose, Java, Python, Oracle and CI/CD. I also build language models into applications and automate processes with Python and GitHub Actions.', m2: 'I speak Spanish, Catalan and fluent English (B2 First).',
    talk: 'Shall we talk?', cvca: 'CV in Catalan', cves: 'CV in Spanish', fine: 'Illustrations drawn in code, with no libraries. Chinese strokes:'
  }
};
$$('[data-t]').forEach(n => TXT.ca[n.dataset.t] = n.textContent);
const UI = {
  ca: { motionOn: 'Activa el moviment', motionOff: 'Atura el moviment', unplug: 'Desendolla’l', full: 'Ple', slow: 'més lent a partir del 80 %', of: 'encerts de', vs: 'contra el mercat', next: 'Següent', again: 'Torna-hi', trace: 'Ressegueix el traç', words: ['tu', 'bé', 'partícula de pregunta', 'jo', 'molt'], shirts: ['Texana', 'Verd', 'Vermell', 'Negre', 'Cru'], grounds: ['Groc', 'Rosa', 'Blau cel', 'Menta', 'Lila'],
    a: { me: 'Retrat il·lustrat de l’Albert que et segueix amb la mirada', car: 'Un cotxe elèctric i un carregador', rays: 'Cada raig és una predicció real de StockTrendTracker', ink: 'Full de cal·ligrafia xinesa', shirt: 'Camisa', ground: 'Fons' } },
  es: { motionOn: 'Activar el movimiento', motionOff: 'Parar el movimiento', unplug: 'Desenchúfalo', full: 'Lleno', slow: 'más lento a partir del 80 %', of: 'aciertos de', vs: 'contra el mercado', next: 'Siguiente', again: 'Otra vez', trace: 'Repasa el trazo', words: ['tú', 'bien', 'partícula de pregunta', 'yo', 'muy'], shirts: ['Vaquera', 'Verde', 'Rojo', 'Negro', 'Crudo'], grounds: ['Amarillo', 'Rosa', 'Azul cielo', 'Menta', 'Lila'],
    a: { me: 'Retrato ilustrado de Albert que te sigue con la mirada', car: 'Un coche eléctrico y un cargador', rays: 'Cada rayo es una predicción real de StockTrendTracker', ink: 'Hoja de caligrafía china', shirt: 'Camisa', ground: 'Fondo' } },
  en: { motionOn: 'Turn on motion', motionOff: 'Turn off motion', unplug: 'Unplug it', full: 'Full', slow: 'slower above 80%', of: 'right out of', vs: 'against the market', next: 'Next', again: 'Again', trace: 'Trace the stroke', words: ['you', 'good', 'question particle', 'I, me', 'very'], shirts: ['Denim', 'Green', 'Red', 'Black', 'Ecru'], grounds: ['Yellow', 'Pink', 'Sky blue', 'Mint', 'Lilac'],
    a: { me: 'Illustrated portrait of Albert whose eyes follow you', car: 'An electric car and a charger', rays: 'Each ray is a real StockTrendTracker prediction', ink: 'Chinese calligraphy sheet', shirt: 'Shirt', ground: 'Background' } }
};
let saved; try { saved = localStorage.getItem('lang') } catch {}
let lang = [new URLSearchParams(location.search).get('lang'), saved].find(l => l in UI) || 'ca';
const u = k => UI[lang][k];
const num = n => n.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const onLang = [];
const setLang = (l, keep) => {
  lang = l; document.documentElement.lang = l; if (keep) try { localStorage.setItem('lang', l) } catch {}
  $$('[data-t]').forEach(n => n.textContent = TXT[l][n.dataset.t]);
  $$('[data-a]').forEach(n => n.setAttribute('aria-label', UI[l].a[n.dataset.a]));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  $('[data-cv]').href = `cv-albert-drudis-${l === 'ca' ? 'ca' : 'es'}.pdf`;
  onLang.forEach(f => f());
};
$$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang, true));
// Cada peça és independent: si una falla, la resta de la pàgina continua
const piece = f => { try { f() } catch (e) { console.error(e) } };

/* ---------- retrats ---------- */
const faces = [];
piece(() => {
  const d = phone.matches ? .6 : 1;
  faces.push(Portrait($('#me'), { still: calm, density: d, fit: (w, h) => { const s = phone.matches ? w / 690 : Math.min(h / 905, w / 1420); return { s, x: w / 2 - 446 * s, y: h - (phone.matches ? 850 : 842) * s } } }));
  faces.push(Portrait($('#me2'), { still: calm, density: d, fit: (w, h) => { const m = phone.matches, s = Math.min((m ? w : w * .5) / 660, h / 900) * 1.02; return { s, x: w * (m ? .5 : .755) - 446 * s, y: h - 872 * s } } }));
  faces.push(Portrait($('#me3'), { still: calm, density: d, fit: (w, h) => { const s = h / 408; return { s, x: w / 2 - 446 * s, y: 0 } } }));
});
piece(() => {
  const SHIRT = [['#2f5fae', '#21468a', '#4b7fd0'], ['#1f7a63', '#145646', '#35a183'], ['#d9482f', '#a83020', '#f0705a'], ['#2b2729', '#171415', '#4a4447'], ['#f4efe6', '#d3cabb', '#ffffff']];
  const GROUND = ['#ffc93c', '#f7b9c8', '#a9dcec', '#b9e3c0', '#d8c9ff'];
  const swatches = (id, list, color, pick, names) => {
    const box = $(id);
    list.forEach((c, i) => { const b = document.createElement('button'); b.style.setProperty('--c', color(c)); b.setAttribute('aria-pressed', !i); b.onclick = () => { $$('button', box).forEach(x => x.setAttribute('aria-pressed', x === b)); pick(c) }; box.append(b) });
    onLang.push(() => $$('button', box).forEach((b, i) => b.setAttribute('aria-label', b.title = u(names)[i])));
  };
  swatches('#shirt', SHIRT, c => c[0], c => faces.forEach(f => f.set({ shirt: c })), 'shirts');
  swatches('#ground', GROUND, c => c, c => { document.documentElement.style.setProperty('--sun', c); $('meta[name=theme-color]').content = c }, 'grounds');
  for (const k of ['smile', 'brows', 'wind']) { const i = $('#b-' + k), o = i.nextElementSibling, q = k === 'wind' ? 10 : 100; i.oninput = () => { o.textContent = (i.value / q).toFixed(1) + 'f'; faces.forEach(f => f.set({ [k]: i.value / q })) }; i.oninput() }
});

/* ---------- cotxe i cable ---------- */
let drive = () => {}, parked = () => true, motion;
piece(() => {
  const art = $('#charge'), root = $('#car'), plug = $('#plug'), cable = $('#cable'), flow = $('#flow'), btn = $('#plugbtn');
  const A = { x: 946, y: 430 }, REST = { x: 926, y: 331 }, PORT = { x: 748, y: 366 }, N = 22, SEG = 21, FLOOR = 508;
  const pts = Array.from({ length: N }, (_, i) => { const q = i / (N - 1); return { x: A.x - 20 * q - 60 * Math.sin(q * 3.14), y: A.y + (REST.y - A.y) * q, ox: 0, oy: 0 } });
  pts.forEach(p => { p.ox = p.x; p.oy = p.y });
  let end = { ...REST }, aim = { ...REST }, held = false, on = false, soc = 18, raf = 0, last = 0, rest = 0;
  const kw = () => soc < 55 ? 150 : soc < 80 ? 150 - (soc - 55) * 2.6 : Math.max(8, 85 - (soc - 80) * 3.9);
  const text = () => {
    $('#pct').textContent = Math.floor(soc) + '%';
    $('#kw').textContent = soc >= 100 ? u('full') : on ? `${Math.round(kw())} kW` + (soc > 80 ? `, ${u('slow')}` : '') : '';
    btn.textContent = on ? u('unplug') : TXT[lang].plug;
  };
  const wire = v => { on = v; if (v) { touched = true; motion?.kick() } $('#lamp').setAttribute('fill', v ? '#ffe14d' : '#fff3df'); flow.style.display = v ? '' : 'none'; if (v) { if (soc >= 100) soc = 18; aim = { ...PORT } } text(); wake() };
  const step = () => {
    for (const p of pts) { const vx = (p.x - p.ox) * .965, vy = (p.y - p.oy) * .965; p.ox = p.x; p.oy = p.y; p.x += vx; p.y += vy + .62 }
    for (let k = 0; k < 26; k++) {
      for (let i = 1; i < N; i++) { const a = pts[i - 1], b = pts[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - SEG) / d / 2; a.x += dx * f; a.y += dy * f; b.x -= dx * f; b.y -= dy * f }
      pts[0].x = A.x; pts[0].y = A.y; pts[N - 1].x = end.x + 58; pts[N - 1].y = end.y;
      for (const p of pts) if (p.y > FLOOR) { p.y = FLOOR; p.ox += (p.x - p.ox) * .3 }
    }
  };
  const draw = t => {
    let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < N - 1; i++) { const a = pts[i], b = pts[i + 1]; d += `Q${a.x.toFixed(1)} ${a.y.toFixed(1)} ${((a.x + b.x) / 2).toFixed(1)} ${((a.y + b.y) / 2).toFixed(1)}` }
    d += `L${pts[N - 1].x.toFixed(1)} ${pts[N - 1].y.toFixed(1)}`;
    cable.setAttribute('d', d); flow.setAttribute('d', d); flow.setAttribute('stroke-dashoffset', -t * kw() / 1100);
    plug.setAttribute('transform', `translate(${end.x.toFixed(1)} ${end.y.toFixed(1)})`);
    hum = on && soc < 100 && !calm ? Math.sin(t / 130) * .9 : 0; pose();
  };
  let hum = 0, carX = 0, touched = false;
  const pose = () => $('#body').setAttribute('transform', `translate(${carX.toFixed(1)} ${hum.toFixed(2)})`);
  drive = v => { carX = v; pose(); $$('.hub').forEach((h, i) => h.setAttribute('transform', `rotate(${(v / 62 * 57.3).toFixed(1)} ${i ? 622 : 236} 470)`)) };
  parked = () => touched; // si algú ja toca l’endoll, el cotxe acaba d’arribar
  const loop = t => {
    raf = 0; if (t - last < 12) { raf = requestAnimationFrame(loop); return } const dt = Math.min(50, t - last); last = t;
    const e = held ? .5 : calm ? 1 : .17; end.x += (aim.x - end.x) * e; end.y += (aim.y - end.y) * e;
    step(); if (on && soc < 100) { soc = Math.min(100, soc + kw() * dt / 15000); text() } draw(calm ? 0 : t);
    const still = !held && !(on && soc < 100) && Math.hypot(aim.x - end.x, aim.y - end.y) < .2;
    rest = still ? rest + 1 : 0; if (rest < 240 && seen) raf = requestAnimationFrame(loop);
  };
  let seen = true;
  const wake = () => { rest = 0; if (!raf) { last = 0; raf = requestAnimationFrame(loop) } };
  const at = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(root.getScreenCTM().inverse());
  plug.onpointerdown = e => { e.preventDefault(); plug.setPointerCapture(e.pointerId); held = touched = true; motion?.kick(); if (on) wire(false); wake() };
  plug.onpointermove = e => {
    if (!held) return; const p = at(e); let x = clamp(p.x, 560, 1180), y = clamp(p.y, 30, 480);
    const dx = x + 58 - A.x, dy = y - A.y, d = Math.hypot(dx, dy), m = SEG * (N - 1) * .97; if (d > m) { x = A.x + dx / d * m - 58; y = A.y + dy / d * m }
    aim = { x, y }; if (Math.hypot(x - PORT.x, y - PORT.y) < 52) { held = false; wire(true) }
  };
  const drop = () => { if (held) { held = false; if (!on) aim = { ...REST }; wake() } };
  plug.onpointerup = plug.onpointercancel = drop;
  btn.onclick = () => { if (on) { wire(false); aim = { ...REST } } else wire(true) };
  const view = () => { root.setAttribute('viewBox', phone.matches ? '560 20 560 620' : '0 0 1200 600'); root.setAttribute('preserveAspectRatio', 'xMidYMid slice'); const x = phone.matches ? 592 : 64; $('#pct').setAttribute('x', x); $('#kw').setAttribute('x', x + 4); $('#pct').setAttribute('y', phone.matches ? 128 : 140); $('#kw').setAttribute('y', phone.matches ? 170 : 184) };
  phone.addEventListener('change', view); view(); onLang.push(text); wire(false);
  for (let i = 0; i < 200; i++) step(); draw(0);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake() }).observe(art);
});

/* ---------- prediccions reals ---------- */
piece(() => {
  // Còpia del 29-12-2026 per si no hi ha connexió; es substitueix per les dades del moment
  let data = [{ n: "Leonardo", v: 16.9, ok: true }, { n: "International Airlines Group", v: 0.1, ok: true }, { n: "EasyJet", v: -1.3, ok: false }, { n: "BAE Systems", v: 8.5, ok: true }, { n: "Shell plc", v: -3.4, ok: false }, { n: "BP", v: -0.7, ok: false }, { n: "Steel Dynamics", v: 0.2, ok: true }, { n: "Nucor", v: 7.1, ok: true }, { n: "US Global Jets", v: -3.1, ok: false }, { n: "Thales", v: 17.2, ok: true }, { n: "CaixaBank", v: -10.3, ok: false }, { n: "SonicShares Global Shipping", v: 5.4, ok: true }, { n: "TotalEnergies", v: 1.8, ok: true }, { n: "Nvidia", v: 4.8, ok: true }, { n: "KLA Corporation", v: 3.4, ok: true }, { n: "Royal Caribbean Group", v: 1.3, ok: true }, { n: "US Global Jets", v: -2.3, ok: false }, { n: "iShares China Large-Cap", v: -2.2, ok: false }, { n: "Delta Air Lines", v: -2.8, ok: false }, { n: "Carnival Corporation", v: 10.2, ok: true }, { n: "Energy Select Sector SPDR", v: 0.6, ok: true }, { n: "Nvidia", v: 16.5, ok: true }, { n: "International Airlines Group", v: 1.5, ok: true }, { n: "Thales", v: 19.3, ok: true }, { n: "Babcock International", v: 14.9, ok: true }, { n: "BAE Systems", v: 10.9, ok: true }, { n: "Shell plc", v: -1.3, ok: false }, { n: "BP", v: 2.2, ok: true }, { n: "ASML Holding", v: -7.9, ok: false }, { n: "STOXX Europe 600 Travel & Leisure", v: 2.7, ok: true }, { n: "United Airlines Holdings", v: 7.4, ok: true }, { n: "Norwegian Cruise Line Holdings", v: 8.6, ok: true }, { n: "Southwest Airlines", v: 0.3, ok: true }, { n: "SPDR S&P Regional Banking", v: -8.5, ok: false }, { n: "US Global Jets", v: 5.0, ok: true }, { n: "Delta Air Lines", v: 2.0, ok: true }, { n: "ExxonMobil", v: 3.8, ok: true }, { n: "Energy Select Sector SPDR", v: 2.7, ok: true }, { n: "Nvidia", v: 15.2, ok: true }, { n: "Heidelberg Materials", v: 8.6, ok: true }, { n: "VanEck Defense UCITS", v: 13.5, ok: true }, { n: "BAE Systems", v: 14.5, ok: true }, { n: "Avio", v: 27.9, ok: true }, { n: "Shell plc", v: 0.4, ok: true }, { n: "BP", v: 2.8, ok: true }, { n: "United Airlines Holdings", v: -12.8, ok: false }, { n: "Southwest Airlines", v: -2.3, ok: false }, { n: "US Global Jets", v: -6.3, ok: false }, { n: "iShares MSCI Poland", v: -1.8, ok: false }, { n: "Delta Air Lines", v: -10.7, ok: false }, { n: "Energy Select Sector SPDR", v: -6.1, ok: false }, { n: "Occidental Petroleum", v: -1.7, ok: false }, { n: "Holcim Limited", v: 2.1, ok: true }, { n: "Thales", v: 14.7, ok: true }, { n: "Heidelberg Materials", v: 4.3, ok: true }, { n: "VanEck Defense UCITS", v: 5.6, ok: true }, { n: "BAE Systems", v: 8.7, ok: true }, { n: "Shell plc", v: -5.1, ok: false }, { n: "STOXX Europe 600 Oil & Gas", v: -3.0, ok: false }, { n: "BP", v: -5.0, ok: false }];
  const root = $('#rays'); let sel = -1;
  const g = svg('g', {}, root), big = svg('text', { class: 'num', y: 8 }, root), l1 = svg('text', { y: 40 }, root), l2 = svg('text', { y: 64 }, root);
  const say = () => {
    const d = data[sel];
    if (d) { const s = d.v > 0 ? '+' : d.v < 0 ? '−' : ''; big.textContent = s + num(Math.abs(d.v)) + '%'; l1.textContent = d.n.length > 24 ? d.n.slice(0, 22) + '…' : d.n; l2.textContent = u('vs') }
    else { big.textContent = data.filter(x => x.ok).length; l1.textContent = `${u('of')} ${data.length}`; l2.textContent = '' }
    $$('line', g).forEach((n, i) => n.classList.toggle('on', i === sel));
  };
  const plot = () => {
    g.replaceChildren(); const top = Math.max(...data.map(d => Math.abs(d.v)), 1);
    data.forEach((d, i) => { const a = i / data.length * Math.PI * 2 - Math.PI / 2, r = 132 + 12 + Math.sqrt(Math.abs(d.v) / top) * 128, c = d.ok ? '#5b32d6' : '#ff7a3d'; svg('line', { x1: Math.cos(a) * 132, y1: Math.sin(a) * 132, x2: Math.cos(a) * r, y2: Math.sin(a) * r, stroke: c }, g) });
    say();
  };
  root.addEventListener('pointermove', e => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(root.getScreenCTM().inverse()), r = Math.hypot(p.x, p.y), n = data.length;
    const s = r < 110 || r > 300 ? -1 : Math.round((Math.atan2(p.y, p.x) + Math.PI / 2 + Math.PI * 2) / (Math.PI * 2) * n) % n; if (s !== sel) { sel = s; say() }
  });
  root.addEventListener('pointerleave', () => { sel = -1; say() });
  onLang.push(say); plot();
  fetch('https://adrudis11.github.io/StockTrendTracker/data/results.json').then(r => r.ok ? r.json() : Promise.reject()).then(rows => {
    const d = rows.filter(r => typeof r.vs_benchmark === 'number').map(r => ({ n: String(r.name), v: r.vs_benchmark, ok: r.correct === 'Yes' })); if (d.length) { data = d; sel = -1; plot() } }).catch(() => {});
});

/* ---------- cal·ligrafia ---------- */
piece(() => {
  const CH = [['4f60', '你', 'nǐ'], ['597d', '好', 'hǎo'], ['5417', '吗', 'ma'], ['6211', '我', 'wǒ'], ['5f88', '很', 'hěn']];
  const root = $('#ink'), word = $('#word'), btn = $('#inkbtn');
  const sheet = svg('g', { id: 'sheet' }, root);
  svg('rect', { x: 90, y: 46, width: 420, height: 420, fill: '#fff8ec', transform: 'rotate(-2 300 256)' }, sheet);
  const inner = svg('g', { transform: 'rotate(-2 300 256)' }, sheet);
  svg('path', { d: 'M108 64H492V448H108ZM108 64L492 448M492 64L108 448M300 64V448M108 256H492', fill: 'none', stroke: '#e2432f', 'stroke-opacity': .32, 'stroke-width': 1.6, 'stroke-dasharray': '7 7' }, inner);
  const glyph = svg('g', { transform: 'translate(108 64) scale(.375 -.375) translate(0 -900)' }, inner);
  const trail = svg('path', { fill: 'none', stroke: '#1b1716', 'stroke-opacity': .35, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, root);
  let idx = 0, n = 0, data = null, busy = false, path = null, run = 0;
  const line = m => 'M' + m.map(p => p.join(' ')).join('L');
  const label = () => { const done = data && n >= data.strokes.length; word.textContent = done ? `${CH[idx][2]}, ${u('words')[idx]}` : u('trace'); btn.textContent = done ? (idx === CH.length - 1 ? u('again') : u('next')) : TXT[lang].show };
  const guide = () => {
    $('.guide', glyph)?.remove(); if (!data || n >= data.strokes.length) return;
    const m = data.medians[n], q = svg('g', { class: 'guide' }, glyph); svg('path', { d: data.strokes[n], fill: '#e2432f', 'fill-opacity': .36 }, q);
    svg('circle', { cx: m[0][0], cy: m[0][1], r: 27, fill: '#e2432f' }, q);
  };
  const load = async i => {
    const my = ++run; idx = i; n = 0; data = null; busy = false; glyph.replaceChildren(); label();
    try { const r = await fetch(`hanzi/${CH[i][0]}.json`); if (!r.ok) throw r.status; const d = await r.json(); if (my !== run) return; data = d }
    catch { if (my === run) { svg('text', { x: 300, y: 385, 'text-anchor': 'middle', 'font-size': 360 }, inner).textContent = CH[i][1]; word.textContent = CH[i][2] } return }
    data.strokes.forEach((s, k) => { const c = svg('clipPath', { id: `k${k}` }, glyph); svg('path', { d: s }, c); svg('path', { d: s, fill: '#1b1716', 'fill-opacity': .07 }, glyph) });
    guide(); label();
  };
  const stroke = () => new Promise(done => {
    const k = n, p = svg('path', { d: line(data.medians[k]), fill: 'none', stroke: '#1b1716', 'stroke-width': 190, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'clip-path': `url(#k${k})` }, glyph);
    const L = p.getTotalLength() + 190; n++; guide(); label();
    if (calm) return done();
    p.style.strokeDasharray = `${L} ${L}`; p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 180 + L * .42, easing: 'cubic-bezier(.3,0,.3,1)' }).onfinish = done;
  });
  btn.onclick = async () => {
    if (busy || !data) return; if (n >= data.strokes.length) return load((idx + 1) % CH.length);
    busy = true; const my = run; while (my === run && n < data.strokes.length) await stroke(); if (my === run) busy = false;
  };
  const local = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(glyph.getScreenCTM().inverse());
  const seen = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(root.getScreenCTM().inverse());
  sheet.onpointerdown = e => { if (busy || !data || n >= data.strokes.length) return; e.preventDefault(); sheet.setPointerCapture(e.pointerId); const s = seen(e); path = { a: local(e), b: local(e), d: `M${s.x} ${s.y}` }; trail.setAttribute('d', path.d) };
  sheet.onpointermove = e => { if (!path) return; const s = seen(e); path.b = local(e); path.d += `L${s.x.toFixed(1)} ${s.y.toFixed(1)}`; trail.setAttribute('d', path.d) };
  sheet.onpointerup = sheet.onpointercancel = () => {
    if (!path) return; const m = data.medians[n], a = m[0], b = m.at(-1), { a: p, b: q } = path; path = null; trail.setAttribute('d', '');
    const ok = Math.hypot(p.x - a[0], p.y - a[1]) < 190 && Math.hypot(q.x - b[0], q.y - b[1]) < 210;
    if (ok) stroke(); else if (!calm) $('.guide', glyph)?.animate([{ opacity: 1 }, { opacity: .15 }, { opacity: 1 }], { duration: 320, iterations: 2 });
  };
  onLang.push(label); load(0);
});

/* ---------- calaixos ---------- */
piece(() => {
  const T = [['JSON', 'jsonformatter', '{ }'], ['JWT', 'jwt', 'eyJ'], ['Regex', 'regex', '.*?'], ['Base64', 'base64', '=='], ['UUID', 'uuid', 'v4'], ['Cron', 'cron', '* * *'], ['JSON → CSV', 'jsontocsv', 'a,b,c'], ['YAML ↔ JSON', 'yamljson', '- a:'], ['SQL', 'sqlformat', 'SELECT'], ['URL encode', 'urlencode', '%20'], ['URL params', 'urlparams', '?q=1'], ['HTML escape', 'htmlescape', '&lt;'],
    ['HTML → MD', 'htmltomarkdown', '# **'], ['Minifier', 'minifier', '><'], ['Text diff', 'textdiff', '+ −'], ['Text case', 'textcase', 'aA'], ['Word count', 'wordcounter', '1 2 3'], ['String tools', 'stringmanipulator', '"abc"'], ['Color', 'colorconverter', '#f60'], ['Timestamp', 'timestamp', '00:00'], ['Passwords', 'passwordgen', '••••'], ['Mock data', 'mockdata', 'Ana B.'], ['List cleaner', 'listcleaner', '≠ ='], ['SRT cleaner', 'srtcleaner', '-->']];
  const cab = $('#cab');
  for (const [name, slug, glyph] of T) { const a = document.createElement('a'); a.className = 'dr'; a.href = `https://mytoolboxhub.github.io/${slug}`; const i = document.createElement('span'), b = document.createElement('b'), f = document.createElement('span'), l = document.createElement('i'); i.className = 'in'; i.ariaHidden = 'true'; f.className = 'fr'; b.textContent = glyph; l.textContent = name; i.append(b); f.append(l); a.append(i, f); cab.append(a) }
  // Un calaix obert d’entrada, per ensenyar que s’obren
  const peek = cab.children[8]; peek.classList.add('peek'); cab.addEventListener('pointerover', () => peek.classList.remove('peek'), { once: true });
});

/* ---------- moviment amb l’scroll ---------- */
piece(() => {
  if (calm) return;
  motion = Motion();
  const move = (n, v) => n.style.transform = v, hero = $('.hero'), [first, family] = $$('h1 span', hero), me = $('#me');
  // El nom s’obre i el retrat es queda enrere
  motion.add({ el: hero, leave: true, draw: p => { move(first, `translateX(${-p * 34}vw)`); move(family, `translateX(${p * 34}vw)`); move(me, `translateY(${p * 38}%)`) } });
  // La frase s’omple mentre la llegeixes
  const say = $('.say p'); let words = [];
  const fill = { el: say, from: .88, to: .42, linear: true, draw: p => words.forEach((w, i) => w.style.opacity = .16 + .84 * clamp((p * (words.length + 5) - i) / 5, 0, 1)) };
  onLang.push(() => { say.replaceChildren(...say.textContent.split(' ').flatMap((w, i) => { const s = document.createElement('span'); s.textContent = w; return i ? [' ', s] : [s] })); words = $$('span', say); motion.repaint(fill) });
  motion.add(fill);
  motion.add({ el: $('#charge'), from: .78, to: phone.matches ? .28 : .1, done: parked, draw: p => drive((p - 1) * 800) });
  const fan = $('#rays g'); motion.add({ el: $('.rays'), from: .85, to: .12, draw: p => fan.setAttribute('transform', `rotate(${((p - 1) * 150).toFixed(2)}) scale(${(.5 + p * .5).toFixed(4)})`) });
  const sheet = $('#sheet'); motion.add({ el: $('.ink'), from: .8, to: .14, draw: p => sheet.setAttribute('transform', `translate(${((1 - p) * 120).toFixed(1)} ${((1 - p) * 560).toFixed(1)}) rotate(${((1 - p) * 28).toFixed(2)} 300 256)`) });
  const cab = $('#cab'); motion.add({ el: $('.box'), from: .92, to: .15, draw: p => move(cab, `translateY(${(1 - p) * 45}%)`) });
  const lab = $('#me2'); motion.add({ el: $('.lab'), from: .9, to: .05, draw: p => move(lab, phone.matches ? '' : `translateY(${(1 - p) * 42}%)`) });
  $$('.life li').forEach(li => { const b = $('b', li); motion.add({ el: li, from: .98, to: .55, draw: p => { move(b, `translateX(${(p - 1) * 45}%)`); b.style.opacity = p } }) });
  // Al final, trec el cap
  const peep = $('#me3'); motion.add({ el: peep, from: 1, to: 0, draw: p => move(peep, `translateY(${(1 - p) * 92}%)`) });
});

piece(() => {
  const b = $('#motion'); b.hidden = !quiet; if (!quiet) return;
  onLang.push(() => b.textContent = u(calm ? 'motionOn' : 'motionOff'));
  b.onclick = () => { try { sessionStorage.setItem('moviment', calm ? 'on' : 'off') } catch {} const q = new URL(location); q.searchParams.set('motion', calm ? 'on' : 'off'); location.replace(q) };
});

setLang(lang);
motion?.start();
}
