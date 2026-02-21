<?php
header("Content-Type: application/json");
require "../../config.php";

$users = $conn->query("SELECT COUNT(*) c FROM users")->fetch_assoc()['c'];
$jobs = $conn->query("SELECT COUNT(*) c FROM job_listings")->fetch_assoc()['c'];
$app = $conn->query("SELECT COUNT(*) c FROM applications")->fetch_assoc()['c'];

echo json_encode([
    "users"=>$users,
    "jobs"=>$jobs,
    "applications"=>$app
]);
