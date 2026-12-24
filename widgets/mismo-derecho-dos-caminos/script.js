/* =========================================================================
   MISMO DERECHO, DOS CAMINOS
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO (Sofía y Elena son personajes inventados)
   ------------------------------------------------------------------------- */

// x: punto donde Elena se detiene mientras la barrera siga ahí
const BARRERAS = [
  { b: 'Ruta de transporte', x: 142, k: 'Barrera de distancia', h: 'No hay cómo llegar', t: 'Una persona que vive en una zona rural podría tener dificultades para acceder a atención médica especializada debido a la distancia y la falta de transporte.' },
  { b: 'Consulta gratuita', x: 270, k: 'Barrera económica', h: 'Cuesta demasiado', t: 'La consulta y los estudios cuestan más de lo que su familia puede pagar.' },
  { b: 'Intérprete', x: 382, k: 'Barrera cultural', h: 'Nadie habla su lengua', t: 'Elena habla náhuatl, y en la clínica nadie puede explicarle su tratamiento en su lengua.' },
  { b: 'Rampa', x: 492, k: 'Barrera física', h: 'Solo hay escalones', t: 'Elena usa silla de ruedas y la entrada no tiene una rampa.' },
];

const DERECHOS = [
  { b: 'Educación', x: 24, c: '#F2A33A', i: '🏫', no: ['Depende de dónde vives', 'En algunas comunidades, el acceso a la educación de calidad puede depender del lugar donde vives o de tu nivel socioeconómico. Esto crea desigualdades en las oportunidades de desarrollo personal y profesional.'], si: ['Más recursos para aprender', 'Con escuelas públicas bien equipadas y becas, estudiar deja de depender de la colonia donde naciste.'] },
  { b: 'Empleo', x: 244, c: '#7E8CF0', i: '🏢', silla: true, no: ['Un lugar que no fue pensado para todos', 'En el ámbito laboral, podrías encontrar que una persona con discapacidad enfrenta barreras físicas en el lugar de trabajo, lo que limita su capacidad para desempeñarse adecuadamente.'], si: ['Un espacio accesible', 'Con rampas, elevadores y equipo adaptado, puede hacer su trabajo. El obstáculo estaba en el lugar, no en la persona.'] },
  { b: 'Vivienda', x: 464, c: '#D977C2', i: '🏠', no: ['Le niegan la renta', 'La exclusión también se observa en el acceso a la vivienda. Por ejemplo, a algunas familias les niegan una casa en renta por su origen, aunque puedan pagarla.'], si: ['Las mismas reglas para rentar', 'Cuando los requisitos son claros y se impide la discriminación, más familias pueden tener un lugar seguro donde vivir.'] },
];

/* -------------------------------------------------------------------------
   DIBUJOS
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const PIEL = ['#A86B45', '#8A5436', '#C08457', '#6F4229'];
const gente = (x, y, s, n, largo, ropa) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="dc-p" style="--d:${-(n * 0.7) % 3}s"><path d="M-13 0 C-14 -22 -12 -34 0 -34 C12 -34 14 -22 13 0Z" fill="${ropa}"/><path d="M4 -33 C12 -31 14 -22 13 0 H5Z" fill="#1D2B4F" opacity=".18"/><circle cy="-43" r="10.5" fill="${PIEL[n % 4]}"/><path d="${largo ? 'M-11.5 -33 V-45 A11.5 11.5 0 0 1 11.5 -45 V-33 L8 -35 V-46 H-8 V-35Z' : 'M-11 -43 A11 11 0 0 1 11 -43 C5 -48 -5 -48 -11 -43Z'}" fill="#241612"/></g></g>`;
const enSilla = (x, y, s, n, largo, ropa) => `<g transform="translate(${x} ${y}) scale(${s})">${gente(0, -9, 0.92, n, largo, ropa)}<path d="M-2 -10 H15 L18 -1" fill="none" stroke="#33415F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-17 -34 V-14 H12" fill="none" stroke="#1D2B4F" stroke-width="3.5" stroke-linecap="round"/><circle cx="-4" cy="-10" r="10.5" fill="none" stroke="#1D2B4F" stroke-width="3"/><circle cx="-4" cy="-10" r="2" fill="#1D2B4F"/><circle cx="17" cy="-2.500" r="3" fill="#1D2B4F"/></g>`;
const emoji = (x, y, s, e, cl = '') => `<text class="${cl}" x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
const casa = (x, y, w, h, c) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}"/>${Array.from({ length: Math.floor(h / 28) * 2 }, (_, i) => `<rect x="${x + 9 + (i % 2) * (w / 2 - 3)}" y="${y - h + 10 + Math.floor(i / 2) * 28}" width="${w / 2 - 15}" height="14" fill="#fff" opacity=".6"/>`).join('')}`;
const nopal = (x, y) => `<g fill="#4F9A63"><ellipse cx="${x}" cy="${y - 17}" rx="9" ry="18"/><ellipse cx="${x - 12}" cy="${y - 31}" rx="7" ry="12" transform="rotate(-28 ${x - 12} ${y - 31})"/><ellipse cx="${x + 12}" cy="${y - 33}" rx="7" ry="12" transform="rotate(28 ${x + 12} ${y - 33})"/></g>`;

const trayecto = (pre) => `<rect x="-900" y="-2600" width="2500" height="2790" fill="#BFE6F5"/><rect x="-900" y="170" width="2500" height="26" fill="#6C7A99"/><path d="M-900 183 H1600" stroke="#fff" stroke-width="3" stroke-dasharray="20 14"/>
  ${casa(120, 170, 54, 96, '#8FB8E0')}${casa(184, 170, 62, 122, '#A7A3DC')}${casa(256, 170, 50, 78, '#8FB8E0')}${casa(376, 170, 58, 108, '#A7A3DC')}${casa(446, 170, 50, 84, '#8FB8E0')}
  <path d="M20 170 V118 L58 90 L96 118 V170Z" fill="#F2A33A"/><rect x="48" y="134" width="20" height="36" fill="#7A4B23"/><path d="M326 170 V108" stroke="#33415F" stroke-width="4"/><rect x="311" y="86" width="30" height="26" rx="5" fill="#2E7FD0"/>${emoji(326, 106, 17, '🚌')}
  <rect x="-900" y="196" width="2500" height="1500" fill="#FFE3B0"/><path d="M-900 340 C-300 230 -40 300 60 286 C170 250 250 306 350 284 C450 262 520 300 640 280 C900 250 1300 300 1600 280 V420 H-900Z" fill="#E9BC78"/>
  <rect x="-900" y="380" width="2500" height="1200" fill="#B9794B"/><rect x="-900" y="380" width="2500" height="9" fill="#8E5530"/>
  <path d="M14 380 V330 L48 304 L82 330 V380Z" fill="#D9774F"/><path d="M6 334 L48 300 L90 334" fill="none" stroke="#7A3B2B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="39" y="346" width="18" height="34" fill="#7A4B23"/>${nopal(112, 380)}${nopal(300, 380)}
  <rect x="572" y="28" width="1100" height="362" fill="#fff"/><rect x="572" y="28" width="1100" height="16" fill="#2FA886"/><path d="M572 196 H1600" stroke="#C9D6E6" stroke-width="4"/><path d="M621 58 h14 v14 h14 v14 h-14 v14 h-14 v-14 h-14 v-14 h14z" fill="#2FA886"/><rect x="600" y="112" width="52" height="58" fill="#7FC4DE"/><path d="M626 112 V170" stroke="#fff" stroke-width="3"/><path d="M621 226 h14 v14 h14 v14 h-14 v14 h-14 v-14 h-14 v-14 h14z" fill="#2FA886"/><rect x="600" y="288" width="52" height="62" fill="#7FC4DE"/><path d="M626 288 V350" stroke="#fff" stroke-width="3"/><path d="M572 350 H1600 V389 H572Z" fill="#C9D6E6"/>
  <g id="${pre}B0"><g class="b-no"><path d="M166 379 H242 L230 440 H178Z" fill="#FFE3B0"/><path d="M166 379 L178 440 M242 379 L230 440" stroke="#8E5530" stroke-width="4"/><circle cx="204" cy="326" r="25" fill="#fff" stroke="#D8453B" stroke-width="6"/>${emoji(204, 336, 27, '🚌')}<path d="M187 309 L221 343" stroke="#D8453B" stroke-width="6"/></g><g class="b-si"><rect x="164" y="377" width="82" height="12" fill="#6C7A99"/>${emoji(206, 372, 56, '🚌')}</g></g>
  <g id="${pre}B1"><path d="M318 380 V334" stroke="#33415F" stroke-width="9"/><g class="b-pluma"><rect x="286" y="335" width="78" height="10" rx="5" fill="#D8453B"/><path d="M300 335 h12 v10 h-12z M326 335 h12 v10 h-12z M350 335 h10 v10 h-10z" fill="#fff"/></g><g class="b-no"><circle cx="318" cy="312" r="19" fill="#D8453B"/><text x="318" y="321" font-size="25" font-weight="900" text-anchor="middle" fill="#fff">$</text></g><g class="b-si"><circle cx="318" cy="312" r="19" fill="#2FA886"/><path d="M309 312 l6 7 l12 -14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
  <g id="${pre}B2">${gente(452, 380, 1.15, 0, false, '#7FC4DE')}<g class="b-no"><rect x="412" y="308" width="11" height="72" rx="3" fill="#D8453B"/><rect x="424" y="270" width="58" height="36" rx="12" fill="#fff"/><path d="M446 304 l6 12 l6 -12z" fill="#fff"/><text x="453" y="297" font-size="25" font-weight="900" text-anchor="middle" fill="#D8453B">¿…?</text></g><g class="b-si">${gente(424, 380, 1.15, 2, true, '#C07CFF')}${emoji(438, 306, 32, '💬')}</g></g>
  <g id="${pre}B3"><g class="b-no"><path d="M524 380 V370 H540 V360 H556 V350 H572 V380Z" fill="#D8453B"/><path d="M524 370 H540 V360 H556 V350 H572" fill="none" stroke="#8E211A" stroke-width="3"/></g><g class="b-si"><path d="M500 380 L572 350 V380Z" fill="#2FA886"/><path d="M504 352 L572 322" stroke="#1D2B4F" stroke-width="4" stroke-linecap="round"/><path d="M506 352 V376 M538 338 V364" stroke="#1D2B4F" stroke-width="3"/></g></g>
  <text class="dc-nom" x="14" y="32">Sofía · en la ciudad</text><text class="dc-nom" x="14" y="230">Elena · en una comunidad rural</text>
  <g id="${pre}Sofia" transform="translate(76 0)">${gente(0, 170, 1.35, 2, true, '#2E7FD0')}</g><g id="${pre}Elena" transform="translate(76 0)">${enSilla(0, 380, 1.45, 1, true, '#E8607A')}</g>`;

/* -------------------------------------------------------------------------
   CAMINO
   ------------------------------------------------------------------------- */

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
$('dcCamino').innerHTML = `<svg viewBox="0 6 680 388" preserveAspectRatio="xMidYMid meet" style="overflow:visible" aria-hidden="true">${trayecto('c')}</svg>`;
$('dcCoverArt').innerHTML = `<svg viewBox="0 -560 680 960" preserveAspectRatio="xMaxYMax meet" style="overflow:visible">${trayecto('p')}</svg>`;
$('dcCaminoBtns').innerHTML = BARRERAS.map((b, k) => `<button type="button" class="dc-op" data-k="${k}" aria-pressed="false">${b.b}</button>`).join('') + '<button type="button" class="dc-op dc-op--fuerte" id="dcSalir">▶ Salir</button>';

const INICIO = 76, FIN = 626;
const libres = new Set();
let elena = INICIO, salio = false, viaje = 0;   // viaje: cancela el movimiento anterior

// Elena sube por la rampa al final del trayecto
const ponElena = (x) => { elena = x; $('cElena').setAttribute('transform', `translate(${x} ${-Math.max(0, Math.min(30, (x - 500) * 0.417))})`); };
const ponSofia = (x) => $('cSofia').setAttribute('transform', `translate(${x} 0)`);
const siguiente = () => BARRERAS.findIndex((b, k) => !libres.has(k));

function mueve(pon, de, a, id) {
  return new Promise((listo) => {
    if (quieto || de === a) { pon(a); return listo(id === viaje); }
    const t0 = performance.now(), ms = Math.max(500, Math.abs(a - de) * 5);
    const paso = (t) => {
      if (id !== viaje) return listo(false);
      const q = Math.min(1, Math.max(0, (t - t0) / ms));
      pon(de + (a - de) * (q < 0.5 ? 2 * q * q : 1 - (2 - 2 * q) ** 2 / 2));
      if (q < 1) requestAnimationFrame(paso); else listo(true);
    };
    requestAnimationFrame(paso);
  });
}

function textoCamino(estado) {
  const k = siguiente(), b = BARRERAS[k];
  $('dcCaminoInfo').innerHTML = {
    inicio: '<h2 class="dc-title">Las dos tienen derecho a la salud</h2><p>Aunque en teoría los derechos son universales, en la práctica, muchas personas enfrentan barreras para acceder a ellos. Estas barreras pueden ser económicas, sociales o culturales.</p><p><strong>Presiona “Salir” y acompáñalas a su cita.</strong></p>',
    camino: '<h2 class="dc-title">En camino…</h2><p>Observa hasta dónde llega cada una.</p>',
    alto: b && `<span class="dc-tipo">${b.k}</span><h2 class="dc-title">${b.h}</h2><p>${b.t}</p><p><strong>${k ? 'Elena avanzó, pero encontró otra barrera.' : 'Sofía ya llegó. Elena se quedó aquí.'} Quítala con “${b.b}”.</strong></p>`,
    fin: '<span class="dc-tipo dc-tipo--libre">Camino libre</span><h2 class="dc-title">Ahora sí, las dos llegaron</h2><p>Elena siempre tuvo el mismo derecho que Sofía. No le faltaban ganas ni esfuerzo: le sobraban barreras. Al quitarlas, también se abre el camino para otras personas.</p>',
  }[estado];
}

async function avanza() {
  const id = ++viaje, k = siguiente();
  textoCamino('camino');
  if (await mueve(ponElena, elena, k < 0 ? FIN : BARRERAS[k].x, id)) textoCamino(k < 0 ? 'fin' : 'alto');
}
function verBarreras() {
  BARRERAS.forEach((b, k) => {
    const l = libres.has(k), btn = $('dcCaminoBtns').children[k];
    $('cB' + k).classList.toggle('is-libre', l);
    btn.classList.toggle('is-libre', l);
    btn.setAttribute('aria-pressed', l);
  });
  $('dcSalir').textContent = salio ? '↻ Repetir' : '▶ Salir';
}
async function salir() {
  const id = ++viaje;
  if (salio) libres.clear();   // Repetir empieza de cero
  salio = true;
  ponElena(INICIO); ponSofia(INICIO); verBarreras(); textoCamino('camino');
  const k = siguiente();
  const juntas = await Promise.all([mueve(ponSofia, INICIO, FIN, id), mueve(ponElena, INICIO, k < 0 ? FIN : BARRERAS[k].x, id)]);
  if (juntas.every(Boolean)) textoCamino(k < 0 ? 'fin' : 'alto');
}
$('dcCaminoBtns').addEventListener('click', (e) => {
  const b = e.target.closest('.dc-op');
  if (!b) return;
  if (b.id === 'dcSalir') return salir();
  const k = +b.dataset.k;
  if (!libres.delete(k)) libres.add(k);
  verBarreras();
  if (salio) { ponSofia(FIN); avanza(); }
});

/* -------------------------------------------------------------------------
   OTROS DERECHOS
   ------------------------------------------------------------------------- */

$('dcCalle').innerHTML = `<svg viewBox="0 20 680 300" preserveAspectRatio="xMidYMid meet" style="overflow:visible" aria-hidden="true">
  <rect x="-900" y="-900" width="2500" height="1400" fill="#CDEBE0"/><path d="M-900 232 C-200 170 200 226 340 206 C500 184 900 220 1600 190 V300 H-900Z" fill="#8CCBAE"/><rect x="-900" y="280" width="2500" height="900" fill="#6C7A99"/><path d="M-900 306 H1600" stroke="#fff" stroke-width="4" stroke-dasharray="24 18"/>
  <g class="dc-fiesta" id="dcFiesta"><path d="M0 46 Q170 92 340 46 T680 46" fill="none" stroke="#1D2B4F" stroke-width="2.500"/>${Array.from({ length: 17 }, (_, i) => { const x = 20 + i * 40, y = 46 + (i < 8 ? 23 : -23) * Math.sin(((x % 340) / 340) * Math.PI); return `<path d="M${x - 11} ${y} H${x + 11} V${y + 24} l-5.500 -6 l-5.500 6 l-5.500 -6 l-5.500 6Z" fill="${['#E8607A', '#F2A33A', '#2FA886', '#7E8CF0'][i % 4]}"/>`; }).join('')}</g>
  ${DERECHOS.map((d, k) => `<g class="dc-casa" id="dcCasa${k}" data-k="${k}"><rect x="${d.x}" y="60" width="192" height="224" fill="transparent"/><path class="marca" d="M${d.x + 128} 66 l-13 -18 h26z" fill="#1D2B4F"/><rect x="${d.x + 66}" y="${[128, 84, 142][k]}" width="124" height="${280 - [128, 84, 142][k]}" fill="${d.c}"/><path d="${k === 1 ? `M${d.x + 60} 84 H${d.x + 196} V74 H${d.x + 60}Z` : `M${d.x + 54} ${[130, 0, 144][k]} L${d.x + 128} ${[82, 0, 84][k]} L${d.x + 202} ${[130, 0, 144][k]}Z`}" fill="#1D2B4F" opacity="${k === 1 ? 1 : 0.82}"/>
    ${(k === 1 ? [98, 134, 170] : [166]).map((y) => [80, 146].map((dx) => `<rect class="luz" x="${d.x + dx}" y="${y}" width="30" height="${k === 1 ? 22 : 30}" fill="#5B6580"/>`).join('')).join('')}<rect class="luz" x="${d.x + 110}" y="218" width="36" height="62" fill="#5B6580"/>
    <g class="quien">${d.silla ? enSilla(d.x + 24, 282, 1.35, 3, false, '#2FA886') : gente(d.x + 24, 282, 1.3, k + 1, k === 2, k ? '#E8607A' : '#2E7FD0') + (k === 2 ? gente(d.x + 46, 284, 0.85, 0, false, '#F2A33A') : '')}</g>
    <g class="muro"><rect x="${d.x + 58}" y="210" width="15" height="74" rx="3" fill="#D8453B"/><path d="M${d.x + 58} 228 h15 M${d.x + 58} 247 h15 M${d.x + 58} 266 h15" stroke="#fff" stroke-width="3"/></g></g>`).join('')}</svg>`;
$('dcCalleBtns').innerHTML = DERECHOS.map((d, k) => `<button type="button" class="dc-op" data-k="${k}">${d.b}</button>`).join('');

const abiertos = new Set();
let derecho = 0;
function verCalle() {
  const d = DERECHOS[derecho], l = abiertos.has(derecho), todos = abiertos.size === DERECHOS.length;
  DERECHOS.forEach((x, k) => {
    const g = $('dcCasa' + k), b = $('dcCalleBtns').children[k], a = abiertos.has(k);
    g.classList.toggle('is-libre', a); g.classList.toggle('is-vista', k === derecho);
    g.querySelectorAll('.luz').forEach((w) => w.setAttribute('fill', a ? '#FFE99A' : '#5B6580'));
    b.classList.toggle('is-libre', a); b.setAttribute('aria-pressed', k === derecho);
  });
  $('dcFiesta').classList.toggle('is-on', todos);
  const [h, t] = l ? d.si : d.no;
  $('dcCalleInfo').innerHTML = `<h2 class="dc-title">${h}</h2><p>${t}</p>${todos ? '<p><strong>La exclusión social no solo afecta al individuo, sino que limita el desarrollo de toda la comunidad. Al quitar barreras, ganan todas las personas.</strong></p>' : ''}`;
  $('dcQuita').textContent = l ? '↻ Volver a poner la barrera' : 'Quitar la barrera';
}
$('dcCalleBtns').addEventListener('click', (e) => { const b = e.target.closest('.dc-op'); if (b) { derecho = +b.dataset.k; verCalle(); } });
$('dcCalle').addEventListener('click', (e) => { const g = e.target.closest('.dc-casa'); if (g) { derecho = +g.dataset.k; verCalle(); } });
$('dcQuita').addEventListener('click', () => { if (!abiertos.delete(derecho)) abiertos.add(derecho); verCalle(); });

verBarreras();
textoCamino('inicio');
verCalle();

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.dc-slide')];
$('dcNav').innerHTML = slides.map((s) => `<button type="button" class="dc-dot">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.dc-dot')];
let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  $('dcNav').scrollLeft = dots[i].offsetLeft - $('dcNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('dcCount').textContent = `${i + 1} / ${slides.length}`;
  $('dcPrev').disabled = i === 0;
  $('dcNext').disabled = i === slides.length - 1;
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('dcPrev').addEventListener('click', () => go(current - 1));
$('dcNext').addEventListener('click', () => go(current + 1));
$('dcStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

go(0);
