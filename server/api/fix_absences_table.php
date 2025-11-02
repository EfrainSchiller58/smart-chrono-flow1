<?php
require_once __DIR__ . '/../config.php';
try {
    $stmt = $pdo->prepare("UPDATE absences SET student_table = :new WHERE student_table = :old");
    $stmt->execute([':new' => 'dev101', ':old' => 'students']);
    echo json_encode(['updated' => $stmt->rowCount()]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>