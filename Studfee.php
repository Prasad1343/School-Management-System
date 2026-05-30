<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Connection failed"]);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);
$action = $data["action"] ?? "";

$class = $data["class"] ?? "";
$totalfee = $data["totalfee"] ?? "";

// ✅ Get Classes
if ($action === "getClasses") {
    $sql = "SELECT DISTINCT Class FROM studfee ORDER BY Class ASC";
    $result = $conn->query($sql);
    $classes = [];
    while ($row = $result->fetch_assoc()) {
        $classes[] = $row["Class"];
    }
    echo json_encode(["success" => true, "classes" => $classes]);
    exit();
}

// ✅ Search
if ($action === "search") {
    $sql = "SELECT totalfee FROM studfee WHERE Class = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $class);
    $stmt->execute();
    $stmt->bind_result($db_totalfee);

    if ($stmt->fetch()) {
        echo json_encode(["success" => true, "totalfee" => $db_totalfee]);
    } else {
        echo json_encode(["success" => false, "message" => "Class not found"]);
    }
    $stmt->close();
    exit();
}

// ✅ Add
if ($action === "add") {
    $sql = "INSERT INTO studfee (Class, totalfee) VALUES (?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sd", $class, $totalfee);
    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Class added successfully"]);
    } else {
        echo json_encode(["success" => false, "message" => "Failed to add class"]);
    }
    $stmt->close();
    exit();
}

// ✅ Update
if ($action === "update") {
    $sql = "UPDATE studfee SET totalfee=? WHERE Class=?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ds", $totalfee, $class);
    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Class updated successfully"]);
    } else {
        echo json_encode(["success" => false, "message" => "Failed to update class"]);
    }
    $stmt->close();
    exit();
}

// ✅ Delete
if ($action === "delete") {
    $sql = "DELETE FROM studfee WHERE Class=?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $class);
    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Class deleted successfully"]);
    } else {
        echo json_encode(["success" => false, "message" => "Failed to delete class"]);
    }
    $stmt->close();
    exit();
}

$conn->close();
