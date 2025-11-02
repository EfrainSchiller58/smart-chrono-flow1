<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require_once '../db_connect.php';

// Check for admin token (you should implement proper admin authentication)
$headers = getallheaders();
if (!isset($headers['Admin-Token']) || $headers['Admin-Token'] !== 'your-secure-admin-token') {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['email']) || !isset($data['password']) || !isset($data['first_name']) || 
    !isset($data['last_name']) || !isset($data['role'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields']);
    exit();
}

// Validate role
if (!in_array($data['role'], ['teacher', 'student'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid role']);
    exit();
}

// Validate student_class if role is student
if ($data['role'] === 'student' && (!isset($data['student_class']) || 
    !in_array($data['student_class'], ['dev101', 'dev102']))) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid or missing student class']);
    exit();
}

try {
    // Check if email already exists
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->bind_param("s", $data['email']);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        http_response_code(400);
        echo json_encode(['error' => 'Email already exists']);
        exit();
    }

    // Hash password
    $hashedPassword = password_hash($data['password'], PASSWORD_DEFAULT);

    // Insert new user
    $stmt = $conn->prepare("INSERT INTO users (email, password, first_name, last_name, role, student_class) VALUES (?, ?, ?, ?, ?, ?)");
    $studentClass = $data['role'] === 'student' ? $data['student_class'] : null;
    $stmt->bind_param("ssssss", $data['email'], $hashedPassword, $data['first_name'], $data['last_name'], $data['role'], $studentClass);
    $stmt->execute();

    echo json_encode([
        'message' => 'User created successfully',
        'user' => [
            'id' => $stmt->insert_id,
            'email' => $data['email'],
            'first_name' => $data['first_name'],
            'last_name' => $data['last_name'],
            'role' => $data['role'],
            'student_class' => $studentClass
        ]
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error']);
}

$stmt->close();
$conn->close();