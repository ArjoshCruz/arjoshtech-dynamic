<?php
session_start();
header('Content-Type: application/json');

$dsn = 'mysql:host=localhost;dbname=arjoshtech;charset=utf8mb4';
$user = 'root';
$pass = '';
$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'DB connection failed']);
    exit;
}

// Action handler
$action = $_POST['action'] ?? '';

if ($action === 'get') {
    $stmt = $pdo->query("SELECT * FROM certifications ORDER BY issue_year DESC");
    $certs = $stmt->fetchAll();
    echo json_encode(['status'=>'success','data'=>$certs]);
    exit;
}

if ($action === 'update') {
    $id = $_POST['id'];
    $title = $_POST['title'];
    $institution = $_POST['institution'];
    $issue_year = $_POST['issue_year'];
    $credential_url = $_POST['credential_url'];
    
    $stmt = $pdo->prepare("UPDATE certifications SET title=?, institution=?, issue_year=?, credential_url=? WHERE id=?");
    $stmt->execute([$title, $institution, $issue_year, $credential_url, $id]);
    
    echo json_encode(['status'=>'success','message'=>'Certification updated']);
    exit;
}
