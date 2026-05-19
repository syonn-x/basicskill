<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

$host = "localhost";
$user = "root";
$password = "";
$database = "basicskill_db";

$conn = mysqli_connect(
    $host,
    $user,
    $password,
    $database
);

if (!$conn) {

    echo json_encode([
        "success" => false,
        "message" => "Koneksi database gagal"
    ]);

    exit();

}

?>