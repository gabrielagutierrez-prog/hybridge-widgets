/* =========================================================================
   CIUDADANÍA Y SUS DIMENSIONES
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

const PAIRS = [
  { em: '💬', h: 'Opinar',            t: 'Tienes derecho a decir lo que piensas. <strong>Tu deber:</strong> respetar a quien piensa distinto.' },
  { em: '🏫', h: 'Estudiar',          t: 'Tienes derecho a la educación. <strong>Tu deber:</strong> aprovecharla y cuidar tu escuela.' },
  { em: '🌳', h: 'Usar el parque',    t: 'Tienes derecho a disfrutarlo. <strong>Tu deber:</strong> mantenerlo limpio para los demás.' },
  { em: '🗳️', h: 'Votar',             t: 'A los 18 años tendrás derecho a elegir. <strong>Tu deber:</strong> informarte antes de hacerlo.' },
];

// face: ánimo de los miembros; voice: si se escuchan; clean: si alguien cuida el lugar
const CLUB = {
  der:   { b: 'Solo derechos',      face: '😕', voice: true,  clean: false, t: 'Todos usan el club, pero nadie lo cuida. Pronto deja de funcionar.' },
  deb:   { b: 'Solo deberes',       face: '😓', voice: false, clean: true,  t: 'Todos trabajan, pero nadie puede opinar ni disfrutarlo. No es justo.' },
  ambos: { b: 'Derechos y deberes', face: '😄', voice: true,  clean: true,  t: 'Cada quien disfruta, opina y ayuda. ¡Así sí funciona!' },
};

// n: cuántas de las diez figuras quedan incluidas (dibujo ilustrativo, no es un dato)
const PEOPLE = ['👨🏽', '👴🏼', '👨🏾', '🧔🏽', '👨🏻', '👩🏽', '👵🏼', '👩🏾', '🧑🏽‍🦽', '🧑🏾'];
const ERAS = {
  atenas: { b: 'Atenas', n: 2,  h: 'Atenas, hace unos 2,500 años', t: 'Solo contaban los hombres adultos, libres y de familia ateniense. Las mujeres y las personas esclavizadas o extranjeras, no.' },
  a1917:  { b: '1917',   n: 5,  h: 'México, 1917', t: 'La Constitución reconoció derechos importantes, pero las mujeres aún no podían votar en elecciones federales.' },
  a1953:  { b: '1953',   n: 8,  h: 'México, 1953', t: 'Las mujeres lograron el derecho a votar y a ser elegidas en todo el país.' },
  hoy:    { b: 'Hoy',    n: 10, h: 'Hoy', t: 'La ley busca incluir a todas las personas, sin discriminación. Todavía falta para que eso se cumpla siempre.' },
};

const DIMS = [
  { k: 'pol', em: '🗳️', h: 'Política',  t: 'Trata de cómo se toman las decisiones que nos afectan a todos.' },
  { k: 'civ', em: '🕊️', h: 'Civil',     t: 'Trata de tus libertades: qué dices, en qué crees y qué mantienes en privado.' },
  { k: 'eco', em: '💼', h: 'Económica', t: 'Trata del trabajo y de recibir un trato y un pago justos.' },
  { k: 'cul', em: '🎭', h: 'Cultural',  t: 'Trata de aprender, crear y mantener vivas las tradiciones.' },
];

// x, y: posición en porcentaje sobre el dibujo
const SCHOOL = [
  { em: '🗳️', x: 20, y: 80, h: 'Votar',               t: 'Eliges a quienes formarán el comité.' },
  { em: '🙋🏽', x: 50, y: 80, h: 'Ser elegible',        t: 'Puedes ser candidata o candidato, y otras personas pueden votar por ti.' },
  { em: '📢', x: 80, y: 80, h: 'Expresar opiniones',  t: 'Dices qué te gustaría cambiar en la escuela.' },
];

const RIGHTS = [
  { em: '💬', h: 'Libertad de expresión',   off: 'no podrías decir lo que piensas sin miedo a un castigo.', on: 'Puedes opinar con respeto.' },
  { em: '🙏🏽', h: 'Libertad de religión',    off: 'te obligarían a creer en algo, o te prohibirían creer.', on: 'Puedes tener la religión que elijas, o ninguna.' },
  { em: '🔒', h: 'Derecho a la privacidad', off: 'cualquiera podría revisar tus mensajes o tus datos.', on: 'Tú decides qué compartes y con quién.' },
];

const OFFER = [
  { em: '💵', h: 'Pago completo cada quincena', ok: true,  t: 'Bien. Tu trabajo se paga completo y a tiempo.' },
  { em: '🕐', h: 'Primera semana sin pago',     ok: false, t: 'Cuidado. Si trabajas, te deben pagar, aunque estés a prueba.' },
  { em: '🦺', h: 'Equipo de seguridad gratis',  ok: true,  t: 'Bien. Trabajar en un lugar seguro es parte de un trabajo digno.' },
  { em: '🌙', h: 'Horas extra sin pago',        ok: false, t: 'Cuidado. El tiempo extra también se paga.' },
];

const FAIR = [
  { em: '📚', h: 'Aprender',  t: 'En un taller te enseñan palabras en náhuatl. Es parte del acceso a la educación.' },
  { em: '🎨', h: 'Crear',     t: 'Pintas un mural con otras personas. Es una expresión artística.' },
  { em: '🪅', h: 'Preservar', t: 'Una artesana enseña a hacer piñatas. Así la tradición sigue viva.' },
  { em: '🤝', h: 'Compartir', t: 'Pruebas comida de otra región y conoces su historia.' },
];

/* -------------------------------------------------------------------------
   NAVEGACIÓN: construcción
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const slides = [...document.querySelectorAll('.ci-slide')];

$('ciNav').innerHTML = slides.map((s, i) =>
  `<button type="button" class="ci-dot" data-go="${i}">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.ci-dot')];

// En celular la respuesta puede quedar abajo: mueve solo la pantalla activa, nunca la página del Hub
function reveal(el) {
  const s = el.closest('.ci-slide');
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

const card = (c) => `<button type="button" class="ci-card"${c.k ? ` style="--c:var(--ci-${c.k})"` : ''}><span aria-hidden="true">${c.em}</span>${c.h}</button>`;

explore({ id: 'ciPar', items: PAIRS, html: card, start: 'Empieza por el que quieras.', done: 'Derechos y deberes van juntos.' });
explore({ id: 'ciDim', items: DIMS, html: card, start: 'Las cuatro forman parte de tu vida diaria.', done: 'Ahora vamos una por una.' });
explore({ id: 'ciCul', items: FAIR, html: card, start: '¿Qué puesto visitas primero?', done: 'Así vives la ciudadanía cultural.' });

explore({
  id: 'ciPol', items: SCHOOL, done: 'Así vives la ciudadanía política.',
  start: 'Hay tres formas de participar en esta elección.',
  html: (p) => `<button type="button" class="ci-pin ci-pin--em" aria-label="${p.h}" style="left:${p.x}%;top:${p.y}%"><span aria-hidden="true">${p.em}</span></button>`,
});

explore({
  id: 'ciCiv', items: RIGHTS, done: 'Por eso hay que cuidarlos.',
  start: 'Ahora los tres derechos están encendidos.',
  html: (r) => `<button type="button" class="ci-step ci-switch is-on" aria-pressed="true"><span aria-hidden="true">${r.em}</span>${r.h}</button>`,
  onTap: (b) => b.setAttribute('aria-pressed', String(b.classList.toggle('is-on'))),
  say: (r, b) => (b.classList.contains('is-on') ? `De nuevo encendido. ${r.on}` : `Sin este derecho, ${r.off}`),
});

explore({
  id: 'ciEco', items: OFFER, done: 'Conocer tus derechos te ayuda a negociar.',
  start: '¿Respeta tus derechos? Vamos a ver.',
  html: (o) => `<button type="button" class="ci-step"><span aria-hidden="true">${o.em}</span>${o.h}</button>`,
  onTap: (b, o) => b.classList.add('is-on', o.ok ? 'is-ok' : 'is-bad'),
});

/* -------------------------------------------------------------------------
   ESCENAS CON OPCIONES: el club y la historia se redibujan en cada toque
   ------------------------------------------------------------------------- */

function scene({ id, modes, start, first, draw }) {
  const box = $(`${id}Acts`);
  const seen = new Set();
  box.innerHTML = Object.entries(modes).map(([k, m]) => `<button type="button" class="ci-act" data-mode="${k}" aria-pressed="false">${m.b}</button>`).join('');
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

scene({
  id: 'ciClub', modes: CLUB, start: 'El club acaba de abrir. ¿Qué reglas le ponemos?',
  first: { face: '🙂', voice: false, clean: true },
  draw: (m) => `
    <rect width="320" height="256" fill="${m.clean ? '#17324A' : '#1B1F24'}"/><rect y="196" width="320" height="60" fill="#3A4148"/>
    <rect x="86" y="18" width="148" height="36" rx="10" fill="${m.clean ? '#E2F897' : '#6B7355'}"/><text x="160" y="43" font-size="20" font-weight="900" fill="#0D0D0D" text-anchor="middle">EL CLUB</text>
    ${[50, 123, 197, 270].map((x, i) => `${m.voice ? `<text class="ci-pop" style="--d:${0.2 + i * 0.1}s" x="${x}" y="106" font-size="28" text-anchor="middle">💬</text>` : ''}<text class="ci-pop" style="--d:${i * 0.08}s" x="${x}" y="164" font-size="46" text-anchor="middle">${m.face}</text>`).join('')}
    ${(m.clean ? ['🪴', '🛋️', '🪴'] : ['🗑️', '🥤', '🍌']).map((e, i) => `<text class="ci-pop" style="--d:${0.3 + i * 0.1}s" x="${60 + i * 100}" y="232" font-size="36" text-anchor="middle">${e}</text>`).join('')}`,
});

scene({
  id: 'ciHist', modes: ERAS, start: '¿A quiénes se incluía en cada época?',
  first: { n: 0 },
  draw: (m) => PEOPLE.map((p, i) => {
    const x = 36 + (i % 5) * 62;
    const y = 48 + Math.floor(i / 5) * 76;
    const inside = i < m.n;
    return `<g class="${inside ? 'ci-pop' : ''}" style="--d:${i * 0.06}s"><circle cx="${x}" cy="${y}" r="28" fill="${inside ? '#E2F897' : 'none'}" stroke="${inside ? '#E2F897' : '#6B7680'}" stroke-width="2.5" ${inside ? '' : 'stroke-dasharray="5 5"'}/><text x="${x}" y="${y + 12}" font-size="34" text-anchor="middle" opacity="${inside ? 1 : 0.3}">${p}</text></g>`;
  }).join('') + '<text x="160" y="190" font-size="15" fill="#B8C2CA" text-anchor="middle">Círculo lleno: incluida · Ilustrativo</text>',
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
  dots.forEach((d, k) => {
    d.classList.toggle('is-active', k === i);
    if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
  });
  // Centra la pestaña activa sin mover la página del Hub
  $('ciNav').scrollLeft = dots[i].offsetLeft - $('ciNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('ciCount').textContent = `${i + 1} / ${slides.length}`;
  $('ciPrev').disabled = i === 0;
  $('ciNext').disabled = i === slides.length - 1;
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('ciPrev').addEventListener('click', () => go(current - 1));
$('ciNext').addEventListener('click', () => go(current + 1));
$('ciStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

go(0);
