<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "❌ Database connection failed."]);
    exit();
}

$response = ["success" => false];

// 🔍 SEARCH STUDENT
if ($_SERVER["REQUEST_METHOD"] === "GET" && isset($_GET['search'])) {
    $regno = $_GET['regno'];

    // ✅ Prepared Statement for Search
    $stmt = $conn->prepare("SELECT * FROM studinfo WHERE Register_No = ?");
    $stmt->bind_param("s", $regno);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $response = ["success" => true, "student" => $result->fetch_assoc()];
    } else {
        $response = ["success" => false, "message" => "❌ Record not found."];
    }
    $stmt->close();
}

// 🗑 DELETE STUDENT
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);

    if (isset($data['delete']) && isset($data['Register_No'])) {
        $regno = $data['Register_No'];

        // ✅ Prepared Statement for Delete
        $stmt = $conn->prepare("DELETE FROM studinfo WHERE Register_No = ?");
        $stmt->bind_param("s", $regno);

        if ($stmt->execute()) {
            if ($stmt->affected_rows > 0) {
                $response = ["success" => true, "message" => "🗑️ Record deleted successfully."];
            } else {
                $response = ["success" => false, "message" => "❌ Record not found for delete."];
            }
        } else {
            $response = ["success" => false, "message" => "❌ Delete query failed."];
        }

        $stmt->close();
    }
}

echo json_encode($response);
$conn->close();
?>
