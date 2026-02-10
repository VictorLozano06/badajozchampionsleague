<?php
include 'db.php';

$id_jugador = isset($_GET['id']) ? intval($_GET['id']) : 0;

if (!$id_jugador) {
    http_response_code(400);
    echo json_encode(["error" => "ID de jugador no proporcionado"]);
    exit;
}

try {
    // 1. Información básica del jugador
    $sqlJugador = "SELECT * FROM jugador WHERE id_jugador = :id";
    $stmt = $conn->prepare($sqlJugador);
    $stmt->execute(['id' => $id_jugador]);
    $jugador = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$jugador) {
        http_response_code(404);
        echo json_encode(["error" => "Jugador no encontrado"]);
        exit;
    }

    // 2. Historia de equipos y temporadas
    $sqlHistory = "SELECT e.nombre as equipo_nombre, e.escudo_url, t.nombre as temporada_nombre, et.id_equipo_temporada, jet.id_jugador_equipo_temporada
                   FROM jugador_equipo_temporada jet
                   JOIN equipo_temporada et ON jet.id_equipo_temporada = et.id_equipo_temporada
                   JOIN equipo e ON et.id_equipo = e.id_equipo
                   JOIN temporada t ON et.id_temporada = t.id_temporada
                   WHERE jet.id_jugador = :id
                   ORDER BY t.ano_inicio DESC";
    $stmtH = $conn->prepare($sqlHistory);
    $stmtH->execute(['id' => $id_jugador]);
    $history = $stmtH->fetchAll(PDO::FETCH_ASSOC);

    // 3. Estadísticas totales
    // Goles
    $sqlGoles = "SELECT COUNT(*) as total_goles FROM evento_partido ep
                 JOIN jugador_equipo_temporada jet ON ep.id_jugador_equipo_temporada = jet.id_jugador_equipo_temporada
                 WHERE jet.id_jugador = :id AND ep.tipo_evento = 'gol'";
    $stmtG = $conn->prepare($sqlGoles);
    $stmtG->execute(['id' => $id_jugador]);
    $jugador['total_goles'] = $stmtG->fetch(PDO::FETCH_ASSOC)['total_goles'] ?? 0;

    // Tarjetas
    $sqlAmarillas = "SELECT COUNT(*) as total FROM evento_partido ep
                     JOIN jugador_equipo_temporada jet ON ep.id_jugador_equipo_temporada = jet.id_jugador_equipo_temporada
                     WHERE jet.id_jugador = :id AND ep.tipo_evento = 'tarjeta amarilla'";
    $stmtA = $conn->prepare($sqlAmarillas);
    $stmtA->execute(['id' => $id_jugador]);
    $jugador['total_amarillas'] = $stmtA->fetch(PDO::FETCH_ASSOC)['total'] ?? 0;

    $sqlRojas = "SELECT COUNT(*) as total FROM evento_partido ep
                  JOIN jugador_equipo_temporada jet ON ep.id_jugador_equipo_temporada = jet.id_jugador_equipo_temporada
                  WHERE jet.id_jugador = :id AND ep.tipo_evento = 'tarjeta roja'";
    $stmtR = $conn->prepare($sqlRojas);
    $stmtR->execute(['id' => $id_jugador]);
    $jugador['total_rojas'] = $stmtR->fetch(PDO::FETCH_ASSOC)['total'] ?? 0;

    // Partidos jugados (aproximación basada en su presencia en equipos por temporada y partidos finalizados de esos equipos)
    // Para simplificar, contaremos goles/eventos como "participaciones" o simplemente mostrar los equipos
    // Una forma más precisa es contar partidos donde su equipo_temporada fue local o visitante y el estado es finalizado
    $sqlPartidos = "SELECT COUNT(DISTINCT p.id_partido) as total_partidos
                    FROM partido p
                    JOIN equipo_temporada et ON (p.id_equipo_local = et.id_equipo_temporada OR p.id_equipo_visitante = et.id_equipo_temporada)
                    JOIN jugador_equipo_temporada jet ON et.id_equipo_temporada = jet.id_equipo_temporada
                    WHERE jet.id_jugador = :id AND p.estado = 'finalizado'";
    $stmtP = $conn->prepare($sqlPartidos);
    $stmtP->execute(['id' => $id_jugador]);
    $jugador['total_partidos'] = $stmtP->fetch(PDO::FETCH_ASSOC)['total_partidos'] ?? 0;

    echo json_encode([
        "info" => $jugador,
        "history" => $history
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
?>
