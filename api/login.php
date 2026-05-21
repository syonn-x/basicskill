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
if (!isset($data->email) || !isset($data->password)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Email dan password wajib diisi"
    ]);
    exit();
}

$email = sanitize_input($conn, $data->email);
$password = $data->password;

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Format email tidak valid"
    ]);
    exit();
}

// Query user
$sql = "SELECT * FROM users WHERE email = '$email' LIMIT 1";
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
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Email atau password salah"
    ]);
    exit();
}

$user = mysqli_fetch_assoc($result);

// Verify password (support both hashed and plain text for migration)
$password_valid = false;
if (password_verify($password, $user['password'])) {
    $password_valid = true;
} elseif ($password === $user['password']) {
    // Plain text password (for backward compatibility)
    $password_valid = true;
}

if (!$password_valid) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "Email atau password salah"
    ]);
    exit();
}

// Remove password from response
unset($user['password']);

// Success response
http_response_code(200);
echo json_encode([
    "success" => true,
    "message" => "Login berhasil",
    "user" => $user
]);

mysqli_close($conn);
?>
