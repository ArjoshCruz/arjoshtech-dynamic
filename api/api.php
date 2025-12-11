<?php
session_start();
header('Content-Type: application/json');

// PDO connection
$dsn = 'mysql:host=localhost;dbname=arjoshtech;charset=utf8mb4';
$username = 'root';
$password = '';
$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO($dsn, $username, $password, $options);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed']);
    exit;
}

// Get action
$action = $_POST['action'] ?? '';

// --- Login action ---
if ($action === 'login') {
    $username = trim($_POST['username']);
    $password = trim($_POST['password']);

    $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ?");
    $stmt->execute([$username]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['password_hash'])) {
        $_SESSION['user'] = $user;
        echo json_encode([
            "status" => "success",
            "message" => "Login successful."
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "Invalid username or password."
        ]);
    }
    exit;
}

// --- Fetch About Me content ---
if ($action === 'fetch_about') {
    $stmt = $pdo->query("SELECT * FROM about_me ORDER BY id DESC LIMIT 1");
    $about = $stmt->fetch();

    if ($about) {
        echo json_encode(['success' => true, 'data' => $about]);
    } else {
        echo json_encode(['success' => false, 'message' => 'No content found']);
    }
    exit;
}

// If no action matched
echo json_encode(['success' => false, 'message' => 'Invalid action']);
exit;
?>
