<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Connection failed"]);
    exit;
}

$response = [];

// Count function
function getCount($conn, $table) {
    $result = $conn->query("SELECT COUNT(*) AS total FROM $table");
    return ($result && $row = $result->fetch_assoc()) ? (int)$row['total'] : 0;
}

// ✅ Correct tables used
$response['total_students'] = getCount($conn, "studinfo");
$response['total_bonafide'] = getCount($conn, "bonafide_log");
$response['total_certificates'] = getCount($conn, "leaving_certificate_log");

$feeQuery = $conn->query("SELECT SUM(Fee_Entered) AS collected, SUM(Total_Fee - Fee_Entered) AS pending FROM student_fee_entry");
if ($feeQuery && $row = $feeQuery->fetch_assoc()) {
    $response['total_fee'] = (int)($row['collected'] ?? 0);
    $response['total_pending'] = (int)($row['pending'] ?? 0);
} else {
    $response['total_fee'] = 0;
    $response['total_pending'] = 0;
}

// ✅ Latest 5 recent activities
$activityResult = $conn->query("SELECT activity_text, created_at FROM activity_log ORDER BY created_at DESC LIMIT 5");
$activities = [];
while ($row = $activityResult->fetch_assoc()) {
    $activities[] = $row;
}

$response['activities'] = $activities;
$response['success'] = true;

echo json_encode($response);
?>
