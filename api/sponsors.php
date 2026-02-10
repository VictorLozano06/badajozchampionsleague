<?php
include 'db.php';
header('Content-Type: application/json');

$ubicacion = $_GET['ubicacion'] ?? null;

$sql = "SELECT nombre, logo_url, enlace_url, ubicacion FROM patrocinadores WHERE activo = 1";
if ($ubicacion) {
    $sql .= " AND ubicacion = " . $pdo->quote($ubicacion);
}
$sql .= " ORDER BY RAND()"; // Rotar patrocinadores para que todos salgan

$stmt = $pdo->query($sql);
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>
