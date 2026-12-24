/* =========================================================================
   NIVELA LA CANCHA
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO
   ------------------------------------------------------------------------- */

const MEDIDAS = [
  { b: 'Cupos laborales', c: '#FFC94D', t: 'Una empresa reserva lugares para contratar a personas de grupos subrepresentados, como mujeres en tecnología o personas con discapacidad.' },
  { b: 'Reglas electorales', c: '#C07CFF', t: 'Las cuotas de género buscan asegurar que haya una representación equitativa de mujeres en las candidaturas.' },
  { b: 'Becas de apoyo', c: '#4FD6C2', t: 'Apoyan a estudiantes de grupos que han tenido menos oportunidades para llegar a la escuela y quedarse en ella.' },
];

const PARTIDO = {
  0: ['Mismas reglas, cancha dispareja', 'El equipo naranja juega de subida. La inclinación representa las <strong>desigualdades históricas</strong>. Presiona “Jugar” y después coloca un apoyo.'],
  3: ['La cancha está nivelada', 'Las acciones afirmativas son medidas temporales diseñadas para corregir desigualdades históricas y garantizar la igualdad de oportunidades. <strong>No son privilegios, sino herramientas para alcanzar la igualdad de condiciones.</strong>'],
};

const CASOS = {
  empresa: {
    no: ['Un equipo casi idéntico', '<p>Imagina una empresa que solo contrata a personas de una misma carrera. La diversidad de pensamiento y experiencia no existiría, y se perderían oportunidades de innovación y creatividad.</p>'],
    si: ['Inclusión laboral', '<p>Un ejemplo común es cuando una empresa decide implementar cupos para contratar a personas de grupos subrepresentados, como mujeres en tecnología o personas con discapacidad.</p><p>Esto no solo promueve la diversidad, sino que también enriquece el entorno laboral con diferentes perspectivas.</p>'],
  },
  boleta: {
    no: ['Pocas mujeres en las boletas', '<p>Durante mucho tiempo, la mayoría de las candidaturas fueron para hombres. Las mujeres podían votar, pero tenían menos oportunidades de aparecer en la boleta.</p>'],
    si: ['De las cuotas a la paridad', '<p>Las cuotas de género en candidaturas han permitido un aumento en la participación política de las mujeres, promoviendo una representación más equitativa. Hoy la Constitución pide <strong>paridad</strong>.</p><p>Sin embargo, el camino hacia la plena igualdad aún enfrenta desafíos, como la resistencia cultural y la implementación efectiva de estas medidas.</p>'],
  },
};

/* -------------------------------------------------------------------------
   DIBUJOS
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const PIEL = ['#A86B45', '#8A5436', '#C08457', '#6F4229'];
const PELO = ['#241612', '#1C1210', '#3B241A', '#E6DED4'];
const gente = (x, y, s, n, largo, ropa, pelo) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="nc-p" style="--d:${-(n * 0.37) % 1.5}s"><path d="M-13 0 C-14 -22 -12 -34 0 -34 C12 -34 14 -22 13 0Z" fill="${ropa}"/><path d="M4 -33 C12 -31 14 -22 13 0 H5Z" fill="#14213D" opacity=".18"/><circle cy="-43" r="10.5" fill="${PIEL[n % 4]}"/><path d="${largo ? 'M-11.5 -33 V-45 A11.5 11.5 0 0 1 11.5 -45 V-33 L8 -35 V-46 H-8 V-35Z' : 'M-11 -43 A11 11 0 0 1 11 -43 C5 -48 -5 -48 -11 -43Z'}" fill="${pelo || PELO[(n * 3) % 3]}"/></g></g>`;
const silla = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#DCE6FA" stroke-width="4" stroke-linecap="round"><circle cx="-3" cy="-13" r="13"/><path d="M-17 -40 V-18 H14 L18 -2"/></g>`;
const jugador = (x, n, largo, c) => `<path d="M${x - 6} 220 V206 M${x + 6} 220 V206" stroke="#14213D" stroke-width="6" stroke-linecap="round"/>${gente(x, 210, 0.95, n, largo, c)}`;

const TIERRA = [317, 290, 263, 236];   // altura del lado izquierdo en cada etapa
function cancha(pre) {
  const publico = Array.from({ length: 84 }, (_, i) => `<circle cx="${(i % 28) * 25 + 4 + (Math.floor(i / 28) % 2) * 12}" cy="${106 + Math.floor(i / 28) * 21}" r="7" fill="${['#FF9A5C', '#6FA8FF', '#F6E3C5', '#FFC94D', '#fff'][(i * 7) % 5]}" opacity=".75"/>`).join('');
  return `<rect y="-900" width="680" height="1300" fill="#8FD3EE"/><circle cx="560" cy="34" r="26" fill="#FFE27A"/><g fill="#fff" opacity=".85"><ellipse cx="180" cy="42" rx="52" ry="14"/><ellipse cx="208" cy="30" rx="30" ry="15"/><ellipse cx="410" cy="60" rx="40" ry="10"/></g>
  <path d="M-10 92 H690 V240 H-10Z" fill="#3F5C8C"/>${publico}<rect x="-10" y="166" width="700" height="14" fill="#2C4470"/>
  <rect y="178" width="680" height="800" fill="#5BA85A"/><path d="M0 318 H680 V1000 H0Z" fill="#4A8F4C"/>
  <path d="M100 317 L620 236 H680 V319 H100Z" fill="#9A6A3F"/><path d="M100 317 L620 236" stroke="#7A5230" stroke-width="3"/>
  ${[1, 2, 3].map((k) => `<path class="nc-capa" id="${pre}Capa${k}" d="M100 ${TIERRA[k - 1]} L620 236 L100 ${TIERRA[k]}Z" fill="${['#A8764A', '#B98556', '#C99564'][k - 1]}"/>`).join('')}
  ${MEDIDAS.map((m, k) => `<g class="nc-bloque" id="${pre}Bloque${k}"><rect x="112" y="${317 - 27 * (k + 1)}" width="62" height="26" rx="4" fill="${m.c}" stroke="#14213D" stroke-width="2"/><path d="M122 ${304 - 27 * k} H164" stroke="#14213D" stroke-width="3" opacity=".35" stroke-linecap="round"/></g>`).join('')}
  <g class="nc-tabla" id="${pre}Tabla"><rect x="98" y="220" width="524" height="16" rx="4" fill="#2F7A3B"/><rect x="98" y="220" width="524" height="6" rx="3" fill="#8BE07F"/><path d="M360 220 V226" stroke="#fff" stroke-width="6"/>
    <g fill="none" stroke="#fff" stroke-width="4"><path d="M104 220 V164 H132"/><path d="M616 220 V164 H588"/></g><g stroke="#fff" stroke-width="1.2" opacity=".75"><path d="M104 176 L130 164 M104 190 L132 170 M104 204 L132 184 M104 218 L132 198 M112 164 V218 M122 164 V216"/><path d="M616 176 L590 164 M616 190 L588 170 M616 204 L588 184 M616 218 L588 198 M608 164 V218 M598 164 V216"/></g>
    ${jugador(172, 5, false, '#FF9A5C')}${jugador(232, 2, true, '#FF9A5C')}${jugador(548, 4, true, '#6FA8FF')}${jugador(488, 7, false, '#6FA8FF')}
    <g id="${pre}Pelota" style="transform:translate(360px,211px)"><circle r="9" fill="#fff" stroke="#14213D" stroke-width="2"/><path d="M0 -4 L4 -1 L2.500 4 H-2.500 L-4 -1Z" fill="#14213D"/></g></g>`;
}
const lienzo = (id, pre, vb, par) => $(id).insertAdjacentHTML('afterbegin', `<svg viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true">${cancha(pre)}</svg>`);
lienzo('ncGame', 'g', '60 20 600 320', 'xMidYMax meet');
lienzo('ncTime', 't', '60 20 600 320', 'xMidYMax meet');
lienzo('ncCoverArt', 'c', '40 -190 640 560', 'xMidYMax slice');
// Se rellenan los lados cuando el recuadro es más ancho que el dibujo
['ncGame', 'ncTime'].forEach((id) => { $(id).firstElementChild.style.overflow = 'visible'; });

const inclina = (pre, grados) => { $(pre + 'Tabla').style.transform = `rotate(${-grados}deg)`; };

/* -------------------------------------------------------------------------
   PARTIDO
   ------------------------------------------------------------------------- */

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const puestas = new Set();
let ultima = null, jugada = 0;   // jugada: cancela el tiro anterior

$('ncGameBtns').innerHTML = MEDIDAS.map((m, k) => `<button type="button" class="nc-op" data-k="${k}" style="--c:${m.c}" aria-pressed="false">${m.b}</button>`).join('') + '<button type="button" class="nc-op nc-op--fuerte" id="ncJugar">▶ Jugar</button>';

function detener() {
  jugada++;
  $('gPelota').getAnimations().forEach((a) => a.cancel());
  $('ncAviso').hidden = true;
}
function avisa(t) { $('ncAviso').textContent = t; $('ncAviso').hidden = false; }

async function jugar() {
  detener();
  const id = jugada, n = puestas.size, p = (x, g) => ({ transform: `translate(${x}px,211px) rotate(${g}deg)` });
  const tiro = async (cuadros, ms) => { if (!quieto) try { await $('gPelota').animate(cuadros, { duration: ms, fill: 'forwards' }).finished; } catch (e) { /* cancelada */ } return id === jugada; };
  avisa('Tira el equipo naranja…');
  const llega = [330, 410, 500, 600][n];
  const ida = { ...p(250, 0), easing: 'cubic-bezier(0.1, 0.6, 0.4, 1)' };
  if (!await tiro(n === 3 ? [ida, p(600, 900)] : [ida, { ...p(llega, 600), easing: 'cubic-bezier(0.6, 0, 0.9, 0.5)' }, p(250, 0)], n === 3 ? 1300 : 2300)) return;
  avisa(n === 3 ? '¡Gol del equipo naranja!' : n === 2 ? 'Casi llega, pero la pelota se regresó' : 'La pelota se regresó por la pendiente');
  if (!await tiro([p(n === 3 ? 600 : 250, 0), p(n === 3 ? 600 : 250, 0)], 1500)) return;
  avisa('Ahora tira el equipo azul…');
  if (!await tiro([{ ...p(470, 0), easing: 'cubic-bezier(0.2, 0.5, 0.5, 1)' }, p(120, -900)], 1300)) return;
  avisa(n === 3 ? 'Gol del equipo azul. Ahora cuenta el juego, no la cancha' : 'Gol del equipo azul: mismo esfuerzo, distinto resultado');
}

function verPartido() {
  const n = puestas.size;
  // Los apoyos se apilan en el orden en que se colocan
  MEDIDAS.forEach((m, k) => {
    const lugar = [...puestas].indexOf(k), b = $('gBloque' + k);
    b.classList.toggle('is-on', lugar >= 0);
    if (lugar >= 0) b.querySelectorAll('rect, path').forEach((e) => e.setAttribute('transform', `translate(0 ${27 * (k - lugar)})`));
    $('ncGameBtns').children[k].setAttribute('aria-pressed', lugar >= 0);
  });
  inclina('g', 9 - 3 * n);
  const [h, t] = PARTIDO[n] || [MEDIDAS[ultima].b, `${MEDIDAS[ultima].t}</p><p><strong>${n === 1 ? 'La cancha subió un poco. Prueba otro tiro o agrega otro apoyo.' : 'Falta un apoyo para que la cancha quede pareja.'}</strong>`];
  $('ncGameInfo').innerHTML = `<h2 class="nc-title">${h}</h2><p>${t}</p>`;
}
$('ncGameBtns').addEventListener('click', (e) => {
  const b = e.target.closest('.nc-op');
  if (!b) return;
  if (b.id === 'ncJugar') return jugar();
  const k = +b.dataset.k;
  detener();
  if (puestas.delete(k)) ultima = [...puestas].pop(); else { puestas.add(k); ultima = k; }
  verPartido();
});

/* -------------------------------------------------------------------------
   TIEMPO: el terreno se empareja poco a poco debajo de los apoyos
   ------------------------------------------------------------------------- */

let etapa = 0, apoyos = true;
function verTiempo() {
  [1, 2, 3].forEach((k) => $('tCapa' + k).classList.toggle('is-on', k <= etapa));
  MEDIDAS.forEach((m, k) => $('tBloque' + k).classList.toggle('is-on', apoyos));
  inclina('t', apoyos ? 0 : 9 - 3 * etapa);
  $('ncAvanza').disabled = etapa === 3;
  $('ncApoyos').textContent = apoyos ? 'Quitar los apoyos' : 'Poner los apoyos';
  const [h, t] = !apoyos && etapa === 3 ? ['Los apoyos ya no hacen falta', 'El terreno quedó parejo y la cancha se sostiene sola. Por eso las acciones afirmativas son <strong>temporales</strong>: duran mientras exista la desigualdad que buscan corregir.']
    : !apoyos ? ['Se quitaron antes de tiempo', `La desigualdad seguía debajo y la cancha ${etapa ? 'volvió a inclinarse un poco' : 'volvió a inclinarse'}. Vuelve a poner los apoyos y deja avanzar el tiempo.`]
      : etapa === 3 ? ['El terreno ya está parejo', 'Con el tiempo, más personas tuvieron oportunidades y la desigualdad se fue corrigiendo. ¿Qué pasa si ahora quitas los apoyos?']
        : etapa ? ['El terreno está cambiando', 'Mientras los apoyos sostienen la cancha, la desigualdad de abajo se corrige poco a poco. Sigue avanzando o quítalos para ver qué pasa.']
          : ['¿Los apoyos son para siempre?', 'No: son medidas temporales. La cancha está nivelada, pero el terreno de abajo sigue disparejo. Avanza el tiempo o quita los apoyos y observa.'];
  $('ncTimeInfo').innerHTML = `<h2 class="nc-title">${h}</h2><p>${t}</p>`;
}
$('ncAvanza').addEventListener('click', () => { etapa = Math.min(3, etapa + 1); verTiempo(); });
$('ncApoyos').addEventListener('click', () => { apoyos = !apoyos; verTiempo(); });
$('ncRepite').addEventListener('click', () => { etapa = 0; apoyos = true; verTiempo(); });

/* -------------------------------------------------------------------------
   CASOS
   ------------------------------------------------------------------------- */

const foco = (x, y, c, k) => `<g class="nc-foco" style="--d:${0.2 + k * 0.12}s"><circle cx="${x}" cy="${y}" r="14" fill="${c}"/><rect x="${x - 6}" y="${y + 13}" width="12" height="8" rx="2" fill="#DCE6FA"/></g>`;
const oficina = (gentes, focos) => `<rect x="-400" y="-300" width="1500" height="900" fill="#34427A"/><rect x="190" y="26" width="300" height="70" rx="6" fill="#8FD3EE"/><path d="M290 26 V96 M390 26 V96" stroke="#DCE6FA" stroke-width="5"/><rect x="-400" y="250" width="1500" height="400" fill="#232E5C"/>${focos.map((c, k) => foco(170 + k * 85, 112, c, k)).join('')}${gentes}<rect x="118" y="222" width="444" height="14" rx="4" fill="#F6E3C5"/><rect x="134" y="236" width="412" height="30" fill="#C99A6B"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M${153 + k * 85} 222 l4 -22 h28 l4 22z" fill="#14213D"/>`).join('')}`;
const boleta = (mujeres) => `<rect x="-400" y="-300" width="1500" height="900" fill="#4A3A78"/><rect x="150" y="16" width="380" height="256" rx="8" fill="#FBF6EA"/><rect x="150" y="16" width="380" height="34" rx="8" fill="#C07CFF"/><text x="340" y="40" text-anchor="middle" font-family="Public Sans, sans-serif" font-size="18" font-weight="800" fill="#14213D">Candidaturas</text>${[0, 1, 2, 3, 4, 5].map((k) => { const x = 215 + (k % 3) * 125, y = 146 + Math.floor(k / 3) * 104, m = mujeres.includes(k); return `<g class="nc-foco" style="--d:${k * 0.08}s"><rect x="${x - 52}" y="${y - 84}" width="104" height="92" rx="6" fill="${m ? '#EADCFB' : '#D7E4FA'}"/>${gente(x, y + 2, 1.35, k + 1, m, m ? '#C07CFF' : '#5C79B8')}</g>`; }).join('')}<text x="340" y="292" text-anchor="middle" font-family="Public Sans, sans-serif" font-size="14" font-weight="600" fill="#fff">Ejemplo ilustrativo</text>`;
const ESCENAS = {
  empresa: {
    no: oficina([0, 1, 2, 3, 4].map((k) => gente(170 + k * 85, 222, 1.35, 4, false, '#5C79B8')).join(''), ['#FFE27A', '#FFE27A', '#FFE27A', '#FFE27A', '#FFE27A']),
    si: oficina(gente(170, 222, 1.35, 1, true, '#C07CFF') + silla(255, 222, 1.5) + gente(255, 214, 1.3, 2, false, '#FFC94D') + gente(340, 222, 1.35, 3, true, '#4FD6C2') + gente(425, 222, 1.35, 4, false, '#5C79B8') + gente(510, 222, 1.35, 6, true, '#FF8FBE', '#E6DED4'), ['#C07CFF', '#FFC94D', '#4FD6C2', '#6FA8FF', '#FF8FBE']),
  },
  boleta: { no: boleta([4]), si: boleta([0, 2, 4]) },
};
let caso = 'empresa', medida = false;
function verCaso() {
  const v = medida ? 'si' : 'no', [h, t] = CASOS[caso][v];
  $('ncCase').innerHTML = `<svg viewBox="110 0 460 300" preserveAspectRatio="xMidYMid meet" style="overflow:visible" aria-hidden="true">${ESCENAS[caso][v]}</svg>`;
  $('ncCaseInfo').innerHTML = `<h2 class="nc-title">${h}</h2>${t}`;
  $('ncSwitch').setAttribute('aria-checked', medida);
  [...$('ncCaseBtns').children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === caso));
}
$('ncCaseBtns').addEventListener('click', (e) => { const b = e.target.closest('.nc-op'); if (b) { caso = b.dataset.c; medida = false; verCaso(); } });
$('ncSwitch').addEventListener('click', () => { medida = !medida; verCaso(); });

inclina('c', 9);
verPartido();
verTiempo();
verCaso();

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.nc-slide')];
$('ncNav').innerHTML = slides.map((s) => `<button type="button" class="nc-dot">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.nc-dot')];
let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  detener();
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  $('ncNav').scrollLeft = dots[i].offsetLeft - $('ncNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('ncCount').textContent = `${i + 1} / ${slides.length}`;
  $('ncPrev').disabled = i === 0;
  $('ncNext').disabled = i === slides.length - 1;
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('ncPrev').addEventListener('click', () => go(current - 1));
$('ncNext').addEventListener('click', () => go(current + 1));
$('ncStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

go(0);
