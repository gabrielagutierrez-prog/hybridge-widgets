/* =========================================================================
   DEMOCRACIA PARTICIPATIVA Y REPRESENTATIVA
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

const WHO = {
  uno:    { b: 'Decide una sola persona', t: 'Manda y nadie más puede opinar. Esto no es una democracia.' },
  pueblo: { b: 'Decide el pueblo',        t: 'Las personas participan en las decisiones. Esto sí es una democracia.' },
};

// La misma decisión se toma de dos formas: en la reunión y por medio de una representante
const TOPICS = { luz: '💡', parque: '🌳', basura: '🗑️' };
const NEIGHBORS = [['👩🏽', 'luz'], ['👨🏾', 'parque'], ['👵🏼', 'luz'], ['🧔🏽', 'parque'], ['👩🏾', 'basura']];
const MEETING = {
  luz:    { b: '💡 Luz',    t: 'Con tu voto gana la luz. Decidieron juntos, sin intermediarios.' },
  parque: { b: '🌳 Parque', t: 'Con tu voto gana el parque. Decidieron juntos, sin intermediarios.' },
  basura: { b: '🗑️ Basura', t: '¡Triple empate! Toca dialogar, escuchar razones y volver a votar.' },
};
const CANDIDATES = {
  ana:   { b: 'Ana',   face: '👩🏽‍💼', topic: 'luz',    t: 'Propone más dinero para alumbrado. Si gana, ella vota en el congreso en tu nombre.' },
  beto:  { b: 'Beto',  face: '👨🏾‍💼', topic: 'parque', t: 'Propone más dinero para parques. Si gana, él vota en el congreso en tu nombre.' },
  carla: { b: 'Carla', face: '👩🏻‍💼', topic: 'basura', t: 'Propone mejorar la recolección de basura. Si gana, ella vota en el congreso en tu nombre.' },
};

const COMPARE = [
  { q: '¿Quién decide?',         par: 'Las personas, directamente.',               rep: 'Las y los representantes elegidos.' },
  { q: '¿Qué haces tú?',         par: 'Propones, dialogas y votas cada decisión.', rep: 'Comparas propuestas y votas por alguien.' },
  { q: '¿Cuándo ayuda más?',     par: 'En temas cercanos, como tu barrio.',        rep: 'Cuando son millones de personas y muchos temas.' },
  { q: '¿En qué se parecen?',    par: 'Las decisiones nacen de la gente.',         rep: 'Las decisiones nacen de la gente.' },
];

const SPACES = [
  { em: '🏫', h: 'La escuela',        t: 'Participa en el consejo estudiantil o en actividades escolares. Formar parte de estas actividades te permite mejorar el entorno escolar y aprender sobre liderazgo.' },
  { em: '🏘️', h: 'La comunidad',      t: 'Forma parte de comités vecinales o asociaciones civiles. Estos grupos trabajan juntos para resolver problemas locales, como la seguridad o el medio ambiente.' },
  { em: '📱', h: 'El mundo digital',  t: 'Usa las redes sociales para levantar la voz sobre temas que te importan. Las plataformas digitales son una herramienta poderosa para difundir ideas y conectar con personas afines.' },
  { em: '💼', h: 'El trabajo',        t: 'Promueve un ambiente laboral justo y equitativo. Involúcrate en iniciativas que busquen mejorar las condiciones laborales y promuevan el respeto y la igualdad.' },
];

const FORMS = {
  par: { em: '🙋🏽', c: 'var(--dm-par)',   h: 'Participativa',  def: 'es cuando las personas toman la decisión directamente.' },
  rep: { em: '🏛️', c: 'var(--dm-rep)',   h: 'Representativa', def: 'es cuando se elige a alguien para que decida, o cuando esa persona decide en nombre del pueblo.' },
  no:  { em: '✋', c: 'var(--hb-white)', h: 'No es democracia', def: 'se elige cuando el pueblo no participa ni elige a nadie.' },
};

const QUIZ = [
  { q: 'En una reunión, las vecinas y los vecinos votan si el parque se cierra de noche.', ok: 'par',
    why: 'Las personas toman la decisión directamente.' },
  { q: 'Tu mamá vota para elegir a la senadora que hablará por su estado.', ok: 'rep',
    why: 'Elige a alguien que decidirá en su nombre.' },
  { q: 'Un gobernante cancela las elecciones y decide todo por su cuenta.', ok: 'no',
    why: 'El pueblo no participa ni puede elegir a quien lo represente.' },
  { q: 'La gente del municipio vota si se construye un puente y se hace lo que decide la mayoría.', ok: 'par',
    why: 'La gente decide sobre el puente, no sobre quién la representa.' },
  { q: 'Un diputado vota en el congreso una ley sobre educación.', ok: 'rep',
    why: 'Fue elegido para tomar esa decisión en nombre del pueblo.' },
  { q: 'Los habitantes de una colonia proponen ideas y votan en qué se gastará el dinero del año.', ok: 'par',
    why: 'Proponen y deciden juntos, sin intermediarios.' },
];

/* -------------------------------------------------------------------------
   NAVEGACIÓN: construcción
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const slides = [...document.querySelectorAll('.dm-slide')];

$('dmNav').innerHTML = slides.map((s, i) =>
  `<button type="button" class="dm-dot" data-go="${i}">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.dm-dot')];

// En celular la respuesta puede quedar abajo: mueve solo la pantalla activa, nunca la página del Hub
function reveal(el) {
  const s = el.closest('.dm-slide');
  const hiddenPx = el.getBoundingClientRect().bottom + 12 - s.getBoundingClientRect().bottom;
  if (hiddenPx > 0) s.scrollTop += hiddenPx;
}

function setCount(num, n, total) {
  num.textContent = `${n === total ? '✓ ' : ''}${n} de ${total}`;
  num.classList.toggle('is-full', n === total);
}

/* -------------------------------------------------------------------------
   EXPLORAR: tarjetas, puntos, interruptores y condiciones comparten la mecánica
   ------------------------------------------------------------------------- */

// say(item, botón) cambia el mensaje
function explore({ id, items, html, start, done, say, onTap }) {
  const stage = $(id);
  stage.insertAdjacentHTML('beforeend', items.map(html).join(''));
  const num = $(`${id}N`);
  const msg = $(`${id}Msg`);
  const found = new Set();
  msg.textContent = start;
  setCount(num, 0, items.length);
  stage.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => {
    found.add(i);
    if (onTap) onTap(b, items[i]); else b.classList.add('is-on');
    const full = found.size === items.length;
    setCount(num, found.size, items.length);
    msg.innerHTML = `<strong>${items[i].h}.</strong> ${say ? say(items[i], b) : items[i].t}${full ? ` ${done}` : ''}`;
    reveal(msg.parentElement);
  }));
}

const card = (c) => `<button type="button" class="dm-card"${c.k ? ` style="--c:var(--dm-${c.k})"` : ''}><span aria-hidden="true">${c.em}</span>${c.h}</button>`;

explore({ id: 'dmEsp', items: SPACES, html: card, start: '¿Por dónde empiezas?', done: '' });

/* -------------------------------------------------------------------------
   COMPARAR: cada pregunta descubre las dos respuestas
   ------------------------------------------------------------------------- */

$('dmCmp').innerHTML = COMPARE.map((r) => `
  <div class="dm-row">
    <button type="button" class="dm-ask" aria-expanded="false">${r.q}</button>
    <div class="dm-cell" style="--c:var(--dm-par)" aria-live="polite"><strong>Participativa</strong><span>?</span></div>
    <div class="dm-cell" style="--c:var(--dm-rep)" aria-live="polite"><strong>Representativa</strong><span>?</span></div>
  </div>`).join('');
const rows = [...document.querySelectorAll('.dm-row')];
setCount($('dmCmpN'), 0, rows.length);
rows.forEach((row, i) => row.querySelector('button').addEventListener('click', (e) => {
  const [par, rep] = row.querySelectorAll('span');
  par.textContent = COMPARE[i].par;
  rep.textContent = COMPARE[i].rep;
  row.classList.add('is-on');
  e.currentTarget.setAttribute('aria-expanded', 'true');
  setCount($('dmCmpN'), rows.filter((r) => r.classList.contains('is-on')).length, rows.length);
  reveal(row);
}));

/* -------------------------------------------------------------------------
   ESCENAS CON OPCIONES: se redibujan en cada toque
   ------------------------------------------------------------------------- */

function scene({ id, modes, start, first, draw }) {
  const box = $(`${id}Acts`);
  const seen = new Set();
  box.innerHTML = Object.entries(modes).map(([k, m]) => `<button type="button" class="dm-act" data-mode="${k}" aria-pressed="false">${m.b}</button>`).join('');
  const buttons = [...box.querySelectorAll('button')];
  $(id).innerHTML = draw(first);
  $(`${id}Msg`).textContent = start;
  setCount($(`${id}N`), 0, buttons.length);
  buttons.forEach((b) => b.addEventListener('click', () => {
    const m = modes[b.dataset.mode];
    seen.add(b.dataset.mode);
    buttons.forEach((o) => { o.classList.toggle('is-on', o === b); o.setAttribute('aria-pressed', String(o === b)); });
    $(id).innerHTML = draw(m);
    setCount($(`${id}N`), seen.size, buttons.length);
    $(`${id}Msg`).innerHTML = `<strong>${m.h || m.b}.</strong> ${m.t}`;
    reveal($(`${id}Msg`).parentElement);
  }));
}

const say = (x, y, text, d, size = 26) => `<text class="dm-pop" style="--d:${d}s" x="${x}" y="${y}" font-size="${size}" text-anchor="middle">${text}</text>`;

scene({
  id: 'dmQue', modes: WHO, start: 'Hay que tomar una decisión importante. ¿Quién la toma?',
  first: { b: '' },
  draw: (m) => {
    const all = m === WHO.pueblo;
    const one = m === WHO.uno;
    return `<rect y="206" width="320" height="50" fill="#23282D"/>
      <path d="M112 118h96v88h-96z" fill="${one ? '#E2F897' : '#33424E'}"/>${say(160, 106, one ? '🤴🏽' : '📜', 0, 52)}${one ? say(214, 60, '💬', 0.3, 34) : ''}
      ${['👩🏽', '👨🏾', '👵🏼', '🧔🏽'].map((f, i) => { const x = [34, 84, 236, 286][i]; return `<text x="${x}" y="196" font-size="40" text-anchor="middle">${f}</text>${all ? say(x, 148, '💬', 0.15 * i) : one ? say(x, 148, '🤐', 0.3 + 0.1 * i, 22) : ''}`; }).join('')}
      ${all ? say(160, 176, '✅', 0.7, 40) : ''}`;
  },
});

scene({
  id: 'dmPar', modes: MEETING, start: 'La luz y el parque van empatados con 2 votos. La basura tiene 1.',
  first: { b: '' },
  draw: (m) => {
    const mine = Object.keys(MEETING).find((k) => MEETING[k] === m);
    const votes = [...NEIGHBORS, ['🧑🏽', mine]];
    const total = (k) => votes.filter((v) => v[1] === k).length;
    const top = Math.max(...Object.keys(TOPICS).map(total));
    const wins = Object.keys(TOPICS).filter((k) => total(k) === top);
    return `${votes.map(([f, k], i) => {
      const x = 30 + i * 52;
      const me = i === 5;
      return `${me ? `<rect x="${x - 25}" y="8" width="50" height="112" rx="14" fill="#E2F897" opacity=".22"/>` : ''}${k ? say(x, 44, TOPICS[k], me ? 0.1 : 0) : `<text x="${x}" y="44" font-size="26" font-weight="900" fill="#E2F897" text-anchor="middle">?</text>`}<text x="${x}" y="92" font-size="36" text-anchor="middle">${f}</text>${me ? `<text x="${x}" y="113" font-size="15" font-weight="900" fill="#E2F897" text-anchor="middle">TÚ</text>` : ''}`;
    }).join('')}
    ${Object.keys(TOPICS).map((k, i) => {
      const x = 14 + i * 100;
      const win = mine && wins.length === 1 && wins[0] === k;
      return `<rect x="${x}" y="138" width="92" height="52" rx="12" fill="${win ? '#A9F8FB' : '#17242E'}" stroke="#A9F8FB" stroke-width="2"/><text x="${x + 46}" y="173" font-size="26" font-weight="900" fill="${win ? '#0D0D0D' : '#FFFFFF'}" text-anchor="middle">${TOPICS[k]} ${total(k)}</text>`;
    }).join('')}`;
  },
});

scene({
  id: 'dmRep', modes: CANDIDATES, start: 'Tres personas quieren representarte. ¿Cuál propuesta se parece a lo que tú quieres?',
  first: { b: '' },
  draw: (m) => `
    <path d="M196 60L250 34l54 26z" fill="#E8EEF2"/><path d="M204 64h12v52h-12zM230 64h12v52h-12zM258 64h12v52h-12zM284 64h12v52h-12z" fill="#C9D4DC"/><path d="M196 118h108v10H196z" fill="#E8EEF2"/><text x="250" y="146" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle">CONGRESO</text>
    <path d="${[30, 70, 110, 150].map((x) => `M${x} 160C${x} 130 90 140 90 118`).join('')}" fill="none" stroke="#C07CFF" stroke-width="3" stroke-dasharray="6 6" opacity="${m.face ? 1 : 0.35}"/>
    <circle cx="90" cy="82" r="34" fill="${m.face ? '#C07CFF' : '#17242E'}" stroke="#C07CFF" stroke-width="2.5"/>
    ${m.face ? `${say(90, 98, m.face, 0, 46)}${say(136, 44, '💬', 0.2, 40)}${say(136, 38, TOPICS[m.topic], 0.35, 17)}<path d="M132 84h48m-12-10l12 10-12 10" fill="none" stroke="#E2F897" stroke-width="5"/>` : '<text x="90" y="96" font-size="40" font-weight="900" fill="#FFFFFF" text-anchor="middle">?</text>'}
    ${['👩🏽', '👨🏾', '👵🏼', '🧑🏽'].map((f, i) => `<text x="${30 + i * 40}" y="194" font-size="30" text-anchor="middle">${f}</text>`).join('')}`,
});

/* -------------------------------------------------------------------------
   RETO: cada caso resuelto suma voces a la plaza; cuenta el primer intento
   ------------------------------------------------------------------------- */

$('dmTown').innerHTML = `
  <rect width="640" height="130" fill="#17324A"/><rect y="104" width="640" height="26" fill="#3A4148"/>
  <g fill="#274A66"><path d="M0 104V52h56v52zM584 104V44h56v60z"/></g>
  <path d="M276 104h88v-8h-88zM284 60h72v-6h-72zM278 54l42-26 42 26z" fill="#E2F897"/><path d="M288 60h6v36h-6zM346 60h6v36h-6z" fill="#FFFFFF"/>
  ${[['👩🏽', '👨🏾'], ['👵🏼', '🧔🏽'], ['👧🏽', '👩🏾'], ['🧑🏽', '👴🏼'], ['👨🏻', '👩🏼'], ['🧑🏾', '👩🏽']].map((g, i) => {
    const x = [240, 400, 180, 460, 120, 520][i];
    return `<g class="dm-fix"><text x="${x - 13}" y="110" font-size="30" text-anchor="middle">${g[0]}</text><text x="${x + 15}" y="112" font-size="30" text-anchor="middle">${g[1]}</text><text x="${x}" y="72" font-size="24" text-anchor="middle">💬</text></g>`;
  }).join('')}`;
const fixes = [...$('dmTown').querySelectorAll('.dm-fix')];

let qi = 0;
let hits = 0;

function renderQuiz() {
  const box = $('dmQuiz');
  fixes.forEach((f, i) => f.classList.toggle('is-on', i < qi));
  $('dmTown').setAttribute('aria-label', `Plaza: ${qi} de ${QUIZ.length} grupos de personas`);
  if (qi >= QUIZ.length) {
    box.innerHTML = `
      <div class="dm-result">
        <p class="dm-score" role="status">${hits} de ${QUIZ.length}</p>
        <p><strong>${hits === QUIZ.length ? '¡Excelente! Acertaste todas al primer intento.' : 'aciertos al primer intento. ¡La plaza ya está llena de voces!'}</strong></p>
        <p>${hits === QUIZ.length ? 'Ya distingues las dos formas de democracia.' : 'Repasa la comparación y vuelve a intentarlo si quieres.'}</p>
        <button type="button" class="hb-btn hb-btn-ghost" id="dmAgain">↻ Repetir reto</button>
      </div>`;
    $('dmAgain').addEventListener('click', () => { qi = 0; hits = 0; renderQuiz(); });
    return;
  }
  const q = QUIZ[qi];
  let first = true;
  box.innerHTML = `
    <div class="dm-q"><span class="dm-num">Caso ${qi + 1} de ${QUIZ.length}</span><p>${q.q}</p></div>
    <div class="dm-opts">${Object.entries(FORMS).map(([k, f]) =>
      `<button type="button" class="dm-opt" data-k="${k}" style="--c:${f.c}"><span aria-hidden="true">${f.em}</span>${f.h}</button>`).join('')}</div>
    <div class="dm-foot"><p class="dm-why" aria-live="polite">¿Qué forma de democracia es? Cada acierto suma voces a la plaza.</p>
    <button type="button" class="hb-btn hb-btn-primary dm-more" id="dmMore" hidden>${qi === QUIZ.length - 1 ? 'Ver resultado' : 'Otro caso'}</button></div>`;
  const opts = [...box.querySelectorAll('.dm-opt')];
  const why = box.querySelector('.dm-why');
  opts.forEach((b) => b.addEventListener('click', () => {
    const f = FORMS[b.dataset.k];
    if (b.dataset.k === q.ok) {
      hits += first;
      opts.forEach((o) => { o.disabled = true; });
      b.classList.add('is-ok');
      why.innerHTML = `<strong class="dm-good">✓ ¡Correcto!</strong> ${q.why}`;
      fixes[qi].classList.add('is-on');
      $('dmMore').hidden = false;
      $('dmMore').focus({ preventScroll: true });
    } else {
      first = false;
      b.disabled = true;
      b.classList.add('is-bad');
      why.innerHTML = `<strong class="dm-wrong">✗ Todavía no.</strong> «${f.h}» ${f.def} Intenta con otra.`;
    }
    reveal(why.parentElement);
  }));
  $('dmMore').addEventListener('click', () => {
    qi++;
    renderQuiz();
    (box.querySelector('.dm-opt') || $('dmAgain')).focus({ preventScroll: true });   // el teclado sigue en el reto
    box.closest('.dm-slide').scrollTop = 0;
  });
}
renderQuiz();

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
  $('dmNav').scrollLeft = dots[i].offsetLeft - $('dmNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('dmCount').textContent = `${i + 1} / ${slides.length}`;
  $('dmPrev').disabled = i === 0;
  $('dmNext').disabled = i === slides.length - 1;
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('dmPrev').addEventListener('click', () => go(current - 1));
$('dmNext').addEventListener('click', () => go(current + 1));
$('dmStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

go(0);
