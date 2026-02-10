<?php
include 'db.php';

$id_equipo = isset($_GET['id']) ? intval($_GET['id']) : 0;
$season_id = isset($_GET['season_id']) ? intval($_GET['season_id']) : 0;

$response = [];

try {
    // 1. Team Info
    $sql = "SELECT * FROM equipo WHERE id_equipo = :id";
    $stmt = $conn->prepare($sql);
    $stmt->execute([':id' => $id_equipo]);
    $response['info'] = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$response['info']) {
        echo json_encode(["error" => "Team not found in 'equipo' table. Searched for ID: " . $id_equipo]);
        exit;
    }

    // Determine Season
    if ($season_id == 0) {
        $sqlSeason = "SELECT MAX(id_temporada) as last_season FROM equipo_temporada WHERE id_equipo = :id";
        $stmtS = $conn->prepare($sqlSeason);
        $stmtS->execute([':id' => $id_equipo]);
        $row = $stmtS->fetch(PDO::FETCH_ASSOC);
        $season_id = $row ? $row['last_season'] : 0;
    }
    $response['season_id'] = $season_id;

    if ($season_id) {
        // 2. Players - Calculated dynamically from events for accuracy
        $sqlPlayers = "SELECT j.*, 
                              (SELECT COUNT(*) FROM evento_partido ep 
                               JOIN partido p ON ep.id_partido = p.id_partido
                               WHERE ep.id_jugador_equipo_temporada = jet.id_jugador_equipo_temporada 
                               AND p.id_temporada = :sid AND ep.tipo_evento = 'gol') as goles,
                              (SELECT COUNT(*) FROM evento_partido ep 
                               JOIN partido p ON ep.id_partido = p.id_partido
                               WHERE ep.id_jugador_equipo_temporada = jet.id_jugador_equipo_temporada 
                               AND p.id_temporada = :sid AND ep.tipo_evento = 'tarjeta amarilla') as tarjetas_amarillas,
                              (SELECT COUNT(*) FROM evento_partido ep 
                               JOIN partido p ON ep.id_partido = p.id_partido
                               WHERE ep.id_jugador_equipo_temporada = jet.id_jugador_equipo_temporada 
                               AND p.id_temporada = :sid AND ep.tipo_evento = 'tarjeta roja') as tarjetas_rojas
                       FROM jugador j
                       JOIN jugador_equipo_temporada jet ON j.id_jugador = jet.id_jugador
                       JOIN equipo_temporada et ON jet.id_equipo_temporada = et.id_equipo_temporada
                       WHERE et.id_equipo = :eid AND et.id_temporada = :sid
                       ORDER BY j.posicion, j.nombre";
        $stmtP = $conn->prepare($sqlPlayers);
        $stmtP->execute([':eid' => $id_equipo, ':sid' => $season_id]);
        $response['players'] = $stmtP->fetchAll(PDO::FETCH_ASSOC);
    } else {
        $response['players'] = [];
    }

    // 3. Matches
    if ($season_id) {
        $sqlMatches = "SELECT p.*, el.nombre as local, ev.nombre as visit, el.escudo_url as local_escudo, ev.escudo_url as visit_escudo
                       FROM partido p
                       JOIN equipo_temporada etl ON p.id_equipo_local = etl.id_equipo_temporada
                       JOIN equipo el ON etl.id_equipo = el.id_equipo
                       JOIN equipo_temporada etv ON p.id_equipo_visitante = etv.id_equipo_temporada
                       JOIN equipo ev ON etv.id_equipo = ev.id_equipo
                       WHERE (el.id_equipo = :id OR ev.id_equipo = :id)
                       AND p.id_temporada = :sid
                       AND p.estado = 'finalizado'
                       ORDER BY p.fecha DESC
                       LIMIT 5";
        $stmtM = $conn->prepare($sqlMatches);
        $stmtM->execute([':id' => $id_equipo, ':sid' => $season_id]);
        $response['matches'] = $stmtM->fetchAll(PDO::FETCH_ASSOC);
    } else {
        $response['matches'] = [];
    }

    echo json_encode($response);

} catch(Exception $e) {
    echo json_encode(["error" => "Server Error: " . $e->getMessage()]);
}
?>
