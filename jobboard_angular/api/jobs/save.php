<?php
session_start();
header("Content-Type: application/json");
require "../../config.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($_SESSION['user_id']) || !isset($_SESSION['role'])) {
    echo json_encode(["status"=>"error", "message"=>"Not logged in"]);
    exit;
}

if ($_SESSION['role'] !== 'job_seeker') {
    echo json_encode(["status"=>"error", "message"=>"Only job seekers can save jobs"]);
    exit;
}

$job_id   = $data['job_id'];
$seeker_id = $_SESSION['user_id'];

// prevent duplicate save
$check = $conn->prepare("SELECT saved_id FROM saved_jobs WHERE seeker_id=? AND job_id=?");
$check->bind_param("ii", $seeker_id, $job_id);
$check->execute();
$res = $check->get_result();

if ($res->num_rows > 0) {
    echo json_encode(["status"=>"info", "message"=>"Job already saved"]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO saved_jobs (seeker_id, job_id) VALUES (?, ?)");
$stmt->bind_param("ii", $seeker_id, $job_id);

if ($stmt->execute()) {
    echo json_encode(["status"=>"success", "message"=>"Job saved successfully"]);
} else {
    echo json_encode(["status"=>"error", "message"=>"Failed to save job"]);
}