<?php
require_once __DIR__ . '/../config.php';

try {
    // Get today's date if not specified
    $date = $_GET['date'] ?? date('Y-m-d');
    $class = $_GET['class'] ?? 'dev101';  // default to dev101 if no class specified

    // Validate class parameter
    if (!in_array($class, ['dev101', 'dev102'])) {
        throw new Exception('Invalid class. Must be dev101 or dev102');

    }

    // Get students with absence state for specific class and date
    $stmt = $pdo->prepare(
        "SELECT s.id, s.first_name, s.last_name,
            COALESCE(a.is_absent, 0) AS is_absent,
            COALESCE(a.hours, 0) AS hours
         FROM `$class` s
         LEFT JOIN (
             SELECT student_id, is_absent, hours
             FROM absences
             WHERE date = :date AND student_table = :class
         ) a ON a.student_id = s.id
         ORDER BY s.last_name, s.first_name"
    );
    $stmt->execute([':date' => $date, ':class' => $class]);
    $students = $stmt->fetchAll();

    // Get total student count for this class
    $stmt = $pdo->prepare("SELECT COUNT(*) as total FROM `$class`");
    $stmt->execute();
    $totalStudents = $stmt->fetch()['total'];

    // Calculate today's attendance rate
    $stmt = $pdo->prepare(
        "SELECT 
            COUNT(DISTINCT student_id) as marked_students,
            SUM(CASE WHEN is_absent = 1 THEN 1 ELSE 0 END) as absent_count
         FROM absences 
         WHERE date = :date AND student_table = :class"
    );
    $stmt->execute([':date' => $date, ':class' => $class]);
    $attendance = $stmt->fetch();
    
    // Default to 100% if no absences are recorded
    $attendanceRate = 100;
    
    // Only calculate rate if we have attendance records
    if ($attendance['marked_students'] > 0) {
        $presentCount = $totalStudents - ($attendance['absent_count'] ?? 0);
        $attendanceRate = round(($presentCount / $totalStudents) * 100);
    }

    echo json_encode([
        'students' => $students,
        'stats' => [
            'totalStudents' => $totalStudents,
            'attendanceRate' => $attendanceRate,
            'absentCount' => $attendance['absent_count'] ?? 0
        ]
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>
