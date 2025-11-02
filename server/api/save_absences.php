<?php
require_once __DIR__ . '/../config.php';

// Expect POST with JSON: 
// { 
//   class: "dev101",
//   date: "2025-10-23",
//   absences: [
//     { student_id: 1, is_absent: 1, hours: 2 },
//     { student_id: 2, is_absent: 0, hours: 0 }
//   ]
// }

$input = json_decode(file_get_contents('php://input'), true);

if (!$input || !isset($input['class']) || !isset($input['date']) || !isset($input['absences'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid input']);
    exit;
}

try {
    // Start transaction
    $pdo->beginTransaction();

    // Prepare statement for upserting absences
    $stmt = $pdo->prepare(
        "INSERT INTO absences (student_id, date, is_absent, hours, student_table)
         VALUES (:student_id, :date, :is_absent, :hours, :student_table)
         ON DUPLICATE KEY UPDATE 
         is_absent = VALUES(is_absent),
         hours = VALUES(hours)"
    );

    // Process each absence record
    foreach ($input['absences'] as $absence) {
        if (!isset($absence['student_id']) || !isset($absence['is_absent'])) {
            continue;
        }

        $stmt->execute([
            ':student_id' => $absence['student_id'],
            ':date' => $input['date'],
            ':is_absent' => $absence['is_absent'],
            ':hours' => $absence['hours'] ?? 1,
            ':student_table' => $input['class']
        ]);
    }

    // Commit transaction
    $pdo->commit();
    echo json_encode(['success' => true]);

} catch (Exception $e) {
    // Rollback on error
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>