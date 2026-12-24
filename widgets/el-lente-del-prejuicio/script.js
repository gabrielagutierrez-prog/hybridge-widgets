/* =========================================================================
   EL LENTE DEL PREJUICIO
   ========================================================================= */

/* -------------------------------------------------------------------------
   CONTENIDO (personas inventadas)
   ------------------------------------------------------------------------- */

const PERSONAS = [
  { n: 'Dani', e: 16, x: 95, c: '#FF9A5C', f: '#FFE3B8', p: 1, h: ['🏆', '📣'], s: ['SIN', 'EXPERIENCIA'], l: '“No puede liderar un proyecto”.', r: 'Organiza el torneo de su escuela y coordina a los equipos.' },
  { n: 'Lupita', e: 72, x: 258, c: '#C07CFF', f: '#E6D6FB', p: 3, largo: true, cana: true, h: ['💻', '🎬'], s: ['NO APRENDE', 'TECNOLOGÍA'], l: '“Ya no puede aprender a usar tecnología”.', r: 'Graba y edita videos de cocina, y enseña a sus vecinas a hacerlo.' },
  { n: 'Renata', e: 18, x: 422, c: '#2FB39F', f: '#CDEFE8', p: 0, largo: true, h: ['🌳', '🗳️'], s: ['MUY JOVEN', 'PARA OPINAR'], l: '“Le falta madurez para opinar”.', r: 'Participa en la junta de su colonia y propuso rescatar el parque.' },
  { n: 'Ernesto', e: 68, x: 585, c: '#5C8DE8', f: '#D4E3FB', p: 2, cana: true, h: ['🔧', '📐'], s: ['YA NO', 'APORTA'], l: '“Ya dio lo que tenía que dar”.', r: 'Dirige un taller y resuelve problemas que nadie más ha podido resolver.' },
];

const CASOS = {
  joven: {
    si: ['El equipo no elige a Dani', '<p>Se considera que la falta de experiencia es igual a falta de competencia. En un entorno escolar, esto podría manifestarse cuando un estudiante joven no es elegido para liderar un equipo de proyecto porque se asume que no tiene la capacidad necesaria.</p>'],
    no: ['Dani lidera el proyecto', '<p>Sin el lente, el equipo mira sus ideas y su trabajo. La experiencia también se construye: para tenerla, alguien debe darte la oportunidad.</p>'],
  },
  mayor: {
    si: ['Ernesto se queda fuera', '<p>Se asume que ya no pueden contribuir de manera significativa. Esto podría verse en el ámbito laboral, donde se prejuzga a una persona mayor como incapaz de adaptarse a nuevas herramientas tecnológicas, lo que perjudica su desarrollo profesional.</p>'],
    no: ['Ernesto aprende y aporta', '<p>Sin el lente, recibe la misma capacitación que el resto. Aprende la herramienta nueva y suma lo que ya sabe del trabajo.</p>'],
  },
};

const SABERES = [
  { b: 'Redes sociales', i: '📱', de: 'j', t: 'La persona joven enseña a usar redes sociales.' },
  { b: 'Gestión de proyectos', i: '📋', de: 'm', t: 'La persona mayor comparte su experiencia en gestión de proyectos.' },
  { b: 'Editar videos', i: '🎬', de: 'j', t: 'La persona joven enseña a editar videos desde el celular.' },
  { b: 'Hablar en público', i: '🎤', de: 'm', t: 'La persona mayor comparte lo que ha aprendido sobre hablar en público.' },
];

/* -------------------------------------------------------------------------
   DIBUJOS
   ------------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);
const LETRA = 'font-family="Public Sans, sans-serif" text-anchor="middle"';
const PIEL = ['#A86B45', '#8A5436', '#C08457', '#6F4229'];
const gente = (x, y, s, o, gris) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="lp-p" style="--d:${-(x % 3)}s"><path d="M-13 0 C-14 -22 -12 -34 0 -34 C12 -34 14 -22 13 0Z" fill="${gris ? '#8E93A3' : o.c}"/><path d="M4 -33 C12 -31 14 -22 13 0 H5Z" fill="#1B1E29" opacity=".18"/><circle cy="-43" r="10.5" fill="${gris ? '#A9ADBA' : PIEL[o.p]}"/><path d="${o.largo ? 'M-11.5 -33 V-45 A11.5 11.5 0 0 1 11.5 -45 V-33 L8 -35 V-46 H-8 V-35Z' : 'M-11 -43 A11 11 0 0 1 11 -43 C5 -48 -5 -48 -11 -43Z'}" fill="${gris ? '#5E6374' : o.cana ? '#F4EFE8' : '#241612'}"/>${o.cana && !gris ? '<g fill="none" stroke="#1B1E29" stroke-width="1.2"><circle cx="-4" cy="-42" r="3"/><circle cx="4" cy="-42" r="3"/><path d="M-1 -42 H1"/></g>' : ''}</g></g>`;
const emoji = (x, y, s, e, extra = '') => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" ${extra}>${e}</text>`;
const sello = (x, y, s, a = 1) => `<g transform="translate(${x} ${y}) rotate(-7) scale(${a})"><rect x="-68" y="-25" width="136" height="50" rx="5" fill="#fff" stroke="#C2362F" stroke-width="4"/><text ${LETRA} font-size="17" font-weight="900" fill="#C2362F"><tspan x="0" y="-3">${s[0]}</tspan><tspan x="0" y="16">${s[1]}</tspan></text></g>`;

const retrato = (o, gris) => `<g><rect x="${o.x - 74}" y="52" width="148" height="206" rx="5" fill="${gris ? '#6D7284' : o.c}"/><rect x="${o.x - 63}" y="63" width="126" height="184" fill="${gris ? '#C9CCD6' : o.f}"/>${gente(o.x, 247, 2.35, o, gris)}${gris ? sello(o.x, 200, o.s) : emoji(o.x - 40, 98, 27, o.h[0]) + emoji(o.x + 40, 98, 27, o.h[1])}<rect x="${o.x - 52}" y="272" width="104" height="30" rx="4" fill="${gris ? '#8E93A3' : '#1B1E29'}"/><text x="${o.x}" y="292" ${LETRA} font-size="15" font-weight="700" fill="#fff">${gris ? o.e + ' años' : o.n + ', ' + o.e}</text></g>`;
const muro = (gris) => `<rect x="-600" y="-900" width="1900" height="1240" fill="${gris ? '#9EA2AF' : '#F1DFC2'}"/><rect x="-600" y="322" width="1900" height="900" fill="${gris ? '#6D7284' : '#B9794B'}"/><rect x="-600" y="318" width="1900" height="9" fill="${gris ? '#555A6B' : '#8E5530'}"/>${PERSONAS.map((o) => retrato(o, gris)).join('')}`;
const galeria = (id) => `${muro(false)}<clipPath id="${id}Clip"><circle id="${id}C" r="88"/></clipPath><g id="${id}Capa"><g clip-path="url(#${id}Clip)">${muro(true)}</g><g id="${id}Aro"><path d="M62 62 L104 104" stroke="#1B1E29" stroke-width="20" stroke-linecap="round"/><path d="M68 68 L102 102" stroke="#5E6374" stroke-width="9" stroke-linecap="round"/><circle r="88" fill="none" stroke="#1B1E29" stroke-width="10"/><path d="M-60 -38 A72 72 0 0 1 -22 -68" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/></g></g>`;

/* -------------------------------------------------------------------------
   GALERÍA
   ------------------------------------------------------------------------- */

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const angosto = matchMedia('(max-width: 480px)');
$('lpGaleria').innerHTML = `<svg viewBox="0 30 680 310" preserveAspectRatio="xMidYMid meet" style="overflow:visible" aria-hidden="true">${galeria('g')}</svg>`;
$('lpCoverArt').innerHTML = `<svg viewBox="0 -500 680 850" preserveAspectRatio="xMidYMax slice">${galeria('c')}</svg>`;
$('cC').setAttribute('transform', 'translate(258 170)'); $('cAro').setAttribute('transform', 'translate(258 170)');

const lienzo = $('lpGaleria').firstElementChild;
let lente = { x: 340, y: 20, ve: true }, mirada = null, viaje = 0, camX = 340;

$('lpGaleriaBtns').innerHTML = PERSONAS.map((o, k) => `<button type="button" class="lp-op" data-k="${k}">${o.n}, ${o.e}</button>`).join('') + '<button type="button" class="lp-op lp-op--fuerte" data-k="x">Quitar el lente</button>';

// En celular la cámara sigue a la persona elegida para que el sello se pueda leer
const encuadre = () => lienzo.setAttribute('viewBox', angosto.matches ? `${camX - 120} 30 240 300` : '0 30 680 310');
angosto.addEventListener('change', encuadre);

function pintaLente() {
  $('gCapa').style.display = lente.ve ? '' : 'none';
  ['gC', 'gAro'].forEach((id) => $(id).setAttribute('transform', `translate(${lente.x} ${lente.y})`));
  encuadre();
}
function textoGaleria() {
  const o = PERSONAS[mirada];
  $('lpGaleriaInfo').innerHTML = !lente.ve
    ? '<h2 class="lp-title">Sin el lente, ves personas</h2><p>La edad no determina la capacidad ni el potencial de una persona. El lente no cambió a nadie: solo cambió lo que alcanzabas a ver.</p>'
    : o ? `<h2 class="lp-title">${o.n}, ${o.e} años</h2><div class="lp-duo"><div><b>El lente dice</b>${o.l}</div><div><b>Lo que sabe hacer</b>${o.r}</div></div>`
      : '<h2 class="lp-title">Mueve el lente sobre un retrato</h2><p>El edadismo es una forma de discriminación basada en la edad. A menudo, pensamos que solo las personas mayores lo enfrentan, pero también puede afectar a las y los jóvenes.</p>';
  [...$('lpGaleriaBtns').children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === 'x' ? !lente.ve : lente.ve && +b.dataset.k === mirada));
}
function mira() {
  const k = PERSONAS.findIndex((o) => Math.abs(o.x - lente.x) < 62 && Math.abs(lente.y - 175) < 120);
  const nueva = k < 0 ? null : k;
  if (nueva !== mirada) { mirada = nueva; textoGaleria(); }
}
function llevar(k) {
  const id = ++viaje, meta = { x: PERSONAS[k].x, y: 178 }, de = { ...lente }, cam = camX, t0 = performance.now();
  if (!lente.ve) { de.x = meta.x; de.y = 20; }
  lente.ve = true; mirada = k; textoGaleria();
  const pon = (q) => { lente.x = de.x + (meta.x - de.x) * q; lente.y = de.y + (meta.y - de.y) * q; camX = cam + (meta.x - cam) * q; pintaLente(); };
  if (quieto) return pon(1);
  const paso = (t) => {
    if (id !== viaje) return;
    const q = Math.min(1, Math.max(0, (t - t0) / 700));
    pon(1 - (1 - q) ** 3);
    if (q < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}
$('lpGaleriaBtns').addEventListener('click', (e) => {
  const b = e.target.closest('.lp-op');
  if (!b) return;
  if (b.dataset.k !== 'x') return llevar(+b.dataset.k);
  viaje++; lente.ve = false; mirada = null; pintaLente(); textoGaleria();
});

// Arrastrar con el dedo o el ratón
let arrastra = false;
function sigue(e) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(lienzo.getScreenCTM().inverse());
  viaje++;
  lente = { x: Math.max(0, Math.min(680, p.x)), y: Math.max(40, Math.min(300, p.y)), ve: true };
  pintaLente(); mira();
}
$('lpGaleria').addEventListener('pointerdown', (e) => {
  arrastra = true;
  try { $('lpGaleria').setPointerCapture(e.pointerId); } catch (err) { /* sin captura también funciona */ }
  if (!lente.ve) { lente.ve = true; mirada = -1; }
  sigue(e);
});
$('lpGaleria').addEventListener('pointermove', (e) => { if (arrastra) sigue(e); });
['pointerup', 'pointercancel'].forEach((n) => $('lpGaleria').addEventListener(n, () => { arrastra = false; }));

/* -------------------------------------------------------------------------
   CÓMO NOS AFECTA
   ------------------------------------------------------------------------- */

const [DANI, LUPITA, RENATA, ERNESTO] = PERSONAS;
const OTRO = { c: '#E8607A', p: 0 }, OTRA = { c: '#F2B632', p: 2, largo: true };
const entra = (d, g) => `<g class="lp-entra" style="--d:${d}s">${g}</g>`;
const cuerda = '<g stroke-linecap="round"><path d="M452 262 V206 M620 262 V206" stroke="#1B1E29" stroke-width="6"/><path d="M452 212 Q536 240 620 212" stroke="#C2362F" stroke-width="6" fill="none"/></g>';
const DIBUJO = {
  joven: (si) => `<rect x="-600" y="-500" width="1900" height="1300" fill="${si ? '#A9ADBA' : '#CDEFE8'}"/><rect x="-600" y="262" width="1900" height="700" fill="${si ? '#7C8194' : '#5FA796'}"/><rect x="210" y="24" width="220" height="86" rx="5" fill="${si ? '#5E6374' : '#1C6B57'}" stroke="#C99A6B" stroke-width="6"/><text x="320" y="75" ${LETRA} font-size="23" font-weight="800" fill="#fff">Proyecto</text><rect x="270" y="226" width="100" height="38" rx="4" fill="#F2B632"/>${emoji(320, 253, 22, '⭐')}
    ${entra(0, gente(150, 268, 1.7, RENATA))}${entra(0.1, gente(222, 268, 1.7, OTRO))}${si ? `<text x="320" y="206" ${LETRA} font-size="54" font-weight="900" fill="#1B1E29">?</text>${gente(536, 262, 1.75, DANI, true)}${cuerda}${sello(536, 140, DANI.s, 0.9)}` : `${entra(0.15, gente(320, 228, 1.75, DANI))}${entra(0.3, gente(420, 268, 1.7, OTRA))}${entra(0.4, gente(495, 268, 1.7, { c: '#C07CFF', p: 1 }))}${entra(0.6, emoji(186, 152, 27, '👏') + emoji(458, 152, 27, '👏'))}`}`,
  mayor: (si) => `<rect x="-600" y="-500" width="1900" height="1300" fill="${si ? '#A9ADBA' : '#D4E3FB'}"/><rect x="-600" y="262" width="1900" height="700" fill="${si ? '#7C8194' : '#6E8FC9'}"/><rect x="198" y="22" width="244" height="104" rx="6" fill="#1B1E29"/><rect x="207" y="31" width="226" height="86" fill="${si ? '#5E6374' : '#3E6FD0'}"/><text x="320" y="82" ${LETRA} font-size="21" font-weight="800" fill="#fff">Capacitación</text>
    ${entra(0, gente(170, 262, 1.7, OTRA))}${entra(0.1, gente(255, 262, 1.7, OTRO))}${si ? `${gente(536, 262, 1.75, ERNESTO, true)}${cuerda}${sello(536, 140, ERNESTO.s, 0.9)}` : `${entra(0.2, gente(350, 262, 1.75, ERNESTO))}${entra(0.3, gente(455, 262, 1.7, RENATA))}${entra(0.6, emoji(392, 164, 28, '💡'))}`}
    <rect x="124" y="236" width="${si ? 190 : 390}" height="11" rx="3" fill="#F6E3C5"/><rect x="138" y="247" width="${si ? 162 : 362}" height="30" fill="#A8683C"/>${(si ? [170, 255] : [170, 255, 350, 455]).map((x) => `<path d="M${x - 21} 236 l5 -25 h32 l5 25z" fill="#1B1E29"/>`).join('')}`,
};
let caso = 'joven', conLente = true;
function verCaso() {
  const [h, t] = CASOS[caso][conLente ? 'si' : 'no'];
  $('lpCaso').innerHTML = `<svg viewBox="100 10 540 280" preserveAspectRatio="xMidYMid meet" style="overflow:visible" aria-hidden="true">${DIBUJO[caso](conLente)}</svg>`;
  $('lpCasoInfo').innerHTML = `<h2 class="lp-title">${h}</h2>${t}<p><strong>${conLente ? 'Ambas situaciones limitan las oportunidades y perpetúan estereotipos negativos.' : 'La edad es la misma. Lo que cambió fue la oportunidad.'}</strong></p>`;
  $('lpSwitch').setAttribute('aria-checked', conLente);
  [...$('lpCasoBtns').children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === caso));
}
$('lpCasoBtns').addEventListener('click', (e) => { const b = e.target.closest('.lp-op'); if (b) { caso = b.dataset.c; conLente = true; verCaso(); } });
$('lpSwitch').addEventListener('click', () => { conLente = !conLente; verCaso(); });

/* -------------------------------------------------------------------------
   PUENTE
   ------------------------------------------------------------------------- */

const hacia = (s) => (s.de === 'j' ? 1 : -1);
const casilla = (k) => (SABERES[k].de === 'j' ? 480 : 130) + (k > 1 ? 74 : 0);
$('lpPuente').innerHTML = `<svg viewBox="70 20 540 300" preserveAspectRatio="xMidYMid meet" style="overflow:visible" aria-hidden="true">
  <rect x="-600" y="-500" width="1900" height="1400" fill="#FFD9B0"/><circle cx="340" cy="150" r="66" fill="#FFF1D6"/><path d="M-600 236 C-100 150 120 214 340 200 C560 186 800 150 1300 236 V900 H-600Z" fill="#F0AE86"/><path d="M-600 292 H1300 V900 H-600Z" fill="#6FB7C9"/><path d="M250 304 h40 M330 316 h46 M390 302 h30" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  <path d="M-600 236 H226 L212 900 H-600Z" fill="#8E5530"/><path d="M454 236 H1300 V900 H468Z" fill="#8E5530"/><path d="M-600 236 H230 V248 H-600Z M450 236 H1300 V248 H450Z" fill="#5FA796"/>
  <path d="M226 240 Q340 252 454 240" fill="none" stroke="#6B3D20" stroke-width="3" stroke-dasharray="7 6"/>
  ${SABERES.map((s, k) => `<g class="lp-tablon" id="pT${k}"><rect x="${228 + k * 56}" y="236" width="54" height="13" rx="3" fill="#C98A52" stroke="#6B3D20" stroke-width="2"/></g>`).join('')}
  ${SABERES.map((s, k) => `<circle cx="${casilla(k)}" cy="82" r="27" fill="#fff" opacity=".55"/><g class="lp-saber" id="pS${k}">${emoji(casilla(k), 93, 31, s.i)}</g>`).join('')}
  <g class="lp-camina" id="pJ">${gente(166, 238, 2, DANI)}</g><g class="lp-camina" id="pM">${gente(514, 238, 2, LUPITA)}</g>
  ${SABERES.map((s, k) => `<g id="pV${k}" style="opacity:0">${emoji(0, 0, 34, s.i)}</g>`).join('')}</svg>`;
$('lpPuenteBtns').innerHTML = SABERES.map((s, k) => `<button type="button" class="lp-op" data-k="${k}" aria-pressed="false"><span aria-hidden="true">${s.i}</span> ${s.b}</button>`).join('');

const dados = new Set();
let ultimo = null;
function verPuente() {
  SABERES.forEach((s, k) => {
    $('pS' + k).classList.toggle('is-on', dados.has(k));
    $('pT' + k).classList.toggle('is-on', k < dados.size);
    $('lpPuenteBtns').children[k].setAttribute('aria-pressed', dados.has(k));
  });
  const fin = dados.size === SABERES.length;
  $('pJ').style.transform = `translateX(${fin ? 128 : 0}px)`;
  $('pM').style.transform = `translateX(${fin ? -128 : 0}px)`;
  const falta = SABERES.length - dados.size;
  $('lpPuenteInfo').innerHTML = !dados.size
    ? '<h2 class="lp-title">Construye un puente</h2><p>Para superar el edadismo, es necesario fomentar una cultura de respeto y aprendizaje continuo. Elige un saber y mira cómo pasa de una persona a otra.</p>'
    : fin ? '<h2 class="lp-title">Se encontraron a la mitad</h2><p>Proponer programas de mentoría donde personas jóvenes y mayores colaboren puede romper barreras y enriquecer el intercambio de conocimientos.</p><p><strong>Ambas personas enseñaron y ambas aprendieron.</strong></p>'
      : `<h2 class="lp-title">${SABERES[ultimo].b}</h2><p>${SABERES[ultimo].t}</p><p><strong>${falta === 1 ? 'Falta una tabla' : `Faltan ${falta} tablas`} para completar el puente.</strong></p>`;
}
$('lpPuenteBtns').addEventListener('click', (e) => {
  const b = e.target.closest('.lp-op');
  if (!b) return;
  const k = +b.dataset.k, s = SABERES[k], v = $('pV' + k);
  v.getAnimations().forEach((a) => a.cancel());
  if (dados.delete(k)) ultimo = [...dados].pop();
  else {
    dados.add(k); ultimo = k;
    const a = hacia(s) > 0 ? 166 : 514, z = casilla(k);
    if (!quieto) v.animate([{ opacity: 1, transform: `translate(${a}px,120px)` }, { opacity: 1, transform: `translate(${(a + z) / 2}px,46px)`, offset: 0.55 }, { opacity: 1, transform: `translate(${z}px,93px)` }], { duration: 1100, easing: 'ease-in-out' });
  }
  verPuente();
});

pintaLente();
textoGaleria();
verCaso();
verPuente();

/* -------------------------------------------------------------------------
   NAVEGACIÓN
   ------------------------------------------------------------------------- */

const slides = [...document.querySelectorAll('.lp-slide')];
$('lpNav').innerHTML = slides.map((s) => `<button type="button" class="lp-dot">${s.dataset.title}</button>`).join('');
const dots = [...document.querySelectorAll('.lp-dot')];
let current = 0;

function go(i) {
  if (i < 0 || i >= slides.length) return;
  const dir = i >= current ? 'enter-next' : 'enter-prev';
  slides.forEach((s) => s.classList.remove('is-active', 'enter-next', 'enter-prev'));
  current = i;
  slides[i].classList.add('is-active', dir);
  slides[i].scrollTop = 0;   // nunca window.scrollTo: movería la página del Hub
  dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  $('lpNav').scrollLeft = dots[i].offsetLeft - $('lpNav').clientWidth / 2 + dots[i].offsetWidth / 2;
  $('lpCount').textContent = `${i + 1} / ${slides.length}`;
  $('lpPrev').disabled = i === 0;
  $('lpNext').disabled = i === slides.length - 1;
}

dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
$('lpPrev').addEventListener('click', () => go(current - 1));
$('lpNext').addEventListener('click', () => go(current + 1));
$('lpStart').addEventListener('click', () => go(1));
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

go(0);
