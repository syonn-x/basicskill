<?php

include '../config/db.php';

$id = $_GET['id'];

$sql = "DELETE FROM skills
WHERE id='$id'";

$query = mysqli_query($conn, $sql);

if($query){

    echo json_encode([
        "success" => true,
        "message" => "Skill berhasil dihapus"
    ]);

}else{

    echo json_encode([
        "success" => false,
        "message" => "Hapus skill gagal"
    ]);

}

?>