const ACTIVIDADES_EVALUVR = [
  {
    id: 1,
    area: 'cognitivas',
    etiquetaArea: '01 · Habilidad Cognitiva',
    titulo: 'Atención y Control Inhibitorio',
    resumen: 'Recorrido por el bosque seleccionando solo estímulos objetivo e ignorando distractores.',
    imagen: 'assets/img/atencion-inhibicion.jpg',
    detalle: 'El niño o niña avanza por un sendero del bosque y selecciona únicamente zorro y ardilla, evitando distractores. Se registran atención sostenida, inhibición ante estímulos irrelevantes y precisión.',
    meta: 'Objetivo: zorro y ardilla',
    pasos: [
      'Instrucción inicial: se muestran los animales objetivo.',
      'Exploración: avance por el sendero del bosque con distractores.',
      'Selección e inhibición: elegir objetivos y frenar ante estímulos que no corresponden.',
      'Cierre: retroalimentación amable de atención, inhibición y precisión.',
    ],
  },
  {
    id: 2,
    area: 'cognitivas',
    etiquetaArea: '02 · Habilidad Cognitiva',
    titulo: 'Memoria a Corto Plazo',
    resumen: 'Observación de elementos por unos segundos, pausa e identificación o evocación posterior.',
    imagen: 'assets/img/bosque-conexin.jpg',
    detalle: 'Se observan elementos durante un tiempo breve, desaparecen tras una pausa y luego se seleccionan o recuerdan para evaluar retención, evocación y recuperación de información visual y auditiva.',
    meta: 'Objetos: hongo, ardilla, pájaro, flor y sol',
    pasos: [
      'Observación: mirar con calma los elementos en el bosque.',
      'Intervalo: breve pausa donde los elementos dejan de verse.',
      'Recuperación: identificar o recordar los elementos vistos.',
      'Cierre: registro de retención, secuencias y evocación.',
    ],
  },
  {
    id: 3,
    area: 'cognitivas',
    etiquetaArea: '03 · Habilidad Cognitiva',
    titulo: 'Funciones Ejecutivas',
    resumen: 'Planificar ruta, organizar recursos, ejecutar acciones y adaptarse ante cambios inesperados.',
    imagen: 'assets/img/puente-herramientas.jpg',
    detalle: 'Misión que exige planificar pasos, organizar recursos (cuerda, tabla, martillo), ejecutar acciones y reajustar la estrategia frente a cambios imprevistos.',
    meta: 'Recursos: cuerda, tabla y martillo',
    pasos: [
      'Planificación y organización: definir la ruta y preparar cuerda, tabla y martillo.',
      'Ejecución: avanzar paso a paso construyendo o resolviendo la misión.',
      'Flexibilidad: ajustar el plan ante un cambio inesperado del entorno.',
      'Cierre: logro de la meta evaluando estrategia y resolución de problemas.',
    ],
  },
  {
    id: 4,
    area: 'lectoescritura',
    etiquetaArea: '04 · Lectoescritura',
    titulo: 'Reconocer Vocales y Consonantes',
    resumen: 'Identificación y clasificación de vocales y consonantes en elementos del bosque.',
    imagen: 'assets/img/sonidos-palabras.jpg',
    detalle: 'En el bosque virtual, el niño o niña identifica y clasifica vocales (A, E, I, O, U) y consonantes (R, S, M, L, P) presentes en elementos del entorno.',
    meta: 'Vocales: A, E, I, O, U · Consonantes: R, S, M, L, P',
    pasos: [
      'Consigna: se indica qué tipo de letra buscar (vocal o consonante).',
      'Búsqueda en el bosque: localizar elementos con letras del entorno.',
      'Clasificación y cierre: confirmar la elección con apoyo visual.',
    ],
  },
  {
    id: 5,
    area: 'lectoescritura',
    etiquetaArea: '05 · Lectoescritura',
    titulo: 'Sonido Inicial y Final de Palabras',
    resumen: 'Selección de elementos según el sonido con que comienza o termina cada palabra.',
    imagen: 'assets/img/sonidos-palabras.jpg',
    detalle: 'Identificación de sonido inicial (D, E, F, G) y sonido final (A, O) a partir de estímulos visuales y auditivos en el bosque.',
    meta: 'Inicial: D, E, F, G · Final: A, O',
    pasos: [
      'Estímulo: escuchar o ver la pista de sonido inicial o final.',
      'Comparación: revisar las opciones disponibles en el bosque.',
      'Selección y cierre: elegir el elemento que coincide con el sonido.',
    ],
  },
  {
    id: 6,
    area: 'lectoescritura',
    etiquetaArea: '06 · Lectoescritura',
    titulo: 'Asociar Fonema y Grafema',
    resumen: 'Relación entre el sonido escuchado (fonema) y la letra o grupo de letras que lo representa.',
    imagen: 'assets/img/sonidos-palabras.jpg',
    detalle: 'Asociación auditivo-visual entre el fonema y su grafema correspondiente para las letras M, S, P y T.',
    meta: 'Letras: M, S, P, T',
    pasos: [
      'Escucha: se presenta el sonido (fonema) en el entorno.',
      'Asociación: vincular ese sonido con la letra correspondiente.',
      'Confirmación: retroalimentación visual del vínculo fonema-grafema.',
    ],
  },
  {
    id: 7,
    area: 'lectoescritura',
    etiquetaArea: '07 · Lectoescritura',
    titulo: 'Orden de Acontecimientos',
    resumen: 'Secuenciación temporal de imágenes según cómo ocurren los hechos.',
    imagen: 'assets/img/semilla-arbol.jpg',
    detalle: 'Ordenamiento de una secuencia de imágenes según el desarrollo temporal, como el ciclo desde la semilla hasta el árbol.',
    meta: 'Secuencia: semilla hasta el árbol',
    pasos: [
      'Exploración de escenas: observar las imágenes disponibles.',
      'Secuenciación: ordenar cronológicamente desde el inicio hasta el final.',
      'Verificación: revisar la historia completa en orden.',
    ],
  },
  {
    id: 8,
    area: 'lectoescritura',
    etiquetaArea: '08 · Lectoescritura',
    titulo: 'Segmentación de Palabras en Sílabas',
    resumen: 'División o conteo de las sílabas de cada palabra mediante pasos o elementos.',
    imagen: 'assets/img/mariposa-bosque.jpg',
    detalle: 'Segmentación silábica de palabras como mariposa, auto, martillo, sol y nube en el entorno del bosque.',
    meta: 'Palabras: mariposa, auto, martillo, sol y nube',
    pasos: [
      'Palabra objetivo: se presenta la palabra y su apoyo auditivo/visual.',
      'Segmentación: dividir o contar cada sílaba en el entorno.',
      'Cierre: comprobar el total de sílabas de la palabra.',
    ],
  },
  {
    id: 9,
    area: 'matematicas',
    etiquetaArea: '09 · Lógico-Matemático',
    titulo: 'Reconocimiento de Números',
    resumen: 'Identificación y selección del número indicado entre distintos elementos del entorno.',
    imagen: 'assets/img/figuras-geometricas.jpg',
    detalle: 'Reconocimiento de números del 0 al 15 integrados en elementos del bosque virtual.',
    meta: 'Rango: 0 al 15',
    pasos: [
      'Consigna numérica: se indica el número a identificar.',
      'Búsqueda: ubicarlo entre los elementos del bosque.',
      'Selección: confirmar el número solicitado.',
    ],
  },
  {
    id: 10,
    area: 'matematicas',
    etiquetaArea: '10 · Lógico-Matemático',
    titulo: 'Orden de Números',
    resumen: 'Ordenamiento de números en secuencia ascendente o descendente.',
    imagen: 'assets/img/figuras-geometricas.jpg',
    detalle: 'Selección y ubicación de números del 0 al 15 en orden ascendente o descendente según la consigna.',
    meta: 'Rango: 0 al 15',
    pasos: [
      'Criterio de orden: identificar si toca ordenar ascendente o descendentemente.',
      'Ubicación: colocar los números en la secuencia indicada.',
      'Cierre: validar el orden construido.',
    ],
  },
  {
    id: 11,
    area: 'matematicas',
    etiquetaArea: '11 · Lógico-Matemático',
    titulo: 'Relaciones de Posición',
    resumen: 'Ubicación espacial según referencias como arriba, abajo, delante, detrás, izquierda, derecha y más.',
    imagen: 'assets/img/arbol-posiciones.jpg',
    detalle: 'Evaluación de relaciones espaciales desde la perspectiva del árbol, al lado, abajo, lejos, cerca, arriba, delante, detrás, izquierda, derecha y otras referencias del entorno.',
    meta: 'Referencias: árbol, al lado, abajo, lejos, cerca, arriba, delante, detrás, izq./der.',
    pasos: [
      'Punto de referencia: observar el árbol o elemento base en el bosque.',
      'Ubicación espacial: identificar dónde se sitúa el objeto solicitado.',
      'Confirmación: validar la relación espacial.',
    ],
  },
  {
    id: 12,
    area: 'matematicas',
    etiquetaArea: '12 · Lógico-Matemático',
    titulo: 'Reconocimiento de Figuras Geométricas',
    resumen: 'Identificación de figuras geométricas en el bosque según su forma.',
    imagen: 'assets/img/figuras-geometricas.jpg',
    detalle: 'Selección de círculo, triángulo, cuadrado y rectángulo según la figura solicitada en el entorno.',
    meta: 'Figuras: círculo, triángulo, cuadrado, rectángulo',
    pasos: [
      'Forma solicitada: se indica la figura geométrica objetivo.',
      'Observación: buscar la forma correspondiente en el entorno.',
      'Selección: confirmar la figura elegida.',
    ],
  },
];

let fontSizeStep = 0;
let retoActual = 'atencion';
let seleccionadosAtencion = [];
let silabasMarcadas = 0;

function renderActividades() {
  const grid = document.getElementById('grid-actividades');
  if (!grid) return;

  grid.innerHTML = ACTIVIDADES_EVALUVR.map(
    (act) => `
    <article data-area="${act.area}" class="actividad-card bg-white/5 border border-white/15 rounded-3xl p-6 flex flex-col justify-between">
      <div>
        ${
          act.imagen
            ? `<img src="${act.imagen}" alt="Ilustración de ${act.titulo}" class="w-full h-36 object-cover rounded-2xl mb-4 border border-white/10" />`
            : ''
        }
        <span class="text-[11px] font-bold uppercase tracking-wider text-ambercalm-400">${act.etiquetaArea}</span>
        <h3 class="text-xl font-extrabold text-white mt-1 mb-2">${act.titulo}</h3>
        <p class="text-xs sm:text-sm text-forest-100 leading-relaxed mb-4">${act.resumen}</p>
        <p class="text-xs bg-black/25 rounded-2xl p-3 text-slate-200">${act.meta}</p>
      </div>
      <button
        type="button"
        onclick="abrirDetalleActividad(${act.id})"
        class="mt-5 w-full py-2.5 px-4 rounded-xl bg-forest-800 hover:bg-forest-700 text-white text-xs font-bold transition-colors"
      >
        Ver pasos y criterios
      </button>
    </article>
  `
  ).join('');
}

function toggleMotion() {
  const btn = document.getElementById('toggle-motion');
  const active = document.body.classList.toggle('no-motion');
  btn.setAttribute('aria-pressed', String(active));
}

function toggleContrast() {
  const btn = document.getElementById('toggle-contrast');
  const active = document.body.classList.toggle('high-contrast');
  btn.setAttribute('aria-pressed', String(active));
}

function toggleReadingFont() {
  const btn = document.getElementById('toggle-font');
  const active = document.body.classList.toggle('clear-reading');
  btn.setAttribute('aria-pressed', String(active));
}

function changeFontSize(delta) {
  fontSizeStep = Math.max(-2, Math.min(4, fontSizeStep + delta));
  const baseRem = 1 + fontSizeStep * 0.125;
  document.documentElement.style.setProperty('--font-scale', `${baseRem}rem`);
}

const COMPARATIVAS = {
  territorial: `
    <h3 class="text-xl font-extrabold text-forest-950 mb-2">Brechas en Zonas Rurales y Alejadas</h3>
    <p class="text-sm text-calm-secondaryText leading-relaxed">
      En comunas como Alto Hospicio, Pozo Almonte, Pica y Huara existen brechas de acceso a evaluación psicopedagógica especializada y mayores dificultades de traslado. La realidad inmersiva facilita acercar experiencias estructuradas y motivadoras a más comunidades.
    </p>
  `,
  conexin: `
    <h3 class="text-xl font-extrabold text-forest-950 mb-2">Bosque Inmersivo ConexIN</h3>
    <p class="text-sm text-calm-secondaryText leading-relaxed">
      Reúne 12 actividades en un entorno de bosque para evaluar habilidades cognitivas, lectoescritura y razonamiento lógico-matemático en niñeces de 7 a 9 años con CEA, Discapacidad Intelectual o condiciones del neurodesarrollo.
    </p>
  `,
  tradicional: `
    <h3 class="text-xl font-extrabold text-forest-950 mb-2">Limitaciones del Formato Tradicional</h3>
    <p class="text-sm text-calm-secondaryText leading-relaxed">
      Las evaluaciones clásicas en papel y lápiz pueden resultar menos atractivas o generar barreras en estudiantes neurodivergentes, además de concentrarse con mayor frecuencia en centros urbanos.
    </p>
  `,
};

function showComparison(key) {
  const panel = document.getElementById('panel-comparativa');
  if (!panel) return;
  panel.innerHTML = COMPARATIVAS[key] || COMPARATIVAS.territorial;

  const tabs = {
    territorial: 'tab-territorial-enfoque',
    conexin: 'tab-conexin-enfoque',
    tradicional: 'tab-tradicional-enfoque',
  };

  Object.entries(tabs).forEach(([k, id]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const selected = k === key;
    el.setAttribute('aria-selected', String(selected));
    el.className = selected
      ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-forest-900 text-white transition-all'
      : 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-calm-darkText hover:text-forest-800 transition-all';
  });
}

function filtrarActividades(area) {
  document.querySelectorAll('.bateria-filter').forEach((btn) => {
    const active = btn.dataset.filter === area;
    btn.className = active
      ? 'bateria-filter px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-ambercalm-500 text-forest-950 transition-all'
      : 'bateria-filter px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white/10 hover:bg-white/20 text-white transition-all';
  });

  document.querySelectorAll('.actividad-card').forEach((card) => {
    card.style.display = area === 'todas' || card.dataset.area === area ? '' : 'none';
  });
}

function abrirDetalleActividad(id) {
  const item = ACTIVIDADES_EVALUVR.find((a) => a.id === id);
  if (!item) return;

  const pasosHtml = item.pasos
    .map((paso, idx) => `<li class="flex gap-2"><span class="font-extrabold text-forest-700">${idx + 1}.</span><span>${paso}</span></li>`)
    .join('');

  const imagenHtml = item.imagen
    ? `<img src="${item.imagen}" alt="${item.titulo}" class="w-full rounded-2xl object-cover max-h-56 mb-3 border border-calm-border" />`
    : '';

  document.getElementById('modal-titulo').textContent = `${item.etiquetaArea} · ${item.titulo}`;
  document.getElementById('modal-cuerpo').innerHTML = `
    ${imagenHtml}
    <p>${item.detalle}</p>
    <p class="font-bold text-forest-900 bg-calm-muted p-3 rounded-xl border border-calm-border">${item.meta}</p>
    <div class="pt-1">
      <p class="text-xs font-extrabold uppercase tracking-wider text-forest-800 mb-2">Flujo de la actividad</p>
      <ul class="space-y-1.5 text-xs sm:text-sm text-calm-darkText">${pasosHtml}</ul>
    </div>
  `;

  const modal = document.getElementById('modal-conexin');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function abrirImagenModal(src, titulo) {
  document.getElementById('modal-titulo').textContent = titulo;
  document.getElementById('modal-cuerpo').innerHTML = `
    <img src="${src}" alt="${titulo}" class="w-full rounded-2xl object-contain max-h-96" />
  `;
  const modal = document.getElementById('modal-conexin');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function cerrarModal() {
  const modal = document.getElementById('modal-conexin');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function cargarRetoDemo(tipo) {
  retoActual = tipo;
  seleccionadosAtencion = [];
  silabasMarcadas = 0;

  const btnAt = document.getElementById('btn-reto-atencion');
  const btnSi = document.getElementById('btn-reto-silabas');
  if (btnAt && btnSi) {
    btnAt.className =
      tipo === 'atencion'
        ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-forest-900 text-white transition-all'
        : 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-calm-muted hover:bg-forest-100 text-forest-950 border border-calm-border transition-all';
    btnSi.className =
      tipo === 'silabas'
        ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-forest-900 text-white transition-all'
        : 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-calm-muted hover:bg-forest-100 text-forest-950 border border-calm-border transition-all';
  }

  renderRetoDemo();
}

function renderRetoDemo() {
  const cont = document.getElementById('contenedor-reto-demo');
  if (!cont) return;

  if (retoActual === 'atencion') {
    const opciones = [
      { id: 'zorro', emoji: '🦊', label: 'Zorro', objetivo: true },
      { id: 'conejo', emoji: '🐇', label: 'Conejo (distractor)', objetivo: false },
      { id: 'ardilla', emoji: '🐿️', label: 'Ardilla', objetivo: true },
      { id: 'hongo', emoji: '🍄', label: 'Hongo (distractor)', objetivo: false },
    ];
    const objetivosElegidos = seleccionadosAtencion.filter((x) => x === 'zorro' || x === 'ardilla').length;

    cont.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <p class="text-sm font-extrabold text-forest-950">Selecciona solo los animales objetivo: 🦊 Zorro y 🐿️ Ardilla</p>
        <span class="text-xs font-bold px-3 py-1 rounded-full bg-forest-100 text-forest-900">Objetivos marcados: ${objetivosElegidos} / 2</span>
      </div>
      <img src="assets/img/atencion-inhibicion.jpg" alt="Escena del bosque con zorro y ardilla" class="w-full h-40 object-cover rounded-2xl mb-4 border border-calm-border" />
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        ${opciones
          .map((op) => {
            const marcada = seleccionadosAtencion.includes(op.id);
            return `
            <button
              type="button"
              onclick="clicAtencionDemo('${op.id}', ${op.objetivo})"
              class="p-4 rounded-2xl border text-center transition-colors ${
                marcada
                  ? op.objetivo
                    ? 'bg-forest-100 border-forest-700 text-forest-950'
                    : 'bg-ambercalm-400/25 border-ambercalm-600 text-forest-950'
                  : 'bg-calm-card border-calm-border hover:border-forest-700 text-calm-darkText'
              }"
            >
              <span class="text-3xl block mb-1">${op.emoji}</span>
              <span class="text-xs font-bold">${op.label}</span>
            </button>
          `;
          })
          .join('')}
      </div>
      <p id="feedback-demo" class="text-xs sm:text-sm font-semibold text-calm-secondaryText">
        ${
          objetivosElegidos === 2
            ? '¡Excelente! Identificaste ambos estímulos objetivo. En ConexIN se observa la precisión y el control inhibitorio sin apurar al participante.'
            : 'Haz clic en los elementos para probar la retroalimentación.'
        }
      </p>
    `;
  } else {
    const silabas = ['ma', 'ri', 'po', 'sa'];
    cont.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <p class="text-sm font-extrabold text-forest-950">Segmentación silábica · Palabra: "mariposa"</p>
        <span class="text-xs font-bold px-3 py-1 rounded-full bg-forest-100 text-forest-900">Sílabas marcadas: ${silabasMarcadas} / 4</span>
      </div>
      <img src="assets/img/mariposa-bosque.jpg" alt="Mariposa en el claro del bosque" class="w-full h-40 object-cover rounded-2xl mb-4 border border-calm-border" />
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        ${silabas
          .map((s, idx) => {
            const activa = idx < silabasMarcadas;
            return `
            <button
              type="button"
              onclick="marcarSilabaDemo(${idx + 1})"
              class="p-4 rounded-2xl border text-center transition-colors ${
                activa
                  ? 'bg-forest-900 border-forest-900 text-white'
                  : 'bg-calm-card border-calm-border hover:border-forest-700 text-forest-950'
              }"
            >
              <span class="text-xl font-extrabold block">${s}</span>
              <span class="text-[11px] opacity-80">Paso ${idx + 1}</span>
            </button>
          `;
          })
          .join('')}
      </div>
      <p id="feedback-demo" class="text-xs sm:text-sm font-semibold text-calm-secondaryText">
        ${
          silabasMarcadas === 4
            ? '¡Muy bien! "Ma-ri-po-sa" tiene 4 sílabas. Así se trabaja la segmentación silábica de forma visual y guiada.'
            : 'Toca cada paso para contar las sílabas de "mariposa".'
        }
      </p>
    `;
  }
}

function clicAtencionDemo(id, esObjetivo) {
  if (!seleccionadosAtencion.includes(id)) {
    seleccionadosAtencion.push(id);
  }
  renderRetoDemo();
  const fb = document.getElementById('feedback-demo');
  if (fb && !esObjetivo) {
    fb.textContent = 'Ese elemento es un distractor: en la prueba se registra la inhibición y se da una guía tranquila para volver al objetivo.';
  }
}

function marcarSilabaDemo(cantidad) {
  silabasMarcadas = cantidad;
  renderRetoDemo();
}

function reiniciarDemoBosque() {
  cargarRetoDemo(retoActual);
}

function responderConBaseProyecto(pregunta) {
  const q = pregunta.toLowerCase();

  if (q.includes('atención') || q.includes('inhibitorio') || q.includes('zorro') || q.includes('ardilla')) {
    return 'En <strong>Atención y Control Inhibitorio</strong>, el niño o niña recorre un sendero del bosque y selecciona solo <strong>zorro</strong> y <strong>ardilla</strong>, evitando distractores. Se registran atención sostenida, inhibición de respuestas irrelevantes y precisión.';
  }
  if (q.includes('ejecutiv') || q.includes('puente') || q.includes('cuerda') || q.includes('tabla') || q.includes('martillo')) {
    return 'En <strong>Funciones Ejecutivas</strong> se evalúan planificación, organización, ejecución y flexibilidad ante cambios inesperados, utilizando recursos como <strong>cuerda, tabla y martillo</strong>.';
  }
  if (q.includes('matemát') || q.includes('número') || q.includes('figura') || q.includes('posición')) {
    return 'El área de <strong>Razonamiento Lógico-Matemático</strong> incluye reconocimiento y orden de números (<strong>0 al 15</strong>), relaciones de posición (desde la perspectiva del árbol, al lado, abajo, lejos, cerca, arriba, delante, detrás, izquierda, derecha) y reconocimiento de figuras geométricas (<strong>círculo, triángulo, cuadrado y rectángulo</strong>).';
  }
  if (q.includes('lectoescritura') || q.includes('vocal') || q.includes('sílaba') || q.includes('fonema')) {
    return 'En <strong>Lectoescritura</strong> se evalúan vocales (A, E, I, O, U) y consonantes (R, S, M, L, P), sonido inicial (D, E, F, G) y final (A, O), asociación fonema-grafema (M, S, P, T), orden de acontecimientos (semilla hasta el árbol) y segmentación silábica (mariposa, auto, martillo, sol, nube).';
  }
  if (q.includes('comuna') || q.includes('etapa') || q.includes('rural') || q.includes('hospicio') || q.includes('pica')) {
    return 'ConexIN aborda brechas en comunas como <strong>Alto Hospicio, Pozo Almonte, Pica y Huara</strong> con niñeces de <strong>7 a 9 años</strong>, a través de <strong>6 etapas</strong>: articulación territorial, caracterización inicial, adaptación de EvalúVR, implementación y validación, mejora según resultados, y sistematización y transferencia.';
  }

  return 'ConexIN aplica 12 pruebas en un entorno de <strong>bosque en realidad inmersiva</strong> para evaluar habilidades cognitivas, lectoescritura y razonamiento lógico-matemático en niñeces neurodivergentes de 7 a 9 años en zonas rurales de Tarapacá.';
}

async function consultarIAExterna(pregunta) {
  try {
    const res = await fetch('api-conexin.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pregunta }),
    });
    if (!res.ok) throw new Error('Sin respuesta del servidor');
    const data = await res.json();
    return data.respuesta || responderConBaseProyecto(pregunta);
  } catch {
    return responderConBaseProyecto(pregunta);
  }
}

function usarPromptRapido(texto) {
  const input = document.getElementById('input-pregunta-ia');
  const salida = document.getElementById('respuesta-ia-conexin');
  if (!input || !salida) return;
  input.value = texto;
  salida.innerHTML = responderConBaseProyecto(texto);
}

document.addEventListener('DOMContentLoaded', () => {
  renderActividades();
  showComparison('territorial');
  cargarRetoDemo('atencion');

  const formIA = document.getElementById('form-ia-conexin');
  if (formIA) {
    formIA.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('input-pregunta-ia');
      const salida = document.getElementById('respuesta-ia-conexin');
      const texto = input.value.trim();
      if (!texto) return;
      salida.textContent = 'Consultando...';
      salida.innerHTML = await consultarIAExterna(texto);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarModal();
  });
});