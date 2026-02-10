<?php
include 'db.php';

$action = isset($_GET['action']) ? $_GET['action'] : 'list';

try {
    if ($action === 'list') {
        $limit = isset($_GET['limit']) ? intval($_GET['limit']) : 10;
        $sql = "SELECT * FROM noticias ORDER BY created_at DESC LIMIT :limit";
        $stmt = $conn->prepare($sql);
        $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt->execute();
        $news = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($news);
    } elseif ($action === 'detail') {
        $id = isset($_GET['id']) ? intval($_GET['id']) : 0;
        $sql = "SELECT * FROM noticias WHERE id_noticia = :id";
        $stmt = $conn->prepare($sql);
        $stmt->bindValue(':id', $id, PDO::PARAM_INT);
        $stmt->execute();
        $item = $stmt->fetch(PDO::FETCH_ASSOC);
        echo json_encode($item);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
?>
