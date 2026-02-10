<?php
require_once 'db.php';
header('Content-Type: application/json');

$seasonId = $_GET['id_temporada'] ?? null;
if (!$seasonId) {
    http_response_code(400);
    echo json_encode(['error' => 'Temporada requerida']);
    exit;
}

try {
    // 1. Obtener fases de tipo eliminatoria
    $stmt = $pdo->prepare("SELECT * FROM fase_torneo WHERE id_temporada = ? AND tipo = 'eliminatoria' ORDER BY id_fase ASC");
    $stmt->execute([$seasonId]);
    $phases = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach ($phases as &$p) {
        // 2. Obtener rondas de esta fase
        $stmtR = $pdo->prepare("SELECT * FROM ronda WHERE id_fase = ? ORDER BY orden ASC");
        $stmtR->execute([$p['id_fase']]);
        $p['rondas'] = $stmtR->fetchAll(PDO::FETCH_ASSOC);

        foreach ($p['rondas'] as &$r) {
            // 3. Obtener partidos de esta ronda agrupados por emparejamiento
            $stmtM = $pdo->prepare("
                SELECT p.*, 
                       el.nombre as local_nombre, ev.nombre as visit_nombre, 
                       el.escudo_url as local_escudo, ev.escudo_url as visit_escudo
                FROM partido p
                LEFT JOIN equipo_temporada etl ON p.id_equipo_local = etl.id_equipo_temporada
                LEFT JOIN equipo el ON etl.id_equipo = el.id_equipo
                LEFT JOIN equipo_temporada etv ON p.id_equipo_visitante = etv.id_equipo_temporada
                LEFT JOIN equipo ev ON etv.id_equipo = ev.id_equipo
                WHERE p.id_ronda = ?
                ORDER BY p.id_emparejamiento ASC, p.leg_number ASC
            ");
            $stmtM->execute([$r['id_ronda']]);
            $rawMatches = $stmtM->fetchAll(PDO::FETCH_ASSOC);

            $matchups = [];
            foreach ($rawMatches as $m) {
                $eid = $m['id_emparejamiento'] ?: 'single_' . $m['id_partido'];
                
                if (!isset($matchups[$eid])) {
                    $matchups[$eid] = [
                        'id_emparejamiento' => $eid,
                        'local_nombre' => $m['local_nombre'],
                        'local_escudo' => $m['local_escudo'],
                        'visit_nombre' => $m['visit_nombre'],
                        'visit_escudo' => $m['visit_escudo'],
                        'estado' => $m['estado'],
                        'ida' => null,
                        'vuelta' => null,
                        'goles_total_local' => 0,
                        'goles_total_visitante' => 0,
                        'winner_id' => null
                    ];
                }

                if ($m['leg_number'] == 1) {
                    $matchups[$eid]['ida'] = $m;
                    if ($m['estado'] === 'finalizado') {
                        $matchups[$eid]['goles_total_local'] += $m['goles_local'];
                        $matchups[$eid]['goles_total_visitante'] += $m['goles_visitante'];
                    }
                } else {
                    $matchups[$eid]['vuelta'] = $m;
                    if ($m['estado'] === 'finalizado') {
                        // En la vuelta, el equipo que era local en la ida es visitante
                        $matchups[$eid]['goles_total_local'] += $m['goles_visitante'];
                        $matchups[$eid]['goles_total_visitante'] += $m['goles_local'];
                    }
                }

                // Si ambos o el único han terminado, marcamos estado global
                if ($m['estado'] !== 'finalizado') {
                    $matchups[$eid]['estado'] = 'programado';
                }
            }

            $r['partidos'] = array_values($matchups);
        }
    }

    echo json_encode($phases);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>
