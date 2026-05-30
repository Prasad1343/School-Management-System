<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

// ✅ GET - सर्व cities किंवा specific search
if ($method == "GET") {
    if (isset($_GET['id']) && isset($_GET['taluka_id'])) {
        $id = $_GET['id'];
        $taluka_id = $_GET['taluka_id'];
        $stmt = $conn->prepare("SELECT * FROM city WHERE id=? AND taluka_id=?");
        $stmt->bind_param("ii", $id, $taluka_id);
        $stmt->execute();
        $result = $stmt->get_result();
        if ($result->num_rows > 0) {
            echo json_encode($result->fetch_assoc());
        } else {
            echo json_encode(["error" => "⚠️ No city found."]);
        }
        $stmt->close();
    } else {
        $res = $conn->query("SELECT * FROM city");
        $cities = $res->fetch_all(MYSQLI_ASSOC);
        echo json_encode($cities);
    }
}

// ✅ POST - Add new city
if ($method == "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    $taluka_id = $data['taluka_id'];
    $name = $data['name'];

    $stmt = $conn->prepare("INSERT INTO city (taluka_id, name) VALUES (?, ?)");
    $stmt->bind_param("is", $taluka_id, $name);
    if ($stmt->execute()) {
        echo json_encode(["success" => "✅ City added successfully!"]);
    } else {
        echo json_encode(["error" => "❌ Error adding city."]);
    }
    $stmt->close();
}

// ✅ PUT - Update city
if ($method == "PUT") {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = $data['id'];
    $taluka_id = $data['taluka_id'];
    $name = $data['name'];

    $stmt = $conn->prepare("UPDATE city SET taluka_id=?, name=? WHERE id=?");
    $stmt->bind_param("isi", $taluka_id, $name, $id);
    if ($stmt->execute()) {
        echo json_encode(["success" => "✏️ City updated successfully!"]);
    } else {
        echo json_encode(["error" => "❌ Error updating city."]);
    }
    $stmt->close();
}

// ✅ DELETE - Delete city
if ($method == "DELETE") {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = $data['id'];

    $stmt = $conn->prepare("DELETE FROM city WHERE id=?");
    $stmt->bind_param("i", $id);
    if ($stmt->execute()) {
        echo json_encode(["success" => "🗑️ City deleted successfully!"]);
    } else {
        echo json_encode(["error" => "❌ Error deleting city."]);
    }
    $stmt->close();
}

$conn->close();
