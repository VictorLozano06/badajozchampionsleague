<?php
include 'db.php';
header('Content-Type: application/json');

$q = $_GET['q'] ?? '';

if (strlen($q) < 2) {
    echo json_encode(['results' => []]);
    exit;
}

$results = [];

// 1. Buscar Equipos
$stmtE = $pdo->prepare("SELECT id_equipo as id, nombre, escudo_url, 'team' as type FROM equipo WHERE nombre LIKE ? LIMIT 5");
$stmtE->execute(["%$q%"]);
$teams = $stmtE->fetchAll(PDO::FETCH_ASSOC);

// 2. Buscar Jugadores
$stmtJ = $pdo->prepare("SELECT id_jugador as id, nombre, apellido, foto_url, 'player' as type FROM jugador WHERE nombre LIKE ? OR apellido LIKE ? LIMIT 10");
$stmtJ->execute(["%$q%", "%$q%"]);
$players = $stmtJ->fetchAll(PDO::FETCH_ASSOC);

$results = array_merge($teams, $players);

echo json_encode(['results' => $results]);
?>
