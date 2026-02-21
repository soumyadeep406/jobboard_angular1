<?php
session_start();
header("Content-Type: application/json");
require "../../config.php";

$data = json_decode(file_get_contents("php://input"), true);
$job_id = intval($data['job_id']);
$user_id = $_SESSION['user_id'];

$check = $conn->query(
    "SELECT * FROM saved_jobs
     WHERE seeker_id=$user_id AND job_id=$job_id"
);

if($check->num_rows > 0){
    echo json_encode(["message"=>"Already saved"]);
    exit;
}

$conn->query(
    "INSERT INTO saved_jobs(seeker_id,job_id)
     VALUES($user_id,$job_id)"
);

echo json_encode(["message"=>"Job saved"]);
