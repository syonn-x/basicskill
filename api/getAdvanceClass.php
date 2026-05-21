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

// Get skill_id
$skill_id = isset($_GET['skill_id']) ? validate_int($_GET['skill_id']) : 0;

if ($skill_id === 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "skill_id wajib diisi"
    ]);
    exit();
}

// Query advance class dengan videos
$sql = "SELECT ac.*, s.title as skill_title, s.category
        FROM advance_classes ac
        JOIN skills s ON ac.skill_id = s.id
        WHERE ac.skill_id = $skill_id
        LIMIT 1";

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
        "message" => "Advance class tidak ditemukan"
    ]);
    exit();
}

$advance_class = mysqli_fetch_assoc($result);

// Get videos
$video_sql = "SELECT id, advance_class_id, title, description, youtube_url as video_url, duration, order_number, created_at 
              FROM advance_videos 
              WHERE advance_class_id = {$advance_class['id']} 
              ORDER BY order_number ASC";
$video_result = mysqli_query($conn, $video_sql);
$videos = [];
while ($row = mysqli_fetch_assoc($video_result)) {
    $videos[] = $row;
}

$advance_class['videos'] = $videos;
$advance_class['total_videos'] = count($videos);

// Get quiz count
$quiz_sql = "SELECT COUNT(*) as quiz_count FROM advance_quizzes WHERE advance_class_id = {$advance_class['id']}";
$quiz_result = mysqli_query($conn, $quiz_sql);
$quiz_row = mysqli_fetch_assoc($quiz_result);
$advance_class['quiz_count'] = (int)$quiz_row['quiz_count'];

http_response_code(200);
echo json_encode([
    "success" => true,
    "data" => $advance_class
]);

mysqli_close($conn);
?>
