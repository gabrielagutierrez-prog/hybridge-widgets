/* =========================================================================
   EL EDIFICIO DE TRES PISOS
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO: de la planta baja hacia arriba
   ------------------------------------------------------------------------- */

const PISOS = [
  { id: 'mun', n: 'PB', b: 'Municipal', s: 'Tu comunidad', c: 'var(--ed-mun)', h: 'Instituciones municipales',
    t: 'Son las más cercanas a la comunidad: por eso están a nivel de calle. ¿A qué oficina quieres entrar?',
    of: [
      { b: 'Ayuntamiento', t: 'El ayuntamiento es un ejemplo claro de institución municipal. Atiende asuntos cotidianos del lugar donde vives.' },
      { b: 'Cultura y deporte', t: 'Aquí suelen organizar actividades culturales y deportivas para fomentar el bienestar comunitario.' },
      { b: 'Alumbrado y parques', t: 'Se encargan de servicios como el alumbrado público y el mantenimiento de parques. ¡Mira la calle: ya hay luz!' },
    ] },
  { id: 'est', n: '1', b: 'Estatal', s: 'Tu estado', c: 'var(--ed-est)', h: 'Instituciones estatales',
    t: 'Cada entidad federativa tiene su propio gobierno, que maneja asuntos locales como la educación y la salud pública.',
    of: [
      { b: 'Gobierno del estado', t: 'Maneja asuntos locales, como la educación y la salud pública, dentro de su entidad federativa.' },
      { b: 'Secretaría de Salud', t: 'Las Secretarías de Salud estatales gestionan los servicios de salud en su región.' },
      { b: 'Programas locales', t: 'Pueden implementar programas que respondan a las necesidades locales, como campañas de vacunación o de prevención de enfermedades.' },
    ] },
  { id: 'fed', n: '2', b: 'Federal', s: 'Todo el país', c: 'var(--ed-fed)', h: 'Instituciones federales',
    t: 'Operan en todo el país. Entre otras tareas, se encargan de crear leyes y garantizar su cumplimiento.',
    of: [
      { b: 'Congreso de la Unión', t: 'Aquí se discuten, se votan y se crean leyes que aplican en todo el país.' },
      { b: 'Suprema Corte', t: 'La Suprema Corte de Justicia ayuda a garantizar que las leyes se cumplan y que respeten la Constitución.' },
      { b: 'SEP', t: 'La Secretaría de Educación Pública (SEP) establece los lineamientos educativos en todo México.' },
    ] },
];

const INTRO = `<h2 class="ed-title">Elige un piso</h2><p>Las instituciones son organizaciones que regulan y mantienen el orden en la sociedad. En México, funcionan a nivel federal, estatal y municipal, cada una con sus propias responsabilidades.</p><p>Los pisos muestran qué tan cerca están de ti, <strong>no quién manda más</strong>.</p>`;

// Dos situaciones donde los tres niveles trabajan juntos.
// falta: qué se dice cuando todavía no participa ese nivel, en orden de importancia
const EQUIPO = {
  School: {
    ini: ['La colonia necesita una escuela', 'Hay un terreno vacío y muchas niñas y niños sin clases. ¿Qué puede aportar cada nivel de gobierno? Actívalos y mira qué cambia.'],
    fed: { v: 'Definir qué se enseña', t: 'La SEP establece los lineamientos educativos; por ejemplo, lo que se aprende en cada grado.' },
    est: { v: 'Abrir la escuela', t: 'El gobierno del estado maneja asuntos locales como la educación: aquí abre la escuela y organiza a sus docentes.' },
    mun: { v: 'Iluminar el camino', t: 'El municipio se encarga del alumbrado público y los parques: aquí ilumina la calle y arregla el parque.' },
    falta: [['est', 'Todavía no hay una escuela donde tomar clases.'], ['fed', 'La escuela ya abrió, pero falta definir qué se va a aprender.'], ['mun', 'Ya hay clases, pero la calle sigue a oscuras y el camino es inseguro.']],
    fin: ['La escuela abre sus puertas', 'Cada nivel de gobierno tiene un papel específico, pero también trabajan juntos en muchas áreas.', 'La educación es una de ellas: los tres aportan algo distinto para que puedas ir a clases.'],
  },
  Storm: {
    ini: ['Llega una tormenta', 'Las calles se inundaron y hay familias esperando ayuda. ¿Qué puede hacer cada nivel de gobierno? Actívalos y mira qué cambia.'],
    fed: { v: 'Enviar recursos', t: 'Las instituciones federales pueden coordinar el envío de recursos.' },
    est: { v: 'Montar el refugio', t: 'El estado trabaja en la logística local: aquí monta un refugio con servicio médico.' },
    mun: { v: 'Abrir el paso', t: 'El municipio trabaja en la logística local: aquí despeja las calles para que llegue la ayuda.' },
    falta: [['fed', 'Todavía faltan recursos para atender a todas las familias.'], ['mun', 'El camión ya viene, pero la calle sigue inundada y no puede pasar.'], ['est', 'Ya hay paso y llegan recursos, pero falta un lugar seguro para las familias.']],
    fin: ['Juntos, la ayuda llega', 'En la gestión de desastres naturales, los tres niveles colaboran para asegurar una respuesta rápida y efectiva.', '<strong>Conocer el rol de cada institución te ayuda a saber a dónde acudir</strong> dependiendo del problema que enfrentes.'],
  },
};

/* -------------------------------------------------------------------------
   DIBUJOS
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const ROPA = ['#FF9E78', '#E2F897', '#C07CFF', '#FFB1D2', '#FFC94D', '#4FD6C2'];
const PIEL = ['#A86B45', '#8A5436', '#C08457', '#6F4229'];
const PELO = ['#241612', '#1C1210', '#3B241A', '#E6DED4'];
const gente = (x, y, s, n, largo, ropa) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="ed-p" style="--d:${-(n * 0.7) % 3}s"><path d="M-13 0 C-14 -22 -12 -34 0 -34 C12 -34 14 -22 13 0Z" fill="${ropa || ROPA[n % 6]}"/><path d="M4 -33 C12 -31 14 -22 13 0 H5Z" fill="#131A38" opacity=".18"/><circle cy="-43" r="10.5" fill="${PIEL[n % 4]}"/><path d="${largo ? 'M-11.5 -33 V-45 A11.5 11.5 0 0 1 11.5 -45 V-33 L8 -35 V-46 H-8 V-35Z' : 'M-11 -43 A11 11 0 0 1 11 -43 C5 -48 -5 -48 -11 -43Z'}" fill="${PELO[(n * 3) % 4]}"/></g></g>`;
const emoji = (x, y, s, e, cl = '', d = 0.3) => `<text class="${cl}" style="--d:${d}s" x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
const mesa = (x, w, h, c) => `<rect x="${x}" y="${104 - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w * 0.72}" y="${104 - h}" width="${w * 0.28}" height="${h}" fill="#131A38" opacity=".16"/><rect x="${x - 3}" y="${100 - h}" width="${w + 6}" height="5" rx="2" fill="#F6E3C5"/>`;

// Cada oficina mide 118 × 104. Las clases on, tilt, hop e ink se activan al entrar
const OFICINAS = {
  mun: [
    `<rect x="12" y="14" width="44" height="28" rx="3" fill="#F6E3C5"/><path d="M20 23 H48 M20 30 H42" stroke="#1C8577" stroke-width="3" stroke-linecap="round"/>${gente(84, 104, 0.95, 2, true)}${mesa(56, 56, 34, '#1C8577')}${gente(26, 104, 1, 4)}<g class="on"><rect x="66" y="50" width="22" height="18" rx="2" fill="#fff"/><path d="M71 59 l4 4 l8 -9" stroke="#1C8577" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    `<path d="M10 104 V22 H34 V104" fill="none" stroke="#F6E3C5" stroke-width="3" opacity=".7"/><path d="M10 40 H34 M10 58 H34 M10 76 H34" stroke="#F6E3C5" stroke-width="2" opacity=".5"/>${gente(52, 104, 0.95, 1, true)}${gente(94, 104, 0.95, 6)}<g class="hop">${emoji(73, 100, 17, '⚽')}</g>${emoji(48, 36, 17, '🎵', 'on', 0.3)}${emoji(74, 26, 17, '🎭', 'on', 0.5)}${emoji(100, 38, 17, '🎨', 'on', 0.7)}`,
    `<rect x="58" y="26" width="46" height="54" rx="4" fill="#F6E3C5"/><rect x="73" y="38" width="16" height="32" rx="8" fill="#24505A"/><g class="lever"><circle cx="81" cy="61" r="7" fill="#FFC94D"/></g><circle class="on" cx="96" cy="34" r="4" fill="#1FB47A"/>${gente(34, 104, 1, 3, false, '#FFC94D')}<path d="M22 57 A12 12 0 0 1 46 57 H49 V60 H19 V57Z" fill="#FF9E78"/>`,
  ],
  est: [
    `<rect x="20" y="12" width="78" height="44" rx="4" fill="#F6E3C5"/><circle cx="42" cy="34" r="14" fill="#E9C9A0"/><circle cx="76" cy="34" r="14" fill="#E9C9A0"/>${emoji(42, 41, 19, '📚', 'on', 0.3)}${emoji(76, 41, 19, '🩺', 'on', 0.55)}${gente(59, 104, 0.95, 8, true)}${mesa(32, 54, 26, '#A5482A')}`,
    `<rect x="70" y="16" width="38" height="28" rx="4" fill="#24334F"/><path class="ink" pathLength="1" d="M74 31 H82 L86 22 L91 39 L95 31 H104" fill="none" stroke="#4FD6C2" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 84 H108 V104 M56 84 V104" stroke="#F6E3C5" stroke-width="5" fill="none"/><rect x="48" y="74" width="62" height="11" rx="4" fill="#fff"/><g transform="translate(66 78) rotate(90) scale(.78)">${gente(0, 0, 1, 7).replace('ed-p', '')}</g>${gente(28, 104, 1, 5, true, '#fff')}<path d="M26 82 h4 v-4 h4 v4 h4 v4 h-4 v4 h-4 v-4 h-4z" fill="#1C8577"/>${emoji(24, 34, 18, '💗', 'on', 0.4)}`,
    `<rect x="10" y="12" width="98" height="20" rx="4" fill="#F6E3C5"/><path d="M20 22 H72" stroke="#A5482A" stroke-width="4" stroke-linecap="round"/><circle cx="92" cy="22" r="5" fill="#D85A35"/>${gente(24, 104, 0.95, 9, true, '#fff')}${gente(58, 104, 0.95, 4)}${gente(82, 104, 0.8, 11, true)}${gente(103, 104, 0.95, 8)}${emoji(40, 72, 17, '💉', 'on', 0.3)}${emoji(60, 52, 15, '🛡️', 'on', 0.6)}${emoji(82, 58, 14, '🛡️', 'on', 0.8)}${emoji(103, 52, 15, '🛡️', 'on', 1)}`,
  ],
  fed: [
    `${[18, 38, 59, 80, 100].map((x, i) => gente(x, 78, 0.6, i + 1, i % 2) + `<rect class="on" style="--d:${0.2 + i * 0.12}s" x="${x + 4}" y="38" width="8" height="11" rx="2" fill="#1FB47A"/>`).join('')}<rect x="6" y="66" width="106" height="12" rx="3" fill="#7A4B33"/>${[28, 90].map((x, i) => gente(x, 104, 0.68, i + 6, i)).join('')}<rect x="14" y="88" width="28" height="16" rx="3" fill="#8E5A3E"/><rect x="76" y="88" width="28" height="16" rx="3" fill="#8E5A3E"/><g class="on" style="--d:.9s"><rect x="45" y="8" width="29" height="34" rx="2" fill="#fff"/><text x="59.5" y="22" font-size="10" font-weight="900" text-anchor="middle" fill="#2B4A7D" font-family="Public Sans, sans-serif">LEY</text><path d="M50 28 H69 M50 34 H64" stroke="#8DB6FF" stroke-width="2.5" stroke-linecap="round"/></g>`,
    `<g fill="#DCE6FA"><rect x="8" y="16" width="12" height="88"/><rect x="98" y="16" width="12" height="88"/><rect x="4" y="12" width="20" height="6"/><rect x="94" y="12" width="20" height="6"/></g>${gente(59, 92, 0.85, 3, true, '#22262F')}<rect x="28" y="80" width="62" height="24" rx="2" fill="#7A4B33"/><path d="M59 14 V44" stroke="#FFC94D" stroke-width="3"/><g class="tilt"><path d="M34 18 H84" stroke="#FFC94D" stroke-width="3.5" stroke-linecap="round"/><path d="M34 18 L27 34 H41Z M84 18 L77 34 H91Z" fill="none" stroke="#FFC94D" stroke-width="1.5"/><path d="M25 34 H43 A9 6 0 0 1 25 34Z M75 34 H93 A9 6 0 0 1 75 34Z" fill="#FFC94D"/></g>`,
    `<rect x="12" y="12" width="66" height="42" rx="3" fill="#1C6B57" stroke="#C99A6B" stroke-width="4"/><path class="ink" pathLength="1" d="M22 24 H62 M22 33 H54 M22 42 H66" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>${gente(30, 104, 1, 10, true)}${mesa(56, 50, 24, '#4A6FAF')}${emoji(66, 76, 16, '📘', 'on', 0.5)}${emoji(82, 74, 16, '📗', 'on', 0.7)}${emoji(98, 76, 16, '📙', 'on', 0.9)}<circle cx="97" cy="28" r="11" fill="#F6E3C5"/><path d="M97 21 V28 L102 31" stroke="#2B4A7D" stroke-width="2" fill="none"/>`,
  ],
};
const PARED = { mun: '#2B9C8D', est: '#C96645', fed: '#4C74BE' };
const TOPE = { fed: 50, est: 160, mun: 270 };   // y de cada piso
const X0 = 186, ANCHO = 118;

const arbolito = (x, s) => `<g transform="translate(${x} 380) scale(${s})"><path d="M-5 0 L-3 -40 H3 L5 0Z" fill="#5F3B26"/><g class="tree"><circle cy="-62" r="27"/><circle cx="-18" cy="-46" r="18"/><circle cx="18" cy="-46" r="18"/></g></g>`;
const farol = (x) => `<path class="glow" d="M${x} 300 L${x - 44} 380 H${x + 44}Z" fill="#FFE9A8" opacity=".3"/><path d="M${x} 380 V300" stroke="#7D88B5" stroke-width="5"/><path d="M${x - 9} 302 H${x + 9} L${x + 5} 288 H${x - 5}Z" fill="#7D88B5"/><circle class="glow" cx="${x}" cy="304" r="8" fill="#FFE27A"/>`;

const ciudad = `<rect x="-1200" y="-1200" width="3200" height="1600" fill="#131A38"/><circle cx="600" cy="40" r="20" fill="#FFF3C4"/><circle cx="608" cy="34" r="17" fill="#131A38"/>
  <g fill="#fff">${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 157) % 1100 - 210}" cy="${(i * 71) % 260 - 120}" r="${0.8 + (i % 3) * 0.5}" opacity=".7"/>`).join('')}</g>
  <g fill="#232C5A">${[[-240, 150], [-150, 210], [-70, 130], [20, 180], [560, 160], [650, 220], [730, 140], [820, 190]].map(([x, h]) => `<rect x="${x}" y="${380 - h}" width="76" height="${h}"/>`).join('')}</g>
  <g fill="#FFE27A" opacity=".45">${[[-60, 270], [-36, 300], [34, 220], [60, 250], [34, 290], [576, 240], [606, 270], [668, 190], [700, 230], [750, 260]].map(([x, y]) => `<rect x="${x}" y="${y}" width="10" height="13"/>`).join('')}</g>
  <rect x="-1200" y="380" width="3200" height="1200" fill="#39406B"/><rect x="-1200" y="380" width="3200" height="7" fill="#7D88B5"/><path d="M-1200 416 H2000" stroke="#E2F897" stroke-width="4" stroke-dasharray="26 20" opacity=".6"/>`;

const edificio = (pre) => `${ciudad}
  <g class="ed-street" id="${pre}Street">${arbolito(92, 1).replace('class="tree"', 'fill="#2C6B53"')}${farol(46)}${farol(584)}${arbolito(640, 1.1).replace('class="tree"', 'fill="#2C6B53"')}<g class="day" fill="#43B07C"><g transform="translate(92 380)"><circle cy="-62" r="27"/><circle cx="-18" cy="-46" r="18"/><circle cx="18" cy="-46" r="18"/></g><g transform="translate(640 380) scale(1.1)"><circle cy="-62" r="27"/><circle cx="-18" cy="-46" r="18"/><circle cx="18" cy="-46" r="18"/></g></g><path d="M596 380 V368 M626 380 V368 M592 366 H630 M592 354 H630" stroke="#C99A6B" stroke-width="5" stroke-linecap="round"/></g>
  <rect x="130" y="38" width="420" height="344" fill="#E9DCC6"/><rect x="122" y="28" width="436" height="14" rx="3" fill="#C9B897"/><path d="M340 28 V-14" stroke="#C9B897" stroke-width="4"/><path d="M342 -14 H376 L367 -5 L376 4 H342Z" fill="#E2F897"/>
  <rect x="140" y="50" width="40" height="330" fill="#1D2447"/><path d="M160 50 V380" stroke="#4A5590" stroke-width="2"/>
  ${PISOS.map((p) => `<text x="160" y="${TOPE[p.id] + 18}" font-size="12" font-weight="900" text-anchor="middle" fill="#fff" opacity=".7" font-family="Public Sans, sans-serif">${p.n}</text>`).join('')}
  <g class="ed-lift" id="${pre}Lift"><rect x="143" y="18" width="34" height="84" rx="3" fill="#F6E3C5"/><rect x="146" y="22" width="28" height="76" fill="#8FA0D8"/>${gente(160, 98, 0.95, 1, true, '#E2F897')}</g>
  ${PISOS.map((p) => p.of.map((o, k) => `<g class="ed-room" id="${pre}-${p.id}-${k}" data-p="${p.id}" data-k="${k}" transform="translate(${X0 + k * ANCHO + (k ? 2 : 0)} ${TOPE[p.id]})"><rect width="${ANCHO - 2}" height="104" fill="${PARED[p.id]}"/><path d="M0 0 H${ANCHO - 2} V8 H0Z" fill="#fff" opacity=".16"/>${OFICINAS[p.id][k]}<rect class="dark" width="${ANCHO - 2}" height="104" fill="#0B1030" opacity=".58"/></g>`).join('')).join('')}`;

/* -------------------------------------------------------------------------
   CÁMARA: mueve el recuadro visible del dibujo
   ------------------------------------------------------------------------- */

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TODO = [96, -20, 488, 416];
$('edScene').insertAdjacentHTML('afterbegin', `<svg viewBox="${TODO.join(' ')}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${edificio('ed')}</svg>`);
$('edCoverArt').innerHTML = `<svg viewBox="96 -210 488 606" preserveAspectRatio="xMidYMax slice">${edificio('cv')}</svg>`;
$('edCoverArt').querySelectorAll('.ed-room').forEach((r) => r.classList.toggle('is-on', (+r.dataset.k + r.dataset.p.length + r.dataset.p.charCodeAt(0)) % 2 === 0));

const lente = $('edScene').firstElementChild;
let vista = [...TODO], viaje = 0;   // viaje: cancela el movimiento anterior
function camara(meta) {
  const id = ++viaje, de = [...vista], t0 = performance.now();
  const poner = (k) => { vista = de.map((a, i) => a + (meta[i] - a) * k); lente.setAttribute('viewBox', vista.join(' ')); };
  if (quieto) return poner(1);
  const paso = (t) => {
    if (id !== viaje) return;
    const k = Math.min(1, Math.max(0, (t - t0) / 1100));
    poner(k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2);
    if (k < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

/* -------------------------------------------------------------------------
   RECORRIDO
   ------------------------------------------------------------------------- */

const botonPiso = (p) => `<button type="button" class="ed-floor" data-p="${p.id}" style="--c:${p.c}" aria-pressed="false"><b aria-hidden="true">${p.n}</b><span>${p.b}<small>${p.s}</small></span></button>`;
$('edFloors').innerHTML = PISOS.map(botonPiso).join('');
let piso = null, oficina = null;

function elevador(id) { $('edLift').style.transform = `translateY(${TOPE[id]}px)`; }

function mostrar() {
  const p = PISOS.find((x) => x.id === piso);
  $('edAll').hidden = !p;
  $('edFloors').querySelectorAll('.ed-floor').forEach((b) => b.setAttribute('aria-pressed', b.dataset.p === piso));
  if (!p) { $('edInfo').innerHTML = INTRO; $('edRooms').innerHTML = ''; return camara(TODO); }
  const o = p.of[oficina];
  $('edInfo').innerHTML = `<h2 class="ed-title" style="color:${p.c}">${o ? o.b : p.h}</h2><p>${o ? o.t : p.t}</p>`;
  if ($('edRooms').dataset.p !== piso || !$('edRooms').children.length) {
    $('edRooms').dataset.p = piso;
    $('edRooms').innerHTML = p.of.map((x, k) => `<button type="button" class="ed-roombtn" data-k="${k}">${x.b}</button>`).join('');
  }
  [...$('edRooms').children].forEach((b, k) => b.setAttribute('aria-pressed', k === oficina));
  elevador(piso);
  if (!o) return camara([132, TOPE[piso] - 14, 416, 134]);
  // En alumbrado la cámara también deja ver la calle
  camara(piso === 'mun' && oficina === 2 ? [410, 256, 262, 140] : [X0 + oficina * ANCHO - 12, TOPE[piso] - 12, 142, 128]);
}

function entrar(id, k) {
  piso = id; oficina = k;
  mostrar();
  if (k === null) return;
  const r = $(`ed-${id}-${k}`);
  // Se apaga y se prende para repetir la animación
  r.classList.remove('is-on'); void r.getBoundingClientRect(); r.classList.add('is-on');
  if (id === 'mun' && k === 2) $('edStreet').classList.add('is-lit');
}
$('edFloors').addEventListener('click', (e) => { const b = e.target.closest('.ed-floor'); if (b) entrar(piso === b.dataset.p && oficina === null ? null : b.dataset.p, null); });
$('edAll').addEventListener('click', () => { entrar(null, null); $('edFloors').firstElementChild.focus({ preventScroll: true }); });
$('edRooms').addEventListener('click', (e) => { const b = e.target.closest('.ed-roombtn'); if (b) entrar(piso, +b.dataset.k); });
$('edScene').addEventListener('click', (e) => { const r = e.target.closest('.ed-room'); if (r) entrar(r.dataset.p, +r.dataset.k); });

/* -------------------------------------------------------------------------
   TRABAJO EN EQUIPO: la escuela y la tormenta
   ------------------------------------------------------------------------- */

// Edificio pequeño: cada piso se enciende cuando ese nivel participa
const mini = `<g><rect x="34" y="52" width="164" height="224" fill="#E9DCC6"/><rect x="28" y="44" width="176" height="11" rx="2" fill="#C9B897"/>${[['fed', 'f', 62, '2'], ['est', 'e', 134, '1'], ['mun', 'm', 206, 'PB']].map(([p, c, y, n]) => `<rect x="44" y="${y}" width="144" height="62" fill="#262D52"/><g class="st-lit ${c}"><rect x="44" y="${y}" width="144" height="62" fill="${PARED[p]}"/>${gente(96, y + 62, 0.85, c === 'f' ? 2 : c === 'e' ? 5 : 3, c !== 'm')}${gente(134, y + 62, 0.85, c === 'f' ? 9 : 8)}</g><text x="60" y="${y + 20}" font-size="15" font-weight="900" text-anchor="middle" fill="#fff" font-family="Public Sans, sans-serif">${n}</text>`).join('')}</g>`;

const casita = (x, c, y = 276) => `<rect x="${x - 34}" y="${y - 56}" width="68" height="56" fill="${c}"/><rect x="${x + 14}" y="${y - 56}" width="20" height="56" fill="#131A38" opacity=".16"/><path d="M${x - 44} ${y - 54} L${x} ${y - 88} L${x + 44} ${y - 54}Z" fill="#7A3B2B"/><rect x="${x - 22}" y="${y - 44}" width="17" height="17" fill="#FFE9A8"/><rect x="${x + 2}" y="${y - 34}" width="16" height="34" fill="#5F3B26"/>`;
$('edStorm').innerHTML = `<svg viewBox="0 0 680 330" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
  <rect y="-700" width="680" height="1100" fill="#26304F"/><g class="st-calm"><rect y="-700" width="680" height="1100" fill="#7CC8E8"/><circle cx="470" cy="62" r="46" fill="#FFF3C4" opacity=".5"/><circle cx="470" cy="62" r="29" fill="#FFE27A"/></g>
  <path d="M0 236 C160 196 300 210 420 214 C540 200 620 206 680 220 V330 H0Z" fill="#2F5A55"/><rect y="272" width="680" height="300" fill="#4B5274"/>
  <g class="st-clear"><g fill="#4A5680"><ellipse cx="300" cy="24" rx="110" ry="28"/><ellipse cx="360" cy="10" rx="70" ry="32"/><ellipse cx="560" cy="34" rx="120" ry="26"/><ellipse cx="520" cy="14" rx="66" ry="32"/></g><path d="M418 48 L402 82 H418 L406 116" fill="none" stroke="#FFE27A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g>
  ${casita(340, '#EDBE77')}${casita(612, '#D9774F')}
  <g class="st-roof">${gente(340, 192, 0.72, 7, true)}${gente(612, 192, 0.72, 4)}${emoji(366, 164, 18, '🆘')}${emoji(638, 164, 18, '🆘')}</g>
  <g class="st-tent"><path d="M424 276 L476 214 L528 276Z" fill="#FF9E78"/><path d="M476 214 L528 276 H498Z" fill="#131A38" opacity=".16"/><path d="M464 276 L476 242 L488 276Z" fill="#7A3B2B"/><circle cx="476" cy="229" r="0" /><path d="M472 196 h8 v7 h7 v8 h-7 v7 h-8 v-7 h-7 v-8 h7z" fill="#fff"/>${gente(536, 280, 0.8, 5, true, '#fff')}</g>
  <g class="st-street">${gente(560, 292, 0.85, 4)}${gente(300, 292, 0.85, 7, true)}${gente(584, 296, 0.65, 8, true)}</g>
  <g class="st-truck"><g transform="translate(372 306)"><rect x="-54" y="-50" width="66" height="42" rx="3" fill="#8DB6FF"/><rect x="-54" y="-50" width="66" height="9" fill="#fff" opacity=".35"/><path d="M14 -40 H32 L44 -24 V-8 H14Z" fill="#4C74BE"/><path d="M20 -35 H30 L37 -24 H20Z" fill="#DCE6FA"/><g fill="#1B2140"><circle cx="-34" cy="-6" r="10"/><circle cx="26" cy="-6" r="10"/></g><g fill="#DCE6FA"><circle cx="-34" cy="-6" r="4"/><circle cx="26" cy="-6" r="4"/></g>${emoji(-21, -18, 20, '📦')}</g></g>
  <g class="st-water"><path d="M-40 262 q17 -9 34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 t34 0 V420 H-40Z" fill="#4C8FB5" opacity=".84"/></g>
  <g class="st-crew">${gente(430, 316, 0.9, 3, false, '#FFC94D')}${gente(464, 318, 0.9, 10, true, '#FFC94D')}<path d="M443 316 L452 278" stroke="#C99A6B" stroke-width="4" stroke-linecap="round"/><path d="M498 318 L506 294 L514 318Z" fill="#FF7C3E"/><path d="M501.500 308 H510.500" stroke="#fff" stroke-width="4"/></g>
  ${mini}
  <g class="st-clear"><g class="ed-rain" stroke="#BFD4FF" stroke-width="2" stroke-linecap="round" opacity=".55"><path d="${Array.from({ length: 90 }, (_, i) => { const x = (i * 83) % 720, y = Math.floor(i / 10) * 60 - 130 + (i * 37) % 60; return `M${x} ${y} l-5 18`; }).join(' ')}"/></g></g></svg>`;

const luz = (x) => `<path class="st-lit m" d="M${x} 196 L${x - 46} 284 H${x + 46}Z" fill="#FFE9A8" fill-opacity=".26"/><path d="M${x} 278 V196" stroke="#8A94BD" stroke-width="5"/><path d="M${x - 9} 198 H${x + 9} L${x + 5} 184 H${x - 5}Z" fill="#8A94BD"/><circle class="st-lit m" cx="${x}" cy="200" r="8" fill="#FFE27A"/>`;
const copa = (x, c) => `<g fill="${c}"><circle cx="${x}" cy="206" r="25"/><circle cx="${x - 17}" cy="222" r="17"/><circle cx="${x + 17}" cy="222" r="17"/></g>`;

$('edSchool').innerHTML = `<svg viewBox="0 -45 680 375" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
  <defs><linearGradient id="edDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262350"/><stop offset="1" stop-color="#8A4F70"/></linearGradient></defs><rect y="-700" width="680" height="700" fill="#262350"/><rect y="-1" width="680" height="300" fill="url(#edDusk)"/><g class="st-calm"><rect y="-700" width="680" height="1100" fill="#7CC8E8"/><circle cx="600" cy="16" r="44" fill="#FFF3C4" opacity=".5"/><circle cx="600" cy="16" r="28" fill="#FFE27A"/></g>
  <path d="M0 230 C160 190 300 206 420 210 C540 196 620 202 680 216 V330 H0Z" fill="#3B6B5A"/><rect y="274" width="680" height="300" fill="#4B5274"/><path d="M0 306 H680" stroke="#E2F897" stroke-width="4" stroke-dasharray="26 20" opacity=".6"/>
  <g class="es-lot"><path d="M392 274 V240 M418 274 V240 M444 274 V240 M470 274 V240 M496 274 V240 M522 274 V240 M548 274 V240 M384 250 H556 M384 264 H556" stroke="#C99A6B" stroke-width="5" stroke-linecap="round"/><path d="M431 276 l-7 -18 M431 276 l5 -21 M509 276 l-6 -17 M509 276 l7 -20" stroke="#8FBF5A" stroke-width="4" stroke-linecap="round"/></g>
  <g class="st-tent"><rect x="392" y="172" width="156" height="102" fill="#FFC94D"/><rect x="510" y="172" width="38" height="102" fill="#131A38" opacity=".14"/><path d="M380 174 L470 124 L560 174Z" fill="#D85A35"/><path d="M470 124 V92" stroke="#5F3B26" stroke-width="4"/><path d="M472 92 H502 L494 100 L502 108 H472Z" fill="#E2F897"/><circle cx="470" cy="154" r="10" fill="#FFF4D8"/><path d="M470 148 V154 L475 157" stroke="#5F3B26" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="452" y="222" width="36" height="52" fill="#5F3B26"/><path d="M470 222 V274" stroke="#C99A6B" stroke-width="2"/><g fill="#BFEFF2"><rect x="404" y="190" width="32" height="26"/><rect x="504" y="190" width="32" height="26"/><rect x="404" y="232" width="32" height="26"/><rect x="504" y="232" width="32" height="26"/></g>${gente(566, 282, 0.85, 2, true, '#C07CFF')}</g>
  ${[340, 622].map((x) => `<path d="M${x - 5} 276 L${x - 3} 226 H${x + 3} L${x + 5} 276Z" fill="#5F3B26"/>${copa(x, '#5E6E52')}<g class="st-lit m">${copa(x, '#43B07C')}</g>`).join('')}${luz(296)}${luz(582)}
  <g class="es-sad st-roof">${gente(350, 298, 0.72, 7, true)}${gente(380, 302, 0.66, 4)}${gente(326, 304, 0.62, 11)}${emoji(362, 244, 20, '💭')}</g>
  <g class="st-street">${gente(436, 300, 0.7, 7, true)}${gente(498, 302, 0.68, 4)}${gente(524, 306, 0.62, 11)}${gente(408, 306, 0.66, 9, true)}</g>
  <g class="es-books"><rect x="594" y="288" width="70" height="7" rx="2" fill="#C99A6B"/><path d="M600 294 V314 M658 294 V314" stroke="#7A4B33" stroke-width="5"/>${emoji(612, 286, 23, '📘')}${emoji(642, 286, 23, '📐')}</g>
  ${mini}</svg>`;

// En celular se encuadra solo la colonia; en pantallas anchas también se ve el edificio
const angosto = matchMedia('(max-width: 480px)');
const encuadre = () => ['edSchool', 'edStorm'].forEach((id) => $(id).firstElementChild.setAttribute('viewBox', angosto.matches ? '272 -188 408 518' : '0 -45 680 375'));
angosto.addEventListener('change', encuadre);
encuadre();

function equipo(n) {
  const E = EQUIPO[n], svg = $('ed' + n).firstElementChild, llamadas = $(`ed${n}Calls`);
  const activos = new Set();
  let reciente = null;
  llamadas.innerHTML = PISOS.map((p) => `<button type="button" class="ed-floor" data-p="${p.id}" style="--c:${p.c}" aria-pressed="false"><b aria-hidden="true">${p.n}</b><span>${p.b}<small>${E[p.id].v}</small></span></button>`).join('');

  function ver() {
    PISOS.forEach((p) => svg.classList.toggle('s-' + p.id, activos.has(p.id)));
    [...llamadas.children].forEach((b) => b.setAttribute('aria-pressed', activos.has(b.dataset.p)));
    const falta = E.falta.find(([id]) => !activos.has(id));
    $(`ed${n}Info`).innerHTML = !activos.size ? `<h2 class="ed-title">${E.ini[0]}</h2><p>${E.ini[1]}</p>`
      : !falta ? `<h2 class="ed-title">${E.fin[0]}</h2><p>${E.fin[1]}</p><p>${E.fin[2]}</p>`
        : `<h2 class="ed-title">${activos.size === 1 ? 'Es un buen comienzo' : 'Ya casi'}</h2><p>${E[reciente].t}</p><p><strong>${falta[1]}</strong></p>`;
  }
  llamadas.addEventListener('click', (ev) => {
    const b = ev.target.closest('.ed-floor');
    if (!b) return;
    const id = b.dataset.p;
    if (activos.delete(id)) reciente = [...activos].pop() || null; else { activos.add(id); reciente = id; }
    ver();
  });
  ver();
}
equipo('School');
equipo('Storm');

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.ed-slide')];
$('edNav').innerHTML = slides.map((s) => `<button type="button" class="ed-dot">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.ed-dot')];
let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  $('edNav').scrollLeft = dots[i].offsetLeft - $('edNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('edCount').textContent = `${i + 1} / ${slides.length}`;
  $('edPrev').disabled = i === 0;
  $('edNext').disabled = i === slides.length - 1;
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('edPrev').addEventListener('click', () => go(current - 1));
$('edNext').addEventListener('click', () => go(current + 1));
$('edStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

elevador('mun');
$('cvLift').style.transform = 'translateY(160px)';
mostrar();
go(0);
