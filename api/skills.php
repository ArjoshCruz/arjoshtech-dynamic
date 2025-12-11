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

$action = $_POST['action'] ?? $_GET['action'] ?? '';

if ($action === 'get') {
    $stmt = $pdo->query("SELECT * FROM skills ORDER BY category, display_order ASC");
    $skills = $stmt->fetchAll();
    echo json_encode(['status'=>'success','data'=>$skills]);
    exit;
}

if ($action === 'create') {
    if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
        echo json_encode(['status'=>'error','message'=>'Unauthorized']);
        exit;
    }

    $category = $_POST['category'] ?? '';
    $skill_name = $_POST['skill_name'] ?? '';
    $proficiency = $_POST['proficiency'] ?? '';

    if (empty($category) || empty($skill_name) || empty($proficiency)) {
        echo json_encode(['status'=>'error','message'=>'Missing required fields']);
        exit;
    }

    $stmt = $pdo->prepare("INSERT INTO skills (category, skill_name, proficiency) VALUES (?, ?, ?)");
    $stmt->execute([$category, $skill_name, (int)$proficiency]);
    
    echo json_encode(['status'=>'success','message'=>'Skill added successfully']);
    exit;
}

if ($action === 'update') {
    if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
        echo json_encode(['status'=>'error','message'=>'Unauthorized']);
        exit;
    }

    $id = $_POST['id'] ?? '';
    $category = $_POST['category'] ?? '';
    $skill_name = $_POST['skill_name'] ?? '';
    $proficiency = $_POST['proficiency'] ?? '';

    if (empty($id) || empty($category) || empty($skill_name) || empty($proficiency)) {
        echo json_encode(['status'=>'error','message'=>'Missing required fields']);
        exit;
    }

    $stmt = $pdo->prepare("UPDATE skills SET category = ?, skill_name = ?, proficiency = ? WHERE id = ?");
    $stmt->execute([$category, $skill_name, (int)$proficiency, $id]);
    
    echo json_encode(['status'=>'success','message'=>'Skill updated successfully']);
    exit;
}

if ($action === 'delete') {
    if (!isset($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
        echo json_encode(['status'=>'error','message'=>'Unauthorized']);
        exit;
    }

    $id = $_POST['id'] ?? '';

    if (empty($id)) {
        echo json_encode(['status'=>'error','message'=>'Missing skill ID']);
        exit;
    }

    $stmt = $pdo->prepare("DELETE FROM skills WHERE id = ?");
    $stmt->execute([$id]);
    
    echo json_encode(['status'=>'success','message'=>'Skill deleted successfully']);
    exit;
}

echo json_encode(['status'=>'error','message'=>'Invalid action']);
