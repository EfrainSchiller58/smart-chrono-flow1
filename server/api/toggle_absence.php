<?php
require_once __DIR__ . '/../config.php';

// Expect JSON body: { student_id: int, is_absent: 0|1, date?: 'YYYY-MM-DD' }
$input = json_decode(file_get_contents('php://input'), true);
if (!$input || !isset($input['student_id']) || !isset($input['is_absent']) || !isset($input['student_table'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid input']);
    exit;
}

$student_id = (int)$input['student_id'];
$is_absent = (int)$input['is_absent'] ? 1 : 0;
$date = isset($input['date']) ? $input['date'] : date('Y-m-d');
$student_table = $input['student_table'];
$hours = isset($input['hours']) ? (float)$input['hours'] : 0;

try {
    // Upsert absence for the student for the given date
    $stmt = $pdo->prepare(
          "INSERT INTO absences (student_id, date, is_absent, student_table, hours)
            VALUES (:student_id, :date, :is_absent, :student_table, :hours)
            ON DUPLICATE KEY UPDATE is_absent = :is_absent_upd, hours = :hours_upd"
    );
    $stmt->execute([
        ':student_id' => $student_id,
        ':date' => $date,
        ':is_absent' => $is_absent,
          ':is_absent_upd' => $is_absent,
          ':student_table' => $student_table,
          ':hours' => $hours,
          ':hours_upd' => $hours
    ]);

    echo json_encode(['success' => true]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

?>
