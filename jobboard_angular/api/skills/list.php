<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

// 1. Hide HTML warnings so they don't break the JSON
error_reporting(E_ALL);
ini_set('display_errors', 0);

require "../../config.php";

// 2. Run Query
$res = $conn->query("SELECT * FROM skills ORDER BY skill_name");

$data = [];
if ($res) {
    while($r = $res->fetch_assoc()){
        $data[] = $r;
    }
}

echo json_encode(["status"=>"success","data"=>$data]);
?>


