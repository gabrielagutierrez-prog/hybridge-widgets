/* =========================================================================
   LOS ELEMENTOS DEL ESTADO
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

const ELEMENTS = {
  pob: { em: '👥', c: 'var(--ee-pob)', h: 'Población',
    def: 'es el conjunto de personas que viven en el territorio del Estado.',
    miss: 'Sin población no hay sociedad: nadie viviría en el territorio.' },
  ter: { em: '🗺️', c: 'var(--ee-ter)', h: 'Territorio',
    def: 'es el espacio geográfico sobre el que el Estado tiene autoridad.',
    miss: 'Sin territorio no hay un espacio donde ejercer autoridad.' },
  gob: { em: '🏛️', c: 'var(--ee-gob)', h: 'Gobierno',
    def: 'es el conjunto de instituciones que administran el Estado.',
    miss: 'Sin gobierno no hay instituciones que administren el Estado.' },
  sob: { em: '🛡️', c: 'var(--ee-sob)', h: 'Soberanía',
    def: 'es la capacidad del Estado para ejercer autoridad suprema en su territorio.',
    miss: 'Sin soberanía, alguien más podría decidir lo que pasa en su territorio.' },
};

// Orden de la rueda: como en la infografía original
const WHEEL = [
  { k: 'pob', h: 'Población',  t: '¿Quiénes forman el Estado? Las personas que viven en él.' },
  { k: 'ter', h: 'Territorio', t: '¿Dónde está el Estado? En un espacio con límites definidos.' },
  { k: 'gob', h: 'Gobierno',   t: '¿Quién lo administra? Un conjunto de instituciones.' },
  { k: 'sob', h: 'Soberanía',  t: '¿Quién tiene la última palabra? El propio Estado, dentro de su territorio.' },
];

// x, y: posición sobre el dibujo de 320 × 400. in: vive dentro del territorio
const PEOPLE = [
  { em: '👧🏽', n: 'Niña',               x: 112, y: 122, in: true,  t: 'Una niña también es población: cuentan todas las edades.' },
  { em: '👩🏽‍🌾', n: 'Campesina',          x: 205, y: 128, in: true,  t: 'Vive en el campo, dentro del territorio.' },
  { em: '👴🏽', n: 'Adulto mayor',       x: 90,  y: 208, in: true,  t: 'Las personas mayores que viven aquí también cuentan.' },
  { em: '🧑🏽‍🎓', n: 'Estudiante',         x: 162, y: 196, in: true,  t: 'Vive y estudia aquí, igual que tú en tu país.' },
  { em: '👨🏾‍⚕️', n: 'Médico extranjero',  x: 226, y: 212, in: true,  t: 'Nació en otro país, pero vive aquí: es parte de la población.' },
  { em: '👩🏽‍🦽', n: 'Vecina',             x: 150, y: 284, in: true,  t: 'Vive en este país, así que forma parte de su población.' },
  { em: '🧑🏽‍💼', n: 'Persona al norte',   x: 284, y: 48,  in: false, t: 'Vive fuera de este territorio, así que pertenece a la población de otro lugar.' },
  { em: '👩🏽', n: 'Persona al sur',     x: 38,  y: 358, in: false, t: 'Vive del otro lado de la frontera. No es población de este Estado.' },
];

// Posición y tamaño en porcentaje del dibujo
const ZONES = [
  { h: 'Espacio aéreo',   a: 'Zona del cielo',        x: 0,  y: 0,    w: 100, k: 31, t: 'El cielo que está sobre el país. Ahí también se aplican sus reglas.' },
  { h: 'Suelo',           a: 'Zona de tierra',        x: 0,  y: 31,   w: 56,  k: 35, t: 'La tierra firme: ciudades, campos, montañas e islas.' },
  { h: 'Mar territorial', a: 'Zona del mar',          x: 56, y: 31,   w: 44,  k: 35, t: 'La franja de mar junto a la costa. En México mide 12 millas náuticas, unos 22 km.' },
  { h: 'Subsuelo',        a: 'Zona debajo del suelo', x: 0,  y: 66,   w: 100, k: 34, t: 'Lo que está bajo la tierra, como minerales, agua y petróleo.' },
];

const POWERS = [
  { em: '🏛️', h: 'Legislativo', y: 5,  t: 'Discute y aprueba las leyes. En México lo forma el Congreso.' },
  { em: '🏢', h: 'Ejecutivo',   y: 23, t: 'Aplica las leyes y administra servicios públicos, como la salud. Lo encabeza la Presidencia.' },
  { em: '⚖️', h: 'Judicial',    y: 41, t: 'Resuelve conflictos con base en las leyes. Lo forman los tribunales.' },
];

// Pregunta rápida al terminar de explorar cada elemento
const CHECKS = {
  pob: { q: 'Alguien nació en otro país, pero vive aquí. ¿Es parte de la población?', opts: ['No', 'Sí'], ok: 1,
    why: 'Lo que cuenta es vivir en el territorio, no dónde naciste.' },
  ter: { q: '¿Qué abarca el territorio?', opts: ['Tierra, mar, cielo y subsuelo', 'Solo la tierra firme'], ok: 0,
    why: 'El Estado tiene autoridad en todos esos espacios.' },
  gob: { q: '¿Qué es el gobierno?', opts: ['Una sola persona que manda', 'Varias instituciones que administran'], ok: 1,
    why: 'La Presidencia es la más visible, pero no trabaja sola.' },
  sob: { q: 'Otro país exige cambiar una ley mexicana. ¿Quién decide?', opts: ['México', 'El otro país'], ok: 0,
    why: 'Dentro de su territorio, el Estado tiene la autoridad suprema.' },
};

const SOVEREIGNTY = {
  inicio: 'La bandera marca el centro de decisión de este Estado.',
  propia: '✓ La ley se aplica en todo el territorio, porque el Estado tiene la autoridad suprema: no hay otra por encima de ella.',
  ajena: '✗ La orden no entra: otro Estado no puede mandar aquí. Un país puede firmar acuerdos, pero porque él lo decide.',
};

const QUIZ = [
  { q: 'Tú, tus amistades, tus docentes y toda la gente que vive en el país.', ok: 'pob',
    why: 'Todas las personas que viven en el país forman su población.' },
  { q: 'Las montañas, las costas y el cielo donde se aplican las leyes de un país.', ok: 'ter',
    why: 'Es el espacio geográfico donde el Estado tiene autoridad.' },
  { q: 'Otro país quiere imponerle una ley a México, pero México decide sus propias leyes.', ok: 'sob',
    why: 'Nadie está por encima del Estado dentro de su territorio.' },
  { q: 'El Congreso, la Presidencia y los tribunales organizan el trabajo público.', ok: 'gob',
    why: 'Son instituciones que administran el Estado.' },
  { q: 'Hay elecciones y llega una nueva Presidencia. ¿Qué elemento se renovó?', ok: 'gob',
    why: 'Cambió el gobierno, pero el Estado continúa. ¡No son lo mismo!' },
];

/* -------------------------------------------------------------------------
   NAVEGACIÓN: construcción
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const slides = [...document.querySelectorAll('.ee-slide')];

$('eeNav').innerHTML = slides.map((s, i) =>
  `<button type="button" class="ee-dot" data-go="${i}">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.ee-dot')];

// En celular la respuesta puede quedar abajo: mueve solo la pantalla activa, nunca la página del Hub
function reveal(el) {
  const s = el.closest('.ee-slide');
  const hiddenPx = el.getBoundingClientRect().bottom + 12 - s.getBoundingClientRect().bottom;
  if (hiddenPx > 0) s.scrollTop += hiddenPx;
}

/* -------------------------------------------------------------------------
   EXPLORAR: población, territorio y gobierno comparten la misma mecánica
   ------------------------------------------------------------------------- */

// Al completar la exploración ofrece la pregunta; si vuelve a explorar, se reinicia
function makeCheck(key, num, msg, box) {
  const c = CHECKS[key];
  const ask = () => {
    num.textContent = 'Pregunta rápida';
    msg.textContent = c.q;
    box.innerHTML = c.opts.map((o) => `<button type="button" class="ee-mini">${o}</button>`).join('');
    const opts = [...box.children];
    opts.forEach((b, i) => b.addEventListener('click', () => {
      if (i === c.ok) {
        msg.innerHTML = `<strong class="ee-good">✓ ¡Exacto!</strong> ${c.why}`;
        num.textContent = '✓ Elemento aprendido';
        num.classList.add('is-full');
        box.innerHTML = '';
      } else {
        b.disabled = true;
        b.textContent = `✗ ${c.opts[i]}`;
        msg.innerHTML = `<strong class="ee-wrong">✗ Casi.</strong> ${c.q} Prueba la otra opción.`;
      }
      reveal(box.parentElement);
    }));
    opts[0].focus({ preventScroll: true });
    reveal(box.parentElement);
  };
  return {
    hide() { box.innerHTML = ''; },
    offer() {
      box.innerHTML = '<button type="button" class="ee-mini ee-mini--go">¿Lo aprendiste? Compruébalo →</button>';
      box.firstElementChild.addEventListener('click', ask);
    },
  };
}

// total: cuántos hay que descubrir; onTap devuelve true si el toque cuenta
function explore({ stage, items, html, num, msg, start, total, done, onTap, check }) {
  stage.insertAdjacentHTML('beforeend', items.map(html).join(''));
  const found = new Set();
  const count = () => {
    const full = found.size === total;
    num.textContent = `${full ? '✓ ' : ''}${found.size} de ${total}`;
    num.classList.toggle('is-full', full);
  };
  msg.textContent = start;
  count();
  [...stage.querySelectorAll('button')].forEach((b, i) => b.addEventListener('click', () => {
    if (onTap(b, items[i], i)) found.add(i);
    count();
    const extra = found.size === total ? ` ${done}` : '';
    msg.innerHTML = `<strong>${items[i].h || items[i].n}.</strong> ${items[i].t}${extra}`;
    if (check && found.size === total) check.offer();
    reveal(msg.parentElement);
  }));
}

explore({
  stage: $('eePob'), items: PEOPLE, num: $('eePobN'), msg: $('eePobMsg'), total: PEOPLE.filter((p) => p.in).length,
  check: makeCheck('pob', $('eePobN'), $('eePobMsg'), $('eePobCheck')),
  start: 'La línea punteada es la frontera del país.',
  done: '¡Encontraste a toda la población!',
  html: (p) => `<button type="button" class="ee-person" aria-label="${p.n}" style="left:${p.x / 3.2}%;top:${p.y / 4}%"><span aria-hidden="true">${p.em}</span></button>`,
  onTap: (b, p) => {
    b.classList.add(p.in ? 'is-in' : 'is-out');
    b.setAttribute('aria-label', `${p.n}: ${p.in ? 'es población' : 'no es población'}`);
    return p.in;
  },
});

explore({
  stage: $('eeTer'), items: ZONES, num: $('eeTerN'), msg: $('eeTerMsg'), total: ZONES.length,
  check: makeCheck('ter', $('eeTerN'), $('eeTerMsg'), $('eeTerCheck')),
  start: 'Hay cuatro zonas por descubrir.',
  done: '¡Todo esto es territorio!',
  html: (z) => `<button type="button" class="ee-zone" aria-label="${z.a}" style="left:${z.x}%;top:${z.y}%;width:${z.w}%;height:${z.k}%"><span>?</span></button>`,
  onTap: (b, z) => {
    b.classList.add('is-on');
    b.removeAttribute('aria-label');
    b.firstElementChild.textContent = `✓ ${z.h}`;
    return true;
  },
});

// La misma rueda sirve de adorno en la portada y en el cierre
const HUB = '<span class="ee-hub"><b>El<br>Estado</b></span>';
const petal = (tag, w, i) => `<${tag} class="ee-petal" style="--c:${ELEMENTS[w.k].c};--d:${0.2 + i * 0.18}s"><span aria-hidden="true">${ELEMENTS[w.k].em}</span><b>${i + 1}. ${w.h}</b></${tag}>`;
const wheelDeco = WHEEL.map((w, i) => petal('span', w, i)).join('') + HUB;
document.querySelector('[data-wheel]').innerHTML = wheelDeco;

$('eeWheel').innerHTML = HUB;
explore({
  stage: $('eeWheel'), items: WHEEL, num: $('eeWheelN'), msg: $('eeWheelMsg'), total: WHEEL.length,
  start: 'Empieza por el que quieras.',
  done: 'Ahora vamos uno por uno.',
  html: (w, i) => petal('button', w, i).replace('<button', '<button type="button"'),
  onTap: (b, w) => {
    b.classList.add('is-on');
    const word = $('eeDef').querySelector(`[data-k="${w.k}"]`);
    word.style.setProperty('--c', ELEMENTS[w.k].c);
    word.classList.add('is-on');
    return true;
  },
});

const wires = [...document.querySelectorAll('.ee-wires path')];
const results = [...document.querySelectorAll('.ee-results text')];
explore({
  stage: $('eeGob'), items: POWERS, num: $('eeGobN'), msg: $('eeGobMsg'), total: POWERS.length,
  check: makeCheck('gob', $('eeGobN'), $('eeGobMsg'), $('eeGobCheck')),
  start: 'Una institución es una organización con una función pública, como el Congreso o los tribunales.',
  done: '¡Juntos administran el Estado!',
  html: (p) => `<button type="button" class="ee-power" style="top:${p.y}%"><span aria-hidden="true">${p.em}</span>${p.h}</button>`,
  onTap: (b, p, i) => {
    [b, wires[i], results[i]].forEach((el) => el.classList.add('is-on'));
    return true;
  },
});

/* -------------------------------------------------------------------------
   SOBERANÍA: se vuelve a dibujar para repetir la animación
   ------------------------------------------------------------------------- */

const LAND = 'M70 90C110 50 190 60 225 85C275 110 280 170 262 220C250 275 225 330 165 335C100 340 55 300 48 240C40 180 35 125 70 90Z';

const sobSeen = new Set();
const sobCheck = makeCheck('sob', $('eeSobN'), $('eeSobMsg'), $('eeSobCheck'));

function playSob(mode) {
  const ring = (d) => `<circle class="ee-ring" style="--d:${d}s" cx="155" cy="205" r="150"/>`;
  $('eeSob').innerHTML = `
    <clipPath id="eeClip"><path d="${LAND}"/></clipPath>
    <path class="ee-land ${mode === 'propia' ? 'is-lit' : ''} ${mode === 'ajena' ? 'is-guard' : ''}" d="${LAND}"/>
    ${mode === 'propia' ? `<g clip-path="url(#eeClip)">${ring(0) + ring(0.4) + ring(0.8)}</g>
      <g class="ee-checks" text-anchor="middle"><text x="105" y="140">✓</text><text x="215" y="150">✓</text><text x="98" y="268">✓</text><text x="205" y="275">✓</text></g>` : ''}
    <path d="M150 235V165" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
    <path d="M153 166h48l-12 15l12 15h-48z" fill="var(--ee-sob)"/>
    <ellipse cx="150" cy="238" rx="24" ry="6" fill="#FFFFFF" opacity=".35"/>
    ${mode === 'ajena' ? `<g class="ee-letter"><rect x="-22" y="-15" width="44" height="30" rx="4" fill="#FFFFFF"/><path d="M-22 -12L0 5L22 -12" fill="none" stroke="#0C1821" stroke-width="3"/><g class="ee-stamp"><circle cx="18" cy="-14" r="12" fill="#FF6B7A"/><path d="M13 -19l10 10M23 -19l-10 10" stroke="#0D0D0D" stroke-width="3"/></g></g>` : ''}`;
  if (mode !== 'inicio') sobSeen.add(mode);
  const full = sobSeen.size === 2;
  $('eeSobN').textContent = `${full ? '✓ ' : ''}${sobSeen.size} de 2`;
  $('eeSobN').classList.toggle('is-full', full);
  $('eeSobMsg').textContent = SOVEREIGNTY[mode];
  if (full) sobCheck.offer(); else sobCheck.hide();
  acts.forEach((b) => b.classList.toggle('is-on', b.dataset.sob === mode));
}
const acts = [...document.querySelectorAll('[data-sob]')];
acts.forEach((b) => b.addEventListener('click', () => { playSob(b.dataset.sob); reveal($('eeSobMsg').parentElement); }));

/* -------------------------------------------------------------------------
   RETO: una situación a la vez; cuenta el acierto al primer intento
   ------------------------------------------------------------------------- */

let qi = 0;
let hits = 0;

function renderQuiz() {
  const box = $('eeQuiz');
  if (qi >= QUIZ.length) {
    box.innerHTML = `
      <div class="ee-result">
        <p class="ee-score" role="status">${hits} de ${QUIZ.length}</p>
        <p>${hits === QUIZ.length ? '¡Excelente! Reconoces los cuatro elementos.' : 'aciertos al primer intento. Repasa las definiciones y vuelve a intentarlo si quieres.'}</p>
        <p>Pasa a la siguiente pantalla para llevarte la idea principal.</p>
        <button type="button" class="hb-btn hb-btn-ghost" id="eeAgain">↻ Repetir reto</button>
      </div>`;
    $('eeAgain').addEventListener('click', () => { qi = 0; hits = 0; renderQuiz(); });
    return;
  }
  const q = QUIZ[qi];
  let first = true;
  box.innerHTML = `
    <div class="ee-q"><span class="ee-num">Situación ${qi + 1} de ${QUIZ.length}</span><p>${q.q}</p></div>
    <div class="ee-opts">${Object.entries(ELEMENTS).map(([k, e]) =>
      `<button type="button" class="ee-opt" data-k="${k}" style="--c:${e.c}"><span aria-hidden="true">${e.em}</span>${e.h}</button>`).join('')}</div>
    <p class="ee-why" aria-live="polite">Elige el elemento que se describe.</p>
    <button type="button" class="hb-btn hb-btn-ghost ee-more" id="eeMore" hidden>${qi === QUIZ.length - 1 ? 'Ver resultado' : 'Otra situación'} →</button>`;
  const opts = [...box.querySelectorAll('.ee-opt')];
  const why = box.querySelector('.ee-why');
  opts.forEach((b) => b.addEventListener('click', () => {
    const e = ELEMENTS[b.dataset.k];
    if (b.dataset.k === q.ok) {
      hits += first;
      opts.forEach((o) => { o.disabled = true; });
      b.classList.add('is-ok');
      why.innerHTML = `<strong class="ee-good">✓ ¡Correcto!</strong> ${q.why}`;
      $('eeMore').hidden = false;
      $('eeMore').focus({ preventScroll: true });
      reveal($('eeMore'));
    } else {
      first = false;
      b.disabled = true;
      b.classList.add('is-bad');
      why.innerHTML = `<strong class="ee-wrong">✗ Todavía no.</strong> ${e.h} ${e.def} Intenta con otro.`;
    }
  }));
  $('eeMore').addEventListener('click', () => { qi++; renderQuiz(); });
}
renderQuiz();

/* -------------------------------------------------------------------------
   UNIÓN: el Estado como edificio; se quita una pieza a la vez
   ------------------------------------------------------------------------- */

const FULL = '✓ Con los cuatro elementos, el Estado está completo.';

function renderBuild() {
  $('eeBuild').className = 'ee-build';
  $('eeBuild').innerHTML = ['sob', 'pob', 'gob', 'ter'].map((k, i) =>
    `<button type="button" class="ee-block ee-block--${k}" data-k="${k}" aria-pressed="false" style="--c:${ELEMENTS[k].c};--d:${[0.9, 0.6, 0.6, 0.3][i]}s"><span>${ELEMENTS[k].h}</span></button>`).join('');
  $('eeEndMsg').textContent = FULL;
  const blocks = [...document.querySelectorAll('.ee-block')];
  blocks.forEach((b) => b.addEventListener('click', () => {
    const off = !b.classList.contains('is-off');
    blocks.forEach((o) => { o.classList.remove('is-off'); o.setAttribute('aria-pressed', 'false'); });
    b.classList.toggle('is-off', off);
    b.setAttribute('aria-pressed', String(off));
    $('eeBuild').classList.toggle('is-broken', off);
    $('eeEndMsg').textContent = off ? `✗ ${ELEMENTS[b.dataset.k].miss} Toca la pieza para regresarla.` : FULL;
  }));
}

/* -------------------------------------------------------------------------
   CIERRE: se vuelve a dibujar para repetir la animación
   ------------------------------------------------------------------------- */

function playEnd() {
  const colors = WHEEL.map((w) => ELEMENTS[w.k].c);
  const bits = Array.from({ length: 28 }, (_, i) =>
    `<i style="--c:${colors[i % 4]};--x:${(i * 37) % 100}%;--d:${0.9 + (i % 7) * 0.12}s;--r:${(i * 83) % 360}deg"></i>`).join('');
  $('eeParty').innerHTML = `<div class="ee-wheel ee-wheel--deco">${wheelDeco}</div>${bits}`;
}
$('eeReplay').addEventListener('click', playEnd);

/* -------------------------------------------------------------------------
   NAVEGACIÓN   ------------------------------------------------------------------------- */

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
  $('eeNav').scrollLeft = dots[i].offsetLeft - $('eeNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('eeCount').textContent = `${i + 1} / ${slides.length}`;
  $('eePrev').disabled = i === 0;
  $('eeNext').disabled = i === slides.length - 1;
  if (slides[i].contains($('eeSob'))) playSob('inicio');
  if (slides[i].contains($('eeBuild'))) renderBuild();
  if (slides[i].contains($('eeParty'))) playEnd(); else $('eeParty').innerHTML = '';
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('eePrev').addEventListener('click', () => go(current - 1));
$('eeNext').addEventListener('click', () => go(current + 1));
$('eeStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

go(0);
