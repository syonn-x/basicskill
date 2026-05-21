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

// Get and validate user_id
$user_id = isset($_GET['user_id']) ? validate_int($_GET['user_id']) : 0;

if ($user_id === 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "user_id wajib diisi"
    ]);
    exit();
}

// Query quiz results with skill info
$sql = "SELECT 
            qr.id,
            qr.user_id,
            qr.skill_id,
            qr.score,
            qr.total,
            qr.created_at,
            s.title as skill_title,
            s.category as skill_category,
            s.image as skill_image
        FROM quiz_results qr
        JOIN skills s ON qr.skill_id = s.id
        WHERE qr.user_id = $user_id
        ORDER BY qr.created_at DESC";

$result = mysqli_query($conn, $sql);

if (!$result) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Database error: " . mysqli_error($conn)
    ]);
    exit();
}

$results = [];
while ($row = mysqli_fetch_assoc($result)) {
    // Calculate percentage
    $row['percentage'] = $row['total'] > 0 ? round(($row['score'] / $row['total']) * 100) : 0;
    
    // Determine grade
    if ($row['percentage'] >= 90) {
        $row['grade'] = 'Luar Biasa';
    } elseif ($row['percentage'] >= 75) {
        $row['grade'] = 'Bagus';
    } elseif ($row['percentage'] >= 60) {
        $row['grade'] = 'Cukup';
    } else {
        $row['grade'] = 'Perlu Belajar Lagi';
    }
    
    $results[] = $row;
}

echo json_encode($results);

mysqli_close($conn);
?>
