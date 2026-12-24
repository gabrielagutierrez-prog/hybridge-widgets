/* =========================================================================
   DE COSTUMBRE A NORMA
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

const TIEMPO = [
  { tick: '1.ª', gen: 'Primera generación', h: 'Una buena idea',
    t: 'Un año hay poca agua. Varias familias se reúnen bajo un árbol y acuerdan cómo repartirla.',
    voz: '¿Y si nos ponemos de acuerdo?' },
  { tick: '2.ª', gen: 'Segunda generación', h: 'La práctica se repite',
    t: 'Funcionó. Cuando surge otro asunto importante, las familias vuelven a reunirse en el mismo lugar.',
    voz: 'Como la otra vez: nos vemos en el árbol.' },
  { tick: '3.ª', gen: 'Tercera generación', h: 'Se vuelve costumbre',
    t: 'Las personas mayores se lo enseñan a las más jóvenes. Reunirse ya es una tradición del lugar.',
    voz: 'Mi abuela me trajo la primera vez.' },
  { tick: '4.ª', gen: 'Cuarta generación', h: 'La comunidad la respeta como norma',
    t: 'Las decisiones se toman en asamblea. No está escrito en una ley formal, pero toda la comunidad lo respeta y lo sigue.',
    voz: 'Aquí lo importante se decide en asamblea.' },
  { tick: 'Hoy', gen: 'Hoy', h: 'Puede tener peso legal',
    t: 'La normatividad consuetudinaria puede ser fuente de derechos reconocidos por el Estado en algunas comunidades.',
    voz: 'Nuestra forma de decidir también cuenta.' },
];

const RAICES = [
  { h: 'Tradición', t: ['Nacen de lo que una comunidad repite y transmite: sus <strong>costumbres y tradiciones</strong>.'] },
  { h: 'Comunidad', t: ['Por ejemplo, en algunas comunidades indígenas de México, las decisiones se toman en <strong>asamblea</strong> con base en prácticas ancestrales.', 'Aunque no están escritas en leyes formales, son <strong>respetadas y seguidas por toda la comunidad</strong>.'] },
  { h: 'Peso legal', t: ['A diferencia de las normas sociales, estas pueden tener un <strong>peso legal</strong> en ciertas culturas y comunidades.', 'También pueden ser fuente de <strong>derechos reconocidos por el Estado</strong> en algunas comunidades.'] },
];

const FILAS = [
  { k: 'Origen',     a: ['👥', 'Expectativas sociales'],  b: ['🌳', 'Costumbres y tradiciones'] },
  { k: 'Ejemplo',    a: ['👋', 'Saludar al llegar'],      b: ['🗣️', 'Asamblea comunitaria'] },
  { k: 'Aplicación', a: ['🏙️', 'General en la sociedad'], b: ['🏡', 'Específica a ciertas comunidades'] },
  { k: 'Peso legal', a: ['💬', 'Generalmente no legal'],  b: ['⚖️', 'Puede tener reconocimiento legal'] },
];

/* -------------------------------------------------------------------------
   ESCENA: todo depende de v, que va de 0 (primera generación) a 4 (hoy)
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const lerp = (a, b, k) => a + (b - a) * k;
const tramo = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));
const mezcla = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');

// [x, base, ancho, color, en qué momento aparece]. Tarda 0.3: debe terminar antes de cada número entero
const CASAS = [[104, 232, 40, '#E9A15F', 0], [560, 226, 42, '#D9774F', 0], [168, 218, 34, '#C9604A', 0.7], [506, 214, 34, '#EDBE77', 1.1], [52, 214, 36, '#EDBE77', 1.5], [612, 208, 38, '#C9604A', 1.65], [224, 206, 28, '#D9774F', 2.4], [452, 204, 28, '#E9A15F', 2.65], [10, 226, 40, '#D9774F', 3.2], [656, 226, 40, '#E9A15F', 3.5]];
// [x, y de los pies, tamaño, ropa, piel, pelo, aparece]
const GENTE = [[262, 296, 1, '#2EE6A0', '#A86B45', '#241612', 0], [418, 296, 1, '#FFB1D2', '#8A5436', '#1C1210', 0], [300, 280, 0.88, '#C07CFF', '#C08457', '#3B241A', 0], [382, 280, 0.88, '#A9F8FB', '#8A5436', '#E6DED4', 0],
  [222, 308, 1.05, '#E2F897', '#8A5436', '#E6DED4', 0.6], [460, 308, 1.05, '#FFC36B', '#C08457', '#241612', 0.7], [276, 330, 0.68, '#FFB1D2', '#A86B45', '#241612', 1.7], [186, 326, 1.12, '#A9F8FB', '#A86B45', '#1C1210', 1.6], [496, 326, 1.12, '#2EE6A0', '#8A5436', '#1C1210', 2.2],
  [406, 332, 0.7, '#E2F897', '#C08457', '#3B241A', 2.7], [232, 344, 1.16, '#FFC36B', '#C08457', '#E6DED4', 2.6], [450, 346, 1.16, '#C07CFF', '#A86B45', '#241612', 3.1]];

const persona = ([x, y, s, ropa, piel, pelo], i) => `
  <g data-gente="${i}"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="0" rx="17" ry="4" fill="#21130F" opacity=".35"/>
    <g class="cn-p" style="--d:${-i * 0.7}s"><path d="M-13 0 C-14 -22 -12 -34 0 -34 C12 -34 14 -22 13 0Z" fill="${ropa}"/><path d="M4 -33 C12 -31 14 -22 13 0 H5Z" fill="#21130F" opacity=".16"/>
    <circle cy="-43" r="10.5" fill="${piel}"/><path d="${i % 3 === 1 ? 'M-11.5 -34 V-45 A11.5 11.5 0 0 1 11.5 -45 V-34 L8 -36 V-46 H-8 V-36Z' : 'M-11 -43 A11 11 0 0 1 11 -43 C5 -48 -5 -48 -11 -43Z'}" fill="${pelo}"/></g></g></g>`;

const casa = ([x, y, w, col], i) => `
  <g data-casa="${i}"><path d="M${x - w / 2} ${y} V${y - w * 0.62} H${x + w / 2} V${y}Z" fill="${col}"/><path d="M${x + w * 0.2} ${y} V${y - w * 0.62} H${x + w / 2} V${y}Z" fill="#21130F" opacity=".18"/>
    <path d="M${x - w * 0.62} ${y - w * 0.6} L${x} ${y - w} L${x + w * 0.62} ${y - w * 0.6}Z" fill="#7A3B2B"/><rect x="${x - w * 0.3}" y="${y - w * 0.42}" width="${w * 0.2}" height="${w * 0.42}" fill="#4A2519"/><rect class="cn-luz" x="${x + w * 0.05}" y="${y - w * 0.42}" width="${w * 0.2}" height="${w * 0.2}" fill="#FFE7A8"/></g>`;

const arbol = `
  <path d="M-15 0 C-9 -40 -12 -70 -8 -104 H8 C12 -70 9 -40 17 0 C8 -5 -6 -5 -15 0Z" fill="#6B4030"/><path d="M5 -104 H8 C12 -70 9 -40 17 0 C12 -3 8 -4 4 -4 C2 -40 6 -70 5 -104Z" fill="#4A2519"/>
  <path d="M-4 -84 C-22 -96 -34 -104 -44 -120 M4 -88 C20 -100 30 -106 42 -124" stroke="#6B4030" stroke-width="9" stroke-linecap="round" fill="none"/>
  <g class="cn-copa"><circle cx="-52" cy="-138" r="38"/><circle cx="50" cy="-142" r="40"/><circle cx="0" cy="-172" r="50"/><circle cx="-24" cy="-126" r="32"/><circle cx="24" cy="-124" r="30"/></g>
  <g fill="#21130F" opacity=".2"><circle cx="62" cy="-126" r="24"/><circle cx="26" cy="-116" r="20"/><circle cx="-34" cy="-112" r="16"/></g>
  <g fill="#FFFFFF" opacity=".2"><ellipse cx="-14" cy="-198" rx="20" ry="11" transform="rotate(-24 -14 -198)"/><ellipse cx="-68" cy="-154" rx="12" ry="7" transform="rotate(-30 -68 -154)"/></g>`;

const PAISAJE = `
  <svg viewBox="0 0 680 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <rect data-q="cielo" y="-600" width="680" height="960"/>
    <g data-q="estrellas" fill="#FFF3D6">${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 97) % 680}" cy="${(i * 53) % 170 - 20}" r="${1 + (i % 3) * 0.6}"/>`).join('')}</g>
    <g data-q="sol"><circle r="46" fill="#FFE7A8" opacity=".28"/><circle r="30" fill="#FFE7A8"/></g>
    <path data-q="monte1" d="M0 190 C70 120 130 128 200 168 C270 110 360 96 440 156 C520 112 610 118 680 170 V360 H0Z"/>
    <path data-q="monte2" d="M0 214 C120 170 230 186 340 200 C450 184 570 168 680 206 V360 H0Z"/>
    <g data-q="estado"><path d="M470 176 H526 V152 H470Z" fill="#F4E6D2"/><path d="M464 152 L498 134 L532 152Z" fill="#E9CFA8"/><path d="M477 154 V176 M489 154 V176 M507 154 V176 M519 154 V176" stroke="#A9825F" stroke-width="4"/><path d="M498 134 V112" stroke="#F4E6D2" stroke-width="2.5"/><path d="M499 112 H518 L512 118 L518 124 H499Z" fill="#E2F897"/></g>
    <path data-q="suelo" d="M0 236 C150 214 260 226 340 228 C440 222 560 214 680 236 V360 H0Z"/>
    ${CASAS.map(casa).join('')}
    <g fill="none" stroke-linecap="round" data-q="huella"><path d="M340 262 C300 292 210 300 100 372"/><path d="M340 262 C380 292 480 300 590 372"/><path d="M340 262 C250 252 170 250 100 236"/><path d="M340 262 C430 250 500 246 562 230"/></g>
    <g fill="none" stroke-linecap="round" data-q="vereda"><path d="M340 262 C300 292 210 300 100 372"/><path d="M340 262 C380 292 480 300 590 372"/><path d="M340 262 C250 252 170 250 100 236"/><path d="M340 262 C430 250 500 246 562 230"/></g>
    <ellipse data-q="plaza" cx="340" cy="268" fill="#E0AE78"/>
    <ellipse data-q="sombra" cx="352" cy="258" fill="#21130F" opacity=".3"/>
    <g data-q="arbol">${arbol}</g>
    <g data-q="piedras">${[-92, -62, 62, 92].map((d, i) => `<ellipse cx="${340 + d}" cy="${i % 3 ? 262 : 274}" rx="15" ry="8" fill="#C9B9A6"/><path d="M${325 + d} ${i % 3 ? 262 : 274} a15 8 0 0 0 30 0z" fill="#8F7D6C"/>`).join('')}</g>
    ${GENTE.map(persona).join('')}
  </svg>`;

const CIELOS = ['#F2A65E', '#F08A5B', '#D9694F', '#A24B63', '#5B3A74'];
const COPAS = ['#8FBF5A', '#6FAE57', '#57A35C', '#3F9562', '#4FB57A'];
const entre = (lista, v) => { const i = Math.min(3, Math.floor(v)); return mezcla(lista[i], lista[i + 1], v - i); };

function crearEscena(caja) {
  caja.insertAdjacentHTML('afterbegin', PAISAJE);
  const q = {};
  caja.querySelectorAll('[data-q]').forEach((e) => { q[e.dataset.q] = e; });
  const casas = [...caja.querySelectorAll('[data-casa]')], gente = [...caja.querySelectorAll('[data-gente]')], copa = caja.querySelector('.cn-copa');
  const crece = (g, x, y, k) => { g.setAttribute('transform', `translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`); g.style.display = k <= 0 ? 'none' : ''; };

  return function pintar(v) {
    // El sol da una vuelta completa entre una generación y otra
    const giro = (v % 1) * Math.PI * 2, noche = Math.max(0, -Math.cos(giro)) * 0.85;
    const cielo = mezcla(entre(CIELOS, v), '#1B1233', noche);
    q.cielo.setAttribute('fill', cielo);
    q.sol.setAttribute('transform', `translate(${340 + 270 * Math.sin(giro + 0.62)} ${250 - 178 * Math.cos(giro + 0.62)})`);
    q.estrellas.setAttribute('opacity', Math.max(noche, tramo(v, 3.4, 4) * 0.7));
    q.monte1.setAttribute('fill', mezcla(cielo, '#5A2C35', 0.5));
    q.monte2.setAttribute('fill', mezcla(cielo, '#5A2C2A', 0.72));
    q.suelo.setAttribute('fill', mezcla(mezcla('#B87547', '#9A5E3E', v / 4), '#21130F', noche * 0.45));

    // La vereda se marca más conforme pasa más gente
    const marca = tramo(v, 0, 3.2);
    q.huella.setAttribute('stroke', '#F0C692');
    q.huella.setAttribute('stroke-width', lerp(3, 6, marca));
    q.huella.setAttribute('stroke-dasharray', '2 15');
    q.huella.setAttribute('opacity', lerp(0.6, 0, tramo(v, 0.6, 2)));
    q.vereda.setAttribute('stroke', '#E0AE78');
    q.vereda.setAttribute('stroke-width', lerp(2, 26, marca));
    q.vereda.setAttribute('opacity', tramo(v, 0.25, 1.6));
    q.plaza.setAttribute('rx', lerp(0, 128, marca)); q.plaza.setAttribute('ry', lerp(0, 26, marca));

    const s = lerp(0.62, 1.12, tramo(v, 0, 3.6));
    q.arbol.setAttribute('transform', `translate(340 262) scale(${s})`);
    copa.setAttribute('fill', mezcla(entre(COPAS, v), '#21130F', noche * 0.4));
    q.sombra.setAttribute('rx', 82 * s); q.sombra.setAttribute('ry', 13 * s);
    crece(q.piedras, 340, 268, tramo(v, 2.1, 2.7));
    crece(q.estado, 498, 176, tramo(v, 3.45, 3.95));
    casas.forEach((g, i) => { const c = CASAS[i]; crece(g, c[0], c[1], c[4] ? tramo(v, c[4], c[4] + 0.3) : 1); });
    gente.forEach((g, i) => { const p = GENTE[i]; crece(g, p[0], p[1], p[6] ? tramo(v, p[6], p[6] + 0.3) : 1); });
    caja.querySelectorAll('.cn-luz').forEach((l) => l.setAttribute('fill', noche > 0.3 || v > 3.3 ? '#FFE7A8' : '#4A2519'));
  };
}

crearEscena($('cnCoverArt'))(3.2 - 0.2);
const pintar = crearEscena($('cnScene'));

/* -------------------------------------------------------------------------
   DESLIZADOR DEL TIEMPO
   ------------------------------------------------------------------------- */

const rango = $('cnRange');
let v = 0, etapa = -1, corrida = 0;   // corrida: cancela el viaje anterior
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

$('cnTicks').innerHTML = TIEMPO.map((e, i) => `<button type="button" class="cn-tick" data-i="${i}" aria-label="${e.gen}">${e.tick}</button>`).join('');
const ticks = [...document.querySelectorAll('.cn-tick')];

function poner(nuevo) {
  v = nuevo;
  rango.value = v;
  rango.style.setProperty('--p', `${v / 4 * 100}%`);
  pintar(v);
  const i = Math.round(v);
  if (i === etapa) return;
  etapa = i;
  const e = TIEMPO[i];
  $('cnGen').textContent = e.gen; $('cnStage').textContent = e.h; $('cnText').textContent = e.t;
  rango.setAttribute('aria-valuetext', `${e.gen}: ${e.h}`);
  ticks.forEach((b, k) => b.setAttribute('aria-current', k === i));
  callar();
  $('cnStory').classList.remove('is-new'); void $('cnStory').offsetWidth; $('cnStory').classList.add('is-new');
}

// Viaja hasta otra generación; el contador evita que dos viajes se encimen
function viajar(meta, ms = 1500) {
  const id = ++corrida, desde = v, t0 = performance.now();
  if (quieto) { poner(meta); return Promise.resolve(true); }
  const dura = Math.max(250, ms * Math.min(2, Math.abs(meta - desde)));
  return new Promise((fin) => {
    const paso = (ahora) => {
      if (id !== corrida) return fin(false);
      const k = Math.min(1, Math.max(0, (ahora - t0) / dura)), e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
      poner(k === 1 ? meta : lerp(desde, meta, e));
      if (k < 1) requestAnimationFrame(paso); else fin(true);
    };
    requestAnimationFrame(paso);
  });
}

let sonando = false;
function boton(activo) {
  sonando = activo;
  $('cnPlay').firstElementChild.textContent = activo ? '❚❚' : v >= 4 ? '↻' : '▶';
  $('cnPlay').setAttribute('aria-label', activo ? 'Pausar el tiempo' : v >= 4 ? 'Repetir desde el inicio' : 'Dejar correr el tiempo');
}
const parar = () => { corrida++; boton(false); };

async function correr() {
  if (v >= 4) { corrida++; poner(0); }
  boton(true);
  while (sonando) {
    const llego = await viajar(Math.min(4, Math.floor(v + 0.001) + 1), 2200);
    if (!llego) return;
    if (v >= 4) break;
    const id = corrida;
    await new Promise((r) => setTimeout(r, 4200));   // tiempo para leer
    if (id !== corrida) return;
  }
  boton(false);
}
$('cnPlay').addEventListener('click', () => (sonando ? parar() : correr()));
rango.addEventListener('input', () => { parar(); poner(+rango.value); boton(false); });
rango.addEventListener('change', () => viajar(Math.round(v), 700).then(() => boton(false)));
// Con el teclado se avanza una generación completa
rango.addEventListener('keydown', (e) => {
  const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
  if (!d) return;
  e.preventDefault(); parar();
  viajar(Math.min(4, Math.max(0, etapa + d))).then(() => boton(false));
});
ticks.forEach((b, i) => b.addEventListener('click', () => { parar(); viajar(i).then((ok) => ok && boton(false)); }));

function callar() { $('cnBubble').hidden = true; }
$('cnTalk').addEventListener('click', () => {
  if (!$('cnBubble').hidden) return callar();
  $('cnBubble').textContent = `“${TIEMPO[etapa].voz}”`;
  $('cnBubble').hidden = false;
});

/* -------------------------------------------------------------------------
   RAÍCES
   ------------------------------------------------------------------------- */

const TRAZOS = ['M312 160 C300 196 216 186 170 214 C132 236 112 246 106 268', 'M320 160 C314 196 330 220 320 268', 'M328 160 C340 196 424 186 470 214 C508 236 528 246 534 268'];
const PELOS = ['M214 192 C190 184 168 190 150 182 M176 212 C184 232 180 244 190 256', 'M321 200 C338 210 344 224 358 230 M322 224 C306 230 300 244 288 248', 'M426 192 C450 184 472 190 490 182 M464 212 C456 232 460 244 450 256'];
const FLORES = [[[264, 58], [288, 90], [250, 84]], [[320, 28], [306, 62], [340, 54]], [[376, 58], [352, 92], [392, 84]]];
$('cnTreeSvg').innerHTML = `
  <path d="M0 152 C120 142 240 148 320 150 C420 146 540 142 640 152 V268 H0Z" fill="#3A2119"/><path d="M0 152 C120 142 240 148 320 150 C420 146 540 142 640 152 V160 C540 150 420 154 320 158 C240 156 120 150 0 160Z" fill="#7C8F46"/>
  <g fill="#573428">${[[60, 190, 9], [250, 236, 7], [400, 240, 9], [590, 186, 8], [40, 244, 6], [566, 238, 6]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.5}" ry="${r}"/>`).join('')}</g>
  ${TRAZOS.map((d, i) => `<path class="cn-root" d="${d}" stroke-width="15"/><path class="cn-root" d="${PELOS[i]}" stroke-width="6"/><path class="cn-sap" data-s="${i}" d="${d}" pathLength="1" stroke-width="7"/>`).join('')}
  <g transform="translate(320 158) scale(.86)"><g fill="#57A35C">${arbol}</g></g>
  ${FLORES.map((f, i) => f.map(([x, y]) => `<g class="cn-bloom" data-s="${i}"><circle cx="${x}" cy="${y}" r="9" fill="${['#FFC36B', '#FFB1D2', '#E2F897'][i]}"/><circle cx="${x}" cy="${y}" r="3.5" fill="#7A3B2B"/></g>`).join('')).join('')}`;
$('cnRootBtns').innerHTML = RAICES.map((r) => `<button type="button" class="cn-rootbtn" aria-pressed="false">${r.h}</button>`).join('');
const raizBtns = [...document.querySelectorAll('.cn-rootbtn')];
function raiz(i) {
  raizBtns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  $('cnTreeSvg').querySelectorAll(`[data-s="${i}"]`).forEach((e) => e.classList.add('is-on'));
  $('cnRootText').innerHTML = RAICES[i].t.map((t) => `<p>${t}</p>`).join('');
}
raizBtns.forEach((b, i) => b.addEventListener('click', () => raiz(i)));

/* -------------------------------------------------------------------------
   COMPARACIÓN
   ------------------------------------------------------------------------- */

$('cnRows').innerHTML = FILAS.map((f) => `
  <button type="button" class="cn-row" aria-expanded="false">
    <span class="cn-cell cn-a"><i aria-hidden="true">${f.a[0]}</i><span>${f.a[1]}</span></span>
    <span class="cn-row-k">${f.k}</span>
    <span class="cn-cell cn-b"><i aria-hidden="true">${f.b[0]}</i><span>${f.b[1]}</span></span>
  </button>`).join('');
document.querySelectorAll('.cn-row').forEach((r) => r.addEventListener('click', () => {
  r.setAttribute('aria-expanded', r.classList.toggle('is-open'));
}));

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.cn-slide')];
$('cnNav').innerHTML = slides.map((s) => `<button type="button" class="cn-dot">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.cn-dot')];
let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  // Si el tiempo iba a la mitad, se acomoda en la generación más cercana
  if (current === 1) { parar(); poner(Math.round(v)); boton(false); }
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  $('cnNav').scrollLeft = dots[i].offsetLeft - $('cnNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('cnCount').textContent = `${i + 1} / ${slides.length}`;
  $('cnPrev').disabled = i === 0;
  $('cnNext').disabled = i === slides.length - 1;
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('cnPrev').addEventListener('click', () => go(current - 1));
$('cnNext').addEventListener('click', () => go(current + 1));
$('cnStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

poner(0);
raiz(0);
go(0);
