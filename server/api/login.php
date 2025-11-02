<?php
// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', '1');

// CORS headers - allow requests from your dev server (adjust origin if needed)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json; charset=utf-8");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Return only the headers and not the content
    http_response_code(204);
    exit(0);
}

require_once '../db_connect.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

// Debug flag: add ?debug=1 to the URL to get verbose diagnostic info (temporary)
$debug = isset($_GET['debug']) && ($_GET['debug'] == '1' || $_GET['debug'] === 1);

// Accept either JSON body or form-encoded POST as a fallback
$rawInput = file_get_contents('php://input');
$parsed = json_decode($rawInput, true);
if (!is_array($parsed)) {
    // fallback to $_POST (form-encoded)
    $parsed = $_POST;
}

// Helpful debug response when missing fields
if (!isset($parsed['email']) || !isset($parsed['password'])) {
    if ($debug) {
        $headers = function_exists('getallheaders') ? getallheaders() : [];
        $response = [
            'error' => 'Email and password are required',
            'received_raw_length' => strlen($rawInput),
            'received_parsed' => $parsed,
            'content_type' => isset($headers['Content-Type']) ? $headers['Content-Type'] : ($_SERVER['CONTENT_TYPE'] ?? null),
            'headers' => $headers
        ];
        echo json_encode($response);
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Email and password are required']);
    }
    exit();
}

$email = $parsed['email'];
$password = $parsed['password'];

try {
    // Query the users table with only existing columns
    $stmt = $conn->prepare("SELECT id, email, password, first_name, last_name, role, student_class FROM users WHERE email = ?");
    if (!$stmt) {
        throw new Exception($conn->error);
    }

    $stmt->bind_param("s", $email);
    if (!$stmt->execute()) {
        throw new Exception($stmt->error);
    }

    $result = $stmt->get_result();

    if (!$result || $result->num_rows === 0) {
        http_response_code(401);
        echo json_encode(['error' => 'Invalid credentials']);
        exit();
    }

    $user = $result->fetch_assoc();

    // Simple plain text password comparison
    $storedPassword = $user['password'];
    
    if ($password !== $storedPassword) {
        http_response_code(401);
        echo json_encode([
            'error' => 'Invalid credentials',
            'debug' => [
                'provided_password' => $password,
                'stored_password' => $storedPassword
            ]
        ]);
        exit();
    }

    // Create session token
    $token = bin2hex(random_bytes(32));
    
    // Remove password from response
    unset($user['password']);
    
    // Clean the output buffer
    if (ob_get_length()) ob_clean();
    
    // Send JSON response
    echo json_encode([
        'user' => $user,
        'token' => $token
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error', 'message' => $e->getMessage()]);
}

if (isset($stmt) && $stmt) {
    $stmt->close();
}
if (isset($conn) && $conn) {
    $conn->close();
}