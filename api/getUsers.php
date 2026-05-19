<?php

include '../config/db.php';

$sql = "SELECT id,name,email
FROM users
ORDER BY id DESC";

$query = mysqli_query($conn, $sql);

$data = [];

while($row = mysqli_fetch_assoc($query)){

    $data[] = $row;

}

echo json_encode([
    "success" => true,
    "data" => $data
]);

?>