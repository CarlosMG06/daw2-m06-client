<?php
// servidor.php — API REST de prova per al Tauler d'incidències.
// Arrenca-la des de la carpeta del projecte amb:  php -S localhost:8000 servidor.php
// Serveix els fitxers estàtics (index.html, js/, css/) i respon a /api/...

date_default_timezone_set('Europe/Madrid');
const FITXER = __DIR__ . '/dades/incidencies.json';
// Retard aleatori: simula una xarxa real. Es veuen els "Carregant..." i,
// com a la vida real, dues respostes poden arribar DESORDENADES (sessió 5).
const RETARD_MIN_MS = 200;
const RETARD_MAX_MS = 700;

$ruta = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// 1) Si no és /api/..., deixa que PHP serveixi el fitxer estàtic
if (!str_starts_with($ruta, '/api/')) {
    return false;
}

header('Content-Type: application/json; charset=utf-8');
usleep(random_int(RETARD_MIN_MS, RETARD_MAX_MS) * 1000);

function respondre(int $codi, $dades = null): void {
    http_response_code($codi);
    if ($dades !== null) {
        echo json_encode($dades, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }
    exit;
}

function llegir(): array {
    if (!file_exists(FITXER)) return [];
    return json_decode(file_get_contents(FITXER), true) ?? [];
}

function desar(array $llista): void {
    file_put_contents(FITXER, json_encode(array_values($llista),
        JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);
}

// El servidor TAMBÉ valida: no ens podem refiar del client
function validar(array $d, bool $parcial = false): array {
    $errors = [];
    $camps = ['titol', 'aula', 'prioritat', 'estat'];
    foreach ($camps as $c) {
        if (!$parcial && !isset($d[$c])) $errors[$c] = 'Camp obligatori';
    }
    if (isset($d['titol']) && (mb_strlen(trim($d['titol'])) < 5 || mb_strlen($d['titol']) > 80))
        $errors['titol'] = 'Entre 5 i 80 caràcters';
    if (isset($d['aula']) && !preg_match('/^[A-Z]{1,3}\d{1,2}$/', $d['aula']))
        $errors['aula'] = 'Format: lletres i números (p. ex. A12, LAB1)';
    if (isset($d['prioritat']) && !in_array($d['prioritat'], ['baixa', 'mitjana', 'alta'], true))
        $errors['prioritat'] = 'Valor no permès';
    if (isset($d['estat']) && !in_array($d['estat'], ['oberta', 'en-curs', 'resolta'], true))
        $errors['estat'] = 'Valor no permès';
    return $errors;
}

// Simulació d'errors per a les proves: /api/...?error=500
if (isset($_GET['error'])) {
    respondre((int) $_GET['error'], ['error' => 'Error simulat']);
}

$metode = $_SERVER['REQUEST_METHOD'];
$parts = explode('/', trim($ruta, '/'));      // ["api", "incidencies", "3"]
$recurs = $parts[1] ?? '';
$id = isset($parts[2]) ? (int) $parts[2] : null;
$cos = json_decode(file_get_contents('php://input'), true) ?? [];

if ($recurs === 'aules' && $metode === 'GET') {
    respondre(200, ['A11', 'A12', 'B21', 'B22', 'LAB1']);
}
if ($recurs !== 'incidencies') {
    respondre(404, ['error' => 'Recurs no trobat']);
}

$llista = llegir();
$index = null;
if ($id !== null) {
    $index = array_search($id, array_column($llista, 'id'), true);
    if ($index === false) respondre(404, ['error' => "No existeix la incidència $id"]);
}

switch (true) {
    case $metode === 'GET' && $id === null:          // llistar (amb filtres)
        $prioritat = $_GET['prioritat'] ?? '';
        $q = mb_strtolower($_GET['q'] ?? '');
        $res = array_filter($llista, fn($i) =>
            ($prioritat === '' || $i['prioritat'] === $prioritat) &&
            ($q === '' || str_contains(mb_strtolower($i['titol'] . ' ' . $i['descripcio']), $q)));
        respondre(200, array_values($res));

    case $metode === 'GET':                           // una sola
        respondre(200, $llista[$index]);

    case $metode === 'POST' && $id === null:          // crear
        $nova = [
            'titol' => trim($cos['titol'] ?? ''),
            'descripcio' => trim($cos['descripcio'] ?? ''),
            'aula' => $cos['aula'] ?? '',
            'prioritat' => $cos['prioritat'] ?? 'mitjana',
            'estat' => 'oberta',
        ];
        $errors = validar($nova);
        if ($errors) respondre(422, ['errors' => $errors]);
        $nova = ['id' => max([0, ...array_column($llista, 'id')]) + 1] + $nova
              + ['creada' => date('c')];
        $llista[] = $nova;
        desar($llista);
        respondre(201, $nova);

    case ($metode === 'PUT' || $metode === 'PATCH') && $id !== null:    // substituir / modificar
        $parcial = $metode === 'PATCH';
        $camps = ['titol', 'descripcio', 'aula', 'prioritat', 'estat'];
        $permesos = array_intersect_key($cos, array_flip($camps));
        $errors = validar($permesos, $parcial);
        if ($errors) respondre(422, ['errors' => $errors]);
        $llista[$index] = array_merge($llista[$index], $permesos);
        desar($llista);
        respondre(200, $llista[$index]);

    case $metode === 'DELETE' && $id !== null:                        // eliminar
        array_splice($llista, $index, 1);
        desar($llista);
        respondre(204);

    default:
        respondre(405, ['error' => 'Mètode no permès']);
}
