/* =========================================================================
   FUNDA TU ISLA
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

const ASUNTOS = [
  { id: 'pesca', em: '🎣', tab: 'Pesca', h: 'Pelea por la pesca', hs: 'Turnos para pescar',
    t: 'Dos grupos quieren pescar en el mismo lugar. Hoy gana quien sea más fuerte.',
    cede: 'Imponerte por la fuerza', recibe: 'Protección y turnos para pescar',
    si: 'Ahora hay turnos y un faro que cuida a quienes salen al mar. Nadie tiene que pelear para comer.',
    no: 'Nadie cedió nada, pero mañana la pelea puede repetirse. Quizá te toque perder.' },
  { id: 'caminos', em: '🛒', tab: 'Caminos', h: 'Choques en el camino', hs: 'Caminos en orden',
    t: 'Cada quien pasa por donde quiere y las carretas chocan todos los días.',
    cede: 'Circular como se te antoje', recibe: 'Caminos más seguros',
    si: 'Cada carreta va por su lado y respeta la señal. Todo mundo llega más fácil.',
    no: 'Conservas la libertad de ir por donde quieras, y los demás también. Los choques siguen.' },
  { id: 'salud', em: '🩺', tab: 'Salud', h: 'No hay quien cure', hs: 'La isla ya tiene clínica',
    t: 'Varias personas se enfermaron y no hay dónde atenderlas.',
    cede: 'Una parte de tu cosecha', recibe: 'Una clínica para toda la isla',
    si: 'Con lo que aporta cada familia se construyó una clínica. Si te enfermas, hay quien te atienda.',
    no: 'Te quedas con toda tu cosecha. Si te enfermas, tendrás que resolverlo por tu cuenta.' },
  { id: 'escuela', em: '📚', tab: 'Escuela', h: 'Sin un lugar para aprender', hs: 'La isla ya tiene escuela',
    t: 'Las niñas y los niños de la isla no tienen escuela.',
    cede: 'Otra parte de tu cosecha', recibe: 'Una escuela gratuita',
    si: 'La aportación de toda la isla sostiene la escuela. Nadie paga por entrar.',
    no: 'Cada familia enseña lo que puede. Algunas niñas y niños aprenden mucho y otros casi nada.' },
];

const INVITAR = {
  m: { b: 'Invitar a las mujeres', ya: '✓ Ya están las mujeres', h: 'Llegan las mujeres',
    t: 'Nadie las había invitado a la reunión, así que faltaba hablar de esto:',
    n: 'El cuidado de la casa y de las familias se reparte entre todas las personas.' },
  i: { b: 'Invitar a los grupos indígenas', ya: '✓ Ya están los grupos indígenas', h: 'Llegan los grupos indígenas',
    t: 'Todo se habló en una sola lengua y nadie tradujo. Entre ellos hay mujeres que quedaron fuera por dos razones.',
    n: 'La escuela y la clínica respetan todas las lenguas y culturas de la isla.' },
};

const EJEMPLOS = [
  { b: 'Tránsito', a: ['🚗', 'Todas las personas'], z: ['🛣️', 'La carretera'], cede: 'Seguimos las leyes de tránsito', recibe: 'Menos accidentes y tráfico fluido',
    t: 'Las leyes de tránsito regulan el uso de las carreteras. Todas las personas acuerdan seguirlas para evitar accidentes y mantener el tráfico fluido.' },
  { b: 'Impuestos', a: ['🧑‍🌾', 'Todas las personas'], z: ['🏛️', 'El gobierno'], cede: 'Pagamos impuestos', recibe: 'Servicios públicos',
    t: 'Pagamos impuestos para que el gobierno pueda proporcionar servicios públicos como la educación y la salud.' },
  { b: 'Educación', a: ['🧑‍🎓', 'Todas las personas'], z: ['🏫', 'El Estado'], cede: 'Nuestra contribución económica', recibe: 'Educación gratuita',
    t: 'A través de nuestros impuestos, se financian las escuelas públicas que brindan educación gratuita. Este es un acuerdo implícito donde el Estado provee educación a cambio de nuestra contribución económica.' },
];

/* -------------------------------------------------------------------------
   DIBUJOS
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const ROPA = ['#FF9B7D', '#E2F897', '#C07CFF', '#FFB1D2', '#FFC94D', '#2EE6A0'];
const PIEL = ['#A86B45', '#8A5436', '#C08457', '#6F4229'];
const PELO = ['#241612', '#1C1210', '#3B241A', '#E6DED4'];

// Persona parada en 0,0. n cambia colores; largo: pelo largo
const cuerpo = (n, largo) => `<ellipse cx="4" cy="0" rx="16" ry="4" fill="#08303D" opacity=".3"/>
  <g class="fi-p" style="--d:${-(n * 0.7) % 3}s"><path d="M-13 0 C-14 -22 -12 -34 0 -34 C12 -34 14 -22 13 0Z" fill="${ROPA[n % 6]}"/><path d="M4 -33 C12 -31 14 -22 13 0 H5Z" fill="#08303D" opacity=".18"/>
  <circle cy="-43" r="10.5" fill="${PIEL[n % 4]}"/><path d="${largo ? 'M-11.5 -33 V-45 A11.5 11.5 0 0 1 11.5 -45 V-33 L8 -35 V-46 H-8 V-35Z' : 'M-11 -43 A11 11 0 0 1 11 -43 C5 -48 -5 -48 -11 -43Z'}" fill="${PELO[(n * 3) % 4]}"/></g>`;
const persona = (x, y, s, n, largo) => `<g transform="translate(${x} ${y}) scale(${s})">${cuerpo(n, largo)}</g>`;
const globo = (x, y, e) => `<g transform="translate(${x} ${y})"><g class="fi-shake"><path d="M-6 14 L0 24 L6 14Z" fill="#fff"/><circle r="16" fill="#fff"/><text y="7" font-size="19" text-anchor="middle">${e}</text></g></g>`;
const palma = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0 C-2 -30 4 -50 14 -74 L20 -72 C12 -48 8 -28 7 0Z" fill="#8A5A3A"/><path d="M3 0 C5 -28 10 -50 18 -73 L20 -72 C12 -48 8 -28 7 0Z" fill="#5F3B26"/>${[[-150, '#2F9E6B'], [-105, '#3DB57C'], [-60, '#2F9E6B'], [-15, '#25835A'], [20, '#2F9E6B'], [165, '#25835A']].map(([a, c]) => `<path transform="translate(17 -74) rotate(${a})" d="M0 0 C14 -13 32 -12 44 2 C30 0 14 6 0 0Z" fill="${c}"/>`).join('')}</g>`;
const carreta = (col) => `<ellipse cx="0" cy="1" rx="26" ry="4" fill="#08303D" opacity=".25"/><path d="M-22 -22 H22 L17 -7 H-17Z" fill="${col}"/><path d="M-22 -22 H22 L20 -17 H-20Z" fill="#fff" opacity=".35"/><circle cx="-10" cy="-28" r="7" fill="#FF9B7D"/><circle cx="2" cy="-29" r="8" fill="#FFC94D"/><circle cx="12" cy="-27" r="6" fill="#2EE6A0"/><g fill="#5F3B26"><circle cx="-10" cy="-5" r="6.5"/><circle cx="11" cy="-5" r="6.5"/></g><g fill="#E9C48F"><circle cx="-10" cy="-5" r="2.4"/><circle cx="11" cy="-5" r="2.4"/></g>`;
const bote = (x, y, n, col, largo) => `<g transform="translate(${x} ${y})"><g class="fi-boat" style="--d:${-n}s"><g transform="translate(-4 -4) scale(.8)">${cuerpo(n, largo)}</g><path d="M-30 -10 H30 C24 6 14 9 0 9 C-14 9 -24 6 -30 -10Z" fill="${col}"/><path d="M-30 -10 H30 L28 -5 H-28Z" fill="#fff" opacity=".4"/><path d="M8 -28 L34 -46 V-14" fill="none" stroke="#5F3B26" stroke-width="2"/></g></g>`;

const isla = `
  <defs><linearGradient id="fiSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FD0E8"/><stop offset="1" stop-color="#E9F7E4"/></linearGradient><linearGradient id="fiSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2CB5C0"/><stop offset="1" stop-color="#0E6C86"/></linearGradient></defs>
  <rect y="-600" width="680" height="601" fill="#6FD0E8"/><rect width="680" height="196" fill="url(#fiSky)"/><circle cx="520" cy="58" r="42" fill="#FFF3C4" opacity=".45"/><circle cx="520" cy="58" r="27" fill="#FFE27A"/>
  <g fill="#fff" opacity=".85"><ellipse cx="150" cy="70" rx="46" ry="11"/><ellipse cx="172" cy="59" rx="26" ry="14"/><ellipse cx="620" cy="112" rx="40" ry="9"/></g>
  <rect y="194" width="680" height="190" fill="url(#fiSea)"/>
  <g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".4"><path class="fi-wave" d="M30 226 H86 M560 214 H622 M20 300 H62 M604 286 H660"/><path class="fi-wave" style="animation-delay:-2s" d="M108 208 H140 M600 340 H640 M60 356 H118 M470 366 H530"/></g>
  <ellipse cx="340" cy="306" rx="236" ry="56" fill="#fff" opacity=".35"/><ellipse cx="340" cy="302" rx="226" ry="54" fill="#D9AE6C"/><ellipse cx="340" cy="295" rx="226" ry="54" fill="#F3D79B"/>
  <ellipse cx="350" cy="270" rx="186" ry="40" fill="#79C267"/><path d="M196 268 C240 176 296 152 346 152 C404 152 456 184 500 268 C420 292 270 292 196 268Z" fill="#5DB065"/><path d="M400 162 C452 186 478 224 500 268 C460 280 420 285 380 286 C430 250 430 200 400 162Z" fill="#08303D" opacity=".13"/>
  <path d="M345 178 C352 210 330 232 336 262" stroke="#E9CF95" stroke-width="13" fill="none" stroke-linecap="round"/>
  ${palma(252, 250, 0.8)}${palma(420, 214, 0.62)}`;

const FARO = `<g class="fi-pop"><path class="fi-beam" d="M184 176 L60 146 V206Z" fill="#FFF3C4" opacity=".65"/><path d="M170 288 L176 192 H200 L206 288Z" fill="#FFF7EA"/><path d="M174.500 216 L176 192 H200 L201.500 216Z M171.700 262 L173.200 238 H202.900 L204.400 262Z" fill="#FF7C5C"/><path d="M191 192 H200 L206 288 H192Z" fill="#08303D" opacity=".14"/><rect x="176" y="168" width="24" height="24" fill="#FFE27A"/><path d="M170 170 L188 152 L206 170Z" fill="#23515F"/><rect x="172" y="190" width="32" height="5" fill="#23515F"/></g>`;

// Cada asunto tiene dos dibujos: con acuerdo y sin acuerdo
const ESCENAS = {
  pesca: {
    si: `${FARO}${bote(170, 346, 1, '#FF7C5C')}${bote(262, 364, 8, '#FFC94D', true)}`,
    no: `${persona(182, 318, 0.95, 4)}${persona(232, 322, 0.95, 2, true)}<path class="fi-shake" d="M204 262 L198 276 H209 L203 292" fill="none" stroke="#E4472B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` },
  caminos: {
    si: `<path d="M282 312 H430" stroke="#C99A5B" stroke-width="40" stroke-linecap="round"/><path d="M274 312 H440" stroke="#FFF4D8" stroke-width="3" stroke-dasharray="12 9"/><g transform="translate(352 307)"><g class="fi-go">${carreta('#C07CFF')}</g></g><g transform="translate(358 332)"><g class="fi-go back">${carreta('#2CB5C0')}</g></g><g class="fi-pop"><path d="M274 306 V268" stroke="#5F3B26" stroke-width="4"/><path d="M267 246 H281 L290 255 V267 L281 276 H267 L258 267 V255Z" fill="#E4472B"/><rect x="264" y="258" width="20" height="6" rx="2" fill="#fff"/></g>`,
    no: `<path d="M282 312 H430" stroke="#D3A665" stroke-width="30" stroke-linecap="round" opacity=".7"/><g transform="translate(332 324) rotate(-16)">${carreta('#C07CFF')}</g><g transform="translate(380 324) rotate(18)">${carreta('#2CB5C0')}</g><path class="fi-shake" d="M356 262 L361 276 L375 272 L367 284 L379 293 L364 294 L362 308 L354 296 L341 301 L347 288 L336 279 L350 278Z" fill="#FFE27A" stroke="#E4472B" stroke-width="3" stroke-linejoin="round"/><circle cx="418" cy="336" r="6" fill="#5F3B26"/>` },
  salud: {
    si: `<g class="fi-pop"><rect x="444" y="238" width="76" height="50" fill="#FFFDF5"/><rect x="496" y="238" width="24" height="50" fill="#08303D" opacity=".14"/><path d="M436 240 L482 212 L528 240Z" fill="#2CB5C0"/><path d="M478 246 H486 V253 H493 V261 H486 V268 H478 V261 H471 V253 H478Z" fill="#0E8FA0"/><rect x="450" y="264" width="15" height="24" fill="#23515F"/><rect x="500" y="254" width="13" height="13" fill="#BFEFF2"/></g>${persona(458, 306, 0.8, 5, true)}`,
    no: `<rect x="450" y="288" width="70" height="8" rx="4" fill="#8A5A3A"/><path d="M455 296 V304 M514 296 V304" stroke="#5F3B26" stroke-width="4"/><g transform="translate(456 283) rotate(90) scale(.85)">${cuerpo(6)}</g>${persona(448, 318, 0.85, 9, true)}${globo(500, 246, '🤒')}` },
  escuela: {
    si: `<g class="fi-pop"><rect x="306" y="136" width="80" height="44" fill="#FFC94D"/><rect x="362" y="136" width="24" height="44" fill="#08303D" opacity=".15"/><path d="M298 138 L346 110 L394 138Z" fill="#E4472B"/><circle cx="346" cy="128" r="6" fill="#FFF4D8"/><rect x="338" y="156" width="16" height="24" fill="#5F3B26"/><rect x="314" y="148" width="14" height="14" fill="#BFEFF2"/><rect x="364" y="148" width="14" height="14" fill="#BFEFF2"/><path d="M346 110 V88" stroke="#5F3B26" stroke-width="3"/><path d="M347 88 H368 L362 95 L368 102 H347Z" fill="#E2F897"/></g>${persona(318, 200, 0.62, 3, true)}${persona(376, 202, 0.62, 7)}${persona(394, 208, 0.62, 11, true)}`,
    no: `${persona(328, 186, 0.62, 3, true)}${persona(366, 190, 0.62, 7)}${globo(348, 128, '❔')}` },
};

/* -------------------------------------------------------------------------
   DECISIONES
   ------------------------------------------------------------------------- */

const decidido = {};   // id → 'si' | 'no'
let asunto = 0;

$('fiCoverArt').innerHTML = `<svg viewBox="0 0 680 384" preserveAspectRatio="xMidYMax slice">${isla.replaceAll('fiSky', 'fiSky0').replaceAll('fiSea', 'fiSea0')}${bote(200, 356, 4, '#FF7C5C', true)}${bote(300, 370, 1, '#FFC94D')}${bote(420, 362, 9, '#C07CFF', true)}</svg>`;
$('fiScene').innerHTML = `<svg viewBox="0 0 680 384" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${isla}
  <g id="fiE-escuela"></g><g id="fiE-salud"></g><g id="fiE-pesca"></g><g id="fiE-caminos"></g>
  <g class="fi-storm" id="fiStorm" opacity="0"><rect y="-600" width="680" height="984" fill="#123A4A" opacity=".5"/><g fill="#3C5A68"><ellipse cx="230" cy="40" rx="96" ry="26"/><ellipse cx="282" cy="24" rx="60" ry="30"/><ellipse cx="450" cy="54" rx="92" ry="22"/><ellipse cx="420" cy="36" rx="54" ry="28"/></g></g></svg>`;

const dibujar = (id) => { $('fiE-' + id).innerHTML = ESCENAS[id][decidido[id] || 'no']; };
ASUNTOS.forEach((a) => dibujar(a.id));

$('fiTopics').innerHTML = ASUNTOS.map((a) => `<button type="button" class="fi-topic" aria-label="${a.tab}"><i aria-hidden="true" style="font-style:normal">${a.em}</i><span>${a.tab}</span><b aria-hidden="true"></b></button>`).join('');
const temas = [...document.querySelectorAll('.fi-topic')];

function verAsunto(i, animar = true) {
  asunto = i;
  const a = ASUNTOS[i], d = decidido[a.id];
  $('fiIssueH').textContent = d === 'si' ? a.hs : a.h;
  $('fiIssueT').textContent = d ? a[d] : a.t;
  $('fiChoices').innerHTML = `
    <button type="button" class="fi-choice" data-d="si" aria-pressed="${d === 'si'}"><strong>🤝 Hacer un acuerdo</strong><span><em class="fi-give">Cedes:</em> ${a.cede.toLowerCase()}</span><span><em class="fi-get">Recibes:</em> ${a.recibe.toLowerCase()}</span></button>
    <button type="button" class="fi-choice" data-d="no" aria-pressed="${d === 'no'}"><strong>✋ Dejarlo así</strong><span>No cedes nada y no recibes nada a cambio.</span></button>`;
  temas.forEach((b, k) => {
    const x = decidido[ASUNTOS[k].id];
    b.setAttribute('aria-current', k === i);
    b.classList.toggle('is-yes', x === 'si'); b.classList.toggle('is-no', x === 'no');
    b.lastElementChild.textContent = x === 'si' ? '✓' : x === 'no' ? '–' : '';
    b.setAttribute('aria-label', ASUNTOS[k].tab + (x === 'si' ? ', con acuerdo' : x === 'no' ? ', sin acuerdo' : ', por decidir'));
  });
  $('fiMore').disabled = !d;
  $('fiMore').textContent = ASUNTOS.every((x) => decidido[x.id]) ? 'Ver mi contrato →' : 'Siguiente asunto →';
  if (animar) { $('fiIssue').classList.remove('is-new'); void $('fiIssue').offsetWidth; $('fiIssue').classList.add('is-new'); }
}

$('fiChoices').addEventListener('click', (e) => {
  const b = e.target.closest('.fi-choice');
  if (!b) return;
  const id = ASUNTOS[asunto].id, d = b.dataset.d;
  if (decidido[id] === d) return;
  decidido[id] = d;
  dibujar(id);
  // El cielo se nubla conforme quedan asuntos sin acuerdo
  $('fiStorm').setAttribute('opacity', Object.values(decidido).filter((x) => x === 'no').length * 0.25);
  desfirmar();
  verAsunto(asunto);
  $('fiChoices').querySelector(`[data-d="${d}"]`).focus({ preventScroll: true });
});
temas.forEach((b, i) => b.addEventListener('click', () => verAsunto(i)));
$('fiMore').addEventListener('click', () => {
  const falta = [1, 2, 3].map((n) => (asunto + n) % 4).find((i) => !decidido[ASUNTOS[i].id]);
  if (falta === undefined) go(2); else verAsunto(falta);
});

/* -------------------------------------------------------------------------
   CONTRATO
   ------------------------------------------------------------------------- */

let firmado = false;
function desfirmar() { firmado = false; }

function verContrato() {
  const hay = ASUNTOS.some((a) => decidido[a.id] === 'si');
  $('fiClauses').innerHTML = ASUNTOS.map((a) => `<div class="fi-clause"><i aria-hidden="true">${a.em}</i>${decidido[a.id] === 'si'
    ? `<p class="g"><small>Cedes</small>${a.cede}</p><p class="r"><small>Recibes</small>${a.recibe}</p>`
    : `<p class="n"><strong>${a.tab}:</strong> ${decidido[a.id] ? 'sin acuerdo. Cada quien lo resuelve por su cuenta.' : 'todavía no lo decides.'}</p>`}</div>`).join('');
  document.querySelector('.fi-paper').classList.toggle('is-signed', firmado);
  $('fiSign').disabled = firmado || !hay;
  $('fiSign').textContent = firmado ? 'Firmado' : 'Firmar';
  $('fiDef').innerHTML = !hay
    ? '<h3>Tu contrato está en blanco</h3><p>Sin acuerdos, cada quien conserva toda su libertad, pero nadie recibe protección. Vuelve a la isla y prueba qué pasa si acuerdan algo.</p>'
    : !firmado ? '<h3>Léelo antes de firmar</h3><p>¿Vale la pena lo que cedes por lo que recibes? Si no te convence, vuelve a la isla y cámbialo.</p>'
      : '<h3>Esto es un contrato social</h3><p>Es una teoría filosófica que propone que las personas vivimos en sociedad bajo un <strong>acuerdo implícito</strong> para mantener el orden y la paz. Básicamente, renunciamos a ciertas libertades a cambio de protección y servicios del Estado.</p><p>En la vida real nadie firma un papel como este: por eso se dice que es implícito.</p>';
}
$('fiSign').addEventListener('click', () => { firmado = true; verContrato();
  // En celular la explicación queda abajo: se acerca sin mover la página del Hub
  setTimeout(() => { slides[2].scrollTop = slides[2].scrollHeight; }, 1400);
});

/* -------------------------------------------------------------------------
   LA REUNIÓN: 8 personas firmaron y 12 quedaron fuera
   ------------------------------------------------------------------------- */

// Lugares del círculo, repartidos para que se noten los huecos
const LUGAR = (k) => { const a = (k / 20) * Math.PI * 2; return [340 + 168 * Math.cos(a), 212 + 62 * Math.sin(a)]; };
const GRUPO = { h: [0, 2, 5, 7, 10, 12, 15, 17], m: [1, 3, 6, 8, 11, 13, 16, 18], i: [4, 9, 14, 19] };
const LEJOS = { m: [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [168 + n * 49, 96 + (n % 2) * 8]), i: [[134, 178], [132, 246], [548, 178], [550, 246]] };
const dentro = { m: false, i: false };
let ultimo = null;

const personas = Object.entries(GRUPO).flatMap(([g, ks]) => ks.map((k, n) => ({ g, n, k, en: LUGAR(k) }))).sort((a, b) => a.en[1] - b.en[1]);
$('fiRing').innerHTML = `<svg viewBox="0 0 680 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect y="-400" width="680" height="1200" fill="#1B4C66"/><rect y="-400" width="680" height="452" fill="#F2A07B"/><circle cx="470" cy="50" r="30" fill="#FFE27A"/><rect y="50" width="680" height="30" fill="#1F7F92"/><path d="M380 60 H560 M410 70 H530" stroke="#FFE27A" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <path d="M-20 92 C160 66 520 66 700 92 V800 H-20Z" fill="#E5BE80"/><ellipse cx="340" cy="212" rx="196" ry="80" fill="#F3D79B"/>
  ${Array.from({ length: 20 }, (_, k) => { const [x, y] = LUGAR(k); return `<ellipse cx="${x}" cy="${y}" rx="15" ry="5.500" fill="#B98A4E" opacity=".55"/>`; }).join('')}
  <path d="M296 236 L306 184 H376 L386 236Z" fill="#08303D" opacity=".18"/><path d="M296 230 L306 178 H376 L386 230Z" fill="#FFF4D8"/><path d="M316 190 H366 M314 200 H368 M311 210 H352" stroke="#23313A" stroke-width="3" stroke-linecap="round" opacity=".6"/><path d="M340 222 C346 212 350 226 356 217 C360 213 364 222 370 217" stroke="#1C3FAA" stroke-width="2.500" fill="none" stroke-linecap="round"/>
  ${personas.map((p) => `<g class="fi-guest" data-g="${p.g}" data-n="${p.n}"><g class="fi-body"><g transform="scale(.78)">${cuerpo(p.k + (p.g === 'i' ? 2 : 0), p.g === 'm' || (p.g === 'i' && p.n % 2 === 0))}</g></g></g>`).join('')}</svg>`;
const gente = [...document.querySelectorAll('.fi-guest')];
$('fiInvites').innerHTML = Object.entries(INVITAR).map(([g, x]) => `<button type="button" class="fi-invite" data-g="${g}">${x.b}</button>`).join('');

function verReunion() {
  const total = 8 + (dentro.m ? 8 : 0) + (dentro.i ? 4 : 0);
  gente.forEach((el, i) => {
    const p = personas[i], fuera = p.g !== 'h' && !dentro[p.g];
    const [x, y] = fuera ? LEJOS[p.g][p.n] : p.en;
    el.style.transform = `translate(${x}px, ${y}px)`;
    el.classList.toggle('is-out', fuera);
  });
  document.querySelectorAll('.fi-invite').forEach((b) => {
    const s = dentro[b.dataset.g];
    b.classList.toggle('is-done', s);
    b.textContent = s ? INVITAR[b.dataset.g].ya : INVITAR[b.dataset.g].b;
  });
  const x = INVITAR[ultimo];
  $('fiMeetText').innerHTML = !x
    ? '<h2 class="fi-title">Decidieron 8 de 20 personas</h2><p>Mira los lugares vacíos. Es importante considerar quiénes están incluidos en ese contrato.</p><p>Históricamente, muchas voces han sido excluidas, como las de mujeres y grupos indígenas. ¿Qué cambia si las invitas?</p>'
    : `<h2 class="fi-title">${x.h}: ya son ${total} de 20</h2><p>${x.t}</p><p class="fi-new"><strong>Se agrega al contrato:</strong> ${x.n}</p>${total === 20
      ? '<p>La <strong>perspectiva de género e intercultural</strong> busca que el contrato social sea justo para todas las personas, sin importar su identidad o cultura.</p>' : '<p>Todavía hay lugares vacíos.</p>'}`;
}
$('fiInvites').addEventListener('click', (e) => {
  const b = e.target.closest('.fi-invite');
  if (!b) return;
  ultimo = b.dataset.g; dentro[ultimo] = true;
  verReunion();
});

/* -------------------------------------------------------------------------
   EN ACCIÓN
   ------------------------------------------------------------------------- */

$('fiTabs').innerHTML = EJEMPLOS.map((e) => `<button type="button" class="fi-tab">${e.b}</button>`).join('');
const pestanas = [...document.querySelectorAll('.fi-tab')];
function ejemplo(i) {
  const e = EJEMPLOS[i];
  pestanas.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  $('fiSwap').innerHTML = `<div class="fi-trade"><div class="fi-side"><i aria-hidden="true">${e.a[0]}</i>${e.a[1]}</div>
    <div class="fi-lanes"><div class="fi-lane go">${e.cede}</div><div class="fi-lane back">${e.recibe}</div></div>
    <div class="fi-side"><i aria-hidden="true">${e.z[0]}</i>${e.z[1]}</div></div><p>${e.t}</p>`;
}
pestanas.forEach((b, i) => b.addEventListener('click', () => ejemplo(i)));

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.fi-slide')];
$('fiNav').innerHTML = slides.map((s) => `<button type="button" class="fi-dot">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.fi-dot')];
let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  $('fiNav').scrollLeft = dots[i].offsetLeft - $('fiNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('fiCount').textContent = `${i + 1} / ${slides.length}`;
  $('fiPrev').disabled = i === 0;
  $('fiNext').disabled = i === slides.length - 1;
  if (i === 2) verContrato();
  if (i === 4) ejemplo(0);
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('fiPrev').addEventListener('click', () => go(current - 1));
$('fiNext').addEventListener('click', () => go(current + 1));
$('fiStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

verAsunto(0, false);
verReunion();
go(0);
