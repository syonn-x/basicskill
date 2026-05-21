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

// Get all advance classes with details
$sql = "SELECT 
            ac.*,
            s.title as skill_title,
            s.category,
            (SELECT COUNT(*) FROM advance_videos WHERE advance_class_id = ac.id) as total_videos,
            (SELECT COUNT(*) FROM advance_quizzes WHERE advance_class_id = ac.id) as total_quizzes,
            (SELECT COUNT(DISTINCT user_id) FROM user_progress WHERE advance_class_id = ac.id) as total_users
        FROM advance_classes ac
        LEFT JOIN skills s ON ac.skill_id = s.id
        ORDER BY ac.created_at DESC";

$result = mysqli_query($conn, $sql);

if (!$result) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Database error: " . mysqli_error($conn)
    ]);
    exit();
}

$classes = [];
while ($row = mysqli_fetch_assoc($result)) {
    $classes[] = $row;
}

http_response_code(200);
echo json_encode([
    "success" => true,
    "data" => $classes
]);

mysqli_close($conn);
?>
