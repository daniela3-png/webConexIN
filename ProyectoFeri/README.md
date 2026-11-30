# ConexIN — Plataforma Web y Consultor IA

Proyecto web desarrollado para presentar **ConexIN**, una propuesta de evaluación en un entorno de bosque inmersivo para niñeces de **7 a 9 años** con condiciones del neurodesarrollo en comunas de la Región de Tarapacá (**Alto Hospicio, Pozo Almonte, Pica y Huara**).

## Estructura del proyecto

* `index.html`: estructura principal de la página, filtros de actividades, mini-demo interactivo, ventana modal y formulario del consultor rápido.
* `script.js`: contiene el arreglo `ACTIVIDADES_EVALUVR` (las 12 actividades divididas en cognitivas, lectoescritura y lógico-matemáticas), renderizado de tarjetas, filtros, modal, mini-demo, controles de accesibilidad y lógica de consulta a la IA.
* `api-conexin.php`: endpoint en PHP que recibe las preguntas por `POST` en formato JSON y consulta a la API de Gemini usando `file_get_contents`.
* `assets/img/`: carpeta donde se guardan las ilustraciones de las actividades y escenas del bosque.

## Cómo funciona la comunicación con la IA

1. **Preguntas rápidas (`usarPromptRapido`)**: al pulsar uno de los botones rápidos, se escribe el texto en el campo de consulta y se muestra al instante la respuesta local de `responderConBaseProyecto(texto)` sin esperar a la red.
2. **Preguntas escritas (`form-ia-conexin` -> `consultarIAExterna`)**: envía `{ "pregunta": "..." }` mediante `fetch` a `api-conexin.php`.
3. **Procesamiento en PHP (`api-conexin.php`)**:
   * Lee el cuerpo JSON recibido y valida que `pregunta` no esté vacía.
   * Arma el prompt sumando el contexto del proyecto ConexIN y la pregunta del usuario.
   * Envía la petición a la API de Gemini (`gemini-3.8-flash`) con `file_get_contents` y devuelve `{"respuesta": "..."}` en JSON.
4. **Respaldo automático**: si `api-conexin.php` falla, no responde o hay algún error de red/API, `consultarIAExterna` captura el fallo y devuelve la respuesta local de `responderConBaseProyecto(pregunta)`.

## Cómo funcionan las actividades y el mini-demo

* **Catálogo (`renderActividades` y `filtrarActividades`)**: genera las tarjetas desde `ACTIVIDADES_EVALUVR` con su imagen, área, resumen y meta, permitiendo filtrar por área (`todas`, `cognitivas`, `lectoescritura`, `matematicas`).
* **Modal (`abrirDetalleActividad`, `abrirImagenModal`, `cerrarModal`)**: muestra la imagen, descripción completa, meta y pasos de la actividad seleccionada, o bien una imagen ampliada. También se cierra con la tecla `Escape`.
* **Mini-demo (`cargarRetoDemo`, `renderRetoDemo`, `reiniciarDemoBosque`)**: permite probar dinámicas interactivas sin cronómetro (selección de estímulos objetivo vs. distractores y conteo de sílabas).

## Accesibilidad sensorial

Las funciones `toggleMotion`, `toggleContrast`, `toggleReadingFont` y `changeFontSize` aplican clases y variables CSS (`no-motion`, `high-contrast`, `clear-reading` y `--font-scale`) para adaptar movimiento, contraste, tipografía y tamaño de texto.

## Ejecución local (XAMPP)

1. Coloca la carpeta del proyecto dentro de `C:\xampp\htdocs\` (por ejemplo, `C:\xampp\htdocs\ProyectoFeri\`).
2. Inicia **Apache** en el panel de control de XAMPP y asegúrate de tener habilitada la extensión `openssl` en `php.ini`.
3. Configura tu API key de Gemini en `api-conexin.php`.
4. Abre `http://localhost/ProyectoFeri/index.html` en el navegador.