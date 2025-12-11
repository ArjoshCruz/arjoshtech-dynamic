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
$action = $_POST['action'] ?? $_GET['action'] ?? '';

// --- GET all certifications ---
if ($action === 'get') {
    $stmt = $pdo->query("SELECT * FROM certifications ORDER BY issue_year DESC");
    $certs = $stmt->fetchAll();
    echo json_encode(['status'=>'success','data'=>$certs]);
    exit;
}

// --- CREATE new certification ---
if ($action === 'create') {
    // Check if user is admin
    if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
        echo json_encode(['status'=>'error','message'=>'Unauthorized']);
        exit;
    }

    $title = $_POST['title'] ?? '';
    $institution = $_POST['institution'] ?? '';
    $issue_year = $_POST['issue_year'] ?? '';
    $credential_url = $_POST['credential_url'] ?? '';

    if (!$title || !$institution || !$issue_year) {
        echo json_encode(['status'=>'error','message'=>'Missing required fields']);
        exit;
    }

    $stmt = $pdo->prepare("INSERT INTO certifications (title, institution, issue_year, credential_url) VALUES (?, ?, ?, ?)");
    $stmt->execute([$title, $institution, $issue_year, $credential_url]);

    echo json_encode(['status'=>'success','message'=>'Certification created','id'=>$pdo->lastInsertId()]);
    exit;
}

// --- UPDATE certification ---
if ($action === 'update') {
    // Check if user is admin
    if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
        echo json_encode(['status'=>'error','message'=>'Unauthorized']);
        exit;
    }

    $id = $_POST['id'] ?? '';
    $title = $_POST['title'] ?? '';
    $institution = $_POST['institution'] ?? '';
    $issue_year = $_POST['issue_year'] ?? '';
    $credential_url = $_POST['credential_url'] ?? '';

    if (!$id || !$title || !$institution || !$issue_year) {
        echo json_encode(['status'=>'error','message'=>'Missing required fields']);
        exit;
    }
    
    $stmt = $pdo->prepare("UPDATE certifications SET title=?, institution=?, issue_year=?, credential_url=? WHERE id=?");
    $stmt->execute([$title, $institution, $issue_year, $credential_url, $id]);
    
    echo json_encode(['status'=>'success','message'=>'Certification updated']);
    exit;
}

// --- DELETE certification ---
if ($action === 'delete') {
    // Check if user is admin
    if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
        echo json_encode(['status'=>'error','message'=>'Unauthorized']);
        exit;
    }

    $id = $_POST['id'] ?? '';

    if (!$id) {
        echo json_encode(['status'=>'error','message'=>'Missing ID']);
        exit;
    }

    $stmt = $pdo->prepare("DELETE FROM certifications WHERE id=?");
    $stmt->execute([$id]);
    
    echo json_encode(['status'=>'success','message'=>'Certification deleted']);
    exit;
}

echo json_encode(['status'=>'error','message'=>'Invalid action']);
exit;
?>