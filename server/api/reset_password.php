<?php
// One-time password reset helper. Use only locally and delete after use.
header('Content-Type: application/json');

// Allow only local requests for safety
$remote = $_SERVER['REMOTE_ADDR'] ?? '';
if (!in_array($remote, ['127.0.0.1', '::1'])) {
    http_response_code(403);
    echo json_encode(['error' => 'Forbidden - run locally']);
    exit;
}

require_once '../db_connect.php';

$email = $_GET['email'] ?? $_POST['email'] ?? null;
$new_password = $_GET['new_password'] ?? $_POST['new_password'] ?? null;

if (!$email || !$new_password) {
    http_response_code(400);
    echo json_encode(['error' => 'email and new_password are required']);
    exit;
}

$hash = password_hash($new_password, PASSWORD_BCRYPT);

$stmt = $conn->prepare('UPDATE users SET password = ? WHERE email = ?');
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['error' => 'Prepare failed', 'detail' => $conn->error]);
    exit;
}

$stmt->bind_param('ss', $hash, $email);
if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode(['error' => 'Execute failed', 'detail' => $stmt->error]);
    $stmt->close();
    $conn->close();
    exit;
}

if ($stmt->affected_rows === 0) {
    echo json_encode(['success' => false, 'message' => 'No user updated (check email)']);
} else {
    echo json_encode(['success' => true, 'email' => $email]);
}

$stmt->close();
$conn->close();
