<?php
ini_set('display_errors', 0);
header('Content-Type: application/json; charset=utf-8');

$apiKey = 'AQ.Ab8RN6L8lFIgdetG-NHC9HiwFA7_Rz8EZIXpq9Et6BYpJHdzwA';
$input = json_decode(file_get_contents('php://input'), true);
$pregunta = trim($input['pregunta'] ?? '');

if ($pregunta === '') {
    echo json_encode(['respuesta' => 'Escribe una pregunta sobre ConexIN.']);
    exit;
}

$contextoProyecto = "Eres el asistente oficial del proyecto ConexIN (Región de Tarapacá, Santo Tomás). "
  . "ConexIN evalúa habilidades cognitivas (Atención y Control Inhibitorio: zorro y ardilla; Memoria a Corto Plazo: hongo, ardilla, pájaro, flor, sol; Funciones Ejecutivas: cuerda, tabla, martillo), "
  . "lectoescritura (vocales A E I O U y consonantes R S M L P; sonido inicial D E F G y final A O; fonema-grafema M S P T; orden de acontecimientos semilla hasta el árbol; segmentación silábica: mariposa, auto, martillo, sol, nube) "
  . "y razonamiento lógico-matemático (números 0 al 15, orden ascendente/descendente, relaciones de posición desde el árbol, figuras: círculo, triángulo, cuadrado, rectángulo) en un bosque de realidad inmersiva para niñeces de 7 a 9 años en Alto Hospicio, Pozo Almonte, Pica y Huara. Responde breve, claro y amable.";

$url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=' . urlencode($apiKey);
$payload = [
    'contents' => [
        [
            'parts' => [
                ['text' => $contextoProyecto . "\n\nPregunta del usuario: " . $pregunta]
            ]
        ]
    ]
];

$opciones = [
    'http' => [
        'method'  => 'POST',
        'header'  => "Content-Type: application/json\r\n",
        'content' => json_encode($payload),
        'timeout' => 15,
        'ignore_errors' => true
    ],
    'ssl' => [
        'verify_peer' => false,
        'verify_peer_name' => false
    ]
];

$contextoHttp = stream_context_create($opciones);
$response = @file_get_contents($url, false, $contextoHttp);

if ($response === false) {
    echo json_encode(['respuesta' => 'No se pudo conectar con Google desde PHP.']);
    exit;
}

$data = json_decode($response, true);

if (isset($data['error'])) {
    echo json_encode(['respuesta' => 'Error de Gemini: ' . ($data['error']['message'] ?? 'Desconocido')]);
    exit;
}

$texto = $data['candidates'][0]['content']['parts'][0]['text'] ?? '';

if ($texto === '') {
    echo json_encode(['respuesta' => 'Gemini respondió vacío: ' . $response]);
    exit;
}

echo json_encode(['respuesta' => nl2br(htmlspecialchars($texto, ENT_QUOTES, 'UTF-8'))]);