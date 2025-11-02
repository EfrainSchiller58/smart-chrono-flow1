<?php
require_once __DIR__ . '/../config.php';
try {
    $stmt = $pdo->query('SELECT * FROM absences ORDER BY date DESC LIMIT 100');
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(['rows' => $rows]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>