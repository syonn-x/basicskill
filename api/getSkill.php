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

// Get skill_id if provided
$skill_id = isset($_GET['id']) ? validate_int($_GET['id']) : 0;

if ($skill_id > 0) {
    // Get single skill
    $sql = "SELECT * FROM skills WHERE id = $skill_id LIMIT 1";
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
            "message" => "Skill tidak ditemukan"
        ]);
        exit();
    }
    
    $skill = mysqli_fetch_assoc($result);
    echo json_encode($skill);
} else {
    // Get all skills
    $sql = "SELECT * FROM skills ORDER BY id DESC";
    $result = mysqli_query($conn, $sql);
    
    if (!$result) {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "message" => "Database error: " . mysqli_error($conn)
        ]);
        exit();
    }
    
    $skills = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $skills[] = $row;
    }
    
    echo json_encode($skills);
}

mysqli_close($conn);
?>
