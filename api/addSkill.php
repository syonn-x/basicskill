<?php

include '../config/db.php';

$data = json_decode(
    file_get_contents("php://input")
);

$title = $data->title;
$description = $data->description;
$category = $data->category;
$image = $data->image;

$sql = "INSERT INTO skills(

    title,
    description,
    category,
    image

)

VALUES(

    '$title',
    '$description',
    '$category',
    '$image'

)";

$query = mysqli_query($conn, $sql);

if($query){

    echo json_encode([
        "success" => true,
        "message" => "Skill berhasil ditambahkan"
    ]);

}else{

    echo json_encode([
        "success" => false,
        "message" => "Tambah skill gagal"
    ]);

}

?>