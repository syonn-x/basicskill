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
if (!isset($data->user_id) || !isset($data->skill_id) || !isset($data->score) || !isset($data->total)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Data tidak lengkap (user_id, skill_id, score, total wajib diisi)"
    ]);
    exit();
}

$user_id = validate_int($data->user_id);
$skill_id = validate_int($data->skill_id);
$score = validate_int($data->score);
$total = validate_int($data->total);

// Validate values
if ($user_id === 0 || $skill_id === 0 || $total === 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Data tidak valid"
    ]);
    exit();
}

// Validate score <= total
if ($score > $total) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Score tidak boleh lebih besar dari total"
    ]);
    exit();
}

// Insert quiz result
$sql = "INSERT INTO quiz_results (user_id, skill_id, score, total) 
        VALUES ($user_id, $skill_id, $score, $total)";
$result = mysqli_query($conn, $sql);

if ($result) {
    $result_id = mysqli_insert_id($conn);
    http_response_code(201);
    echo json_encode([
        "success" => true,
        "message" => "Hasil quiz berhasil disimpan",
        "result_id" => $result_id,
        "percentage" => $total > 0 ? round(($score / $total) * 100) : 0
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Gagal menyimpan hasil: " . mysqli_error($conn)
    ]);
}

mysqli_close($conn);
?>
