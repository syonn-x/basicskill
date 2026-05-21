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

// Get user_id
$user_id = isset($_GET['user_id']) ? validate_int($_GET['user_id']) : 0;

if ($user_id === 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "user_id wajib diisi"
    ]);
    exit();
}

// Query user badges
$sql = "SELECT 
            ub.id,
            ub.earned_at,
            b.name,
            b.description,
            b.icon,
            b.type,
            s.title as skill_title,
            ac.title as advance_class_title
        FROM user_badges ub
        JOIN badges b ON ub.badge_id = b.id
        LEFT JOIN skills s ON ub.skill_id = s.id
        LEFT JOIN advance_classes ac ON ub.advance_class_id = ac.id
        WHERE ub.user_id = $user_id
        ORDER BY ub.earned_at DESC";

$result = mysqli_query($conn, $sql);

if (!$result) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Database error: " . mysqli_error($conn)
    ]);
    exit();
}

$badges = [];
while ($row = mysqli_fetch_assoc($result)) {
    $badges[] = $row;
}

echo json_encode($badges);

mysqli_close($conn);
?>
