/* =========================================================================
   PLANTILLA BASE
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO: todo lo que cambia entre widgets va aquí arriba
   ------------------------------------------------------------------------- */

const CARDS = [
  { em: '🌱', c: '#2EE6A0', h: 'Primera idea', t: 'Explicación breve que aparece al tocar la tarjeta.' },
  { em: '⚡', c: '#E2F897', h: 'Segunda idea', t: 'Explicación breve que aparece al tocar la tarjeta.' },
  { em: '🔬', c: '#A9F8FB', h: 'Tercera idea', t: 'Explicación breve que aparece al tocar la tarjeta.' },
  { em: '🌎', c: '#FFB1D2', h: 'Cuarta idea',  t: 'Explicación breve que aparece al tocar la tarjeta.' },
];

// ok: posición de la respuesta correcta, empezando en 0
const QUIZ = [
  { q: '¿Cuánto mide de alto el recuadro del Hub?', opts: ['500 px', '750 px', '1000 px'], ok: 1,
    why: 'El alto siempre es de 750 px; lo que cambia es el ancho.' },
  { q: '¿Qué debe hacer el alumno en un widget?', opts: ['Solo leer', 'Interactuar'], ok: 1,
    why: 'Casi todas las pantallas tienen algo que tocar o probar.' },
];

/* -------------------------------------------------------------------------
   CONSTRUCCIÓN
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const slides = [...document.querySelectorAll('.pl-slide')];

$('plNav').innerHTML = slides.map((s, i) =>
  `<button type="button" class="pl-dot" data-go="${i}">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.pl-dot')];

$('plCards').innerHTML = CARDS.map((c) => `
  <button type="button" class="pl-card" style="--c:${c.c}" aria-expanded="false">
    <span class="pl-card-em" aria-hidden="true">${c.em}</span>
    <span class="pl-card-h">${c.h}</span>
    <span class="pl-card-t">${c.t}</span>
  </button>`).join('');

$('plQuiz').innerHTML = QUIZ.map((q, i) => `
  <div class="pl-q" data-q="${i}">
    <p class="pl-q-t">${i + 1}. ${q.q}</p>
    <div class="pl-opts">${q.opts.map((o, k) => `<button type="button" class="pl-opt" data-k="${k}">${o}</button>`).join('')}</div>
    <p class="pl-why" aria-live="polite"></p>
  </div>`).join('');

/* -------------------------------------------------------------------------
   ESCENA: se vuelve a dibujar para repetir la animación
   ------------------------------------------------------------------------- */

function playScene() {
  $('plScene').innerHTML = `
    <path d="M30 210 H290" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="2"/>
    ${[50, 90, 130, 170].map((h, i) =>
      `<rect class="pl-bar" style="--d:${i * 0.2}s" x="${50 + i * 58}" y="${210 - h}" width="40" height="${h}" rx="8" fill="${CARDS[i].c}"/>`).join('')}`;
}
$('plReplay').addEventListener('click', playScene);

/* -------------------------------------------------------------------------
   TARJETAS Y RETO
   ------------------------------------------------------------------------- */

document.querySelectorAll('.pl-card').forEach((c) => c.addEventListener('click', () => {
  c.classList.add('is-open');
  c.setAttribute('aria-expanded', 'true');
}));

let answered = 0;
let hits = 0;
document.querySelectorAll('.pl-q').forEach((box) => {
  const q = QUIZ[box.dataset.q];
  const opts = [...box.querySelectorAll('.pl-opt')];
  opts.forEach((b, k) => b.addEventListener('click', () => {
    const ok = k === q.ok;
    opts.forEach((o) => { o.disabled = true; });
    opts[q.ok].classList.add('is-ok');
    if (!ok) b.classList.add('is-bad');
    box.querySelector('.pl-why').textContent = (ok ? '✓ ¡Correcto! ' : '✗ Casi. ') + q.why;
    answered++;
    hits += ok;
    if (answered === QUIZ.length) $('plScore').textContent = `Resultado: ${hits} de ${QUIZ.length}`;
  }));
});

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
  dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  // Centra la pestaña activa sin mover la página del Hub
  $('plNav').scrollLeft = dots[i].offsetLeft - $('plNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('plCount').textContent = `${i + 1} / ${slides.length}`;
  $('plPrev').disabled = i === 0;
  $('plNext').disabled = i === slides.length - 1;
  if (slides[i].contains($('plScene'))) playScene();
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('plPrev').addEventListener('click', () => go(current - 1));
$('plNext').addEventListener('click', () => go(current + 1));
$('plStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

go(0);
