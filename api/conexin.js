/**
 * Función Serverless para Vercel (/api/conexin)
 * Reemplaza a ProyectoFeri/api-conexin.php para despliegue nativo en Vercel.
 * Configura la variable de entorno GEMINI_API_KEY en Vercel para habilitar Gemini;
 * si no está definida o falla la red, responde automáticamente con la base oficial del proyecto.
 */

const CONTEXTO_PROYECTO = [
  'Eres el asistente oficial del proyecto ConexIN (Universidad Santo Tomás Sede Iquique, Región de Tarapacá, en alianza con Fundación Collahuasi y Centro Pampa).',
  'Cita oficial: "Evaluar no es etiquetar, es comprender para apoyar."',
  'Especificaciones técnicas: desarrollado en Godot 4.7 (C# & .NET 8) con entorno virtual en 360°, interacción sin controles (Hand Tracking) en visores autónomos Meta Quest 3, en sesiones breves de 15 a 20 minutos diseñadas con baja sobrecarga sensorial.',
  'Público y cobertura territorial: evaluación psicopedagógica para niñas y niños neurodivergentes de 7 a 9 años (CEA, Discapacidad Intelectual u otras condiciones del neurodesarrollo) en comunas de Alto Hospicio (Escuela Especial Simón Bolívar), Pozo Almonte (Escuela General Básica), Pica (Fundación Collahuasi Autismo) y Huara.',
  'Metodología de 6 etapas: 1) Articulación territorial, 2) Caracterización inicial, 3) Adaptación de EvalúVR, 4) Implementación y validación, 5) Mejora según resultados, 6) Sistematización y transferencia.',
  'Batería de 12 actividades en un bosque inmersivo: ',
  '1. Cognitivas (3): Atención y Control Inhibitorio (zorro y ardilla), Memoria a Corto Plazo (hongo, ardilla, pájaro, flor, sol), Funciones Ejecutivas (puente del zorro con tabla, cuerda y martillo).',
  '2. Lectoescritura (5): Reconocer vocales (A, E, I, O, U) y consonantes (R, S, M, L, P); sonido inicial (D, E, F, G) y final (A, O); asociar fonema y grafema (M, S, P, T); orden de acontecimientos (semilla hasta el árbol); segmentación en sílabas (mariposa, auto, martillo, sol, nube).',
  '3. Razonamiento Lógico-Matemático (4): Reconocimiento y orden de números (0 al 15); relaciones de posición respecto al árbol (al lado, abajo, arriba, delante, detrás, lejos, cerca, izquierda, derecha); reconocimiento de figuras geométricas (círculo, triángulo, cuadrado, rectángulo).',
  'Equipo: Dirección del Proyecto Gabriela Figueroa Osorio (Autora, Directora y Jefa de Carrera de Psicopedagogía); Líderes de Psicopedagogía Camila López Martínez, Yajaira Pedreros Quispe y Noemí Abarca Gaete; Grupo Alfa (Ing. en Informática): Matías Mura Segovia (Líder de grupo, Audio y Web), Cristhian Quiroz Montero (Líder técnico, Apoyo en código), Nicolás Ramírez Berríos (Líder de apoyo, Testing), Dylan Espinoza Cid (Código y Documentación), Cristóbal Gómez Torres (Código), Víctor Ugalde Soto (Base de datos y Audio), Alejandro Carilao Piñones (Arte y Diseño Visual); Equipo Delta (Ing. en Informática): Daniela Montecinos (Diseño frontend web accesible e informativo); Docentes Asesores: Bárbara Muñoz Poblete, Jorge Daza Gómez, Fernando Rebeco Zepeda, Patricio Hernández Pávez, Anahí Naves y Pamela Ramírez Cancino.',
  'Responde en español, de forma breve, clara, cálida y accesible.'
].join(' ');

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatResponseHtml(text) {
  return escapeHtml(text).replace(/\r?\n/g, '<br>');
}

function responderLocal(pregunta) {
  const q = pregunta.toLowerCase();

  if (q.includes('tecnolog') || q.includes('godot') || q.includes('quest') || q.includes('hand') || q.includes('sesi') || q.includes('360') || q.includes('c#') || q.includes('motor') || q.includes('duración') || q.includes('duracion')) {
    return 'ConexIN está desarrollado en <strong>Godot 4.7 (C# &amp; .NET 8)</strong> con un entorno virtual en <strong>360°</strong> para <strong>Meta Quest 3</strong>. Utiliza interacción natural sin controles (<strong>Hand Tracking</strong>) en sesiones breves de <strong>15 a 20 minutos</strong>.';
  }
  if (q.includes('atención') || q.includes('atencion') || q.includes('inhibitorio') || q.includes('zorro') || q.includes('ardilla')) {
    return 'En <strong>Atención y Control Inhibitorio</strong>, el niño o niña recorre un sendero del bosque y selecciona solo <strong>zorro</strong> y <strong>ardilla</strong>, evitando distractores. Se registran atención sostenida, inhibición de respuestas irrelevantes y precisión.';
  }
  if (q.includes('memoria')) {
    return 'En <strong>Memoria a Corto Plazo</strong> se observan elementos del bosque (<strong>hongo, ardilla, pájaro, flor y sol</strong>) durante 5 segundos, hay una breve pausa y luego se recuperan visual y auditivamente sin presión punitiva.';
  }
  if (q.includes('ejecutiv') || q.includes('puente') || q.includes('cuerda') || q.includes('tabla') || q.includes('martillo')) {
    return 'En <strong>Funciones Ejecutivas</strong> se evalúan planificación, organización, ejecución y flexibilidad cognitiva en la misión del puente del zorro utilizando <strong>tabla, cuerda y martillo</strong>.';
  }
  if (q.includes('matemát') || q.includes('matemat') || q.includes('número') || q.includes('numero') || q.includes('figura') || q.includes('posición') || q.includes('posicion')) {
    return 'El área de <strong>Razonamiento Lógico-Matemático</strong> incluye reconocimiento y orden de números (<strong>0 al 15</strong>), relaciones de posición respecto al árbol (arriba, abajo, al lado, delante, detrás, lejos, cerca, izquierda y derecha) y figuras geométricas (<strong>círculo, triángulo, cuadrado y rectángulo</strong>).';
  }
  if (q.includes('lectoescritura') || q.includes('vocal') || q.includes('sílaba') || q.includes('silaba') || q.includes('fonema')) {
    return 'En <strong>Lectoescritura</strong> se evalúan vocales (A, E, I, O, U) y consonantes (R, S, M, L, P), sonido inicial (D, E, F, G) y final (A, O), asociación fonema-grafema (M, S, P, T), orden de acontecimientos (semilla hasta el árbol) y segmentación silábica (mariposa, auto, martillo, sol, nube).';
  }
  if (q.includes('equipo') || q.includes('autor') || q.includes('docente') || q.includes('alfa') || q.includes('delta') || q.includes('alianza') || q.includes('collahuasi') || q.includes('pampa')) {
    return 'ConexIN es dirigido por <strong>Gabriela Figueroa Osorio</strong> junto a Psicopedagogía, Ingeniería en Informática (<strong>Grupo Alfa</strong> y <strong>Equipo Delta</strong>) y Docentes Asesores de Santo Tomás Iquique, en alianza con <strong>Fundación Collahuasi &amp; Centro Pampa</strong>.';
  }
  if (q.includes('comuna') || q.includes('etapa') || q.includes('rural') || q.includes('hospicio') || q.includes('pica') || q.includes('huara') || q.includes('pozo')) {
    return 'ConexIN aborda brechas territoriales en <strong>Alto Hospicio, Pozo Almonte, Pica y Huara</strong> con niñeces de <strong>7 a 9 años</strong> mediante <strong>6 etapas</strong>: articulación territorial, caracterización inicial, adaptación de EvalúVR, implementación y validación, mejora según resultados y sistematización y transferencia.';
  }

  return '<strong>"Evaluar no es etiquetar, es comprender para apoyar."</strong> ConexIN aplica 12 pruebas en un bosque virtual 360° desarrollado en <strong>Godot 4.7 (C# &amp; .NET 8)</strong> con <strong>Hand Tracking</strong> en Meta Quest 3 (sesiones de 15 a 20 minutos) en alianza con <strong>Fundación Collahuasi &amp; Centro Pampa</strong>.';
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Método no permitido. Usa POST.' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const pregunta = typeof body.pregunta === 'string' ? body.pregunta.trim() : '';

  if (!pregunta) {
    return res.status(200).json({
      respuesta: 'Escribe una pregunta sobre ConexIN.',
      fuente: 'validacion'
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      respuesta: responderLocal(pregunta),
      fuente: 'local'
    });
  }

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const geminiRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: `${CONTEXTO_PROYECTO}\n\nPregunta del usuario: ${pregunta}` }
            ]
          }
        ]
      })
    });

    clearTimeout(timeoutId);

    if (!geminiRes.ok) {
      return res.status(200).json({
        respuesta: responderLocal(pregunta),
        fuente: 'local-fallback'
      });
    }

    const data = await geminiRes.json();
    const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';

    if (!texto) {
      return res.status(200).json({
        respuesta: responderLocal(pregunta),
        fuente: 'local-fallback'
      });
    }

    return res.status(200).json({
      respuesta: formatResponseHtml(texto),
      fuente: 'gemini'
    });
  } catch {
    return res.status(200).json({
      respuesta: responderLocal(pregunta),
      fuente: 'local-fallback'
    });
  }
};
