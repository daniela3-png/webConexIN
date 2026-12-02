/**
 * ConexIN · Lógica principal unificada
 * - Batería EvalúVR (12 actividades)
 * - Ficheros Apilados: Comparativa (#proyecto), Ruta de Tarapacá y 6 Etapas
 * - Mini-Demo VR Interactivo de 3 áreas (Cognitiva, Lectoescritura, Lógico-Matemático)
 * - Consultor Rápido IA (/api/conexin + respaldo local)
 * - Atenuación progresiva del bosque en scroll y Accesibilidad Sensorial (90% - 130%)
 */

const ACTIVIDADES = {
  cognitivas: [
    {
      id: 1,
      nombre: 'Atención y Control Inhibitorio',
      guia: 'Zorro y Ardilla',
      imagen: 'img/vr-atencion.png',
      proposito:
        'Desplazarse por un sendero del bosque 360° seleccionando con Hand Tracking únicamente los estímulos objetivo e ignorando distractores del entorno.',
      estimulo:
        'Estímulos objetivo: Zorro y Ardilla (progreso de 10 aciertos), ignorando conejos, ciervos u hongos.',
      criterio:
        'Atención sostenida, inhibición de respuestas ante estímulos irrelevantes y precisión.',
      ajuste:
        'Señalización visual suave en verde al enfocar con la mano y retroalimentación amable sin sonidos bruscos.'
    },
    {
      id: 2,
      nombre: 'Memoria a Corto Plazo',
      guia: 'Exploración del Bosque',
      imagen: 'img/vr-memoria.png',
      proposito:
        'Observar secuencias visuales de hasta 10 segundos con elementos del bosque que luego desaparecen para evocarlos y seleccionarlos con las manos sin controles.',
      estimulo:
        'Secuencias visuales hasta 10 s: Hongo, Ardilla, Pájaro, Flor y Sol (con apoyo visual y auditivo guiado).',
      criterio:
        'Retención, evocación y recuperación de información visual y auditiva tras un intervalo breve.',
      ajuste:
        'Intervalo visualizado con ritmo calmo y selección sin presión punitiva ni sobresaltos.'
    },
    {
      id: 3,
      nombre: 'Funciones Ejecutivas',
      guia: 'Misión del Puente del Zorro',
      imagen: 'img/vr-ejecutivas.png',
      proposito:
        'Planificar una ruta, organizar recursos y construir un puente manipulando objetos con Hand Tracking para que el zorro cruce el río, adaptándose si el río crece.',
      estimulo:
        'Recursos reales de la ficha: Tabla (x3), Cuerda (x2) y Martillo (x1) ante evento inesperado de lluvia.',
      criterio:
        'Planificación, organización, ejecución, monitoreo y flexibilidad cognitiva ante cambios.',
      ajuste:
        'Apoyo visual paso a paso en carteles de madera (Planifica tu ruta / Recursos).'
    }
  ],
  lectoescritura: [
    {
      id: 4,
      nombre: 'Reconocer Vocales y Consonantes',
      guia: 'Zorro Orientador',
      imagen: 'img/vr-lectoescritura.png',
      proposito:
        'Identificar las letras que aparecen en elementos del bosque y clasificarlas como vocales o consonantes mediante selección directa con las manos.',
      estimulo:
        'Vocales (A, E, I, O, U) y Consonantes (R, S, M, L, P) integradas en manzanas, rocas y flores.',
      criterio:
        'Discriminación visual y categorización correcta entre vocales y consonantes.',
      ajuste:
        'Contraste alto entre letra y superficie natural para evitar fatiga visual.'
    },
    {
      id: 5,
      nombre: 'Sonido Inicial y Final',
      guia: 'Zorro Orientador',
      imagen: 'img/vr-lectoescritura.png',
      proposito:
        'Escuchar o visualizar una consigna y seleccionar el elemento del bosque que comienza o termina con el sonido indicado.',
      estimulo:
        'Sonido inicial: D, E, F, G · Sonido final: A, O (apoyado con ícono de audio en cartel).',
      criterio:
        'Conciencia fonológica inicial y final mediante asociación imagen-sonido.',
      ajuste:
        'Botón de repetición de audio libre para escuchar la palabra cuantas veces necesite.'
    },
    {
      id: 6,
      nombre: 'Asociar Fonema y Grafema',
      guia: 'Zorro Orientador',
      imagen: 'img/vr-lectoescritura.png',
      proposito:
        'Unir el sonido escuchado (fonema) con la letra que lo representa (grafema) en carteles de madera.',
      estimulo:
        "Consonantes clave de la batería: M, S, P, T (ej. sonido /m/ asociado a la letra 'm').",
      criterio:
        'Correspondencia exacta entre estímulo auditivo y representación gráfica.',
      ajuste:
        'Locución pausada y aislada de ruido ambiental del bosque.'
    },
    {
      id: 7,
      nombre: 'Orden de Acontecimientos',
      guia: 'Zorro Orientador',
      imagen: 'img/vr-lectoescritura.png',
      proposito:
        'Ordenar cronológicamente una secuencia de 4 imágenes según cómo ocurrieron los hechos en la naturaleza.',
      estimulo:
        'Secuencia oficial: Crecimiento desde la semilla hasta el árbol en 4 etapas numeradas.',
      criterio:
        'Comprensión temporal y secuenciación lógica de eventos.',
      ajuste:
        'Ranuras numeradas (1 al 4) con encaje guiado suave.'
    },
    {
      id: 8,
      nombre: 'Segmentación en Sílabas',
      guia: 'Zorro Orientador',
      imagen: 'img/vr-lectoescritura.png',
      proposito:
        'Dividir una palabra en sus sílabas tocando cada piedra del río como pasos o elementos.',
      estimulo:
        'Palabras de la ficha: Mariposa (ma-ri-po-sa), Auto, Martillo, Sol y Nube.',
      criterio:
        'Conciencia silábica y conteo correcto de golpes de voz.',
      ajuste:
        'Feedback visual luminoso en cada piedra del río al ser seleccionada.'
    }
  ],
  matematico: [
    {
      id: 9,
      nombre: 'Reconocimiento de Números',
      guia: 'Zorro Orientador',
      imagen: 'img/vr-matematico.png',
      proposito:
        'Identificar los números que aparecen en troncos y piedras del sendero seleccionando el indicado.',
      estimulo:
        'Rango numérico oficial de la batería: Números del 0 al 15 con apoyo sonoro.',
      criterio:
        'Identificación simbólica directa de cantidades y dígitos.',
      ajuste:
        'Números grandes con bordes luminosos diferenciados por color.'
    },
    {
      id: 10,
      nombre: 'Orden Numérico (0 al 15)',
      guia: 'Ardilla Exploradora',
      imagen: 'img/vr-matematico.png',
      proposito:
        'Ordenar una serie de números de manera ascendente (menor a mayor) o descendente en el sendero guiado del bosque.',
      estimulo:
        'Secuencias numéricas dentro del rango del 0 al 15 arrastrables hacia círculos base con Hand Tracking.',
      criterio:
        'Comprensión de magnitud, antecesor y sucesor numérico.',
      ajuste:
        'Zonas de destino iluminadas en verde suave para facilitar la motricidad sin controles.'
    },
    {
      id: 11,
      nombre: 'Relaciones Espaciales',
      guia: 'Zorro Orientador',
      imagen: 'img/vr-matematico.png',
      proposito:
        'Identificar la ubicación espacial de animales y objetos del bosque respecto a un punto de referencia.',
      estimulo:
        'Desde la perspectiva del árbol: al lado, abajo, arriba, delante, detrás, lejos, cerca, izquierda y derecha (ej. conejo detrás del árbol).',
      criterio:
        'Orientación espacial y comprensión de conceptos topológicos básicos.',
      ajuste:
        'Tarjetas ilustradas con texto claro y locución femenina pausada de apoyo.'
    },
    {
      id: 12,
      nombre: 'Figuras Geométricas en el Bosque',
      guia: 'Búho Sabio',
      imagen: 'img/vr-matematico.png',
      proposito:
        'Identificar y seleccionar figuras geométricas presentes en los elementos del entorno virtual 360°.',
      estimulo:
        'Figuras oficiales: Círculo, Triángulo, Cuadrado y Rectángulo integradas en troncos del bosque.',
      criterio:
        'Discriminación de formas geométricas básicas por sus atributos visuales.',
      ajuste:
        'Doble codificación (forma + color contrastante) y refuerzos positivos del Búho.'
    }
  ]
};

let inicializandoUI = true;

function animarCambioFicha(el) {
  if (!el || inicializandoUI) return;
  const preferReduced =
    (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
    document.body.classList.contains('no-motion');
  el.classList.remove('ficha-animada');
  if (preferReduced) return;
  void el.offsetWidth;
  el.classList.add('ficha-animada');
}

const ENFOQUES = {
  territorial: {
    titulo: 'Enfoque Principal · Equidad Territorial',
    subtitulo: 'Cobertura Psicopedagógica en Zonas Rurales y Alejadas',
    desc: 'El objetivo central de ConexIN es democratizar el acceso a evaluaciones psicopedagógicas especializadas en comunas alejadas de Tarapacá (Pozo Almonte, Pica, Huara y Alto Hospicio), en alianza con Fundación Collahuasi & Centro Pampa, superando la escasez de especialistas y las barreras geográficas.',
    puntos: [
      'Lleva evaluación especializada directamente a escuelas rurales y fundaciones locales.',
      'Evita traslados largos y costosos hacia Iquique para las familias de zonas aisladas.',
      'Construye un protocolo territorial transferible y escalable a otras comunas.',
      'Articula a Santo Tomás Iquique con actores comunitarios reales del Tamarugal.'
    ],
    stat: 'Implementación directa en 4 comunas de Tarapacá con 10 participantes, 2 profesionales y 1 directivo por institución.',
    imagen: 'img/mapa-tarapaca.jpg',
    imagenAlt: 'Mapa de la Región de Tarapacá destacando Alto Hospicio, Pozo Almonte, Pica y Huara',
    imagenTitulo: 'Cobertura Territorial · Región de Tarapacá',
    imagenFit: 'object-contain bg-white',
    badge: 'Justicia Territorial · Tarapacá'
  },
  conexin: {
    titulo: 'Arquitectura Técnica · Visores Autónomos Meta Quest 3 (Sin PC)',
    subtitulo: 'Entorno 360°, Hand Tracking y Desplazamiento Guiado Automático',
    desc: 'Evolución de EvaluVR 2025 desarrollada en Godot 4.7 (C# & .NET 8) para visores autónomos Meta Quest 3 sin PC externo. El entorno 360° evita fatiga visual o sobreestimulación mediante sesiones de 15 a 20 minutos con locución femenina suave.',
    puntos: [
      'Reduce la ansiedad evaluativa: "Evaluar no es etiquetar, es comprender para apoyar."',
      'Hand Tracking sin controles físicos y desplazamiento guiado automático por el sendero.',
      'Locución femenina suave, refuerzos positivos y baja carga visual/auditiva (15 a 20 min).',
      'Trazabilidad automatizada de métricas de desempeño e inhibición en Godot 4.7.'
    ],
    stat: 'Portabilidad total sin cables ni PC externo, diseñada para aulas rurales junto a niñas y niños con TEA y/o Discapacidad Intelectual.',
    imagen: 'img/logo-godot.jpg',
    imagenAlt: 'Motor Godot 4.7 utilizado para desarrollar el entorno virtual 360° de ConexIN',
    imagenTitulo: 'Arquitectura Técnica · Godot 4.7 (C# & .NET 8)',
    imagenFit: 'object-cover',
    badge: 'Godot 4.7 · Quest 3 · Sin PC Externo'
  },
  tradicional: {
    titulo: 'Modelo Tradicional · Barreras Actuales',
    subtitulo: 'Centralización Urbana y Pruebas en Papel y Lápiz',
    desc: 'El modelo convencional concentra los equipos especializados en grandes centros urbanos y depende de instrumentos estandarizados en papel que suelen generar frustración en niños con necesidades educativas especiales.',
    puntos: [
      'Baja cobertura de especialistas residentes en comunas rurales del interior.',
      'Alta demanda de motricidad fina con lápiz y lectura extensa en escritorio.',
      'Ambiente formal que incrementa la fatiga cognitiva y el rechazo en niñeces CEA.',
      'Corrección manual prolongada que retrasa la entrega de apoyos oportunos.'
    ],
    stat: 'Brecha doble: dificultad geográfica para acceder al especialista y barreras sensoriales en el instrumento.',
    imagen: 'img/escuela-rural.jpg',
    imagenAlt: 'Contexto educativo en terreno y brecha territorial en zonas rurales de Tarapacá',
    imagenTitulo: 'Contexto Real en Terreno · Brecha Territorial',
    imagenFit: 'object-cover',
    badge: 'Brecha de Acceso en Terreno'
  }
};

/* ==================== FICHERO 1: SELECTOR TERRITORIAL INTERACTIVO (RUTA DE TARAPACÁ) ==================== */
const COMUNAS_TARAPACA = {
  'alto-hospicio': {
    numero: '01',
    comuna: 'Alto Hospicio',
    etiqueta: 'Comuna Piloto · Urbano-Periférico',
    institucion: 'Escuela Especial Simón Bolívar',
    estado: 'Implementación Piloto Activa',
    contexto:
      'Establecimiento de educación especial en sector urbano-periférico con alta demanda de apoyos especializados. La batería EvalúVR en Meta Quest 3 se traslada directamente al aula en sesiones breves de 15 a 20 minutos con Hand Tracking sin controles.',
    cobertura: {
      participantes: '10 participantes (7 a 9 años)',
      profesionales: '2 profesionales entrevistados',
      directivo: '1 cargo directivo'
    },
    foco: 'Validación inicial de accesibilidad sensorial, interacción sin mandos en Godot 4.7 y pertinencia clínica para estudiantes con CEA y Discapacidad Intelectual.'
  },
  'pozo-almonte': {
    numero: '02',
    comuna: 'Pozo Almonte',
    etiqueta: 'Comuna Rural · Capital Provincial del Tamarugal',
    institucion: 'Escuela General Básica',
    estado: 'Validación en Aula Rural',
    contexto:
      'Capital provincial del Tamarugal con comunidades educativas que enfrentan distancias relevantes respecto de Iquique. Permite contrastar la portabilidad del entorno 360° autónomo en aulas rurales sin necesidad de infraestructura compleja.',
    cobertura: {
      participantes: '10 participantes (7 a 9 años)',
      profesionales: '2 profesionales entrevistados',
      directivo: '1 cargo directivo'
    },
    foco: 'Evaluación de factibilidad logística en terreno, autonomía del visor Meta Quest 3 y experiencia de uso en contexto escolar rural.'
  },
  pica: {
    numero: '03',
    comuna: 'Pica y Tamarugal',
    etiqueta: 'Zona Interior · Alianza Estratégica',
    institucion: 'Fundación Collahuasi & Centro Pampa',
    estado: 'Alianza Comunitaria Activa',
    contexto:
      'Articulación territorial en el interior de Tarapacá junto a Fundación Collahuasi & Centro Pampa, brindando atención especializada en Condición del Espectro Autista (CEA) y condiciones del neurodesarrollo en localidades alejadas.',
    cobertura: {
      participantes: '10 participantes (7 a 9 años)',
      profesionales: '2 profesionales entrevistados',
      directivo: '1 cargo directivo'
    },
    foco: 'Pertinencia neurodivergente, validación interdisciplinaria con equipos locales y acompañamiento centrado en comprender para apoyar.'
  },
  huara: {
    numero: '04',
    comuna: 'Huara',
    etiqueta: 'Extensión Rural · Localidades Dispersas',
    institucion: 'Red de Transferencia Territorial',
    estado: 'Proyección y Transferencia',
    contexto:
      'Localidades rurales extensas y dispersas del Tamarugal donde las barreras geográficas limitan el acceso continuo a especialistas en psicopedagogía. ConexIN proyecta su protocolo transferible hacia estas comunidades.',
    cobertura: {
      participantes: 'Modelo de 10 participantes (7 a 9 años)',
      profesionales: '2 profesionales locales',
      directivo: '1 cargo directivo'
    },
    foco: 'Sistematización del protocolo replicable para expandir la cobertura psicopedagógica portátil hacia sectores aislados de Tarapacá.'
  }
};

const COMUNA_ORDEN = ['alto-hospicio', 'pozo-almonte', 'pica', 'huara'];
let comunaActual = 'alto-hospicio';

function selectComuna(key) {
  if (!COMUNAS_TARAPACA[key]) return;
  comunaActual = key;

  const activeIdx = COMUNA_ORDEN.indexOf(key);
  const progressBar = document.getElementById('ruta-progreso-linea');
  if (progressBar) {
    const pct = COMUNA_ORDEN.length > 1 ? (activeIdx / (COMUNA_ORDEN.length - 1)) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  }

  COMUNA_ORDEN.forEach((k, idx) => {
    const btn = document.getElementById(`ruta-btn-${k}`);
    if (!btn) return;
    const active = k === key;
    const passed = idx < activeIdx;
    btn.setAttribute('aria-selected', String(active));

    const nodo = btn.querySelector('.ruta-nodo');
    const titleSpan = btn.querySelector('span:nth-child(2)');
    if (nodo) {
      nodo.className = active
        ? 'ruta-nodo w-12 h-12 rounded-full bg-ambercalm-500 text-forest-950 border-4 border-white shadow-md flex items-center justify-center font-extrabold text-sm transition-all ruta-node-active scale-105'
        : passed
          ? 'ruta-nodo w-12 h-12 rounded-full bg-forest-800 text-white border-4 border-white shadow-sm flex items-center justify-center font-extrabold text-sm transition-all'
          : 'ruta-nodo w-12 h-12 rounded-full bg-white text-forest-900 border-2 border-calm-border group-hover:border-forest-700 shadow-sm flex items-center justify-center font-extrabold text-sm transition-all';
    }
    if (titleSpan) {
      titleSpan.className = active
        ? 'mt-2.5 text-xs sm:text-sm font-extrabold text-forest-950'
        : 'mt-2.5 text-xs sm:text-sm font-bold text-calm-secondaryText group-hover:text-forest-950';
    }
  });

  renderComunaPanel();
}

function renderComunaPanel() {
  const panel = document.getElementById('panel-ruta-tarapaca');
  const data = COMUNAS_TARAPACA[comunaActual];
  if (!panel || !data) return;

  panel.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-calm-border">
      <div class="flex flex-wrap items-center gap-2.5">
        <span class="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-forest-950 text-ambercalm-400">
          Estación ${data.numero} · ${data.etiqueta}
        </span>
        <span class="text-xs font-bold px-3 py-1 rounded-full bg-forest-100 text-forest-900 border border-forest-200">
          ${data.estado}
        </span>
      </div>
      <span class="text-xs font-bold text-forest-700">${data.institucion}</span>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center my-auto py-3">
      <div class="lg:col-span-7 space-y-2.5">
        <h3 class="text-2xl sm:text-3xl font-extrabold text-forest-950">${data.comuna}</h3>
        <p class="text-sm sm:text-base text-calm-secondaryText leading-relaxed">
          ${data.contexto}
        </p>
      </div>

      <div class="lg:col-span-5 bg-forest-950 text-white rounded-2xl p-4 sm:p-5 border border-forest-800 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <span class="text-xs font-bold uppercase tracking-wider text-forest-200">Cobertura por Institución</span>
          <span class="text-xs font-bold text-ambercalm-400">Protocolo Oficial</span>
        </div>
        <dl class="space-y-2.5 text-xs sm:text-sm">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pb-2 border-b border-white/10">
            <dt class="text-forest-200 font-medium">Niñeces evaluadas</dt>
            <dd class="font-extrabold text-white sm:text-right">${data.cobertura.participantes}</dd>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pb-2 border-b border-white/10">
            <dt class="text-forest-200 font-medium">Entrevistas clínicas</dt>
            <dd class="font-extrabold text-white sm:text-right">${data.cobertura.profesionales}</dd>
          </div>
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <dt class="text-forest-200 font-medium">Validación territorial</dt>
            <dd class="font-extrabold text-ambercalm-400 sm:text-right">${data.cobertura.directivo}</dd>
          </div>
        </dl>
      </div>
    </div>

    <div class="pt-3 border-t border-calm-border flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
      <span class="text-xs font-extrabold uppercase tracking-wider text-forest-800 shrink-0">Foco de Intervención Territorial:</span>
      <p class="text-xs sm:text-sm text-calm-darkText">${data.foco}</p>
    </div>
  `;
  animarCambioFicha(panel);
}

/* ==================== FICHERO 2: STEPPER APILADO (6 ETAPAS DEL MODELO TERRITORIAL) ==================== */
const ETAPAS_MODELO = [
  {
    numero: 1,
    titulo: 'Articulación Territorial',
    subtitulo: 'Coordinación ética y comunitaria',
    descripcion:
      'Planificación y coordinación ética con Fundación Collahuasi, Centro Pampa, escuelas rurales, familias y equipos locales en Alto Hospicio, Pozo Almonte, Pica y Huara.',
    detalle: 'Establecimiento de acuerdos institucionales, consentimientos y pertinencia sociocultural.'
  },
  {
    numero: 2,
    titulo: 'Caracterización Inicial',
    subtitulo: 'Levantamiento contextual y clínico',
    descripcion:
      'Levantamiento de antecedentes psicopedagógicos, contextuales, sensoriales y tecnológicos de los 10 participantes por institución y sus comunidades educativas.',
    detalle: 'Identificación de necesidades de apoyo en CEA, Discapacidad Intelectual y neurodivergencia.'
  },
  {
    numero: 3,
    titulo: 'Adaptación de EvalúVR',
    subtitulo: 'Diseño en Godot 4.7 y entorno 360°',
    descripcion:
      'Ajuste sensorial y pedagógico de las 12 actividades en el bosque virtual 360° desarrollado en Godot 4.7 (C# & .NET 8), calibrando estímulos calmos y Hand Tracking sin controles.',
    detalle: 'Verificación de tiempos de sesión de 15 a 20 minutos sin sobrecarga visual o auditiva.'
  },
  {
    numero: 4,
    titulo: 'Implementación y Validación',
    subtitulo: 'Aplicación en terreno con Meta Quest 3',
    descripcion:
      'Aplicación directa en escuelas y centros aliados registrando accesibilidad, experiencia de uso, interacción con las manos, pertinencia pedagógica y factibilidad operativa.',
    detalle: 'Incluye entrevistas a 2 profesionales y 1 cargo directivo por cada institución socia.'
  },
  {
    numero: 5,
    titulo: 'Mejora según Resultados',
    subtitulo: 'Iteración clínica y tecnológica',
    descripcion:
      'Análisis interdisciplinario entre Psicopedagogía e Ingeniería en Informática a partir del desempeño observado y la retroalimentación de especialistas en terreno.',
    detalle: 'Refinamiento de mecánicas en C#, claridad de consignas auditivas y ajustes ergonómicos.'
  },
  {
    numero: 6,
    titulo: 'Sistematización y Transferencia',
    subtitulo: 'Protocolo replicable para zonas aisladas',
    descripcion:
      'Elaboración de un protocolo territorial replicable y difusión de resultados para escalar la evaluación psicopedagógica inmersiva hacia nuevas comunas rurales de Tarapacá.',
    detalle: 'Transferencia de conocimiento y fortalecimiento de redes educativas regionales.'
  }
];

let etapaActual = 1;

function selectEtapa(num) {
  if (num < 1 || num > ETAPAS_MODELO.length) return;
  etapaActual = num;
  renderStepperEtapas();
}

function stepEtapa(delta) {
  const next = etapaActual + delta;
  if (next < 1 || next > ETAPAS_MODELO.length) return;
  etapaActual = next;
  renderStepperEtapas();
}

function renderStepperEtapas() {
  ETAPAS_MODELO.forEach((et) => {
    const btn = document.getElementById(`step-btn-${et.numero}`);
    if (!btn) return;
    const isActive = et.numero === etapaActual;
    const isPast = et.numero < etapaActual;
    btn.setAttribute('aria-current', isActive ? 'step' : 'false');

    const badge = btn.querySelector('.step-badge');
    if (badge) {
      badge.className = isActive
        ? 'step-badge w-7 h-7 rounded-full bg-ambercalm-500 text-forest-950 font-extrabold text-xs flex items-center justify-center shrink-0'
        : isPast
          ? 'step-badge w-7 h-7 rounded-full bg-forest-700 text-white font-extrabold text-xs flex items-center justify-center shrink-0'
          : 'step-badge w-7 h-7 rounded-full bg-white/15 text-white font-extrabold text-xs flex items-center justify-center shrink-0';
    }

    btn.className = isActive
      ? 'fichero-tab flex items-center gap-2.5 px-3.5 py-2.5 rounded-t-2xl bg-white text-forest-950 border border-b-0 border-calm-border border-t-4 border-t-ambercalm-500 shadow-md text-left transition-all'
      : isPast
        ? 'fichero-tab flex items-center gap-2.5 px-3.5 py-2.5 rounded-t-2xl bg-forest-800/95 hover:bg-forest-800 text-white border border-forest-700 shadow-sm text-left transition-all'
        : 'fichero-tab flex items-center gap-2.5 px-3.5 py-2.5 rounded-t-2xl bg-forest-950/85 hover:bg-forest-900 text-forest-100 border border-forest-800 shadow-sm text-left transition-all';
  });

  const panel = document.getElementById('panel-etapa-actual');
  const data = ETAPAS_MODELO.find((e) => e.numero === etapaActual);
  if (!panel || !data) return;

  panel.innerHTML = `
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-calm-border mb-4">
      <div>
        <span class="text-xs font-extrabold uppercase tracking-wider text-forest-700">
          Etapa ${data.numero} de ${ETAPAS_MODELO.length} · ${data.subtitulo}
        </span>
        <h4 class="text-xl sm:text-2xl font-extrabold text-forest-950 mt-0.5">${data.numero}. ${data.titulo}</h4>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onclick="stepEtapa(-1)"
          ${etapaActual === 1 ? 'disabled' : ''}
          class="min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border border-calm-border bg-white hover:bg-calm-muted text-forest-950 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ← Anterior
        </button>
        <button
          type="button"
          onclick="stepEtapa(1)"
          ${etapaActual === ETAPAS_MODELO.length ? 'disabled' : ''}
          class="min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold bg-forest-950 hover:bg-forest-800 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Siguiente →
        </button>
      </div>
    </div>
    <p class="text-sm sm:text-base text-calm-secondaryText leading-relaxed mb-3">${data.descripcion}</p>
    <p class="text-xs sm:text-sm font-semibold text-forest-900 bg-forest-50/90 border border-forest-200/80 rounded-xl px-4 py-2.5">
      ✓ Resultado esperado: ${data.detalle}
    </p>
  `;
  animarCambioFicha(panel);
}

/* ==================== BATERÍA EVALÚVR ==================== */
let currentArea = 'cognitivas';
let currentActivityId = 1;

function changeArea(areaKey) {
  currentArea = areaKey;

  ['cognitivas', 'lectoescritura', 'matematico'].forEach((key) => {
    const btn = document.getElementById(`area-btn-${key}`);
    if (!btn) return;
    const isSelected = key === areaKey;
    btn.setAttribute('aria-selected', String(isSelected));
    btn.className = isSelected
      ? 'min-h-[44px] px-5 py-2.5 rounded-2xl font-bold text-sm bg-ambercalm-400 text-forest-950 flex items-center gap-2 shadow-sm transition-all'
      : 'min-h-[44px] px-5 py-2.5 rounded-2xl font-bold text-sm bg-white/10 text-white hover:bg-white/20 flex items-center gap-2 transition-all';
  });

  currentActivityId = ACTIVIDADES[areaKey][0].id;
  renderActivitiesList();
  renderActivityDetail();
}

function renderActivitiesList() {
  const container = document.getElementById('lista-actividades');
  if (!container) return;
  container.innerHTML = '';

  ACTIVIDADES[currentArea].forEach((act) => {
    const isCurrent = act.id === currentActivityId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.id = `act-btn-${act.id}`;
    btn.setAttribute('aria-selected', String(isCurrent));
    btn.className = `min-h-[48px] w-full text-left py-3 px-4 rounded-2xl font-bold text-sm flex items-center justify-between gap-2 transition-all ${isCurrent
        ? 'bg-ambercalm-400 text-forest-950 shadow-md sm:translate-x-1'
        : 'bg-white/10 text-white hover:bg-white/15'
      }`;
    btn.onclick = () => {
      currentActivityId = act.id;
      renderActivitiesList();
      renderActivityDetail();
    };

    btn.innerHTML = `
      <span class="truncate sm:whitespace-normal">${act.id}. ${act.nombre}</span>
      <span class="text-xs shrink-0 ${isCurrent ? 'text-forest-950' : 'text-forest-200'}">Ver ficha →</span>
    `;
    container.appendChild(btn);
  });
}

function renderActivityDetail() {
  const container = document.getElementById('detalle-actividad');
  if (!container) return;
  const act = ACTIVIDADES[currentArea].find((a) => a.id === currentActivityId);
  if (!act) return;

  container.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-calm-border">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-forest-700">Ficha Técnica Oficial · EvalúVR</span>
          <h3 class="text-xl sm:text-2xl font-extrabold text-forest-950 mt-0.5">${act.id}. ${act.nombre}</h3>
        </div>
        <div class="bg-forest-50 border border-forest-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold text-forest-900">
          Guía: ${act.guia}
        </div>
      </div>

      <div class="rounded-2xl overflow-hidden border border-calm-border bg-forest-950/5 p-2 flex flex-col items-center justify-center">
        <img src="${act.imagen}"
             alt="Lámina visual de ${act.nombre}"
             onclick="abrirImagenModal('${act.imagen}', '${act.id}. ${act.nombre}')"
             title="Haz clic para ampliar la lámina"
             class="w-full h-48 sm:h-52 object-contain rounded-xl cursor-zoom-in transition-transform hover:scale-[1.01]"
             onerror="this.parentElement.style.display='none'">
        <span class="text-[11px] font-semibold text-forest-800 mt-1.5 text-center">Haz clic sobre la lámina para verla en tamaño completo</span>
      </div>

      <div class="space-y-3 text-xs sm:text-sm pb-2">
        <div class="p-3.5 rounded-2xl bg-calm-muted border border-calm-border">
          <span class="font-bold text-forest-900 uppercase text-xs block mb-1">Relato de la Actividad:</span>
          <p class="text-calm-secondaryText font-medium">${act.proposito}</p>
        </div>

        <div class="p-3.5 rounded-2xl bg-forest-50 border border-forest-200/60">
          <span class="font-bold text-forest-800 uppercase text-xs block mb-1">Estímulos en Bosque 360° (Godot 4.7 · Quest 3):</span>
          <p class="text-forest-950 font-medium">${act.estimulo}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
          <div class="p-3.5 rounded-2xl bg-calm-muted border border-calm-border">
            <span class="font-bold text-calm-darkText uppercase text-xs block mb-1">Habilidad Evaluada:</span>
            <p class="text-calm-secondaryText">${act.criterio}</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-ambercalm-400/10 border border-ambercalm-500/30">
            <span class="font-bold text-ambercalm-600 uppercase text-xs block mb-1">Diseño de Baja Sobrecarga:</span>
            <p class="text-calm-darkText">${act.ajuste}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-4 pt-3.5 pb-1 border-t border-calm-border flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
      <span>Sesiones de 15 a 20 min · Hand Tracking sin controles</span>
      <span class="font-bold text-forest-700">Psicopedagogía + Ing. Informática UST</span>
    </div>
  `;
  animarCambioFicha(container);
}

/* ==================== MÉTRICAS SENSORIALES VR (#bateria) ==================== */
const METRICAS_VR = {
  sesion:
    'Sesiones breves de 15 a 20 minutos con locución femenina suave y refuerzos positivos, evitando fatiga visual o sobreestimulación.',
  control:
    'Hand Tracking (interacción natural con las manos sin controles físicos) y desplazamiento guiado automático por el sendero del bosque.',
  motor:
    'Visores autónomos Meta Quest 3 (sin PC externo) ejecutando Godot 4.7 (C# & .NET 8) en entorno 360° con trazabilidad de métricas de desempeño.'
};

function selectMetricaVR(key) {
  const detail = document.getElementById('metrica-vr-detalle');
  if (detail && METRICAS_VR[key]) {
    detail.textContent = METRICAS_VR[key];
  }
  ['sesion', 'control', 'motor'].forEach((k) => {
    const btn = document.getElementById(`metric-btn-${k}`);
    if (!btn) return;
    const active = k === key;
    btn.className = active
      ? 'w-full text-left p-3 rounded-xl bg-white/10 border border-ambercalm-400/50 transition-all'
      : 'w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all';
  });
}

/* ==================== FICHERO 3: COMPARATIVA DE ENFOQUES (#proyecto) ==================== */
function showComparison(tipo) {
  const panel = document.getElementById('panel-comparativa');
  const data = ENFOQUES[tipo];
  if (!panel || !data) return;

  ['territorial', 'conexin', 'tradicional'].forEach((key) => {
    const btn = document.getElementById(`tab-${key}-enfoque`);
    if (!btn) return;
    const isSelected = key === tipo;
    btn.setAttribute('aria-selected', String(isSelected));
    btn.className = isSelected
      ? 'fichero-tab px-4 sm:px-5 py-3 rounded-t-2xl text-xs sm:text-sm font-bold bg-calm-base text-forest-950 border border-b-0 border-calm-border border-t-4 border-t-ambercalm-500 shadow-md transition-all flex items-center justify-center text-center w-full sm:w-auto'
      : 'fichero-tab px-4 sm:px-5 py-3 rounded-t-2xl text-xs sm:text-sm font-bold bg-forest-900/90 hover:bg-forest-800 text-forest-100 hover:text-white border border-white/15 shadow-sm transition-all flex items-center justify-center text-center w-full sm:w-auto';
  });

  panel.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
      <div class="md:col-span-7 space-y-4">
        <span class="text-xs font-bold uppercase tracking-wider text-forest-700 bg-forest-50 px-3 py-1 rounded-md inline-block">
          ${data.titulo}
        </span>
        <h3 class="text-2xl font-extrabold text-forest-950">${data.subtitulo}</h3>
        <p class="text-sm text-calm-secondaryText leading-relaxed">${data.desc}</p>

        <ul class="space-y-2 text-xs sm:text-sm text-calm-darkText pt-2">
          ${data.puntos
      .map(
        (p) => `<li class="flex items-start gap-2.5">
                <span class="text-forest-700 font-bold shrink-0">✓</span>
                <span>${p}</span>
              </li>`
      )
      .join('')}
        </ul>
      </div>

      <div class="md:col-span-5 bg-calm-muted/90 p-4 sm:p-5 rounded-2xl border border-calm-border text-center space-y-3">
        <div class="overflow-hidden rounded-xl border border-calm-border bg-white shadow-soft">
          <img
            src="${data.imagen}"
            alt="${data.imagenAlt}"
            onclick="abrirImagenModal(this.src, '${data.imagenTitulo}')"
            class="w-full h-48 sm:h-52 ${data.imagenFit} cursor-zoom-in transition-transform hover:scale-[1.02]"
          />
        </div>
        <span class="text-[11px] font-bold text-forest-800 block">Haz clic para ampliar</span>
        <span class="text-xs font-extrabold uppercase text-forest-950 block">${data.badge}</span>
        <p class="text-xs text-calm-secondaryText leading-relaxed">${data.stat}</p>
      </div>
    </div>
  `;
  animarCambioFicha(panel);
}

/* ==================== MINI-DEMO VR INTERACTIVO DE 3 ÁREAS ==================== */
let retoActual = 'atencion';
let seleccionadosAtencion = [];
let ultimoClicAtencionId = null;
let silabasMarcadas = 0;
let secuenciaNumericaSeleccionada = [];
let feedbackMatematico = '';

function cargarRetoDemo(tipo) {
  retoActual = tipo;
  seleccionadosAtencion = [];
  ultimoClicAtencionId = null;
  silabasMarcadas = 0;
  secuenciaNumericaSeleccionada = [];
  feedbackMatematico = '';

  const btnMap = {
    atencion: 'btn-reto-atencion',
    silabas: 'btn-reto-silabas',
    matematico: 'btn-reto-matematico'
  };

  Object.entries(btnMap).forEach(([key, id]) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    const active = key === tipo;
    btn.setAttribute('aria-selected', String(active));
    btn.className = active
      ? 'min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-forest-950 text-ambercalm-400 shadow-sm transition-all text-left sm:text-center'
      : 'min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-white hover:bg-forest-50 text-forest-950 border border-calm-border shadow-sm transition-all text-left sm:text-center';
  });

  renderRetoDemo();
}

function renderDemoFeedbackBar(mensaje, completado = false) {
  const sparkles = completado
    ? `<span class="inline-flex items-center gap-1 mr-2 align-middle" aria-hidden="true">
         <span class="w-2 h-2 rounded-full bg-emerald-500 demo-sparkle-dot"></span>
         <span class="w-2.5 h-2.5 rounded-full bg-ambercalm-400 demo-sparkle-dot" style="animation-delay: 0.4s;"></span>
         <span class="w-2 h-2 rounded-full bg-emerald-600 demo-sparkle-dot" style="animation-delay: 0.8s;"></span>
       </span>`
    : '';

  return `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl px-4 py-3 border transition-colors ${
      completado
        ? 'bg-emerald-50/95 border-emerald-500/60 shadow-sm'
        : 'bg-calm-muted/75 border-calm-border'
    }">
      <p id="feedback-demo" class="text-xs sm:text-sm font-semibold ${completado ? 'text-emerald-950' : 'text-forest-900'}">${sparkles}${mensaje}</p>
      <button
        type="button"
        onclick="reiniciarDemoBosque()"
        class="min-h-[44px] w-full sm:w-auto px-4 py-2 rounded-xl border border-calm-border bg-white hover:bg-forest-900 hover:text-white text-forest-950 font-bold text-xs transition-colors shrink-0"
      >
        ↻ Reiniciar reto
      </button>
    </div>
  `;
}

function renderRetoDemo() {
  const cont = document.getElementById('contenedor-reto-demo');
  if (!cont) return;

  if (retoActual === 'atencion') {
    const opciones = [
      { id: 'zorro', emoji: '🦊', label: 'Zorro', objetivo: true },
      { id: 'conejo', emoji: '🐇', label: 'Conejo (distractor)', objetivo: false },
      { id: 'ardilla', emoji: '🐿️', label: 'Ardilla', objetivo: true },
      { id: 'hongo', emoji: '🍄', label: 'Hongo (distractor)', objetivo: false }
    ];
    const objetivosElegidos = seleccionadosAtencion.filter((x) => x === 'zorro' || x === 'ardilla').length;
    const completado = objetivosElegidos === 2;

    cont.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
        <div class="lg:col-span-5 bg-forest-950/5 rounded-2xl p-2.5 border border-calm-border flex flex-col items-center justify-center">
          <img src="img/vr-atencion.png" alt="Escena del bosque virtual con zorro y ardilla" onclick="abrirImagenModal(this.src, 'Mini-Demo · Área Cognitiva: Atención e Inhibición')" class="w-full h-auto max-h-[260px] object-contain rounded-xl cursor-zoom-in" />
          <span class="text-[11px] font-bold text-forest-800 mt-1.5 text-center">Clic para ampliar referencia en 360°</span>
        </div>
        <div class="lg:col-span-7 flex flex-col justify-center gap-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-forest-700 block">Área 1 · Cognitiva (Atención e Inhibición)</span>
              <p class="text-sm sm:text-base font-extrabold text-forest-950">Selecciona solo Zorro y Ardilla</p>
            </div>
            <span class="text-xs font-extrabold px-3 py-1 rounded-full transition-colors ${
              completado
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-400'
                : 'bg-forest-100 text-forest-900'
            }">Objetivos: ${objetivosElegidos} / 2</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            ${opciones
        .map((op) => {
          const marcada = seleccionadosAtencion.includes(op.id);
          const recienAcertada = marcada && op.objetivo && ultimoClicAtencionId === op.id;
          return `
                <button
                  type="button"
                  onclick="clicAtencionDemo('${op.id}', ${op.objetivo})"
                  class="demo-card-interactive min-h-[92px] p-3 sm:p-3.5 rounded-2xl text-center ${
                    marcada
                      ? op.objetivo
                        ? `bg-emerald-50 border-2 border-emerald-600 text-forest-950 shadow-sm ${recienAcertada ? 'demo-acierto-bounce' : ''}`
                        : 'bg-ambercalm-400/20 border-2 border-ambercalm-500 text-forest-950'
                      : 'bg-white border border-calm-border hover:border-forest-700 hover:bg-forest-50/40 text-calm-darkText'
                  }"
                >
                  <span class="text-3xl block mb-1">${op.emoji}</span>
                  <span class="text-xs font-bold block leading-tight">${op.label}</span>
                </button>
              `;
        })
        .join('')}
          </div>
          ${renderDemoFeedbackBar(
          completado
            ? '✓ ¡Excelente! Completaste 2 / 2 estímulos objetivo. En ConexIN se registra la precisión y el control inhibitorio sin apurar al participante.'
            : 'Toca los animales objetivo e ignora los distractores para ver la retroalimentación inmediata.',
          completado
        )}
        </div>
      </div>
    `;
  } else if (retoActual === 'silabas') {
    const silabas = ['ma', 'ri', 'po', 'sa'];
    cont.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
        <div class="lg:col-span-5 bg-forest-950/5 rounded-2xl p-2.5 border border-calm-border flex flex-col items-center justify-center">
          <img src="img/vr-lectoescritura.png" alt="Piedras del río para segmentación de sílabas en ConexIN" onclick="abrirImagenModal(this.src, 'Mini-Demo · Área Lectoescritura: Segmentación de Sílabas')" class="w-full h-auto max-h-[260px] object-contain rounded-xl cursor-zoom-in" />
          <span class="text-[11px] font-bold text-forest-800 mt-1.5 text-center">Clic para ampliar referencia en 360°</span>
        </div>
        <div class="lg:col-span-7 flex flex-col justify-center gap-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-forest-700 block">Área 2 · Lectoescritura (Segmentación Silábica)</span>
              <p class="text-sm sm:text-base font-extrabold text-forest-950">Toca cada piedra del río: "mariposa"</p>
            </div>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-forest-100 text-forest-900">Sílabas: ${silabasMarcadas} / 4</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            ${silabas
        .map((s, idx) => {
          const activa = idx < silabasMarcadas;
          return `
                <button
                  type="button"
                  onclick="marcarSilabaDemo(${idx + 1})"
                  class="min-h-[84px] p-3 sm:p-3.5 rounded-2xl border text-center transition-colors ${activa
              ? 'bg-forest-900 border-forest-900 text-white'
              : 'bg-white border-calm-border hover:border-forest-700 text-forest-950'
            }"
                >
                  <span class="text-xl font-extrabold block">${s}</span>
                  <span class="text-[11px] opacity-80">Piedra ${idx + 1}</span>
                </button>
              `;
        })
        .join('')}
          </div>
          ${renderDemoFeedbackBar(
          silabasMarcadas === 4
            ? '✓ ¡Muy bien! "Ma-ri-po-sa" tiene 4 sílabas. Así se evalúa la conciencia silábica mediante Hand Tracking sin controles.'
            : 'Toca las piedras en orden para contar los golpes de voz de "mariposa".'
        )}
        </div>
      </div>
    `;
  } else {
    const numerosDisponibles = [12, 3, 9, 6];
    const ordenEsperado = [3, 6, 9, 12];
    const completado = secuenciaNumericaSeleccionada.length === ordenEsperado.length;

    cont.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
        <div class="lg:col-span-5 bg-forest-950/5 rounded-2xl p-2.5 border border-calm-border flex flex-col items-center justify-center">
          <img src="img/vr-matematico.png" alt="Escena del bosque virtual de Razonamiento Lógico-Matemático" onclick="abrirImagenModal(this.src, 'Mini-Demo · Área Lógico-Matemático: Orden Numérico 0–15')" class="w-full h-auto max-h-[260px] object-contain rounded-xl cursor-zoom-in" />
          <span class="text-[11px] font-bold text-forest-800 mt-1.5 text-center">Clic para ampliar referencia en 360°</span>
        </div>
        <div class="lg:col-span-7 flex flex-col justify-center gap-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-forest-700 block">Área 3 · Lógico-Matemático (Rango 0 al 15)</span>
              <p class="text-sm sm:text-base font-extrabold text-forest-950">Ordena los troncos de menor a mayor</p>
            </div>
            <span class="text-xs font-bold px-3 py-1 rounded-full bg-forest-100 text-forest-900">Ordenados: ${secuenciaNumericaSeleccionada.length} / 4</span>
          </div>

          <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap bg-forest-950/5 border border-calm-border rounded-2xl p-2.5 sm:p-3">
            <span class="text-xs font-bold text-forest-800 mr-1 w-full sm:w-auto mb-1 sm:mb-0">Secuencia:</span>
            ${ordenEsperado
        .map((_, idx) => {
          const val = secuenciaNumericaSeleccionada[idx];
          return `<span class="w-10 sm:w-11 h-9 sm:h-10 rounded-xl flex items-center justify-center font-extrabold text-sm ${val !== undefined
              ? 'bg-forest-900 text-white'
              : 'bg-white border border-dashed border-forest-700/50 text-slate-400'
            }">${val !== undefined ? val : '?'}</span>`;
        })
        .join('<span class="text-forest-700 font-bold text-xs sm:text-sm">→</span>')}
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            ${numerosDisponibles
        .map((num) => {
          const usado = secuenciaNumericaSeleccionada.includes(num);
          return `
                <button
                  type="button"
                  onclick="clicNumeroDemo(${num})"
                  ${usado ? 'disabled' : ''}
                  class="min-h-[52px] p-3 rounded-2xl border text-center font-extrabold text-lg transition-colors ${usado
              ? 'bg-forest-100 border-forest-700 text-forest-900 opacity-60 cursor-default'
              : 'bg-white border-calm-border hover:border-forest-700 text-forest-950'
            }"
                >
                  ${num}
                </button>
              `;
        })
        .join('')}
          </div>

          ${renderDemoFeedbackBar(
          completado
            ? '✓ ¡Secuencia perfecta! 3 → 6 → 9 → 12. Así se valida magnitud y orden numérico del 0 al 15 sin estrés evaluativo.'
            : feedbackMatematico || 'Selecciona primero el número menor de los cuatro troncos (del rango 0 al 15).'
        )}
        </div>
      </div>
    `;
  }
}

function clicAtencionDemo(id, esObjetivo) {
  ultimoClicAtencionId = id;
  if (!seleccionadosAtencion.includes(id)) {
    seleccionadosAtencion.push(id);
  }
  renderRetoDemo();
  const fb = document.getElementById('feedback-demo');
  if (fb && !esObjetivo) {
    fb.textContent =
      'Ese elemento es un distractor: en la prueba se registra el control inhibitorio y se entrega una guía tranquila para volver al objetivo.';
  }
}

function marcarSilabaDemo(cantidad) {
  silabasMarcadas = cantidad;
  renderRetoDemo();
}

function clicNumeroDemo(numero) {
  const ordenEsperado = [3, 6, 9, 12];
  const siguienteEsperado = ordenEsperado[secuenciaNumericaSeleccionada.length];

  if (numero === siguienteEsperado) {
    secuenciaNumericaSeleccionada.push(numero);
    feedbackMatematico = `¡Bien! ${numero} es el siguiente número correcto en orden ascendente.`;
  } else {
    feedbackMatematico = `Casi: el número ${numero} es mayor que ${siguienteEsperado}. Busca primero el menor disponible (${siguienteEsperado}) con calma.`;
  }
  renderRetoDemo();
}

function reiniciarDemoBosque() {
  cargarRetoDemo(retoActual);
}

/* ==================== CONSULTOR RÁPIDO IA (VERCEL /api/conexin + RESPALDO LOCAL) ==================== */
function responderConBaseProyecto(pregunta) {
  const q = pregunta.toLowerCase();

  if (
    q.includes('godot') ||
    q.includes('tecnolog') ||
    q.includes('quest') ||
    q.includes('hand') ||
    q.includes('sesi') ||
    q.includes('360') ||
    q.includes('c#') ||
    q.includes('motor') ||
    q.includes('duración') ||
    q.includes('duracion')
  ) {
    return 'ConexIN (evolución de EvaluVR 2025) funciona en visores autónomos <strong>Meta Quest 3 (sin PC externo)</strong> con <strong>Godot 4.7 (C# &amp; .NET 8)</strong>, entorno 360° libre de sobreestimulación, <strong>Hand Tracking</strong> sin controles, <strong>desplazamiento guiado automático</strong>, locución femenina suave y trazabilidad de métricas de desempeño en sesiones de <strong>15 a 20 minutos</strong>.';
  }
  if (q.includes('atención') || q.includes('atencion') || q.includes('inhibitorio') || q.includes('zorro') || q.includes('ardilla')) {
    return 'En <strong>Atención y Control Inhibitorio</strong>, el niño o niña recorre un sendero del bosque y selecciona solo <strong>zorro</strong> y <strong>ardilla</strong>, evitando distractores. Se registran atención sostenida, inhibición de respuestas irrelevantes y precisión.';
  }
  if (q.includes('memoria')) {
    return 'En <strong>Memoria a Corto Plazo</strong> se observan secuencias visuales de <strong>hasta 10 segundos</strong> con elementos del bosque (<strong>hongo, ardilla, pájaro, flor y sol</strong>) para recuperarlos visual y auditivamente sin apurar al participante.';
  }
  if (q.includes('ejecutiv') || q.includes('puente') || q.includes('cuerda') || q.includes('tabla') || q.includes('martillo')) {
    return 'En <strong>Funciones Ejecutivas</strong> se evalúan planificación, organización, ejecución y flexibilidad construyendo un puente para el zorro con <strong>tabla, martillo y cuerda</strong>.';
  }
  if (q.includes('matemát') || q.includes('matemat') || q.includes('número') || q.includes('numero') || q.includes('figura') || q.includes('posición') || q.includes('posicion') || q.includes('espacial')) {
    return 'El área de <strong>Razonamiento Lógico-Matemático</strong> incluye reconocimiento de números, orden numérico (<strong>0 al 15</strong>), relaciones espaciales desde la perspectiva del árbol (al lado, abajo, arriba, delante, detrás, lejos, cerca, izquierda y derecha) y figuras geométricas en el bosque (<strong>círculo, triángulo, cuadrado y rectángulo</strong>).';
  }
  if (q.includes('lectoescritura') || q.includes('vocal') || q.includes('sílaba') || q.includes('silaba') || q.includes('fonema')) {
    return 'En <strong>Lectoescritura</strong> se evalúan vocales (A, E, I, O, U) y consonantes (R, S, M, L, P), sonido inicial y final, asociación fonema-grafema (M, S, P, T), orden de acontecimientos (crecimiento de semilla a árbol) y segmentación silábica.';
  }
  if (q.includes('equipo') || q.includes('autor') || q.includes('alfa') || q.includes('delta') || q.includes('docente') || q.includes('alianza') || q.includes('collahuasi') || q.includes('pampa')) {
    return 'Dirigido por <strong>Gabriela Figueroa Osorio</strong> junto a Psicopedagogía, <strong>Grupo Alfa</strong> (desarrollo VR en Godot 4.7), <strong>Equipo DELTA</strong> (diseño y desarrollo de la plataforma web informativa e interactiva) y Docentes Asesores de <strong>Santo Tomás Sede Iquique</strong>, en alianza con <strong>Fundación Collahuasi &amp; Centro Pampa</strong>.';
  }
  if (q.includes('comuna') || q.includes('etapa') || q.includes('rural') || q.includes('hospicio') || q.includes('pica') || q.includes('huara') || q.includes('pozo')) {
    return 'ConexIN aborda brechas territoriales en <strong>Alto Hospicio, Pozo Almonte, Pica y Huara</strong> con niñeces de <strong>7 a 9 años con TEA y/o Discapacidad Intelectual</strong> a través de <strong>6 etapas</strong> e integración con Establecimientos Educativos Locales y Fundación Collahuasi &amp; Centro Pampa.';
  }

  return '<strong>"Evaluar no es etiquetar, es comprender para apoyar."</strong> Innovación inmersiva para una evaluación psicopedagógica inclusiva (evolución de EvaluVR 2025) en <strong>Godot 4.7</strong> y visores autónomos <strong>Meta Quest 3 (sin PC externo)</strong>.';
}

async function consultarIAExterna(pregunta) {
  try {
    const res = await fetch('/api/conexin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pregunta })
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

/* ==================== CARRUSEL COVERFLOW 3D DE LÁMINAS VR (#prototipo-real) ==================== */
const LAMINAS_DISENO = [
  {
    id: 0,
    etiqueta: 'Área Cognitiva · Actividad 1',
    titulo: 'Atención y Control Inhibitorio',
    tituloCorto: 'Atención',
    descripcion: 'Selección exclusiva de zorro y ardilla en el sendero ignorando distractores.',
    imagen: 'img/vr-atencion.png',
    tituloModal: 'Área Cognitiva · 1. Atención y Control Inhibitorio',
    colorEtiqueta: 'text-forest-700'
  },
  {
    id: 1,
    etiqueta: 'Área Cognitiva · Actividad 2',
    titulo: 'Memoria a Corto Plazo',
    tituloCorto: 'Memoria',
    descripcion: 'Observación de 5 segundos y recuperación visual de elementos del bosque.',
    imagen: 'img/vr-memoria.png',
    tituloModal: 'Área Cognitiva · 2. Memoria a Corto Plazo',
    colorEtiqueta: 'text-forest-700'
  },
  {
    id: 2,
    etiqueta: 'Área Cognitiva · Actividad 3',
    titulo: 'Funciones Ejecutivas',
    tituloCorto: 'Ejecutivas',
    descripcion: 'Planificación con tabla, cuerda y martillo para ayudar al zorro a cruzar el río.',
    imagen: 'img/vr-ejecutivas.png',
    tituloModal: 'Área Cognitiva · 3. Funciones Ejecutivas',
    colorEtiqueta: 'text-forest-700'
  },
  {
    id: 3,
    etiqueta: 'Área Lectoescritura · 5 Módulos',
    titulo: 'Vocales, Fonemas y Sílabas',
    tituloCorto: 'Lectoescritura',
    descripcion: 'Piedras en el río para segmentar sílabas (ma-ri-po-sa), secuencia de la semilla y carteles sonoros.',
    imagen: 'img/vr-lectoescritura.png',
    tituloModal: 'Área Lectoescritura · 5 Módulos Interactivos',
    colorEtiqueta: 'text-ambercalm-600'
  },
  {
    id: 4,
    etiqueta: 'Área Lógico-Matemática · 4 Módulos',
    titulo: 'Números, Posición Espacial y Figuras',
    tituloCorto: 'Matemático',
    descripcion: 'Reconocimiento y orden del 0 al 15, ubicación espacial del conejo y figuras geométricas en troncos del bosque.',
    imagen: 'img/vr-matematico.png',
    tituloModal: 'Área Lógico-Matemática · 4 Módulos Interactivos',
    colorEtiqueta: 'text-forest-700'
  }
];

let laminaActiva = 0;

function initCoverflowDeck() {
  const deck = document.getElementById('coverflow-deck');
  const dots = document.getElementById('coverflow-dots');
  if (!deck || !dots) return;

  deck.innerHTML = LAMINAS_DISENO.map(
    (item, idx) => `
    <figure
      id="coverflow-card-${idx}"
      data-pos="0"
      onclick="manejarClicLamina(${idx})"
      class="coverflow-card bg-calm-base text-calm-darkText rounded-3xl overflow-hidden p-4 sm:p-5 border border-calm-border flex flex-col justify-between"
    >
      <div class="rounded-2xl overflow-hidden border border-calm-border/60 bg-calm-base/60 mb-3">
        <img
          src="${item.imagen}"
          alt="Lámina de ${item.titulo}"
          class="rounded-2xl w-full h-56 object-contain bg-calm-base/60 p-2"
          onerror="this.parentElement.innerHTML='<span class=\\'text-xs text-forest-800 p-4 text-center block\\'>Guardar captura en ${item.imagen}</span>'"
        />
      </div>
      <figcaption class="px-1 flex items-end justify-between gap-3">
        <div>
          <span class="text-[11px] font-bold ${item.colorEtiqueta} uppercase block">${item.etiqueta}</span>
          <h3 class="text-base sm:text-lg font-extrabold text-forest-950 leading-snug">${item.titulo}</h3>
          <p class="text-xs text-calm-secondaryText mt-1 line-clamp-2">${item.descripcion}</p>
        </div>
        <span class="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-forest-100 text-forest-900 border border-forest-200">
          Ampliar
        </span>
      </figcaption>
    </figure>
  `
  ).join('');

  dots.innerHTML = LAMINAS_DISENO.map(
    (item, idx) => `
    <button
      type="button"
      id="coverflow-dot-${idx}"
      role="tab"
      aria-selected="${idx === laminaActiva}"
      onclick="seleccionarLamina(${idx})"
      class="h-10 px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all"
    >
      0${idx + 1} · ${item.tituloCorto}
    </button>
  `
  ).join('');

  let touchStartX = 0;
  deck.addEventListener(
    'touchstart',
    (e) => {
      if (e.changedTouches && e.changedTouches.length > 0) {
        touchStartX = e.changedTouches[0].clientX;
      }
    },
    { passive: true }
  );

  deck.addEventListener(
    'touchend',
    (e) => {
      if (!e.changedTouches || e.changedTouches.length === 0) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        moverCoverflow(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  actualizarPosicionesCoverflow();
}

function manejarClicLamina(idx) {
  if (idx === laminaActiva) {
    const item = LAMINAS_DISENO[idx];
    if (item) abrirImagenModal(item.imagen, item.tituloModal);
  } else {
    seleccionarLamina(idx);
  }
}

function seleccionarLamina(idx) {
  const total = LAMINAS_DISENO.length;
  laminaActiva = ((idx % total) + total) % total;
  actualizarPosicionesCoverflow();
}

function moverCoverflow(delta) {
  seleccionarLamina(laminaActiva + delta);
}

function actualizarPosicionesCoverflow() {
  const total = LAMINAS_DISENO.length;

  LAMINAS_DISENO.forEach((_, idx) => {
    const card = document.getElementById(`coverflow-card-${idx}`);
    const dot = document.getElementById(`coverflow-dot-${idx}`);

    let diff = idx - laminaActiva;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;

    if (card) {
      card.setAttribute('data-pos', String(diff));
      card.setAttribute('aria-hidden', String(diff !== 0));
    }

    if (dot) {
      const active = idx === laminaActiva;
      dot.setAttribute('aria-selected', String(active));
      dot.className = active
        ? 'h-10 px-3 rounded-xl text-xs font-bold bg-ambercalm-400 text-forest-950 shadow-sm whitespace-nowrap shrink-0 transition-all'
        : 'h-10 px-3 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-forest-100 border border-white/15 whitespace-nowrap shrink-0 transition-all';
    }
  });
}

/* ==================== CARRUSEL EN PROFUNDIDAD: DOCENTES ASESORES (#equipo) ==================== */
const DOCENTES_ASESORES = [
  {
    nombre: 'Bárbara Muñoz Poblete',
    rol: 'Docente Asesora · Comité Académico',
    detalle: 'Supervisión metodológica, protocolos VR y acompañamiento formativo en Santo Tomás Sede Iquique.'
  },
  {
    nombre: 'Jorge Daza Gómez',
    rol: 'Docente Asesor · Comité Académico',
    detalle: 'Acompañamiento técnico-metodológico y articulación de protocolos VR en Santo Tomás Sede Iquique.'
  },
  {
    nombre: 'Fernando Rebeco Zepeda',
    rol: 'Docente Asesor · Comité Académico',
    detalle: 'Supervisión metodológica y acompañamiento formativo en Santo Tomás Sede Iquique.'
  },
  {
    nombre: 'Patricio Hernández Pávez',
    rol: 'Docente Asesor · Comité Académico',
    detalle: 'Supervisión metodológica, lineamientos tecnológicos y acompañamiento formativo en Santo Tomás Sede Iquique.'
  },
  {
    nombre: 'Anahí Naves',
    rol: 'Docente Asesora · Acompañamiento Disciplinar',
    detalle: 'Antecedentes psicopedagógicos, protocolos de aplicación en RV y acompañamiento en Santo Tomás Sede Iquique.'
  },
  {
    nombre: 'Pamela Ramírez Cancino',
    rol: 'Docente Asesora · Acompañamiento Disciplinar',
    detalle: 'Criterios psicopedagógicos en contextos rurales y acompañamiento formativo en Santo Tomás Sede Iquique.'
  }
];

let docenteActivo = 0;

function initDocentesCoverflow() {
  const deck = document.getElementById('docentes-coverflow-deck');
  const dots = document.getElementById('docentes-coverflow-dots');
  if (!deck || !dots) return;

  deck.innerHTML = DOCENTES_ASESORES.map(
    (doc, idx) => `
    <article
      id="docente-card-${idx}"
      data-pos="0"
      onclick="seleccionarDocente(${idx})"
      class="coverflow-card bg-white text-forest-950 rounded-3xl overflow-hidden p-6 sm:p-7 border border-calm-border flex flex-col justify-between min-h-[220px]"
    >
      <div>
        <div class="flex items-center justify-between gap-3 mb-4">
          <div class="w-11 h-11 rounded-2xl bg-forest-100 text-forest-900 flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
          </div>
          <span class="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-ambercalm-400/20 text-forest-950 border border-ambercalm-500/35">
            Santo Tomás · Sede Iquique
          </span>
        </div>
        <span class="text-xs font-bold uppercase tracking-wider text-forest-700 block mb-1">${doc.rol}</span>
        <h4 class="text-xl sm:text-2xl font-extrabold text-forest-950 leading-snug">${doc.nombre}</h4>
      </div>
      <p class="text-xs sm:text-sm text-calm-secondaryText mt-4 pt-3 border-t border-calm-border leading-relaxed">
        ${doc.detalle}
      </p>
    </article>
  `
  ).join('');

  dots.innerHTML = DOCENTES_ASESORES.map(
    (doc, idx) => {
      const primerApellido = doc.nombre.split(' ').slice(0, 2).join(' ');
      return `
      <button
        type="button"
        id="docente-dot-${idx}"
        role="tab"
        aria-selected="${idx === docenteActivo}"
        onclick="seleccionarDocente(${idx})"
        class="h-10 px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all"
      >
        ${primerApellido}
      </button>
    `;
    }
  ).join('');

  let touchStartX = 0;
  deck.addEventListener(
    'touchstart',
    (e) => {
      if (e.changedTouches && e.changedTouches.length > 0) {
        touchStartX = e.changedTouches[0].clientX;
      }
    },
    { passive: true }
  );

  deck.addEventListener(
    'touchend',
    (e) => {
      if (!e.changedTouches || e.changedTouches.length === 0) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        moverDocentesCoverflow(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  actualizarPosicionesDocentes();
}

function seleccionarDocente(idx) {
  const total = DOCENTES_ASESORES.length;
  docenteActivo = ((idx % total) + total) % total;
  actualizarPosicionesDocentes();
}

function moverDocentesCoverflow(delta) {
  seleccionarDocente(docenteActivo + delta);
}

function actualizarPosicionesDocentes() {
  const total = DOCENTES_ASESORES.length;

  DOCENTES_ASESORES.forEach((_, idx) => {
    const card = document.getElementById(`docente-card-${idx}`);
    const dot = document.getElementById(`docente-dot-${idx}`);

    let diff = idx - docenteActivo;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;

    if (card) {
      card.setAttribute('data-pos', String(diff));
      card.setAttribute('aria-hidden', String(diff !== 0));
    }

    if (dot) {
      const active = idx === docenteActivo;
      dot.setAttribute('aria-selected', String(active));
      dot.className = active
        ? 'h-10 px-3 rounded-xl text-xs font-bold bg-forest-950 text-white shadow-sm whitespace-nowrap shrink-0 transition-all'
        : 'h-10 px-3 rounded-xl text-xs font-bold bg-white/90 hover:bg-white text-forest-950 border border-calm-border whitespace-nowrap shrink-0 transition-all';
    }
  });
}

/* ==================== MODAL DE IMÁGENES AMPLIADAS ==================== */
function abrirImagenModal(src, titulo) {
  const modal = document.getElementById('modal-imagen');
  const imgEl = document.getElementById('modal-imagen-src');
  const titleEl = document.getElementById('modal-imagen-titulo');
  if (!modal || !imgEl || !titleEl) return;
  imgEl.src = src;
  imgEl.alt = titulo;
  titleEl.textContent = titulo;
  modal.classList.remove('hidden');
}

function cerrarImagenModal() {
  const modal = document.getElementById('modal-imagen');
  if (modal) modal.classList.add('hidden');
}

/* ==================== ATENUACIÓN Y DESENFOQUE PROGRESIVO DEL FONDO EN SCROLL ==================== */
const reducedMotionMedia = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
let scrollFondoTicking = false;

function actualizarFondoScroll() {
  const overlay = document.getElementById('fondo-bosque-overlay');
  if (!overlay) return;

  const preferReduced =
    (reducedMotionMedia && reducedMotionMedia.matches) ||
    document.body.classList.contains('no-motion');

  if (preferReduced) {
    overlay.style.backgroundColor = 'rgba(251, 249, 245, 0.94)';
    overlay.style.backdropFilter = 'blur(10px)';
    overlay.style.webkitBackdropFilter = 'blur(10px)';
    return;
  }

  const scrollY = window.scrollY || window.pageYOffset || 0;
  const maxScroll = 900;
  const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

  const opacity = 0.25 + progress * (0.93 - 0.25);
  const blurPx = progress * 10;

  overlay.style.backgroundColor = `rgba(251, 249, 245, ${opacity.toFixed(3)})`;
  overlay.style.backdropFilter = `blur(${blurPx.toFixed(2)}px)`;
  overlay.style.webkitBackdropFilter = `blur(${blurPx.toFixed(2)}px)`;
}

/* ==================== RECORRIDO VIRTUAL Y DEMO EN VIDEO (#demo-video) ==================== */
const VIDEO_CAPITULOS = {
  cognitivas: {
    tiempo: '00:00',
    titulo: 'Habilidades Cognitivas',
    detalle: 'Atención e inhibición (zorro y ardilla), memoria a corto plazo hasta 10 s y puente del zorro.'
  },
  lectoescritura: {
    tiempo: '02:15',
    titulo: 'Habilidades de Lectoescritura',
    detalle: 'Vocales/consonantes, sonido inicial/final, fonema-grafema, semilla a árbol y segmentación silábica.'
  },
  matematico: {
    tiempo: '05:15',
    titulo: 'Razonamiento Lógico-Matemático',
    detalle: 'Reconocimiento de números, orden numérico (0 al 15), relaciones espaciales y figuras geométricas.'
  }
};

function actualizarEstadoCapituloVideo(pilar) {
  const cap = VIDEO_CAPITULOS[pilar];
  if (!cap) return;

  ['cognitivas', 'lectoescritura', 'matematico'].forEach((key) => {
    const btn = document.getElementById(`video-cap-${key}`);
    if (!btn) return;
    const active = key === pilar;
    btn.className = active
      ? 'min-h-[60px] w-full text-left p-3.5 rounded-2xl bg-ambercalm-400 text-forest-950 border border-ambercalm-400 shadow-sm transition-all flex items-start gap-3'
      : 'min-h-[60px] w-full text-left p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all flex items-start gap-3';

    const timePill = btn.querySelector('span:first-child');
    if (timePill) {
      timePill.className = active
        ? 'px-2.5 py-1 rounded-lg bg-forest-950 text-ambercalm-400 font-extrabold text-xs tabular-nums shrink-0 mt-0.5'
        : 'px-2.5 py-1 rounded-lg bg-forest-950/90 text-forest-200 font-extrabold text-xs tabular-nums shrink-0 mt-0.5';
    }
    const descSpan = btn.querySelector('span:last-child > span:last-child');
    if (descSpan) {
      descSpan.className = active
        ? 'block text-xs opacity-85 mt-0.5'
        : 'block text-xs text-forest-100 mt-0.5';
    }
  });

  const estado = document.getElementById('video-capitulo-estado');
  if (estado) {
    estado.innerHTML = `Capítulo activo: <strong>${cap.tiempo} · ${cap.titulo}</strong> — ${cap.detalle}`;
  }
}

function saltarVideoDemo(segundos, pilar) {
  const video = document.getElementById('video-demo-conexin');
  if (video) {
    try {
      video.currentTime = segundos;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } catch {
      // Mantiene sincronizada la selección visual si los metadatos aún cargan
    }
  }
  actualizarEstadoCapituloVideo(pilar);
}

function initVideoDemoSync() {
  const video = document.getElementById('video-demo-conexin');
  if (!video) return;
  let ultimoPilar = 'cognitivas';

  video.addEventListener('timeupdate', () => {
    const t = video.currentTime || 0;
    const pilar = t >= 315 ? 'matematico' : t >= 135 ? 'lectoescritura' : 'cognitivas';
    if (pilar !== ultimoPilar) {
      ultimoPilar = pilar;
      actualizarEstadoCapituloVideo(pilar);
    }
  });
}

/* ==================== HABITANTES DEL BOSQUE VIRTUAL (VISOR 3D INTERACTIVO) ==================== */
const HABITANTES_BOSQUE = [
  {
    id: 'zorro',
    nombre: 'Zorro Orientador',
    etiqueta: 'Guía Principal · Personaje 3D',
    imagen: 'img/zorro.png',
    alt: 'Modelo 3D low-poly del zorro orientador en ConexIN',
    rol: 'Acompañante central del recorrido virtual. Guía la atención en el sendero y protagoniza la misión del puente en Funciones Ejecutivas.',
    actividades: 'Atención y Control Inhibitorio (objetivo), Funciones Ejecutivas (puente con tabla, martillo y cuerda), Lectoescritura y Relaciones Espaciales.',
    criterioSensorial: 'Geometría low-poly amigable y paleta cálida sin animaciones bruscas para generar confianza inmediata en niñeces con TEA.'
  },
  {
    id: 'ardilla',
    nombre: 'Ardilla Exploradora',
    etiqueta: 'Compañera de Atención · Personaje 3D',
    imagen: 'img/ardilla.png',
    alt: 'Modelo 3D low-poly de la ardilla exploradora en ConexIN',
    rol: 'Estímulo objetivo junto al zorro en la discriminación visual y compañera lúdica en memoria y secuenciación numérica.',
    actividades: 'Atención y Control Inhibitorio, Memoria a Corto Plazo (secuencias hasta 10 s) y Orden Numérico (0 al 15).',
    criterioSensorial: 'Silueta clara y contrastante sobre el sendero del bosque para facilitar el enfoque visual y la selección manual mediante Hand Tracking.'
  },
  {
    id: 'conejo',
    nombre: 'Conejo del Sendero',
    etiqueta: 'Estímulo Visual y Espacial · Personaje 3D',
    imagen: 'img/conejo.png',
    alt: 'Modelo 3D low-poly del conejo del bosque en ConexIN',
    rol: 'Actúa como distractor tranquilo en control inhibitorio y como referencia concreta en relaciones espaciales respecto al árbol.',
    actividades: 'Atención y Control Inhibitorio (distractor calmo) y Relaciones Espaciales (delante, detrás, lejos, cerca respecto al árbol).',
    criterioSensorial: 'Movimientos pausados que permiten distinguir el estímulo correcto sin generar alerta ni distracción invasiva.'
  },
  {
    id: 'lobo',
    nombre: 'Lobo del Bosque',
    etiqueta: 'Fauna de Contraste · Personaje 3D',
    imagen: 'img/lobo.png',
    alt: 'Modelo 3D low-poly del lobo calmo del bosque en ConexIN',
    rol: 'Integra la fauna del ecosistema para ampliar la discriminación perceptiva y reforzar la atención selectiva ante distintos elementos naturales.',
    actividades: 'Exploración perceptiva y diferenciación visual de fauna en el entorno 360°.',
    criterioSensorial: 'Diseño amigable no amenazante que mantiene el tono seguro del bosque: evaluar sin provocar temor ni ansiedad.'
  },
  {
    id: 'buho',
    nombre: 'Búho Sabio',
    etiqueta: 'Refuerzo Positivo · Personaje 3D',
    imagen: 'img/buho.png',
    alt: 'Modelo 3D low-poly del búho sabio en ConexIN',
    rol: 'Entrega refuerzos positivos serenos y acompaña los desafíos de discriminación visual y figuras geométricas sobre los troncos.',
    actividades: 'Figuras Geométricas en el bosque (círculo, triángulo, cuadrado y rectángulo) y cierre amable de tareas.',
    criterioSensorial: 'Asociado a retroalimentación calmada y locución femenina suave que valida el esfuerzo sin penalizar errores.'
  },
  {
    id: 'ciervo',
    nombre: 'Ciervo del Claro',
    etiqueta: 'Estímulo Calmo del Entorno · Personaje 3D',
    imagen: 'img/ciervo.png',
    alt: 'Modelo 3D low-poly del ciervo del bosque en ConexIN',
    rol: 'Forma parte de los estímulos naturales tranquilos que dan contexto espacial y profundidad al bosque virtual 360°.',
    actividades: 'Atención y Control Inhibitorio (contexto y distractores calmos) y orientación espacial del entorno 360°.',
    criterioSensorial: 'Paleta armónica de baja saturación que aporta inmersión natural sin competir visualmente con los objetivos evaluados.'
  },
  {
    id: 'bosque',
    tabLabel: 'Sendero Virtual 3D',
    nombre: 'Sendero Virtual 3D (Godot 4.7)',
    etiqueta: 'Escenario Inmersivo 360°',
    imagen: 'img/bosque.png',
    alt: 'Captura del sendero virtual 3D del bosque ConexIN desarrollado en Godot 4.7',
    rol: 'Escenario continuo en 360° ejecutado en visores autónomos Meta Quest 3 (sin PC externo) con desplazamiento guiado automático.',
    actividades: 'Contiene todas las estaciones de las 12 pruebas psicopedagógicas a lo largo de sesiones breves de 15 a 20 minutos.',
    criterioSensorial: 'Iluminación suave, baja densidad visual e interacción natural con las manos (Hand Tracking) libre de controles físicos.'
  }
];

let habitanteActivoIdx = 0;

function initHabitantesViewer() {
  const selector = document.getElementById('selector-habitantes');
  if (!selector) return;

  selector.innerHTML = HABITANTES_BOSQUE.map(
    (item, idx) => `
      <button
        type="button"
        id="habitante-tab-${item.id}"
        role="tab"
        aria-selected="${idx === habitanteActivoIdx}"
        aria-controls="visor-habitante"
        onclick="selectHabitante('${item.id}')"
        class="fichero-tab min-h-[44px] px-3 xl:px-3.5 py-2.5 rounded-t-2xl text-xs xl:text-[13px] font-bold border whitespace-nowrap shrink-0 transition-all"
      >
        ${item.tabLabel || item.nombre}
      </button>
    `
  ).join('');

  renderHabitanteVisor();
}

function selectHabitante(id) {
  const idx = HABITANTES_BOSQUE.findIndex((h) => h.id === id);
  if (idx === -1) return;
  habitanteActivoIdx = idx;
  renderHabitanteVisor();
}

function moverHabitante(delta) {
  const total = HABITANTES_BOSQUE.length;
  habitanteActivoIdx = ((habitanteActivoIdx + delta) % total + total) % total;
  renderHabitanteVisor();
}

function renderHabitanteVisor() {
  const visor = document.getElementById('visor-habitante');
  const item = HABITANTES_BOSQUE[habitanteActivoIdx];
  if (!visor || !item) return;

  HABITANTES_BOSQUE.forEach((h, idx) => {
    const btn = document.getElementById(`habitante-tab-${h.id}`);
    if (!btn) return;
    const active = idx === habitanteActivoIdx;
    btn.setAttribute('aria-selected', String(active));
    btn.className = active
      ? 'fichero-tab min-h-[44px] px-3 xl:px-3.5 py-2.5 rounded-t-2xl text-xs xl:text-[13px] font-extrabold bg-white text-forest-950 border border-b-0 border-calm-border border-t-4 border-t-ambercalm-500 shadow-md z-30 translate-y-[1px] whitespace-nowrap shrink-0 transition-all'
      : 'fichero-tab min-h-[44px] px-3 xl:px-3.5 py-2.5 rounded-t-2xl text-xs xl:text-[13px] font-bold bg-forest-900/90 hover:bg-forest-800 text-forest-100 hover:text-white border border-white/15 shadow-sm z-10 translate-y-[5px] hover:translate-y-[2px] whitespace-nowrap shrink-0 transition-all';
  });

  visor.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
      <div class="lg:col-span-5">
        <div class="rounded-2xl bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 p-4 sm:p-6 border border-forest-700/60 shadow-inner flex flex-col items-center justify-center">
          <img
            src="${item.imagen}"
            alt="${item.alt}"
            onclick="abrirImagenModal('${item.imagen}', '${item.nombre} · ${item.etiqueta}')"
            title="Haz clic para ampliar el modelo 3D"
            class="w-full h-56 sm:h-72 object-contain rounded-xl cursor-zoom-in transition-transform hover:scale-[1.02]"
          />
          <span class="text-[11px] font-bold text-forest-100 mt-3 text-center">
            Fondo de contraste suave · Clic para ampliar en pantalla completa
          </span>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-calm-border">
          <div>
            <span class="text-xs font-extrabold uppercase tracking-wider text-forest-700 block mb-1">${item.etiqueta}</span>
            <h3 class="text-2xl sm:text-3xl font-extrabold text-forest-950">${item.nombre}</h3>
          </div>
          <span class="text-xs font-bold px-3 py-1.5 rounded-full bg-forest-100 text-forest-900 border border-forest-200 tabular-nums">
            ${habitanteActivoIdx + 1} / ${HABITANTES_BOSQUE.length}
          </span>
        </div>

        <div class="p-4 rounded-2xl bg-calm-muted border border-calm-border">
          <span class="text-xs font-extrabold uppercase tracking-wider text-forest-900 block mb-1">Rol en el Entorno Sensorial</span>
          <p class="text-sm text-calm-secondaryText leading-relaxed">${item.rol}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">
          <div class="p-4 rounded-2xl bg-forest-50 border border-forest-200/70">
            <span class="font-extrabold text-forest-800 uppercase text-xs block mb-1">Actividades Vinculadas</span>
            <p class="text-forest-950 leading-relaxed">${item.actividades}</p>
          </div>
          <div class="p-4 rounded-2xl bg-ambercalm-400/10 border border-ambercalm-500/30">
            <span class="font-extrabold text-ambercalm-600 uppercase text-xs block mb-1">Criterio Neuroinclusivo</span>
            <p class="text-calm-darkText leading-relaxed">${item.criterioSensorial}</p>
          </div>
        </div>
      </div>
    </div>
  `;
  animarCambioFicha(visor);
}

/* ==================== REVELADO EN SCROLL (TRANSICIÓN SEGURA) + SCROLLSPY ==================== */
const SCROLLSPY_SECTIONS = [
  'inicio',
  'demo-video',
  'demo-bosque',
  'habitantes',
  'bateria',
  'prototipo-real',
  'territorio',
  'proyecto',
  'asistente-ia',
  'equipo'
];

const MOBILE_SCROLLSPY_MAP = {
  inicio: 'inicio',
  'demo-video': 'demo-video',
  'demo-bosque': 'demo-video',
  habitantes: 'demo-video',
  bateria: 'bateria',
  'prototipo-real': 'bateria',
  territorio: 'territorio',
  proyecto: 'territorio',
  'asistente-ia': 'territorio',
  equipo: 'equipo'
};

function initScrollRevealFallback() {
  const cards = document.querySelectorAll('.scroll-card-reveal');
  if (!cards.length) return;

  const preferReduced =
    (reducedMotionMedia && reducedMotionMedia.matches) ||
    document.body.classList.contains('no-motion') ||
    typeof IntersectionObserver === 'undefined';

  if (preferReduced) {
    cards.forEach((card) => card.classList.remove('is-hidden'));
    return;
  }

  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top >= window.innerHeight * 0.95) {
      card.classList.add('is-hidden');
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-hidden');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  cards.forEach((card) => {
    if (card.classList.contains('is-hidden')) {
      observer.observe(card);
    }
  });

  setTimeout(() => {
    cards.forEach((card) => card.classList.remove('is-hidden'));
    observer.disconnect();
  }, 800);
}

function obtenerSeccionActiva() {
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const nearBottom =
    window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
  if (nearBottom) return 'equipo';

  const triggerY = window.innerHeight * 0.42;
  let activeId = 'inicio';

  for (const id of SCROLLSPY_SECTIONS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= triggerY && rect.bottom >= triggerY) {
      return id;
    }
    if (rect.top <= triggerY) {
      activeId = id;
    }
  }
  return activeId;
}

function actualizarScrollSpy() {
  const activeId = obtenerSeccionActiva();
  const mobileActiveId = MOBILE_SCROLLSPY_MAP[activeId] || 'inicio';

  const desktopLinks = document.querySelectorAll('#desktop-nav a[href^="#"]');
  desktopLinks.forEach((link) => {
    const hrefId = link.getAttribute('href').slice(1);
    const isMatch = hrefId === activeId;
    link.classList.toggle('nav-link-active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  const mobileLinks = document.querySelectorAll('#mobile-bottom-nav a[href^="#"]');
  mobileLinks.forEach((link) => {
    const hrefId = link.getAttribute('href').slice(1);
    const isMatch = hrefId === mobileActiveId;
    link.classList.toggle('mobile-nav-active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function onScrollFondo() {
  if (!scrollFondoTicking) {
    window.requestAnimationFrame(() => {
      actualizarFondoScroll();
      actualizarScrollSpy();
      scrollFondoTicking = false;
    });
    scrollFondoTicking = true;
  }
}

/* ==================== CONTROLES SENSORIALES NEURODIVERGENTES ==================== */
let motionPaused = false;
function toggleMotion() {
  motionPaused = !motionPaused;
  document.body.classList.toggle('no-motion', motionPaused);
  const btn = document.getElementById('toggle-motion');
  if (btn) {
    btn.setAttribute('aria-pressed', String(motionPaused));
    btn.style.backgroundColor = motionPaused ? '#D6942C' : '';
    btn.style.color = motionPaused ? '#0B2017' : '';
  }
  if (motionPaused) {
    document.querySelectorAll('.scroll-card-reveal').forEach((card) => card.classList.remove('is-hidden'));
  }
  actualizarFondoScroll();
}

let clearReading = false;
function toggleReadingFont() {
  clearReading = !clearReading;
  document.body.classList.toggle('clear-reading', clearReading);
  const btn = document.getElementById('toggle-font');
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(clearReading));
  btn.style.backgroundColor = clearReading ? '#D6942C' : '';
  btn.style.color = clearReading ? '#0B2017' : '';
}

let fontScalePercent = 100;
function changeFontSize(delta) {
  fontScalePercent = Math.max(90, Math.min(130, fontScalePercent + delta * 10));
  const scaleRatio = (fontScalePercent / 100).toFixed(1);
  document.documentElement.style.setProperty('--text-scale', scaleRatio);

  const lineHeight =
    fontScalePercent >= 130
      ? '1.95'
      : fontScalePercent >= 120
        ? '1.9'
        : fontScalePercent >= 110
          ? '1.82'
          : '1.75';
  document.documentElement.style.setProperty('--doc-line-height', lineHeight);
  document.body.style.lineHeight = lineHeight;

  const badge = document.getElementById('font-scale-value');
  if (badge) {
    badge.textContent = `${fontScalePercent}%`;
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') cerrarImagenModal();
});

window.addEventListener('scroll', onScrollFondo, { passive: true });
window.addEventListener('resize', actualizarScrollSpy, { passive: true });
if (reducedMotionMedia && typeof reducedMotionMedia.addEventListener === 'function') {
  reducedMotionMedia.addEventListener('change', actualizarFondoScroll);
}

document.addEventListener('DOMContentLoaded', () => {
  actualizarFondoScroll();
  selectComuna('alto-hospicio');
  selectEtapa(1);
  renderActivitiesList();
  renderActivityDetail();
  showComparison('territorial');
  cargarRetoDemo('atencion');
  initCoverflowDeck();
  initDocentesCoverflow();
  initVideoDemoSync();
  initHabitantesViewer();
  initScrollRevealFallback();
  actualizarScrollSpy();
  inicializandoUI = false;

  const formIA = document.getElementById('form-ia-conexin');
  if (formIA) {
    formIA.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('input-pregunta-ia');
      const salida = document.getElementById('respuesta-ia-conexin');
      if (!input || !salida) return;
      const texto = input.value.trim();
      if (!texto) return;
      salida.textContent = 'Consultando...';
      salida.innerHTML = await consultarIAExterna(texto);
    });
  }
});
