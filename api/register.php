<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

include '../config/db.php';

$data = json_decode(file_get_contents("php://input"));

if (!$data || !isset($data->name) || !isset($data->email) || !isset($data->password)) {
    echo json_encode(["success" => false, "message" => "Semua field wajib diisi"]);
    exit();
}

$name     = mysqli_real_escape_string($conn, $data->name);
$email    = mysqli_real_escape_string($conn, $data->email);
$password = password_hash($data->password, PASSWORD_DEFAULT);

// Cek email duplikat
$check = mysqli_query($conn, "SELECT id FROM users WHERE email='$email' LIMIT 1");
if (mysqli_num_rows($check) > 0) {
    echo json_encode(["success" => false, "message" => "Email sudah digunakan"]);
    exit();
}

$sql   = "INSERT INTO users (name, email, password) VALUES ('$name', '$email', '$password')";
$query = mysqli_query($conn, $sql);

if ($query) {
    echo json_encode(["success" => true, "message" => "Register berhasil"]);
} else {
    echo json_encode(["success" => false, "message" => "Register gagal: " . mysqli_error($conn)]);
}
?>
