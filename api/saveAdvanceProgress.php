<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include '../config/db.php';

// Get POST data
$data = json_decode(file_get_contents("php://input"));

// Validate input
if (!isset($data->user_id) || !isset($data->advance_class_id) || !isset($data->quiz_score) || !isset($data->total)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Data tidak lengkap"
    ]);
    exit();
}

$user_id = validate_int($data->user_id);
$advance_class_id = validate_int($data->advance_class_id);
$quiz_score = validate_int($data->quiz_score);
$total = validate_int($data->total);
$videos_completed = isset($data->videos_completed) ? validate_int($data->videos_completed) : 0;

// Calculate percentage
$percentage = $total > 0 ? round(($quiz_score / $total) * 100) : 0;

// Check if progress exists
$check_sql = "SELECT id FROM user_progress WHERE user_id = $user_id AND advance_class_id = $advance_class_id";
$check_result = mysqli_query($conn, $check_sql);

if (mysqli_num_rows($check_result) > 0) {
    // Update existing progress
    $sql = "UPDATE user_progress 
            SET videos_completed = $videos_completed,
                quiz_completed = TRUE,
                quiz_score = $quiz_score,
                completed_at = CURRENT_TIMESTAMP
            WHERE user_id = $user_id AND advance_class_id = $advance_class_id";
} else {
    // Insert new progress
    $sql = "INSERT INTO user_progress (user_id, advance_class_id, videos_completed, quiz_completed, quiz_score, completed_at)
            VALUES ($user_id, $advance_class_id, $videos_completed, TRUE, $quiz_score, CURRENT_TIMESTAMP)";
}

$result = mysqli_query($conn, $sql);

if (!$result) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Gagal menyimpan progress: " . mysqli_error($conn)
    ]);
    exit();
}

// Award badge if score >= 80%
$badge_awarded = false;
if ($percentage >= 80) {
    // Get badge for advance learner
    $badge_sql = "SELECT id FROM badges WHERE type = 'advance' AND name = 'Advance Learner' LIMIT 1";
    $badge_result = mysqli_query($conn, $badge_sql);
    
    if (mysqli_num_rows($badge_result) > 0) {
        $badge = mysqli_fetch_assoc($badge_result);
        $badge_id = $badge['id'];
        
        // Award badge (ignore if already exists)
        $award_sql = "INSERT IGNORE INTO user_badges (user_id, badge_id, advance_class_id)
                      VALUES ($user_id, $badge_id, $advance_class_id)";
        mysqli_query($conn, $award_sql);
        $badge_awarded = mysqli_affected_rows($conn) > 0;
    }
}

http_response_code(200);
echo json_encode([
    "success" => true,
    "message" => "Progress berhasil disimpan",
    "percentage" => $percentage,
    "badge_awarded" => $badge_awarded
]);

mysqli_close($conn);
?>
