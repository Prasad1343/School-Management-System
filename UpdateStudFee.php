<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "❌ Database connection failed"]);
    exit;
}

$action = $_POST['action'] ?? '';

/* 🔍 1️⃣ Search Class Fee */
if ($action === "search") {
    $class = $_POST['class'] ?? '';

    $stmt = $conn->prepare("SELECT Totalfee FROM studfee WHERE Class = ?");
    $stmt->bind_param("s", $class);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result && $result->num_rows > 0) {
        $row = $result->fetch_assoc();
        echo json_encode(["success" => true, "totalfee" => $row['Totalfee']]);
    } else {
        echo json_encode(["success" => false, "message" => "❌ Record not found for $class"]);
    }
    exit;
}

/* ✏ 2️⃣ Update Class Fee */
if ($action === "update") {
    $class = $_POST['class'] ?? '';
    $new_fee = $_POST['new_fee'] ?? '';

    $stmt = $conn->prepare("UPDATE studfee SET Totalfee = ? WHERE Class = ?");
    $stmt->bind_param("ds", $new_fee, $class);

    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "✅ Fee updated for $class"]);
    } else {
        echo json_encode(["success" => false, "message" => "❌ Update failed"]);
    }
    exit;
}

/* 🗑 3️⃣ Delete Class Fee */
if ($action === "delete") {
    $class = $_POST['class'] ?? '';

    $stmt = $conn->prepare("DELETE FROM studfee WHERE Class = ?");
    $stmt->bind_param("s", $class);

    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "🗑 Fee deleted for $class"]);
    } else {
        echo json_encode(["success" => false, "message" => "❌ Delete failed"]);
    }
    exit;
}

/* ❌ Invalid Action */
echo json_encode(["success" => false, "message" => "❌ Invalid action"]);
exit;
?>
