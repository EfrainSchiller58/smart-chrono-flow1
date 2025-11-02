<?php
error_reporting(E_ALL);
ini_set('display_errors', '1');

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require_once '../db_connect.php';

try {
    // Test connection
    $query = "SELECT 1 FROM users LIMIT 1";
    $result = $conn->query($query);
    
    if ($result === false) {
        throw new Exception("Database query failed");
    }
    
    // Test users table
    $query = "SHOW TABLES LIKE 'users'";
    $result = $conn->query($query);
    
    if ($result->num_rows === 0) {
        throw new Exception("Users table does not exist");
    }
    
    // Get all users (including password hashes for verification)
    $query = "SELECT id, email, password, role, student_class FROM users";
    $result = $conn->query($query);
    $users = [];
    while ($row = $result->fetch_assoc()) {
        $users[] = $row;
    }
    
    echo json_encode([
        'status' => 'success',
        'message' => 'Database connection successful',
        'users' => $users
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => $e->getMessage(),
        'details' => [
            'connection_error' => $conn->connect_error ?? 'none',
            'last_error' => $conn->error ?? 'none'
        ]
    ]);
}

$conn->close();