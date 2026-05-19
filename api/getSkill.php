<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include '../config/db.php';

$sql   = "SELECT * FROM skills ORDER BY id DESC";
$query = mysqli_query($conn, $sql);

if (!$query) {
    echo json_encode(["success" => false, "message" => mysqli_error($conn)]);
    exit();
}

$data = [];
while ($row = mysqli_fetch_assoc($query)) {
    $data[] = $row;
}

// Kirim array langsung (bukan nested) supaya frontend bisa langsung pakai response.data
echo json_encode($data);
?>
