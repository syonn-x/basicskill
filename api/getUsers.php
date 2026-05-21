<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include '../config/db.php';

// Get user_id if provided
$user_id = isset($_GET['id']) ? validate_int($_GET['id']) : 0;

if ($user_id > 0) {
    // Get single user
    $sql = "SELECT id, name, email, role, created_at FROM users WHERE id = $user_id LIMIT 1";
    $result = mysqli_query($conn, $sql);
    
    if (!$result) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "message" => "Database error: " . mysqli_error($conn)
        ]);
        exit();
    }
    
    if (mysqli_num_rows($result) === 0) {
        http_response_code(404);
        echo json_encode([
            "success" => false,
            "message" => "User tidak ditemukan"
        ]);
        exit();
    }
    
    $user = mysqli_fetch_assoc($result);
    echo json_encode([
        "success" => true,
        "data" => $user
    ]);
} else {
    // Get all users
    $sql = "SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC";
    $result = mysqli_query($conn, $sql);
    
    if (!$result) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "message" => "Database error: " . mysqli_error($conn)
        ]);
        exit();
    }
    
    $users = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $users[] = $row;
    }
    
    echo json_encode([
        "success" => true,
        "data" => $users
    ]);
}

mysqli_close($conn);
?>