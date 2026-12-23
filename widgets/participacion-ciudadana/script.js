/* =========================================================================
   PARTICIPACIÓN CIUDADANA
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

// x: posición sobre el dibujo de 320 de ancho
const VOICES = [
  { em: '👧🏽', x: 36,  h: 'Estudiante', t: '«Falta luz y ya no salimos a jugar».' },
  { em: '👨🏾', x: 98,  h: 'Papá',       t: '«Los columpios están rotos».' },
  { em: '👵🏼', x: 160, h: 'Abuela',     t: '«No hay bancas para descansar».' },
  { em: '👩🏽', x: 222, h: 'Vecina',     t: '«Nadie recoge la basura».' },
  { em: '🧔🏽', x: 284, h: 'Vendedor',   t: '«Sin gente en el parque, no hay ventas».' },
];

const WAYS = [
  { em: '🗳️', c: 'var(--pc-voto)', h: 'Votar en elecciones',         t: 'Eliges a quienes van a gobernar o a hacer las leyes.' },
  { em: '💬', c: 'var(--pc-cons)', h: 'Participar en consultas públicas', t: 'El gobierno pregunta a la gente qué opina sobre un tema antes de decidir.' },
  { em: '🤝', c: 'var(--pc-vol)',  h: 'Formar parte de organizaciones',  t: 'Te unes a un grupo que trabaja para lograr un cambio, como cuidar el ambiente.' },
];

// Votos antes del tuyo: A y B van empatadas
const VOTES = { A: 4, B: 4, C: 1 };
const VOTE_MSG = {
  inicio: 'A y B van empatadas con 4 votos. C tiene 1.',
  A: 'Tu voto rompió el empate: gana A. Un solo voto puede cambiar el resultado.',
  B: 'Tu voto rompió el empate: gana B. Un solo voto puede cambiar el resultado.',
  C: 'A y B siguen empatadas, pero C sube a 2. Tu voto también muestra qué ideas tienen apoyo.',
};

// x, y: posición en porcentaje; r: inclinación antes de levantarlo
const SIGNS = [
  { h: 'Sin violencia',   x: 5,  y: 5,  r: '-6deg', t: 'Una manifestación pacífica no lastima a nadie ni destruye.' },
  { h: 'Mensaje claro',   x: 52, y: 5,  r: '5deg',  t: 'Explica qué decisión no te parece y qué propones.' },
  { h: 'Es un derecho',   x: 5,  y: 37, r: '4deg',  t: 'La Constitución protege el derecho a reunirse de forma pacífica (artículo 9.º).' },
  { h: 'Más voces',       x: 52, y: 37, r: '-5deg', t: 'Cuando se reúne mucha gente, el tema se vuelve más visible.' },
];

const CAUSES = [
  { em: '🌱', h: 'Ambiente',     t: 'Plantar árboles o limpiar un río.' },
  { em: '🥫', h: 'Alimentación', t: 'Juntar y repartir comida a quien la necesita.' },
  { em: '📚', h: 'Educación',    t: 'Leer con niñas y niños o ayudarles con sus tareas.' },
  { em: '🐶', h: 'Animales',     t: 'Cuidar animales en un refugio y buscarles hogar.' },
];

const FORMS = {
  voto: { em: '🗳️', c: 'var(--pc-voto)', h: 'Votar',            def: 'es elegir a quienes te representarán en el gobierno.' },
  prot: { em: '📣', c: 'var(--pc-prot)', h: 'Protesta pacífica', def: 'es expresar en público un desacuerdo, sin violencia.' },
  cons: { em: '💬', c: 'var(--pc-cons)', h: 'Consulta pública',  def: 'es cuando el gobierno pregunta la opinión de la gente.' },
  vol:  { em: '🤝', c: 'var(--pc-vol)',  h: 'Voluntariado',      def: 'es ayudar en una causa social sin recibir un pago.' },
  no:   { em: '✋', c: 'var(--hb-white)', h: 'No es participación ciudadana', def: 'se elige cuando nadie intenta influir de forma pacífica ni ayuda en una causa.' },
};

const QUIZ = [
  { q: 'Tu hermana cumplió 18 años. Hoy va a la casilla y elige quién gobernará su municipio.', ok: 'voto',
    why: 'Con su voto elige a quien la representará.' },
  { q: 'Los sábados, Luis ayuda en una ONG que lleva comida a personas mayores.', ok: 'vol',
    why: 'Da su tiempo a una causa social.' },
  { q: 'A una vecina le molesta que no haya luz en su calle, pero no se lo dice a nadie.', ok: 'no',
    why: 'Si nadie se entera, no puede influir. Podría reportarlo o reunirse con sus vecinos.' },
  { q: 'Estudiantes marchan con carteles, sin violencia, porque no están de acuerdo con el aumento al pasaje.', ok: 'prot',
    why: 'Expresan su desacuerdo con una decisión, de forma pacífica.' },
  { q: 'El municipio pregunta a la gente qué hace más falta: un parque o una biblioteca. Tu familia da su opinión.', ok: 'cons',
    why: 'El gobierno pide la opinión de la gente antes de decidir.' },
  { q: 'Durante una marcha, alguien rompe los vidrios de una tienda.', ok: 'no',
    why: 'Dañar a otras personas o sus cosas no es una manifestación pacífica.' },
];

/* -------------------------------------------------------------------------
   NAVEGACIÓN: construcción
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const slides = [...document.querySelectorAll('.pc-slide')];

$('pcNav').innerHTML = slides.map((s, i) =>
  `<button type="button" class="pc-dot" data-go="${i}">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.pc-dot')];

// En celular la respuesta puede quedar abajo: mueve solo la pantalla activa, nunca la página del Hub
function reveal(el) {
  const s = el.closest('.pc-slide');
  const hiddenPx = el.getBoundingClientRect().bottom + 12 - s.getBoundingClientRect().bottom;
  if (hiddenPx > 0) s.scrollTop += hiddenPx;
}

function setCount(num, n, total) {
  num.textContent = `${n === total ? '✓ ' : ''}${n} de ${total}`;
  num.classList.toggle('is-full', n === total);
}

/* -------------------------------------------------------------------------
   EXPLORAR: voces, formas, carteles y causas comparten la misma mecánica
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

const wires = [...document.querySelectorAll('.pc-wires path')];
const wins = [...document.querySelectorAll('.pc-wins rect')];
explore({
  stage: $('pcVoz'), key: 'pcVoz', items: VOICES,
  start: 'El gobierno todavía no sabe qué pasa en el parque.',
  done: 'Con todas las voces, es más fácil que el gobierno actúe.',
  html: (p) => `<button type="button" class="pc-pin pc-pin--em" aria-label="${p.h}" style="left:${p.x / 3.2}%;top:85%"><span aria-hidden="true">${p.em}</span></button>`,
  onTap: (b, p, i) => { wires[i].classList.add('is-on'); wins[i].classList.add('is-on'); },
});

explore({
  stage: $('pcComo'), key: 'pcComo', items: WAYS,
  start: 'Empieza por la que quieras.',
  done: 'Ahora veamos ejemplos.',
  html: (w) => `<button type="button" class="pc-step" style="--c:${w.c}"><span aria-hidden="true">${w.em}</span>${w.h}</button>`,
});

explore({
  stage: $('pcProt'), key: 'pcProt', items: SIGNS,
  start: 'Un grupo de personas se reunió en la plaza.',
  done: 'Así se expresa un desacuerdo.',
  html: (s, i) => `<button type="button" class="pc-sign" aria-label="Cartel ${i + 1}" style="left:${s.x}%;top:${s.y}%;--r:${s.r}"><span>?</span></button>`,
  onTap: (b, s) => { b.removeAttribute('aria-label'); b.firstElementChild.textContent = s.h; },
});

explore({
  stage: $('pcVol'), key: 'pcVol', items: CAUSES,
  start: '¿Cuál te llama más la atención?',
  done: 'Hay una causa para cada quien.',
  html: (c) => `<button type="button" class="pc-card"><span aria-hidden="true">${c.em}</span>${c.h}</button>`,
});

/* -------------------------------------------------------------------------
   VOTAR: se vuelve a dibujar para repetir la animación
   ------------------------------------------------------------------------- */

const voteSeen = new Set();
const voteActs = [...$('pcVotoActs').querySelectorAll('button')];

function playVote(mode) {
  const total = (k) => VOTES[k] + (k === mode ? 1 : 0);
  const max = Math.max(...Object.keys(VOTES).map(total));
  const winners = Object.keys(VOTES).filter((k) => total(k) === max);
  $('pcVoto').innerHTML = Object.keys(VOTES).map((k, i) => {
    const x = 38 + i * 88;
    const boxes = Array.from({ length: total(k) }, (_, n) =>
      `<rect class="${k === mode && n === VOTES[k] ? 'pc-mine' : ''}" x="${x}" y="${180 - n * 27}" width="68" height="22" rx="5" fill="${k === mode && n === VOTES[k] ? 'var(--hb-yellow)' : 'var(--c)'}"/>`).join('');
    const crown = winners.length === 1 && winners[0] === k ? `<text class="pc-win" x="${x + 34}" y="${198 - total(k) * 27}" font-size="28" text-anchor="middle">🏆</text>` : '';
    return `${boxes}${crown}<text x="${x + 34}" y="236" font-size="24" font-weight="900" fill="#FFFFFF" text-anchor="middle">${k}: ${total(k)}</text>`;
  }).join('') + '<path d="M24 208H296" stroke="#FFFFFF" stroke-width="3" opacity=".5"/>';
  if (mode !== 'inicio') voteSeen.add(mode);
  setCount($('pcVotoN'), voteSeen.size, voteActs.length);
  $('pcVotoMsg').textContent = VOTE_MSG[mode];
  voteActs.forEach((b) => {
    b.classList.toggle('is-on', b.dataset.mode === mode);
    b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
  });
}
voteActs.forEach((b) => b.addEventListener('click', () => { playVote(b.dataset.mode); reveal($('pcVotoMsg').parentElement); }));

/* -------------------------------------------------------------------------
   RETO: cada situación resuelta mejora la colonia; cuenta el primer intento
   ------------------------------------------------------------------------- */

const tree = (x) => `<path d="M${x} 104V72" stroke="#8A5A3B" stroke-width="7"/><circle cx="${x}" cy="58" r="22" fill="#2EE6A0"/>`;
$('pcTown').innerHTML = `
  <rect width="640" height="130" fill="#17324A"/><rect y="104" width="640" height="26" fill="#3A4148"/>
  <g fill="#274A66"><path d="M20 104V50h70v54zM120 104V34h62v70zM452 104V40h66v64zM548 104V56h72v48z"/></g>
  <g fill="#0C1821"><path d="M34 62h14v14H34zM62 62h14v14H62zM134 46h12v14h-12zM156 46h12v14h-12zM466 52h14v14h-14zM492 52h14v14h-14zM562 68h14v12h-14zM592 68h14v12h-14z"/></g>
  <g class="pc-fix pc-fix--fade"><path d="M34 62h14v14H34zM62 62h14v14H62zM134 46h12v14h-12zM156 46h12v14h-12zM466 52h14v14h-14zM492 52h14v14h-14zM562 68h14v12h-14zM592 68h14v12h-14z" fill="#E2F897"/></g>
  <g class="pc-fix">${tree(222)}${tree(430)}</g>
  <g class="pc-fix"><path d="M262 104V44h20" fill="none" stroke="#FFFFFF" stroke-width="5"/><circle cx="286" cy="48" r="8" fill="#E2F897"/><circle cx="286" cy="48" r="20" fill="#E2F897" opacity=".25"/></g>
  <g class="pc-fix"><path d="M300 86h50M300 74h50M308 88v16M342 88v16" stroke="#FFB1D2" stroke-width="6"/></g>
  <g class="pc-fix"><path d="M362 104l12-50h28l12 50M388 54v26" fill="none" stroke="#C07CFF" stroke-width="5"/><path d="M378 82h20" stroke="#A9F8FB" stroke-width="6"/></g>
  <g class="pc-fix"><text x="325" y="62" font-size="30" text-anchor="middle">🎉</text></g>`;
const fixes = [...$('pcTown').querySelectorAll('.pc-fix')];

let qi = 0;
let hits = 0;

function renderQuiz() {
  const box = $('pcQuiz');
  fixes.forEach((f, i) => f.classList.toggle('is-on', i < qi));
  $('pcTown').setAttribute('aria-label', `Colonia: ${qi} de ${QUIZ.length} mejoras`);
  if (qi >= QUIZ.length) {
    box.innerHTML = `
      <div class="pc-result">
        <p class="pc-score" role="status">${hits} de ${QUIZ.length}</p>
        <p><strong>${hits === QUIZ.length ? '¡Excelente! Acertaste todas al primer intento.' : 'aciertos al primer intento. ¡La colonia ya quedó mejor!'}</strong></p>
        <p>${hits === QUIZ.length ? 'Ya reconoces las formas de participar.' : 'Repasa los ejemplos y vuelve a intentarlo si quieres.'}</p>
        <button type="button" class="hb-btn hb-btn-ghost" id="pcAgain">↻ Repetir reto</button>
      </div>`;
    $('pcAgain').addEventListener('click', () => { qi = 0; hits = 0; renderQuiz(); });
    return;
  }
  const q = QUIZ[qi];
  let first = true;
  box.innerHTML = `
    <div class="pc-q"><span class="pc-num">Situación ${qi + 1} de ${QUIZ.length}</span><p>${q.q}</p></div>
    <div class="pc-opts">${Object.entries(FORMS).map(([k, f]) =>
      `<button type="button" class="pc-opt" data-k="${k}" style="--c:${f.c}"><span aria-hidden="true">${f.em}</span>${f.h}</button>`).join('')}</div>
    <div class="pc-foot"><p class="pc-why" aria-live="polite">¿Qué forma de participación es? Cada acierto mejora la colonia.</p>
    <button type="button" class="hb-btn hb-btn-primary pc-more" id="pcMore" hidden>${qi === QUIZ.length - 1 ? 'Ver resultado' : 'Otra situación'}</button></div>`;
  const opts = [...box.querySelectorAll('.pc-opt')];
  const why = box.querySelector('.pc-why');
  opts.forEach((b) => b.addEventListener('click', () => {
    const f = FORMS[b.dataset.k];
    if (b.dataset.k === q.ok) {
      hits += first;
      opts.forEach((o) => { o.disabled = true; });
      b.classList.add('is-ok');
      why.innerHTML = `<strong class="pc-good">✓ ¡Correcto!</strong> ${q.why}`;
      fixes[qi].classList.add('is-on');
      $('pcMore').hidden = false;
      $('pcMore').focus({ preventScroll: true });
    } else {
      first = false;
      b.disabled = true;
      b.classList.add('is-bad');
      why.innerHTML = `<strong class="pc-wrong">✗ Todavía no.</strong> «${f.h}» ${f.def} Intenta con otra.`;
    }
    reveal(why.parentElement);
  }));
  $('pcMore').addEventListener('click', () => {
    qi++;
    renderQuiz();
    (box.querySelector('.pc-opt') || $('pcAgain')).focus({ preventScroll: true });   // el teclado sigue en el reto
    box.closest('.pc-slide').scrollTop = 0;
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
  $('pcNav').scrollLeft = dots[i].offsetLeft - $('pcNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('pcCount').textContent = `${i + 1} / ${slides.length}`;
  $('pcPrev').disabled = i === 0;
  $('pcNext').disabled = i === slides.length - 1;
  if (slides[i].contains($('pcVoto'))) playVote('inicio');
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('pcPrev').addEventListener('click', () => go(current - 1));
$('pcNext').addEventListener('click', () => go(current + 1));
$('pcStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

go(0);
