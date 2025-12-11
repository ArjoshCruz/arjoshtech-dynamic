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
    echo json_encode(['status' => 'error', 'message' => 'Database connection failed']);
    exit;
}

// Action handler
$action = $_POST['action'] ?? $_GET['action'] ?? '';

// GET all projects 
if ($action === 'get') {
    $stmt = $pdo->query("SELECT * FROM projects ORDER BY id ASC");
    $projects = $stmt->fetchAll();
    echo json_encode(['status'=>'success','data'=>$projects]);
    exit;
}

// CREATE new project
if ($action === 'create') {
    // Check if user is admin
    if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
        echo json_encode(['status'=>'error','message'=>'Unauthorized']);
        exit;
    }

    $title = $_POST['title'] ?? '';
    $description = $_POST['description'] ?? '';
    $image_url = $_POST['image_url'] ?? '';
    $live_demo_url = $_POST['live_demo_url'] ?? '';
    $source_code_url = $_POST['source_code_url'] ?? '';
    $technologies = $_POST['technologies'] ?? '';

    if (!$title || !$description) {
        echo json_encode(['status'=>'error','message'=>'Missing required fields']);
        exit;
    }

    $stmt = $pdo->prepare("INSERT INTO projects (title, description, image_url, live_demo_url, source_code_url, technologies) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$title, $description, $image_url, $live_demo_url, $source_code_url, $technologies]);

    echo json_encode(['status'=>'success','message'=>'Project created','id'=>$pdo->lastInsertId()]);
    exit;
}

// --- UPDATE project ---
if ($action === 'update') {
    // Check if user is admin
    if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
        echo json_encode(['status'=>'error','message'=>'Unauthorized']);
        exit;
    }

    $id = $_POST['id'] ?? '';
    $title = $_POST['title'] ?? '';
    $description = $_POST['description'] ?? '';
    $image_url = $_POST['image_url'] ?? '';
    $live_demo_url = $_POST['live_demo_url'] ?? '';
    $source_code_url = $_POST['source_code_url'] ?? '';
    $technologies = $_POST['technologies'] ?? '';

    if (!$id || !$title || !$description) {
        echo json_encode(['status'=>'error','message'=>'Missing required fields']);
        exit;
    }
    
    $stmt = $pdo->prepare("UPDATE projects SET title=?, description=?, image_url=?, live_demo_url=?, source_code_url=?, technologies=? WHERE id=?");
    $stmt->execute([$title, $description, $image_url, $live_demo_url, $source_code_url, $technologies, $id]);
    
    echo json_encode(['status'=>'success','message'=>'Project updated']);
    exit;
}

// --- DELETE project ---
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

    $stmt = $pdo->prepare("DELETE FROM projects WHERE id=?");
    $stmt->execute([$id]);
    
    echo json_encode(['status'=>'success','message'=>'Project deleted']);
    exit;
}

echo json_encode(['status'=>'error','message'=>'Invalid action']);
exit;
?>
