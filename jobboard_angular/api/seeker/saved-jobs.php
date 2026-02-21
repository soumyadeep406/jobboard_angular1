<?php
session_start();
header("Content-Type: application/json");
require "../../config.php";


$user_id = $_SESSION['user_id'];

$res = $conn->query(
  "SELECT 
     j.job_id,
     j.title,
     j.description,
     j.location,
     j.posted_at
   FROM saved_jobs s
   JOIN job_listings j ON s.job_id = j.job_id
   WHERE s.seeker_id = $user_id"
);

$data = [];
while($r = $res->fetch_assoc()){
    $data[] = $r;
}

echo json_encode(["data"=>$data]);
