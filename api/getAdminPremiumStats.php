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

// Get statistics
$stats = [];

// Total advance classes
$sql = "SELECT COUNT(*) as total FROM advance_classes";
$result = mysqli_query($conn, $sql);
$row = mysqli_fetch_assoc($result);
$stats['total_advance_classes'] = (int)$row['total'];

// Total videos
$sql = "SELECT COUNT(*) as total FROM advance_videos";
$result = mysqli_query($conn, $sql);
$row = mysqli_fetch_assoc($result);
$stats['total_videos'] = (int)$row['total'];

// Total quizzes
$sql = "SELECT COUNT(*) as total FROM advance_quizzes";
$result = mysqli_query($conn, $sql);
$row = mysqli_fetch_assoc($result);
$stats['total_quizzes'] = (int)$row['total'];

// Total badges
$sql = "SELECT COUNT(*) as total FROM badges";
$result = mysqli_query($conn, $sql);
$row = mysqli_fetch_assoc($result);
$stats['total_badges'] = (int)$row['total'];

// Total user badges
$sql = "SELECT COUNT(*) as total FROM user_badges";
$result = mysqli_query($conn, $sql);
$row = mysqli_fetch_assoc($result);
$stats['total_user_badges'] = (int)$row['total'];

// Total user progress
$sql = "SELECT COUNT(*) as total FROM user_progress";
$result = mysqli_query($conn, $sql);
$row = mysqli_fetch_assoc($result);
$stats['total_progress'] = (int)$row['total'];

http_response_code(200);
echo json_encode([
    "success" => true,
    "data" => $stats
]);

mysqli_close($conn);
?>
