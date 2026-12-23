/* =========================================================================
   EL SISTEMA JURÍDICO MEXICANO
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

const LEVELS = [
  { em: '🗺️', c: 'var(--sj-fed)', w: 100, h: 'Federal',   t: 'Abarca todo el país.' },
  { em: '📍', c: 'var(--sj-est)', w: 70,  h: 'Estatal',   t: 'Abarca un solo estado, como Jalisco o Yucatán.' },
  { em: '🏘️', c: 'var(--sj-mun)', w: 40,  h: 'Municipal', t: 'Abarca un municipio o localidad, como el lugar donde vives.' },
];

// lon, lat: coordenadas reales; el mapa las convierte a posición en el dibujo
const CITIES = [
  { h: 'Tijuana',          lon: -116.6, lat: 32.0, t: 'También aquí tienes derecho a la educación (artículo 3.º).' },
  { h: 'Hermosillo',       lon: -111.0, lat: 29.1, t: 'También aquí está prohibida la discriminación (artículo 1.º).' },
  { h: 'Monterrey',        lon: -100.3, lat: 25.7, t: 'También aquí tienes derecho a un trabajo digno (artículo 123).' },
  { h: 'Ciudad de México', lon: -99.1,  lat: 19.4, t: 'También aquí tienes derecho a la protección de la salud (artículo 4.º).' },
  { h: 'Mérida',           lon: -89.6,  lat: 20.7, t: 'También aquí puedes expresar tus ideas (artículo 6.º).' },
];

const STATES = [
  { h: 'Sonora',     lon: -110.5, lat: 29.7, t: 'Tiene su propia constitución y leyes locales, como su Código de Familia.' },
  { h: 'Nuevo León', lon: -99.9,  lat: 25.5, t: 'Tiene su propia constitución y leyes locales, como su Ley de Educación.' },
  { h: 'Jalisco',    lon: -103.8, lat: 20.6, t: 'Tiene su propia constitución y leyes locales, como su Código Civil.' },
  { h: 'Oaxaca',     lon: -96.5,  lat: 17.0, t: 'Tiene su propia constitución, que reconoce las formas de organización de sus pueblos indígenas.' },
  { h: 'Yucatán',    lon: -89.0,  lat: 20.7, t: 'Tiene su propia constitución y leyes locales, como su Código de Familia.' },
];

// x, y: posición sobre el dibujo de 320 × 256
const TOPICS = [
  { em: '🗑️', h: 'Basura',   x: 42,  y: 170, t: 'Puede indicar los días y la forma de entregarla.' },
  { em: '🔊', h: 'Ruido',    x: 80,  y: 44,  t: 'Puede poner límites y horarios para que la gente descanse.' },
  { em: '🛒', h: 'Mercados', x: 160, y: 104, t: 'Puede decir cómo se instalan y funcionan los puestos.' },
  { em: '🌳', h: 'Parques',  x: 236, y: 166, t: 'Puede explicar cómo usarlos y cuidarlos.' },
  { em: '🚗', h: 'Calles',   x: 140, y: 222, t: 'Puede señalar dónde está permitido estacionarse.' },
];

const CROSSING = {
  inicio: 'Dos autos se acercan al mismo cruce.',
  sin: '✗ Nadie sabe a quién le toca pasar. Los dos avanzan, se estorban y empieza el conflicto.',
  con: '✓ El semáforo es una norma: primero pasa uno y luego el otro. Todos saben qué esperar.',
};

const BALANCE = {
  inicio: 'Una de las dos personas tiene más dinero y más influencia.',
  sin: '✗ Gana quien tiene más poder. No hay leyes que protejan a la otra persona ni una autoridad que decida.',
  con: '✓ La ley protege a las dos personas, y una autoridad resuelve el conflicto con base en ella.',
};

// Contorno simplificado de México [longitud, latitud]
const MEXICO = [[-117.1,32.5],[-114.7,32.7],[-114.8,32.5],[-111.1,31.3],[-108.2,31.3],[-108.2,31.8],[-106.5,31.8],[-105,30.7],[-104.5,29.6],[-103.2,29],[-102.4,29.8],[-101.4,29.8],[-100.3,28.3],[-99.5,27.5],[-99.1,26.4],[-97.2,25.9],[-97.7,24.5],[-97.8,22.5],[-97.3,21],[-96.1,19.2],[-94.8,18.5],[-93,18.4],[-91.8,18.5],[-90.7,19.4],[-90.4,20.8],[-89.6,21.3],[-88,21.6],[-86.8,21.4],[-87.5,20],[-87.8,18.3],[-88.3,18.5],[-89.1,17.8],[-91,17.8],[-91,17.2],[-90.4,16.1],[-91.7,16.1],[-92.2,14.5],[-93.9,16],[-95,16.2],[-96.5,15.7],[-98.5,16.3],[-101,17.3],[-102.2,17.9],[-104.3,19.1],[-105.6,20.4],[-105.3,21.5],[-106,22.8],[-108,25.1],[-109.4,25.7],[-109.4,26.7],[-110.6,27.9],[-112.2,29],[-113.1,31.2],[-114.7,31.7],[-114.6,30],[-112.8,28.4],[-111.3,26.2],[-110.3,24.2],[-109.4,23.2],[-110.1,22.9],[-112.1,24.6],[-112.2,25.8],[-113.8,26.7],[-115,27.8],[-114.1,28.5],[-115.7,29.7],[-116.6,31.7]];

/* -------------------------------------------------------------------------
   NAVEGACIÓN: construcción
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const slides = [...document.querySelectorAll('.sj-slide')];

$('sjNav').innerHTML = slides.map((s, i) =>
  `<button type="button" class="sj-dot" data-go="${i}">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.sj-dot')];

// En celular la respuesta puede quedar abajo: mueve solo la pantalla activa, nunca la página del Hub
function reveal(el) {
  const s = el.closest('.sj-slide');
  const hiddenPx = el.getBoundingClientRect().bottom + 12 - s.getBoundingClientRect().bottom;
  if (hiddenPx > 0) s.scrollTop += hiddenPx;
}

function setCount(num, n, total) {
  num.textContent = `${n === total ? '✓ ' : ''}${n} de ${total}`;
  num.classList.toggle('is-full', n === total);
}

/* -------------------------------------------------------------------------
   EXPLORAR: niveles, mapas y comunidad comparten la misma mecánica
   ------------------------------------------------------------------------- */

function explore({ stage, key, items, html, start, done, onTap }) {
  stage.insertAdjacentHTML('beforeend', items.map(html).join(''));
  const num = $(`${key}N`);
  const msg = $(`${key}Msg`);
  const found = new Set();
  const buttons = [...stage.querySelectorAll('button')];
  msg.textContent = start;
  setCount(num, 0, items.length);
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    found.add(i);
    b.classList.add('is-on');
    if (onTap) onTap(b, items[i], i, found.size);
    setCount(num, found.size, items.length);
    msg.innerHTML = `<strong>${items[i].h}.</strong> ${items[i].t}${found.size === items.length ? ` ${done}` : ''}`;
    reveal(msg.parentElement);
  }));
}

/* Tres niveles: los mismos círculos sirven de adorno en la portada y en el cierre */
const ring = (tag, l, i) => `<${tag} class="sj-ring" style="--c:${l.c};--w:${l.w}%;--d:${0.2 + i * 0.25}s"><span aria-hidden="true">${l.em}</span>${l.h}</${tag}>`;
const ringsDeco = LEVELS.map((l, i) => ring('div', l, i)).join('');
document.querySelector('[data-rings]').innerHTML = ringsDeco;

explore({
  stage: $('sjRings'), key: 'sjRings', items: LEVELS,
  start: 'Empieza por el círculo más grande.',
  done: 'Ahora vamos uno por uno.',
  html: (l, i) => ring('button', l, i).replace('<button', '<button type="button"'),
});

/* Mapas */
const px = (lon) => 10 + (lon + 117.5) * 9.7;
const py = (lat) => 30 + (32.8 - lat) * 10.55;
const LAND = `M${MEXICO.map(([a, b]) => `${px(a).toFixed(1)} ${py(b).toFixed(1)}`).join('L')}Z`;
const pin = (p) => `<button type="button" class="sj-pin" aria-label="${p.h}" style="left:clamp(20px, ${px(p.lon) / 3.2}%, calc(100% - 20px));top:${py(p.lat) / 2.56}%"><span aria-hidden="true">?</span></button>`;

function drawMap(stage, id) {
  const svg = stage.querySelector('svg');
  svg.innerHTML = `<clipPath id="${id}"><path d="${LAND}"/></clipPath><path class="sj-land" d="${LAND}"/><path class="sj-fill" d="${LAND}"/><g clip-path="url(#${id})"></g>`;
  stage.insertAdjacentHTML('beforeend', '<span class="sj-legend">Mapa ilustrativo</span>');
  return { fill: svg.querySelector('.sj-fill'), layer: svg.querySelector('g') };
}
const mark = (b) => { b.firstElementChild.textContent = '✓'; };

// Federal: cada toque recorre el país completo
const fed = drawMap($('sjFed'), 'sjClipFed');
explore({
  stage: $('sjFed'), key: 'sjFed', items: CITIES, html: pin,
  start: 'La misma Constitución para todo el país.',
  done: '¡Es la misma ley en todo México!',
  onTap: (b, p, i, n) => {
    mark(b);
    fed.fill.style.opacity = 0.2 + n * 0.12;
    fed.layer.innerHTML = `<circle class="sj-wave" cx="${px(p.lon)}" cy="${py(p.lat)}" r="320"/>`;
  },
});

// Estatal: cada toque ilumina solo la zona de ese estado
const est = drawMap($('sjEst'), 'sjClipEst');
const lit = new Set();
explore({
  stage: $('sjEst'), key: 'sjEst', items: STATES, html: pin,
  start: 'México tiene 32 entidades federativas: 31 estados y la Ciudad de México.',
  done: 'Cada ley local vale solo en su estado.',
  onTap: (b, p, i) => {
    mark(b);
    if (lit.has(i)) return;
    lit.add(i);
    est.layer.insertAdjacentHTML('beforeend', `<circle class="sj-area" cx="${px(p.lon)}" cy="${py(p.lat)}" r="31"/>`);
  },
});

explore({
  stage: $('sjMun'), key: 'sjMun', items: TOPICS,
  start: 'Un reglamento es un conjunto de reglas sobre un tema específico.',
  done: 'Cada municipio tiene sus propios reglamentos.',
  html: (p) => `<button type="button" class="sj-pin sj-pin--em" aria-label="${p.h}" style="left:${p.x / 3.2}%;top:${p.y / 2.56}%"><span aria-hidden="true">${p.em}</span></button>`,
});

/* -------------------------------------------------------------------------
   DOS SITUACIONES: se vuelve a dibujar para repetir la animación
   ------------------------------------------------------------------------- */

function compare({ key, texts, draw }) {
  const seen = new Set();
  const acts = [...$(`${key}Acts`).querySelectorAll('button')];
  const play = (mode) => {
    $(key).innerHTML = `<g class="${mode}">${draw(mode)}</g>`;
    if (mode !== 'inicio') seen.add(mode);
    setCount($(`${key}N`), seen.size, 2);
    $(`${key}Msg`).textContent = texts[mode];
    acts.forEach((b) => {
      b.classList.toggle('is-on', b.dataset.mode === mode);
      b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
    });
  };
  acts.forEach((b) => b.addEventListener('click', () => { play(b.dataset.mode); reveal($(`${key}Msg`).parentElement); }));
  return play;
}

const car = (cls, color, turn) => `<g class="${cls}"><g transform="rotate(${turn})"><rect x="-24" y="-13" width="48" height="26" rx="8" fill="${color}"/><rect x="2" y="-10" width="11" height="20" rx="3" fill="#0C1821"/><rect x="-17" y="-10" width="7" height="20" rx="3" fill="#0C1821"/><path d="M22 -9v5M22 4v5" stroke="#FFFFFF" stroke-width="3"/></g></g>`;

const playCross = compare({
  key: 'sjCruce', texts: CROSSING,
  draw: (mode) => `
    <rect width="320" height="256" fill="#1F4637"/>
    <path d="M0 128H320M160 0V256" stroke="#2B3137" stroke-width="72"/>
    <path d="M0 128H116M204 128H320M160 0V84M160 172V256" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="12 9" opacity=".5"/>
    ${car('sj-carA', 'var(--hb-yellow)', 0)}${car('sj-carB', 'var(--hb-pink)', 90)}
    ${mode === 'con' ? '<rect x="212" y="30" width="26" height="60" rx="8" fill="#0D0D0D" stroke="#FFFFFF" stroke-width="2"/><circle cx="225" cy="43" r="6.5" fill="#FF6B7A"/><circle cx="225" cy="60" r="6.5" fill="#E2F897"/><circle cx="225" cy="77" r="6.5" fill="#2EE6A0"/>' : ''}
    ${mode === 'sin' ? '<g class="sj-boom"><circle cx="186" cy="118" r="21" fill="#FF6B7A"/><path d="M186 106v14" stroke="#0D0D0D" stroke-width="6" stroke-linecap="round"/><circle cx="186" cy="129" r="3.5" fill="#0D0D0D"/></g>' : ''}`,
});

const pan = (cls, x, em) => `<g class="${cls}"><path d="M${x} 62L${x - 42} 158M${x} 62L${x + 42} 158" stroke="#FFFFFF" stroke-width="2" opacity=".6"/><path d="M${x - 48} 158h96a48 26 0 0 1 -96 0z" fill="var(--c)"/><text x="${x}" y="152" font-size="46" text-anchor="middle">${em}</text></g>`;

const playBalance = compare({
  key: 'sjBal', texts: BALANCE,
  draw: () => `
    <path d="M160 50V226M112 230h96" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
    <path class="sj-beam" d="M62 62H258" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
    ${pan('sj-panL', 65, '🧑🏽‍💼')}${pan('sj-panR', 255, '🧑🏽‍🔧')}
    <circle cx="160" cy="62" r="11" fill="var(--c)"/>`,
});

/* -------------------------------------------------------------------------
   CIERRE
   ------------------------------------------------------------------------- */

function playEnd() { $('sjEndRings').innerHTML = ringsDeco; }
$('sjReplay').addEventListener('click', playEnd);

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  dots[current].classList.add('is-done');
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  dots.forEach((d, k) => {
    d.classList.toggle('is-active', k === i);
    if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
  });
  // Centra la pestaña activa sin mover la página del Hub
  $('sjNav').scrollLeft = dots[i].offsetLeft - $('sjNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('sjCount').textContent = `${i + 1} / ${slides.length}`;
  $('sjPrev').disabled = i === 0;
  $('sjNext').disabled = i === slides.length - 1;
  if (slides[i].contains($('sjCruce'))) playCross('inicio');
  if (slides[i].contains($('sjBal'))) playBalance('inicio');
  if (slides[i].contains($('sjEndRings'))) playEnd();
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('sjPrev').addEventListener('click', () => go(current - 1));
$('sjNext').addEventListener('click', () => go(current + 1));
$('sjStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

go(0);
