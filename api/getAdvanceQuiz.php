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

// Get advance_class_id
$advance_class_id = isset($_GET['advance_class_id']) ? validate_int($_GET['advance_class_id']) : 0;

if ($advance_class_id === 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "advance_class_id wajib diisi"
    ]);
    exit();
}

// Query quiz questions
$sql = "SELECT * FROM advance_quizzes WHERE advance_class_id = $advance_class_id ORDER BY id ASC";
$result = mysqli_query($conn, $sql);

if (!$result) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Database error: " . mysqli_error($conn)
    ]);
    exit();
}

$questions = [];
while ($row = mysqli_fetch_assoc($result)) {
    $questions[] = $row;
}

echo json_encode($questions);

mysqli_close($conn);
?>
