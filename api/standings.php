<?php
include 'db.php';

$id_temporada = isset($_GET['id_temporada']) ? intval($_GET['id_temporada']) : 1;

$sql = "SELECT 
            et.id_equipo_temporada,
            e.nombre,
            e.escudo_url,
            e.color_principal,
            COUNT(p.id_partido) as partidos_jugados,
            SUM(CASE 
                WHEN (p.id_equipo_local = et.id_equipo_temporada AND p.goles_local > p.goles_visitante) OR 
                     (p.id_equipo_visitante = et.id_equipo_temporada AND p.goles_visitante > p.goles_local) THEN 1 
                ELSE 0 END) as victorias,
            SUM(CASE WHEN p.goles_local = p.goles_visitante THEN 1 ELSE 0 END) as empates,
            SUM(CASE 
                WHEN (p.id_equipo_local = et.id_equipo_temporada AND p.goles_local < p.goles_visitante) OR 
                     (p.id_equipo_visitante = et.id_equipo_temporada AND p.goles_visitante < p.goles_local) THEN 1 
                ELSE 0 END) as derrotas,
            SUM(CASE WHEN p.id_equipo_local = et.id_equipo_temporada THEN p.goles_local ELSE p.goles_visitante END) as goles_favor,
            SUM(CASE WHEN p.id_equipo_local = et.id_equipo_temporada THEN p.goles_visitante ELSE p.goles_local END) as goles_contra,
            (SUM(CASE WHEN p.id_equipo_local = et.id_equipo_temporada THEN p.goles_local ELSE p.goles_visitante END) - 
             SUM(CASE WHEN p.id_equipo_local = et.id_equipo_temporada THEN p.goles_visitante ELSE p.goles_local END)) as diferencia_goles,
            SUM(CASE 
                WHEN (p.id_equipo_local = et.id_equipo_temporada AND p.goles_local > p.goles_visitante) OR 
                     (p.id_equipo_visitante = et.id_equipo_temporada AND p.goles_visitante > p.goles_local) THEN 3
                WHEN p.goles_local = p.goles_visitante THEN 1
                ELSE 0 END) as puntos
        FROM equipo_temporada et
        JOIN equipo e ON et.id_equipo = e.id_equipo
        LEFT JOIN partido p ON (et.id_equipo_temporada = p.id_equipo_local OR et.id_equipo_temporada = p.id_equipo_visitante)
            AND p.estado = 'finalizado'
        WHERE et.id_temporada = :id_temporada
        GROUP BY et.id_equipo_temporada
        ORDER BY puntos DESC, diferencia_goles DESC, goles_favor DESC
        LIMIT 10";

try {
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(':id_temporada', $id_temporada);
    $stmt->execute();
    $result = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($result);
} catch(PDOException $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
?>
