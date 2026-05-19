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

if (!$data || !isset($data->email) || !isset($data->password)) {
    echo json_encode(["success" => false, "message" => "Email dan password wajib diisi"]);
    exit();
}

$email    = mysqli_real_escape_string($conn, $data->email);
$password = $data->password;

$sql   = "SELECT * FROM users WHERE email='$email' LIMIT 1";
$query = mysqli_query($conn, $sql);
$user  = mysqli_fetch_assoc($query);

if (!$user) {
    echo json_encode(["success" => false, "message" => "Email tidak ditemukan"]);
    exit();
}

// Support password hashed (password_hash) dan plain text (data lama)
$match = password_verify($password, $user['password']) || $password === $user['password'];

if (!$match) {
    echo json_encode(["success" => false, "message" => "Password salah"]);
    exit();
}

unset($user['password']); // jangan kirim password ke client

echo json_encode([
    "success" => true,
    "user"    => $user
]);
?>
