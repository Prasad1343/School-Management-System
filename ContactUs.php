<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// ✅ Database Connection
$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Database connection failed: " . $conn->connect_error]);
    exit;
}

// ✅ React कडून आलेली JSON data घे
$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['name'], $data['email'], $data['message'])) {
    $name = $conn->real_escape_string($data['name']);
    $email = $conn->real_escape_string($data['email']);
    $msg = $conn->real_escape_string($data['message']);

    // ✅ Database मध्ये insert कर
    $sql = "INSERT INTO contact (name, email, message) VALUES ('$name', '$email', '$msg')";
    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "message" => "✅ Message saved successfully!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "❌ Database insert failed", "error" => $conn->error]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "❌ Invalid data received"]);
}
$conn->close();
?>
