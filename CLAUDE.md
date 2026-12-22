# Widgets interactivos de Hybridge: reglas del proyecto

Este archivo es para ti, Claude. Léelo completo antes de crear o modificar un widget. Contiene las reglas con las que se hacen los widgets de Hybridge, para que todos se vean y funcionen igual.

## Datos del proyecto

Llena esta tabla en la primera configuración. Mientras haya un valor `PENDIENTE`, la configuración no ha terminado.

| Dato | Valor |
|---|---|
| Usuario de GitHub | gabrielagutierrez-prog |
| Nombre del repo | hybridge-widgets |
| URL base | https://gabrielagutierrez-prog.github.io/hybridge-widgets/ |

Repo de referencia, con los widgets originales: https://github.com/marco-hybridge/hybridge-x-widgets (público, solo para consultar).

---

## 1. Con quién trabajas

La persona que te escribe diseña material educativo y casi no sabe de programación.

- Habla en español, con palabras simples. Si usas un término técnico, explícalo en una frase.
- No le pidas que edite código ni que escriba comandos si tú puedes hacerlo. Si de verdad tiene que hacer algo a mano (iniciar sesión, dar clic en GitHub), dale pasos numerados, uno por uno.
- Toma tú las decisiones técnicas. Pregunta solo por contenido o por preferencias que cambien el resultado, y recomienda una opción.
- No le muestres código en las respuestas. Cuéntale qué verá el alumno.
- Al terminar, di qué hiciste, qué probaste, qué falta y la URL final.
- Si algo falló o no lo probaste, dilo tal cual.

---

## 2. Primera configuración (una sola vez)

Hazla cuando te la pidan o cuando la tabla de arriba tenga valores `PENDIENTE`. Explica cada paso en una línea.

1. Revisa si están instalados `git` y `gh` (GitHub CLI). Si falta alguno, explica para qué sirve y pide permiso antes de instalarlo (Windows: `winget install Git.Git` y `winget install GitHub.cli`; Mac: `xcode-select --install` y Homebrew si ya existe, o el instalador de https://cli.github.com). Quizá haya que reiniciar la app.
2. Revisa la sesión con `gh auth status`. Si no hay, la persona la inicia con `gh auth login --web`: ella escribe su contraseña y sus códigos en el navegador. Nunca se los pidas por el chat.
3. Configura el nombre y el correo de git solo para este repo. El repo es público, así que propón el correo privado de GitHub (`ID+USUARIO@users.noreply.github.com`).
4. Propón el nombre `hybridge-widgets`. Explica que el repo debe ser **público**, porque con una cuenta gratuita GitHub Pages solo funciona así, y que cualquiera podrá ver los archivos. Espera un "sí" antes de crearlo.
5. Llena la tabla de datos. Cambia también `USUARIO` y `REPO` en `referencia/plantilla-base/index.html`.
6. Crea la rama `main`, haz el primer commit, crea el repo y sube todo (`gh repo create NOMBRE --public --source . --push`).
7. Activa GitHub Pages desde la rama `main`, carpeta raíz: `gh api -X POST repos/USUARIO/REPO/pages -f "source[branch]=main" -f "source[path]=/"`. Si falla, guíala: Settings → Pages → Source: "Deploy from a branch" → `main` → `/ (root)` → Save.
8. Espera a que la URL base responda (puede tardar unos minutos) y compártela.

---

## 3. Estructura del repo

```
├── CLAUDE.md                  ← estas reglas
├── index.html                 ← portada simple; NO lista los widgets
├── styles/
│   ├── tokens.css             ← colores, tipografía, espacios, sombras
│   ├── base.css               ← reinicio y contenedor .wrap
│   └── components.css         ← botones, etiquetas, encabezados
├── scripts/hybridge-logo.js   ← logo como <hybridge-logo>
├── herramientas/prueba-embed.html  ← simula el recuadro del Hub
├── referencia/
│   ├── plantilla-base/        ← punto de partida de cada widget nuevo
│   └── metodo-cientifico/     ← widget real terminado, para consultar
└── widgets/
    └── nombre-del-widget/
        ├── index.html
        ├── widget.css
        └── script.js
```

- Un widget por carpeta. Nombre en minúsculas, sin acentos ni espacios, con guiones: `ciclo-del-agua`.
- El nombre de la carpeta es parte de la URL. No lo cambies después de publicar: rompería el embed del Hub.
- Los widgets **no se agregan** al `index.html` de la raíz, salvo que la persona lo pida. Solo se llega a ellos con su URL.
- No modifiques `styles/` ni `scripts/` por un solo widget: afectaría a todos. Lo particular va en su `widget.css`.

---

## 4. Reglas de contenido

Estas pesan más que las de diseño.

1. **Fidelidad.** Transcribe todo el contenido del material original, sin omitir nada. Si no cabe, repártelo en más pantallas. No lo recortes ni lo resumas.
2. **Lee la fuente completa** antes de programar. Muchos PDF y PPTX traen texto dentro de imágenes: convierte las páginas en imágenes y míralas. Revisa también las notas del presentador.
3. **Ampliar sí, inventar no.** Puedes agregar ejemplos o datos que aclaren, si son correctos. Dile a la persona qué agregaste. No inventes cifras, citas, fuentes ni estudios. Una gráfica sin datos reales lleva la palabra "ilustrativo" y no muestra valores.
4. **No adelantes la lección.** Si te dan la lección completa, ubica en qué apartado va el widget y usa solo lo visto hasta ahí. No repitas una actividad que la lección ya tiene más adelante. Puedes sembrar curiosidad ("más adelante lo comprobarás").
5. **Errores en la fuente.** Si ves un error de contenido u ortografía, avísalo y propón la corrección. No lo cambies en silencio.
6. **Público.** Nivel medio superior (15 a 18 años). Español de México, de tú, frases cortas, tono cercano sin ser infantil.
7. **Todo en español**, incluidos botones, avisos, `aria-label` y `lang="es"`.
8. **Imágenes.** Prefiere ilustraciones hechas en SVG o CSS y emojis. Si una foto es indispensable, pídesela a la persona. No tomes imágenes de internet sin licencia clara.

---

## 5. El recuadro del Hub (lo más importante del diseño)

El Hub inserta cada widget así (medido en una lección real):

- **Alto fijo: 750 px.** No crece con el contenido.
- **Ancho: el de la columna de la lección.** Nunca pasa de unos 810 px.

| Pantalla del alumno | Ancho del widget |
|---|---|
| Monitor grande (1920) | 808 px |
| Laptop (1440) | **712 px ← diseña para este** |
| Tablet (768) | 649 px |
| Celular (375) | **271 px ← siempre revisa este** |

- El Hub usa modo oscuro. El recuadro permite scripts, formularios, descargas, ventanas emergentes y pantalla completa.

### Estructura obligatoria en widgets de varias pantallas

```
┌───────────────────────────────┐
│ Navegación    (siempre visible)│  flex: none
├───────────────────────────────┤
│ Pantalla activa               │  flex: 1; min-height: 0
│ (si no cabe, scroll interno)  │  overflow-y: auto
├───────────────────────────────┤
│ ← Anterior   2 / 7  Siguiente →│  flex: none
└───────────────────────────────┘
```

- `body { height: 100vh; overflow: hidden; display: flex; flex-direction: column; }`.
- Al cambiar de pantalla, regresa al inicio con `slide.scrollTop = 0`. No uses `window.scrollTo` ni `scrollIntoView`: mueven la página del Hub.
- Meta a 712 px: **cero scroll** en todas las pantallas, también con todo desplegado. Se tolera en un reto o cuestionario final.
- A 271 px se acepta scroll interno vertical, nunca horizontal.
- Dos columnas desde 600 px; abajo de eso, una sola.
- A 480 px o menos: botones solo con flecha, títulos y márgenes más chicos, `min-width: 0` en hijos de flex, `overflow-wrap: anywhere` en títulos largos.
- En escenas SVG con `preserveAspectRatio="xMidYMid slice"`, el celular solo muestra el centro: pon ahí lo importante.
- Un widget de una sola pantalla (memorama, crucigrama, comparador) también debe caber en 750 px de alto.

---

## 6. Diseño visual

- Usa siempre las variables de `styles/tokens.css` (`var(--hb-yellow)`, `var(--space-4)`). Si necesitas un color propio del tema, decláralo una vez en `:root` de `widget.css`.
- Fondo negro `#0D0D0D` (o azul marino `#0C1821`), tarjetas `#141414`, texto blanco, acento amarillo `#E2F897`.
- Secundarios: rosa `#FFB1D2`, menta `#2EE6A0`, aqua `#A9F8FB`, morado `#C07CFF`. Un color por concepto, siempre el mismo en todo el widget.
- Letra Public Sans (ya viene en `base.css`). Si el material original tiene identidad propia, puedes conservar su paleta y su tipografía de títulos.
- Botón principal `hb-btn hb-btn-primary`; secundario `hb-btn hb-btn-ghost`. Una sola acción principal por pantalla.
- Texto de lectura de 1rem (16 px) a 712 px; mínimo 0.82rem en celular.
- Logo: `<hybridge-logo fill="#FFFFFF" width="120px"></hybridge-logo>` en la portada. No lo dibujes ni lo deformes.
- Jerarquía por pantalla: etiqueta pequeña (`hb-overline`), título, idea principal, escena o actividad.

### Interacción y animación

El alumno debe **hacer** algo, no solo leer. Cada widget lleva:

- Una portada que invite a empezar.
- Al menos una animación o simulación que **explique** el concepto, no solo decore.
- Algo que tocar en casi todas las pantallas.
- Retroalimentación inmediata: qué estuvo bien, qué no y por qué.

Ideas según el contenido:

| Contenido | Interacción |
|---|---|
| Proceso o pasos | Recorrido con escena por paso, o línea de tiempo |
| Conceptos y definiciones | Memorama, tarjetas que se descubren, crucigrama |
| Comparación | Pestañas, deslizador antes/después, clasificar |
| Causa y efecto | Simulación con controles |
| Datos | Gráfica que se dibuja sola y responde al tocarla |
| Repaso | Reto con puntaje y explicación |

Reglas de animación:

- Usa animaciones CSS o `element.animate()`. Sin librerías.
- Entradas de 0.4 a 0.7 s. Las explicativas pueden durar más y llevan un botón "↻ Repetir".
- Respeta `prefers-reduced-motion`: el contenido debe entenderse sin animación.
- Si una animación asíncrona sigue corriendo cuando el alumno cambia de pantalla, cancélala con un contador de ejecución (ver `loopRun` en `referencia/metodo-cientifico/script.js`).
- Detén o vacía las escenas que ya no se ven.

### Accesibilidad

- Se usa `<button>` para lo que se toca, no `<div>`.
- Todo funciona con teclado; las flechas cambian de pantalla, menos cuando se escribe en un campo.
- Contraste suficiente. El color nunca es la única pista: agrega texto o un símbolo.
- Dibujos decorativos con `aria-hidden="true"`; mensajes que cambian con `aria-live="polite"`.
- Lo que se arrastra también debe poder hacerse con toques.

---

## 7. Reglas de código

- Solo HTML, CSS y JavaScript. Sin frameworks, sin instalación, sin paso de compilación. El único recurso externo son las fuentes de Google.
- Copia `referencia/plantilla-base/` para empezar. Cambia el prefijo `pl-` por uno de 2 o 3 letras propio del widget (`ca-` para ciclo del agua) en los tres archivos.
- Rutas relativas (`../../styles/tokens.css`), nunca absolutas.
- El contenido repetitivo va en un arreglo al inicio de `script.js`, separado de la lógica.
- Expón una función global `go(i)` para cambiar de pantalla y pon las pantallas como `<main> > <section>`: el probador las usa.
- Comentarios en español, breves, que digan por qué. Secciones separadas con encabezados como en la plantilla.
- `localStorage` puede fallar dentro del recuadro: úsalo siempre dentro de `try/catch`, y que el widget funcione sin él.
- Llena en `index.html`: `title`, `description`, `canonical` y las etiquetas `og:` con la URL real.

### Seguridad y privacidad

- El repo es público: **nunca** subas contraseñas, llaves, datos de alumnos ni documentos internos.
- Las respuestas de un reto quedan visibles en el código. Está bien para practicar, no para calificar. Avísalo si el widget se usará como evaluación.
- No recolectes datos personales ni los envíes a servicios externos. Si hace falta un comprobante, genéralo como archivo que el alumno descarga.

---

## 8. Flujo para cada widget

1. **Lee** el material, la lección si la hay y estas reglas. Revisa `git status`.
2. **Propón** en pocas líneas: pantallas, interacciones y lo que agregarías. Si la persona ya pidió que lo hagas, sigue sin esperar; pregunta solo si hay una duda que cambie el resultado.
3. **Rama nueva** desde `main` actualizado: `widget/nombre-del-widget`.
4. **Construye** a partir de la plantilla.
5. **Prueba** (sección 9) y corrige.
6. **Entrega**: resumen corto, qué agregaste, cómo se comporta en cada ancho y la URL que tendrá.
7. **Espera la aprobación.** No hagas commit, push ni PR hasta que la persona lo pida. Cuando lo pida, haz los tres.
8. **El merge lo hace ella** en GitHub, salvo que te pida hacerlo.
9. Para un cambio posterior, revisa si el PR anterior ya se fusionó. Si ya se fusionó, crea otra rama desde `main` actualizado y otro PR.

Mensajes de commit y PR en español: `Widget: Ciclo del agua` o `Ciclo del agua: corrige el título en celular`, con una lista breve de cambios.

---

## 9. Pruebas obligatorias

Abre el probador con un servidor local; con doble clic no funciona:

- Crea `.claude/launch.json` (ya está ignorado por git) con un servidor estático en la raíz del repo. Usa lo que haya en la computadora: `python -m http.server 8123`, `python3 -m http.server 8123` o `npx --yes serve -l 8123`.
- Abre `http://localhost:8123/herramientas/prueba-embed.html?widget=widgets/nombre-del-widget/`.
- El botón **Medir** recorre las pantallas y reporta el scroll vertical y horizontal de cada una. Mide también con las tarjetas abiertas y después de responder.

Revisa:

- [ ] 712 px: cero scroll (o solo en el reto), sin huecos enormes.
- [ ] 271 px: cero scroll horizontal; nada cortado, encimado ni ilegible.
- [ ] 808 y 649 px: sin sorpresas.
- [ ] Captura de **cada** pantalla a 712 y 271 px, vista por ti.
- [ ] Cada botón, pestaña y actividad probado; también respuestas incorrectas y "Repetir".
- [ ] Salir a media animación y regresar: nada se queda trabado.
- [ ] Sin errores en la consola.
- [ ] Todo el texto de la fuente está presente y sin faltas de ortografía.
- [ ] Al publicar: la URL real abre y se ve igual.

Si el panel del navegador está oculto, las animaciones pueden verse congeladas o a medias en la captura. Espera y toma otra antes de suponer que hay un error.

Al terminar, deja fuera del commit los archivos temporales.

---

## 10. Insertar en el Hub

URL de cada widget: `URL_BASE` + `widgets/nombre-del-widget/` (con la diagonal final).

En la lección se inserta con el menú del editor:

1. Haz clic en una línea vacía que ocupe todo el ancho (no dentro de una columna).
2. Escribe `/pagina` y elige **Página Web**.
3. Pega la URL normal, la que empieza con `https://`, y presiona Enter.
4. Recarga la lección para confirmar que se guardó.

No des el bloque `[hybridge://embed|url=...]` para pegarlo en el editor: queda como texto o como enlace. Ese es el formato interno en que el Hub guarda el widget.

Entrega siempre la URL completa, lista para copiar, y estos pasos. Los cambios publicados después aparecen en la misma URL; si el Hub muestra la versión anterior, hay que esperar unos minutos y recargar sin caché (Ctrl+Shift+R, o Cmd+Shift+R en Mac).

---

## 11. Errores que ya cometimos

| Error | Solución |
|---|---|
| Widget largo con scroll de página: se cortaba en el Hub | Estructura fija de la sección 5 |
| Título largo cortado en celular ("Desintegración") | Menor tamaño a 480 px y `overflow-wrap: anywhere` |
| Portada más ancha que el celular | `min-width: 0` y `width: 100%` en el contenido |
| `hidden` no ocultaba un elemento con `display: flex` | Regla `[hidden] { display: none !important; }` |
| Animación vieja seguía al volver a la pantalla | Contador de ejecución |
| Etiquetas del SVG recortadas a los lados en celular | Lo importante al centro y alto máximo de escena |
| Botón encima de un texto del dibujo | Revisar cada escena a 271 px |
| PDF sin texto seleccionable | Convertir páginas en imágenes y leerlas |
| Widget adelantaba una actividad de la lección | Pedir la lección y respetar el orden |
| El bloque `[hybridge://embed...]` pegado en el Hub quedaba como enlace | Insertar con `/pagina` → **Página Web** y la URL normal |
