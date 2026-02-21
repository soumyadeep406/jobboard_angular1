<?php
session_start();
header("Content-Type: application/json");
require "../../config.php";

$user_id = $_SESSION['user_id'];

$res = $conn->query(
    "SELECT j.title,a.status
     FROM applications a
     JOIN job_listings j ON a.job_id=j.job_id
     WHERE a.seeker_id=$user_id"
);

$data = [];
while($r = $res->fetch_assoc()){
    $data[] = $r;
}

echo json_encode(["data"=>$data]);
