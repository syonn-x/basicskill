<?php

include '../config/db.php';

$data = json_decode(
    file_get_contents("php://input")
);

$id = $data->id;

$title = $data->title;
$description = $data->description;
$category = $data->category;
$image = $data->image;

$sql = "UPDATE skills SET

title='$title',
description='$description',
category='$category',
image='$image'

WHERE id='$id'";

$query = mysqli_query($conn, $sql);

if($query){

    echo json_encode([
        "success" => true,
        "message" => "Skill berhasil diupdate"
    ]);

}else{

    echo json_encode([
        "success" => false,
        "message" => "Update skill gagal"
    ]);

}

?>