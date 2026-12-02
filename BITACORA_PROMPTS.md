# Bitácora de Prompts y Cambios Técnicos — Proyecto ConexIN

> **Cita oficial:** *"Evaluar no es etiquetar, es comprender para apoyar."*  
> **Alianza:** Universidad Santo Tomás Sede Iquique · Fundación Collahuasi & Centro Pampa

---

## 1. Resumen de Prompts Aplicados

1. **Auditoría y unificación de `ProyectoFeri/` con la raíz:**
   - Se compararon `ProyectoFeri/index.html`, `ProyectoFeri/script.js`, `ProyectoFeri/styles.css` y `ProyectoFeri/api-conexin.php` contra `index.html` de la raíz y la carpeta `img/`.
   - Se mantuvo `index.html` en la raíz junto con `img/` como sitio principal, integrando la lógica útil de `ProyectoFeri/` (Mini-Demo interactivo sin cronómetro y Consultor Rápido con IA) en el archivo unificado `script.js`.
   - Se eliminó la carpeta duplicada `ProyectoFeri/` (incluyendo `api-conexin.php` y los assets duplicados) para dejar una estructura limpia orientada a despliegue en Vercel.

2. **Adaptación del backend PHP a Vercel Serverless (`/api/conexin.js`):**
   - Dado que Vercel no ejecuta PHP nativo, se migró la lógica de `ProyectoFeri/api-conexin.php` a una función serverless Node.js en `api/conexin.js` (expuesta en `/api/conexin`).
   - Se reemplazó la clave API embebida por la variable de entorno `process.env.GEMINI_API_KEY` (y modelo configurable vía `process.env.GEMINI_MODEL`, por defecto `gemini-2.5-flash`).
   - Se implementó escape seguro de HTML y respaldo automático (`responderLocal` en el servidor + `responderConBaseProyecto` en el cliente `script.js`) para responder siempre con la información oficial del proyecto si no hay clave configurada o falla la red.

3. **Incorporación de portada `img/portada-conexin.jpg` en Hero (`#inicio`):**
   - Se integró `img/portada-conexin.jpg` en la tarjeta principal de `#inicio`, reemplazando la referencia inexistente a `img/nino-vr.png`.
   - Se mantuvieron los estilos de accesibilidad y ampliación modal (`abrirImagenModal`).

4. **Actualización de especificaciones técnicas, cita, alianza y equipo oficial (`#equipo`):**
   - Se actualizaron las especificaciones técnicas en Hero, Enfoque, Batería EvalúVR, Consultor IA y Footer: **Godot 4.7 (C# & .NET 8)**, **entorno virtual en 360°**, **interacción sin controles (Hand Tracking)** en **Meta Quest 3** y **sesiones de 15 a 20 minutos**.
   - Se incorporó la cita oficial *"Evaluar no es etiquetar, es comprender para apoyar."* y la alianza con **Fundación Collahuasi & Centro Pampa**.
   - Se reemplazó por completo la sección `#equipo` con la nómina oficial y roles exactos (Dirección del Proyecto, Líderes de Psicopedagogía, Grupo Alfa, Equipo Delta y Docentes Asesores).

---

## 2. Cambios Realizados en CSS y HTML

### CSS (`index.html` `<style>`)
- **Integración armónica de portada (`.hero-portada-frame` y `.hero-portada-img`):**
  - Marco en tono crema calmo (`--calm-base: #FBF9F5`) dentro de la tarjeta bosque oscuro (`--forest-950: #0B2017`) con borde sutil verde salvia (`rgba(169, 222, 189, 0.35)`), bordes redondeados (`1rem` / `0.75rem`) y sombra suave.
  - Uso de `width: 100%; height: auto; object-fit: contain;` para garantizar encuadre completo de `img/portada-conexin.jpg` sin recortes en escritorio y móviles.
- **Accesibilidad sensorial mejorada:**
  - Se extendió `:focus-visible` a `input` y `select` además de `a` y `button`.
  - Se mejoraron las reglas de `body.high-contrast` (inspiradas en `ProyectoFeri/styles.css`) aplicando fondo sólido `#000000` en bloques estructurales y modal (`#modal-imagen`) para evitar superposiciones visuales al hacer scroll.
  - Se conservaron `prefers-reduced-motion`, `.no-motion`, `.clear-reading` (`Atkinson Hyperlegible`) y la escala tipográfica dinámica (`--font-scale`).

### HTML (`index.html`) y JavaScript (`script.js`)
- **Hero (`#inicio`):** Inclusión de `img/portada-conexin.jpg` con `onclick="abrirImagenModal(...)"`, cita oficial destacada, tarjetas de especificaciones técnicas (Godot 4.7, Hand Tracking sin controles, sesiones de 15–20 min) y mención a la alianza Fundación Collahuasi & Centro Pampa.
- **Mini-Demo (`#demo-bosque`):** Integrado desde `ProyectoFeri/` usando `img/vr-atencion.png` e `img/vr-lectoescritura.png`, sin cronómetro y con retroalimentación amable.
- **Consultor Rápido ConexIN (`#asistente-ia`):** Conectado mediante `fetch('/api/conexin', { method: 'POST', ... })` con botones rápidos actualizados y respaldo local automático.
- **Equipo (`#equipo`):** Reemplazo íntegro con Dirección del Proyecto (Gabriela Figueroa Osorio), Líderes de Psicopedagogía (Camila López Martínez, Yajaira Pedreros Quispe, Noemí Abarca Gaete), Grupo Alfa con sus 7 integrantes y roles exactos, Equipo Delta (Daniela Montecinos) y los 6 Docentes Asesores.

---

## 3. Adaptación para Despliegue en Vercel

| Elemento anterior (`ProyectoFeri/`) | Adaptación para Vercel (Raíz) | Comportamiento |
| --- | --- | --- |
| `ProyectoFeri/api-conexin.php` | `api/conexin.js` (`POST /api/conexin`) | Función serverless Node.js (`module.exports = async function handler(req, res)`) usando `fetch` nativo. |
| API key hardcodeada en PHP | `process.env.GEMINI_API_KEY` | Si la variable existe en Vercel, consulta Gemini; si no existe o falla, responde con `responderLocal(pregunta)`. |
| `ProyectoFeri/index.html` + `ProyectoFeri/script.js` | `index.html` + `script.js` en raíz | Sitio estático principal servido desde raíz junto a `img/`. |
| `ProyectoFeri/` (duplicados) | Eliminado | Repositorio unificado sin archivos PHP ni copias redundantes. |

### Variables de entorno opcionales en Vercel
- `GEMINI_API_KEY`: clave de Google AI Studio / Gemini API (opcional; sin ella funciona el respaldo local automático).
- `GEMINI_MODEL`: modelo a utilizar (opcional; por defecto `gemini-2.5-flash`).

---

## 4. Rediseño Visual, Fondo Inmersivo y Componentes Interactivos

### Prompt aplicado
- Eliminación de la apariencia repetitiva de tarjetas blancas estáticas reemplazándolas por bloques editoriales y componentes interactivos dinámicos.
- Incorporación del fondo inmersivo del bosque low-poly (`img/fondo-bosque.avif`) con efecto parallax suave y velos translúcidos de alto contraste.
- Preservación íntegra de textos oficiales, nómina de integrantes, modal de imágenes (`abrirImagenModal`) y controles de accesibilidad sensorial.

### Cambios en CSS (`index.html`)
- **Fondo Parallax Inmersivo (`.bosque-parallax-bg`):** Aplica `img/fondo-bosque.avif` con `background-attachment: fixed` (`bg-fixed bg-cover bg-center`) en las secciones principales (`#inicio`, `#proyecto`, `#territorio`, `#demo-bosque`, `#bateria`, `#prototipo-real`, `#asistente-ia`, `#equipo`). En `prefers-reduced-motion: reduce` y `body.no-motion` cambia automáticamente a `background-attachment: scroll`.
- **Velos translúcidos WCAG AA/AAA (`.velo-calido` y `.velo-bosque`):** Alternancia de velo cálido (`rgba(251, 249, 245, 0.88)` / `bg-calm-base/[0.88]`) y velo verde bosque (`rgba(11, 32, 23, 0.85)` / `bg-forest-950/[0.85]`) con `backdrop-filter: blur(10px)` para mantener legibilidad sobre la ilustración del bosque.
- **Soporte de Modo Alto Contraste (`body.high-contrast`):** Oculta la imagen de fondo (`background-image: none !important`), elimina el `backdrop-filter` de los velos y fuerza fondo negro puro (`#000000`) con texto blanco y bordes/controles amarillos (`#FFFF00`).

### Cambios en HTML y JavaScript (`index.html` y `script.js`)
- **Hero y Propósito Territorial (`#inicio`, `#proyecto`):** Se reemplazaron las cuadrículas de tarjetas pequeñas por una franja editorial horizontal de especificaciones técnicas en `#inicio` y un bloque editorial asimétrico en `#proyecto` junto a la comparativa interactiva.
- **Selector Territorial Interactivo — Ruta de Tarapacá (`#territorio`):** Se sustituyeron las 4 tarjetas fijas de comunas por una barra de estaciones interactiva (`COMUNAS_TARAPACA`, `selectComuna`, `renderComunaPanel`) para **Alto Hospicio, Pozo Almonte, Pica y Tamarugal, y Huara**, desplegando en `#panel-ruta-tarapaca` su institución socia, contexto rural, foco territorial y cobertura oficial (`10 participantes`, `2 profesionales`, `1 cargo directivo`).
- **Stepper / Línea de Tiempo Interactiva (`#territorio`):** Se transformaron las 6 cajas estáticas de etapas en un Stepper interactivo paso a paso (`ETAPAS_MODELO`, `selectEtapa`, `stepEtapa`, `renderStepperEtapas`) con selección directa del `1` al `6` y botones `← Anterior` / `Siguiente →` en `#panel-etapa-actual`.
- **Mini-Demo VR de 3 Áreas (`#demo-bosque`):** Se elevó su protagonismo visual y funcional permitiendo probar ejercicios rápidos interactivos con retroalimentación inmediata en pantalla para las 3 áreas de la batería:
  1. **Cognitiva:** Atención e Inhibición (`🦊 Zorro` y `🐿️ Ardilla` vs. distractores, con `img/vr-atencion.png`).
  2. **Lectoescritura:** Segmentación silábica de *"mariposa"* en piedras del río (`img/vr-lectoescritura.png`).
  3. **Lógico-Matemático:** Orden numérico ascendente en el rango `0 al 15` (`3 → 6 → 9 → 12`, `clicNumeroDemo`, con `img/vr-matematico.png`).

---

## 5. Ajuste de Contraste en Pestañas y Nitidez del Fondo

- **Pestañas de comparativa (`#proyecto`):** En [index.html](index.html) y en `showComparison` de [script.js](script.js), se actualizaron los botones inactivos a `bg-white/10 hover:bg-white/20 text-forest-100 hover:text-white` (y pestaña activa `bg-ambercalm-400 text-forest-950`) para asegurar contraste inmediato sin interacción previa.
- **Nitidez sobre `img/fondo-bosque.avif`:** Se redujo la opacidad de `.velo-bosque` a `0.65` (`bg-forest-950/[0.65]` sin `backdrop-blur`) y de `.velo-calido` a `0.72` (`bg-calm-base/[0.72]` con `backdrop-blur-[2px]`), destacando el paisaje low-poly sin afectar la legibilidad ni el modo **Alto Contraste**.

---

## 6. Atenuación y Desenfoque Progresivo en Scroll (UX Neuroinclusiva)

- **Capa fija independiente en [index.html](index.html):** Se añadió `#fondo-bosque-capa` (`fixed inset-0 -z-10 pointer-events-none bg-cover bg-center` con `img/fondo-bosque.avif`) y `#fondo-bosque-overlay` (`fixed inset-0 -z-10 pointer-events-none`), retirando el fondo duplicado de las secciones claras para que la transición sea continua en toda la página. En `#inicio`, el bloque editorial de texto cuenta con un respaldo translúcido (`bg-calm-base/75`) para asegurar lectura nítida sobre los árboles.
- **Control por scroll optimizado con `requestAnimationFrame` en [script.js](script.js):** `actualizarFondoScroll()` y `onScrollFondo()` interpolan el progreso de `window.scrollY` entre `0px` y `900px`:
  - En `scrollY = 0`: velo cálido `#FBF9F5` en opacidad `0.40` y `blur(0px)` para mostrar el bosque low-poly nítido en la portada.
  - Al avanzar hasta `900px`: la opacidad aumenta progresivamente a `0.94` y el desenfoque a `blur(10px)`, creando una superficie descansada para la lectura profunda de EvalúVR y el equipo.
- **Respeto a los controles sensoriales:**
  - Con **Pausar Movimiento** (`body.no-motion`) o `prefers-reduced-motion: reduce`, se desactivan las transiciones y el fondo queda fijo en su estado calmo/tenue (`0.94` y `blur(10px)`).
  - Con **Alto Contraste** (`body.high-contrast`), tanto `#fondo-bosque-capa` como `#fondo-bosque-overlay` se ocultan por completo (`display: none !important`) manteniendo fondo negro puro con texto blanco/amarillo.

---

## 7. Pulido Final de UI, Alineación y Limpieza Vectorial

- **Insignia superior del Hero (`#inicio`):** Se reemplazó el emoji `🏆` por un punto indicador sólido (`w-2 h-2 rounded-full bg-ambercalm-500 shrink-0`) dentro de un contenedor en línea horizontal (`inline-flex items-center gap-2.5`).
- **Píldora institucional del Header (`<header>`):** Se añadió `whitespace-nowrap shrink-0` y se simplificó la etiqueta a `Santo Tomás · Sede Iquique` para evitar saltos de línea y liberar espacio en la barra de navegación.
- **Banner de Dirección del Proyecto (`#equipo`):** Se ajustó el layout de la tarjeta oscura de Gabriela Figueroa Osorio (`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`) y su insignia derecha (`px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-left sm:text-right shrink-0`).
- **Íconos SVG minimalistas en `#equipo`:** Se sustituyeron todos los emojis (`🌟`, `🧩`, `🌐`, `💻`, `🎓`) por íconos vectoriales SVG limpios (`stroke-width="2"`) en armonía con `text-forest-900` y `text-ambercalm-600`.

---

## 8. Espaciado del Header y Ergonomía del Mini-Demo

- **Navegación en una sola línea (`<header>`):** Se aplicó `whitespace-nowrap` a los enlaces de `<nav>`, se amplió el espaciado horizontal (`gap-6 xl:gap-8`) y se simplificaron las etiquetas a *Propósito*, *Territorio*, *Batería VR*, *Mini-Demo*, *Láminas*, *Consultor IA* y *Equipo*. El subtítulo bajo `ConexIN` pasó a `whitespace-nowrap text-[11px]` para evitar saltos de línea.
- **Reubicación de `Reiniciar reto` en `#demo-bosque`:** Se eliminó el botón de la cabecera oscura externa y se integró mediante `renderDemoFeedbackBar()` en [script.js](script.js) dentro de la tarjeta blanca interactiva de cada ejercicio, alineado a la derecha junto al mensaje de retroalimentación.

---

## 9. Rediseño Fichero Apilado, Imágenes Reales y Responsividad Móvil (`feature/rediseno-fichero-responsive`)

### Rama de trabajo
- `feature/rediseno-fichero-responsive`

### Cambios principales
- **Imágenes reales en la comparativa (`#proyecto`):** Se reemplazaron los emojis de las pestañas superiores y del panel derecho de `#panel-comparativa` en [index.html](index.html) y `ENFOQUES` / `showComparison()` de [script.js](script.js) por:
  - `img/mapa-tarapaca.jpg` (*Impacto Territorial Rural* — Mapa de Tarapacá).
  - `img/logo-godot.jpg` (*Ventaja del Bosque Virtual 360°* — Motor Godot 4.7).
  - `img/escuela-rural.jpg` (*Limitaciones del Modelo Clásico* — Contexto real en terreno).
  - Todas con bordes redondeados y ampliación interactiva mediante `abrirImagenModal()`.
- **Diseño estilo "Fichero / Carpeta Apilada" (`.fichero-stack`, `.fichero-tabs`, `.fichero-tab`, `.fichero-panel`):** Se aplicó en las secciones de **Comparativa (`#proyecto`)**, **Ruta de Tarapacá (`#territorio`)** y **6 Etapas del Modelo Territorial (`#territorio`)** con pestañas escalonadas `rounded-t-2xl`, sombras de profundidad multicapa (`shadow-md` + láminas traseras apiladas), desplazamiento `-mt-3` en móvil / escalonado en escritorio y elevación visual al frente de la carpeta activa.
- **Eliminación de "Alto Contraste":** Se eliminó el botón `Alto Contraste` de `<aside>`, toda la lógica `toggleContrast()` de [script.js](script.js) y los estilos `body.high-contrast` de [index.html](index.html), conservando únicamente **Pausar Movimiento**, **Lectura Clara** y **A- / A+**.
- **Ampliación de escala tipográfica (`A-` / `A+`):** En `changeFontSize()` de [script.js](script.js), se escala directamente `document.documentElement.style.fontSize` desde `90%` hasta `130%` en pasos de `10%` (con indicador en vivo `#font-scale-value`) y ajuste dinámico de `--doc-line-height` (`1.75` a `1.9`) para evitar superposición de líneas.
- **Responsividad móvil (`< 768px`):**
  - Barra sensorial compacta sin desborde horizontal, encabezados `<nav>` ocultos en pantallas pequeñas (`hidden lg:flex`) y nueva barra inferior flotante tipo app (`lg:hidden fixed bottom-2.5 ...`) con íconos SVG minimalistas hacia **Inicio**, **Territorio**, **Batería VR**, **Mini-Demo** y **Equipo**.
  - `overflow-x: hidden` en `html` y `body`, grillas adaptables a 1 columna en móvil (`grid-cols-1`), paddings `p-5 sm:p-8` y objetivos táctiles cómodos (`min-h-[44px]`).

---

## 10. Pestañas Limpias y Prototipado Visual 360° Tipo Carrusel Coverflow

- **Pestañas comparativas limpias (`#proyecto`):** Se retiraron las imágenes en miniatura e íconos dentro de los 3 botones superiores de la comparativa en [index.html](index.html) y `showComparison()` de [script.js](script.js), dejando texto centrado y limpio mientras se conservan las imágenes grandes en `#panel-comparativa` con ampliación en modal (`abrirImagenModal`).
- **Carrusel Coverflow / Fichero en Profundidad (`#prototipo-real`):** Se reemplazó la grilla estática de láminas VR por un escenario 3D en perspectiva (`.coverflow-stage`, `.coverflow-card`, `initCoverflowDeck()`, `moverCoverflow()`, `seleccionarLamina()`) con transiciones CSS `cubic-bezier(0.22, 1, 0.36, 1)`, escalado dinámico (`scale(1)` al centro y `scale(0.88)` / `0.75` en los costados), elevación hover (`translateY(-6px)`), brillo sutil en bordes, botones Anterior/Siguiente, indicadores directos y soporte táctil (swipe) en móvil.
- **Micro-animación CSS de telemetría:** Se incorporó un indicador animado en CSS puro (`@keyframes telemetryGlide` y `@keyframes telemetryPulseGlow`) representando el flujo de métricas desde el bosque 360° en Godot 4.7 hacia el expediente psicopedagógico.
- **Respeto sensorial (`no-motion` y `prefers-reduced-motion`):** Al activar **Pausar Movimiento** o tener movimiento reducido del sistema, se desactivan las animaciones de telemetría y las transiciones del carrusel pasan a ser instantáneas sin desplazamientos bruscos ni elevación hover.

---

## 11. Limpieza Tipográfica Total, Corrección de Bordes Coverflow y Equipo Delta Completo

- **Eliminación de íconos y emojis en títulos, pestañas y fichas:** Se removieron todos los emojis previos a títulos, pestañas de la Mini-Demo VR (`1. Cognitiva`, `2. Lectoescritura`, `3. Lógico-Matemático`), las 3 pestañas superiores y 12 botones laterales del Explorador EvalúVR, las etiquetas de guía (*Zorro y Ardilla*, *Búho Sabio*, etc.) y los encabezados internos de cada ficha en [index.html](index.html) y [script.js](script.js).
- **Limpieza y corrección de esquinas en `#prototipo-real`:** Se eliminó el bloque superior de telemetría animada y sus `@keyframes` asociados; en `.coverflow-card` se retiró `transform-style: preserve-3d` manteniendo la perspectiva en `.coverflow-stage` y aplicando `rounded-3xl overflow-hidden`, `isolation: isolate`, `backface-visibility: hidden` y `translate3d(...)` GPU para preservar esquinas redondeadas limpias sin recortes.
- **Animación de transición de ficha en más secciones:** Se implementó `@keyframes fichaCambioEntrada` (`.ficha-animada` con `scale(0.97) -> scale(1)` y `cubic-bezier(0.22, 1, 0.36, 1)`) y `animarCambioFicha()` en [script.js](script.js) para el panel del Explorador de 12 Actividades (`#detalle-actividad`), las 6 Etapas (`#panel-etapa-actual`), las 4 Comunas (`#panel-ruta-tarapaca`) y la Comparativa (`#panel-comparativa`), desactivándose automáticamente con `body.no-motion` o `prefers-reduced-motion: reduce`.
- **Nómina oficial completa de Equipo Delta (`#equipo`):** Se actualizó la tarjeta de Equipo Delta en [index.html](index.html) destacando en sub-insignia dedicada a **Rodrigo González Figueroa** (*Docente Guía · Equipo Delta*) junto a los 5 integrantes: **Daniela Montecinos Vásquez** (*Desarrollo Frontend Web Accesible e Informativo*), **Gabriel Romero Saavedra**, **Fany Mayta Alva**, **Rosalinda Cortez Cortez** y **Valentín Mamani Michaga**.

---

## 12. Simetría de Equipo, Carrusel de Docentes Asesores, Circuito Territorial y Métricas VR

- **Limpieza y simetría en `#equipo`:**
  - Se balanceó la cuadrícula superior en 3 columnas simétricas de igual altura (`grid-cols-1 lg:grid-cols-3 items-stretch`) para **Líderes del Equipo de Psicopedagogía**, **Grupo Alfa** y **Equipo Delta**.
  - En **Equipo Delta**, se mantuvo la insignia de **Rodrigo González Figueroa** (*Docente Guía · Equipo Delta*) y se listaron los 5 estudiantes únicamente con su nombre completo y estilo uniforme (sin etiquetas de rol individuales).
  - Se extrajo a los 6 **Docentes Asesores** debajo en un carrusel interactivo en perspectiva 3D (`DOCENTES_ASESORES`, `initDocentesCoverflow()`, `moverDocentesCoverflow()`, `seleccionarDocente()`) reutilizando la estética Coverflow con navegación por clic, botones `Anterior / Siguiente` y gestos táctiles.
- **Barra inferior de `#prototipo-real` en una sola fila:** Se eliminó el contador numérico (`#coverflow-counter`) y se unificaron `← Anterior`, las 5 píldoras (`01 · Atención` a `05 · Matemático`) y `Siguiente →` en una sola fila horizontal centrada (`flex flex-wrap items-center justify-center gap-2 lg:flex-nowrap`) con altura uniforme `h-10`.
- **Equilibrio de columnas en `#bateria`:** Se aplicó `items-stretch` al grid de 2 columnas y se añadió el **Módulo Interactivo de Métricas Sensoriales VR** (`selectMetricaVR()` en [script.js](script.js)) debajo de `#lista-actividades` con indicadores CSS suaves sobre *Sesión: 15–20 min*, *Control: Hand Tracking 360°* y *Motor: Godot 4.7*.
- **Diferenciación visual en `#territorio`:** Se transformó **Ruta de Tarapacá** en un **Circuito Territorial Interactivo** (línea de ruta conectada con 4 nodos circulares `01`–`04`, progreso iluminado `#ruta-progreso-linea` y panel editorial limpio debajo), reservando el estilo de carpetas apiladas exclusivamente para el **Archivador Metodológico (6 Etapas)**. Todas las animaciones respetan `body.no-motion` y `prefers-reduced-motion: reduce`.

---

## 13. Estabilidad de Altura, Escala Tipográfica `--text-scale`, Scroll-Reveal Moderno, ScrollSpy y Responsividad Móvil

- **Contenedores con altura fija / estable (cero layout shift):**
  - En la **Mini-Demo VR (`#demo-bosque` / `#contenedor-reto-demo`)** de [index.html](index.html) y `renderRetoDemo()` de [script.js](script.js), se fijó altura constante en escritorio (`lg:h-[430px]`) y mínima uniforme en móvil (`min-h-[520px]`) con `flex flex-col justify-between` para evitar saltos verticales al alternar entre los 3 retos.
  - Se aplicaron alturas mínimas estables en el panel del **Explorador EvalúVR (`#detalle-actividad`, `lg:min-h-[540px]` con imagen de lámina uniforme)**, en **Ruta de Tarapacá (`#panel-ruta-tarapaca`)**, en el **Archivador Metodológico (`#panel-etapa-actual`)** y en **Comparativa (`#panel-comparativa`)**.
- **Escala tipográfica real (`A-` / `A+`) mediante `--text-scale` (sin CSS `zoom`):**
  - Se verificó la ausencia total de CSS `zoom` y se mantuvo fijo `html { font-size: 16px; }`, controlando en `changeFontSize()` de [script.js](script.js) la variable CSS `--text-scale` (`0.9` a `1.3` en pasos de `10%`) junto a `--doc-line-height` (`1.75` a `1.95`) aplicada únicamente sobre utilidades y etiquetas tipográficas sin agrandar contenedores, bordes, íconos SVG ni imágenes.
- **Animaciones modernas ligadas al scroll (`animation-timeline: view()` + respaldo JS):**
  - Se implementó `@keyframes revealCard` (`opacity`, `scale(0.94) -> scale(1)`, `translate3d(0, 24px, 0) -> 0`) con `animation-timeline: view()` y `animation-range: entry 0% cover 32%` en `@supports (animation-timeline: view())`, complementado con `initScrollRevealFallback()` vía `IntersectionObserver` para navegadores sin soporte nativo y desactivación inmediata ante `body.no-motion` o `prefers-reduced-motion: reduce`.
- **ScrollSpy inteligente (escritorio + barra flotante móvil):**
  - Se añadió `actualizarScrollSpy()` (integrado en el listener de scroll con `requestAnimationFrame`) que detecta la sección centrada en el viewport y resalta dinámicamente tanto el enlace activo en `<nav id="desktop-nav">` (`.nav-link-active`) como el ícono correspondiente en `<nav id="mobile-bottom-nav">` (`.mobile-nav-active`).
- **Pulido responsivo móvil (`< 768px`) y carruseles Coverflow:**
  - Barra sensorial superior (`<aside>`) compactada en 2 filas centradas sin desbordamiento horizontal; Hero (`#inicio`) con padding compacto en móvil (`py-6 sm:py-16 lg:py-24`); carruseles Coverflow (`#coverflow-deck` con `min-h-[460px] sm:min-h-[500px]` y `#docentes-coverflow-deck`) adaptados en `< 768px` mostrando la tarjeta activa completa (`width: min(100%, 24rem)`) sin tarjetas laterales recortadas, manteniendo `pb-24 lg:pb-12` en el `<footer>`.

---

## 14. Corrección de Visibilidad en Scroll Inferior, Alturas Fijas Reales y Presencia Inicial del Bosque

- **Eliminación de transparencia en secciones inferiores (`#equipo` y Docentes Asesores):** Se corrigió `.reveal-card` dentro de `@supports (animation-timeline: view())` en [index.html](index.html) cambiando `animation-range` a `entry 0% entry 28%` con `animation-fill-mode: both`, asegurando que al completar el 28 % de entrada toda tarjeta quede fijada permanentemente en `opacity: 1` sin atenuarse al llegar al footer.
- **Alturas fijas reales en escritorio (`lg:h-[...px]`) sin saltos de layout:**
  - `#proyecto` (`#panel-comparativa`): `lg:h-[420px] flex flex-col justify-center`.
  - `#territorio` (`#panel-ruta-tarapaca`): `lg:h-[360px] flex flex-col justify-between` junto con distribución vertical limpia en `renderComunaPanel()` de [script.js](script.js).
  - `#bateria`: altura sincronizada `lg:h-[580px]` tanto en la columna izquierda (lista `#lista-actividades` + módulo **Métricas Sensoriales VR**) como en la ficha técnica derecha (`#detalle-actividad` y `renderActivityDetail()`), alineando ambas columnas independientemente de si el área posee 3, 4 o 5 actividades.
- **Equilibrio interno en Mini-Demo VR (`#demo-bosque`):** Se conservó `lg:h-[430px]` en `#contenedor-reto-demo` con centrado vertical (`flex flex-col justify-center`), imagen de referencia ampliada a `max-h-[260px]` y espaciado cohesionado (`gap-4`) en `renderRetoDemo()` de [script.js](script.js).
- **Esquinas redondeadas limpias en Carrusel 360° (`#prototipo-real`):** En `initCoverflowDeck()` de [script.js](script.js), se envolvió cada captura en un contenedor `rounded-2xl overflow-hidden border border-calm-border/60` aplicando `rounded-2xl w-full h-56 object-contain bg-calm-base/60 p-2` directo sobre `<img>`.
- **Mayor presencia inicial del bosque low-poly (`img/fondo-bosque.avif`):** Se ajustó el velo inicial `#fondo-bosque-overlay` en [index.html](index.html) y la curva de `actualizarFondoScroll()` en [script.js](script.js) desde `opacity: 0.25` al inicio (`scrollY = 0`) hasta `0.93` en la lectura profunda.

---

## 15. Eliminación de Scrollbars Internos (`#bateria`), Bordes Íntegros en Carruseles y Animación Nativa `appear` con `clip-path`

- **Eliminación de barras de scroll internas y ampliación uniforme en `#bateria`:** Se removieron todas las clases `lg:overflow-y-auto` de la página (incluidas ambas columnas del Explorador EvalúVR, `#panel-comparativa`, `#panel-ruta-tarapaca` y `#contenedor-reto-demo`) y se amplió la altura uniforme de las columnas izquierda y derecha de `#bateria` a `lg:h-[680px]` en [index.html](index.html) junto con espaciado equilibrado en `renderActivitiesList()` y `renderActivityDetail()` de [script.js](script.js).
- **Bordes completamente redondeados en extremos del Carrusel 360° y Docentes:** Se habilitó `overflow: visible` en `.coverflow-stage` a partir de `768px`, `overflow-x-clip` en `#prototipo-real`, `border-radius: 1.5rem; overflow: hidden` en `.coverflow-card` y proporciones contenidas (`width: min(56%, 480px)` / `min(58%, 500px)` con desplazamientos `±45%` y `±66%`) para que las tarjetas en posiciones `-2` y `+2` muestren sus 4 esquinas redondeadas sin recortes rectos.
- **Animación CSS nativa `appear` con `clip-path` y `animation-timeline: view()`:** Se reemplazó la clase anterior por `.scroll-reveal-block` con `@keyframes appear` (`clip-path: inset(18% 0 18% 0 round 24px)` a `inset(0 0 0 0 round 24px)` y `animation-range: entry 0% cover 35%`, `both`), respaldo `IntersectionObserver` en `initScrollRevealFallback()` de [script.js](script.js) y desactivación completa ante `body.no-motion` y `prefers-reduced-motion: reduce`.

---

## 16. Altura Flexible `lg:min-h-[780px]` en `#bateria` y Animación `clip-path` en Tarjetas Individuales (`.scroll-card-reveal`)

- **Corrección de desbordamiento en Ficha Técnica Oficial (`#bateria`):** Se reemplazó la altura rígida `lg:h-[680px]` de ambas columnas de la Batería EvalúVR en [index.html](index.html) por `lg:min-h-[780px] h-auto flex flex-col justify-between`, añadiendo `pb-6` en `#detalle-actividad` y márgenes inferiores limpios en `renderActivityDetail()` de [script.js](script.js) para alojar sin recortes ni huecos vacíos tanto fichas extensas (*1. Atención y Control Inhibitorio*, *4. Reconocer Vocales y Consonantes*) como fichas breves (*9. Reconocimiento de Números*).
- **Animación `appear` aplicada solo a tarjetas individuales (`.scroll-card-reveal`):** Se retiraron las clases de revelado de contenedores grandes y secciones completas, aplicando exclusivamente `@keyframes appear` (`opacity: 0; clip-path: inset(100% 100% 0 0)` hacia `opacity: 1; clip-path: inset(0 0 0 0)`) con `animation-timeline: view()` y `animation-range: entry 0% cover 30%` en bloques editoriales, paneles, mini-bloques de métricas y Consultor IA.
- **Visibilidad completa al final del scroll:** Las tarjetas inferiores de `#equipo` (Dirección y columnas de equipo) y el encabezado de **Docentes Asesores** emplean `.scroll-reveal-bottom` (`animation-range: entry 0% entry 60%`), manteniendo el carrusel de Docentes y el `<footer>` libres de opacidad inicial y desactivando animaciones ante `body.no-motion` o `prefers-reduced-motion: reduce`.

---

## 17. Eliminación Total de `clip-path` y `animation-timeline: view()`, Transición Segura y Restauración de Carrusel y Consultor IA

- **Eliminación completa de `clip-path` y `animation-timeline: view()`:** Se removieron por completo `@keyframes appear`, `animation-timeline: view()` y `animation-range` en [index.html](index.html) para evitar recortes visuales en tarjetas y carruseles.
- **Transición segura y 100 % visible (`.scroll-card-reveal`):** Se reemplazó por una transición suave de `opacity` y `transform: translateY(18px)` controlada con `.is-hidden`, acompañada en `initScrollRevealFallback()` de [script.js](script.js) por un `IntersectionObserver` (`threshold: 0.08`) y un `setTimeout` de seguridad a `800ms` que quita `.is-hidden` de todos los elementos para asegurar visibilidad total al final del scroll y bajo `body.no-motion` / `prefers-reduced-motion: reduce`.
- **Restauración de Carrusel 360° (`#coverflow-deck`) y Consultor IA (`#asistente-ia`):** Se fijó `min-h-[460px] sm:min-h-[500px]` explícito en `#coverflow-deck`, y la tarjeta de **Consultor Rápido ConexIN** quedó centrada y sin recortes con `w-full max-w-4xl mx-auto rounded-3xl overflow-hidden` junto con `opacity: 1` garantizada en `#equipo` y **Docentes Asesores**.

---

## 18. Actualización Integral para Exposición Presencial y Móvil QR (`feat/contenido-expo-delta`)

- **Integración de nuevos recursos multimedia (`img/`):**
  - Se enlazaron los 6 modelos 3D low-poly (`img/zorro.png`, `img/ardilla.png`, `img/conejo.png`, `img/lobo.png`, `img/buho.png`, `img/ciervo.png`), la captura del sendero 3D en Godot (`img/bosque.png`) y el video demostrativo completo (`img/demo-conexin.mp4`) en [index.html](index.html) y [script.js](script.js).
- **Alineación oficial de contenidos (`index.html`, `script.js`, `api/conexin.js`):**
  - Se incorporó la propuesta de valor (*"Innovación inmersiva para una evaluación psicopedagógica inclusiva"*), evolución desde **EvaluVR 2025**, público neurodivergente de **7 a 9 años con TEA y/o Discapacidad Intelectual**, los 4 ejes de **Alianzas Territoriales** (*Establecimientos Educativos Locales*, *Fundación Collahuasi & Centro Pampa*, *Diagnóstico Participativo & Protocolo de Transferencia*, *Reconocimiento Institucional y Nacional*), las secuencias visuales de **hasta 10 segundos** en Memoria a Corto Plazo y especificaciones técnicas reales en **Meta Quest 3 (sin PC externo)**, **desplazamiento guiado automático**, **locución femenina suave** y **trazabilidad de métricas de desempeño**.
- **Nuevas secciones interactivas optimizadas para stand (PC) y lectura por QR (móvil):**
  - **Recorrido Virtual y Demo en Video (`#demo-video`):** Reproductor accesible con `poster="img/bosque.png"`, controles táctiles amplios y botones de acceso rápido (`saltarVideoDemo()` + sincronización `timeupdate` en [script.js](script.js)) hacia `00:00` (*Habilidades Cognitivas*), `02:15` (*Lectoescritura*) y `05:15` (*Razonamiento Lógico-Matemático*).
  - **Habitantes del Bosque Virtual (`#habitantes`):** Visor spotlight único (`initHabitantesViewer()`, `selectHabitante()`, `moverHabitante()`) sobre un escenario degradado forestal oscuro de alto contraste para los renders neutros, detallando rol sensorial, actividades vinculadas y ampliación modal sin saturar con grillas pesadas.
  - **Crédito web a Equipo DELTA y actualización ScrollSpy:** Se destacó la autoría de **Equipo DELTA** en el diseño y desarrollo de la plataforma web informativa e interactiva junto a todo el equipo interdisciplinario y se actualizó `SCROLLSPY_SECTIONS` con las nuevas secciones, conservando el escalado tipográfico `--text-scale`, el carrusel de docentes y las transiciones seguras sin `clip-path`.

---

## 19. Recodificación Web Universal de Video (`H.264` + `AAC`) y Miniaturas Reales en Mini-Demo

- **Reparación de reproducción visual de `img/demo-conexin.mp4`:** Se diagnosticó que el video original estaba codificado en HEVC/H.265 (`hvc1`), motivo por el cual los navegadores reproducían únicamente el audio dejando congelado el póster inicial (`img/bosque.png`). Se recodificó a formato web universal **H.264 (`avc1`, `yuv420p`, `h264_mf`) + audio AAC (`mp4a`, 128 kb/s) + `-movflags +faststart`** para inicio inmediato tanto en PC como en dispositivos móviles, y se removió `backdrop-blur-md` / `object-cover` del contenedor de `#video-demo-conexin` en [index.html](index.html) asegurando renderizado limpio sin overlays.
- **Renders 3D reales en la Mini-Demo VR (`Área 1 · Cognitiva`):** En `renderRetoDemo()` de [script.js](script.js), se reemplazaron los emojis de animales (`🦊`, `🐇`, `🐿️`) por las imágenes oficiales `img/zorro.png`, `img/conejo.png` e `img/ardilla.png` (`w-16 h-16 rounded-xl object-cover`), manteniendo un ícono SVG minimalista para *Hongo (distractor)* en sintonía con la baja carga cognitiva.

---

## 20. Restauración de Íconos Limpios en la Mini-Demo VR (`Área 1 · Cognitiva`)

- **Uniformidad visual y baja carga cognitiva en Mini-Demo:** En `renderRetoDemo()` de [script.js](script.js), se restauraron los íconos limpios anteriores (`🦊`, `🐇`, `🐿️`, `🍄`) en las 4 tarjetas interactivas de *Área 1 · Cognitiva (Atención e Inhibición)* (*Zorro*, *Conejo (distractor)*, *Ardilla* y *Hongo (distractor)*) para conservar consistencia visual directa entre sí.
- **Preservación de renders 3D y video:** Se mantienen intactos `img/zorro.png`, `img/ardilla.png`, `img/conejo.png`, `img/lobo.png`, `img/buho.png`, `img/ciervo.png` e `img/bosque.png` en la galería **Habitantes del Bosque Virtual** (`#habitantes`) y en el reproductor de video (`#demo-video`), trabajando sobre la rama `feat/contenido-expo-delta`.

---

## 21. Reordenamiento para Exposición Presencial (Experiencia VR Primero, Respaldo Institucional Después)

- **Nueva jerarquía de secciones en [index.html](index.html):** Se reorganizó el flujo de `<main>` priorizando la vivencia inmersiva e interactiva para visitantes del stand (PC) y teléfonos vía QR:
  1. Hero / Portada (`#inicio`) con accesos directos hacia el recorrido en video y la experiencia interactiva.
  2. Recorrido Virtual y Demo en Video (`#demo-video`, `img/demo-conexin.mp4` con accesos a los 3 pilares).
  3. Mini-Demo VR Interactivo de 3 Pilares (`#demo-bosque`, manteniendo los íconos limpios restaurados).
  4. Habitantes del Bosque Virtual 3D (`#habitantes`).
  5. Arquitectura de Evaluación (3 pilares y 12 actividades en `#bateria`) junto a Láminas 360° (`#prototipo-real`).
  6. Impacto Territorial, Comunas y Alianzas (`#territorio` y `#proyecto`, evolución EvaluVR 2025, Fundación Collahuasi, Centro Pampa y escuelas rurales).
  7. Consultor IA (`#asistente-ia`), Equipo Interdisciplinario, Docentes Asesores y Créditos de Grupo Alfa y Equipo DELTA (`#equipo`).
- **Sincronización de contraste, navegación y ScrollSpy:** Se alternó la superficie visual claro/oscuro entre `#demo-bosque` (claro) y `#habitantes` (oscuro `.velo-bosque`) junto con sus estilos de pestañas en `cargarRetoDemo()` y `renderHabitanteVisor()`, actualizando `<nav id="desktop-nav">`, `<nav id="mobile-bottom-nav">` y `SCROLLSPY_SECTIONS` / `MOBILE_SCROLLSPY_MAP` en [script.js](script.js) para coincidir con el nuevo orden en escritorio y móviles.

---

## 22. Pestañas en 1 Fila Estilo Archivador (`Habitantes`) y Tablero Lúdico Salvia (`Mini-Demo`)

- **Galería "Habitantes del Bosque Virtual" (`#habitantes`) estilo archivador en una sola fila:**
  - Se compactó la etiqueta de la séptima pestaña a **Sendero Virtual 3D** (`tabLabel` en [script.js](script.js)) manteniendo el título completo dentro de la ficha, junto a `.habitantes-folder-tabs` en [index.html](index.html) para alinear las 7 pestañas en **una sola fila horizontal** en escritorio y habilitar desplazamiento táctil horizontal fluido en móvil.
  - Se integraron las pestañas `rounded-t-2xl` directamente sobre el borde superior de `#visor-habitante` (`.fichero-stack` + `.fichero-panel`) con elevación y transición suave `.ficha-animada` al cambiar de habitante, respetando `body.no-motion` y `prefers-reduced-motion: reduce`.
- **Mini-Demo VR (`#demo-bosque`) con fondo salvia y tablero lúdico calmo:**
  - Se reemplazó el fondo claro plano por el degradado verde salvia natural `.fondo-salvia` destacando el **Tablero Interactivo del Bosque** con consola superior amigable en [index.html](index.html).
  - En `renderRetoDemo()` y `renderDemoFeedbackBar()` de [script.js](script.js), las tarjetas de interacción incorporaron elevación suave hover/active (`.demo-card-interactive`), borde verde esmeralda con micro-rebote al acertar (`.demo-acierto-bounce`), ámbar calmo para distractores y celebración discreta (`.demo-sparkle-dot`) al completar `2 / 2` objetivos.

---

## 23. Armonización del Fondo Crema/Piedra Cálido en Mini-Demo VR (`#demo-bosque`)

- **Unificación de paleta general en [index.html](index.html):** Se eliminó el fondo verde agua/menta (`.fondo-salvia`) de la sección **Mini-Demo VR: Así se Siente el Bosque** (`#demo-bosque`), reemplazándolo por el tono crema/piedra cálido `bg-[#F6F5F0]/95` en sintonía con las secciones claras de la plataforma.
- **Contraste limpio del tablero:** Se mantuvo el encabezado superior verde musgo oscuro (`bg-forest-950`) junto a la tarjeta blanca interna (`bg-white`) y sombra suave del tablero interactivo sobre el fondo `#F6F5F0` para conservar jerarquía visual sin estridencias ni ruptura de la alternancia claro/oscuro.
