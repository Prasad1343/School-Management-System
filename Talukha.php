<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

/* ✅ OPTIONS */
if ($method === "OPTIONS") {
    http_response_code(200);
    exit();
}

/* ➕ ADD TALUKA (with district) */
if ($method === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);

    if ($data['action'] === "add") {
        $name = trim($data['name']);
        $district_id = intval($data['district_id']);

        if (!$name || !$district_id) {
            echo json_encode(["error" => "Taluka name and district required"]);
            exit;
        }

        // Duplicate check within same district
        $check = $conn->prepare("SELECT id FROM taluka WHERE name=? AND district_id=?");
        $check->bind_param("si", $name, $district_id);
        $check->execute();
        $check->store_result();

        if ($check->num_rows > 0) {
            echo json_encode(["error" => "❌ Taluka already exists in this district"]);
            exit;
        }

        $stmt = $conn->prepare("INSERT INTO taluka (name, district_id) VALUES (?, ?)");
        $stmt->bind_param("si", $name, $district_id);

        if ($stmt->execute()) {
            echo json_encode(["success" => "✅ Taluka added successfully"]);
        } else {
            echo json_encode(["error" => "❌ Failed to add Taluka"]);
        }
        exit;
    }
}

/* 🔍 SEARCH TALUKA BY ID */
if ($method === "GET" && isset($_GET['id'])) {
    $id = intval($_GET['id']);
    $res = $conn->prepare("
        SELECT t.id, t.name, t.district_id, d.district_name
        FROM taluka t
        JOIN districts d ON t.district_id = d.id
        WHERE t.id=?
    ");
    $res->bind_param("i", $id);
    $res->execute();
    $result = $res->get_result();

    if ($result->num_rows > 0) {
        echo json_encode($result->fetch_assoc());
    } else {
        echo json_encode(["error" => "❌ Taluka not found"]);
    }
    exit;
}

/* ✏️ UPDATE TALUKA */
if ($method === "PUT") {
    $data = json_decode(file_get_contents("php://input"), true);

    $id = intval($data['id']);
    $name = trim($data['name']);
    $district_id = intval($data['district_id']);

    if (!$name || !$district_id) {
        echo json_encode(["error" => "Taluka name and district required"]);
        exit;
    }

    // Duplicate check in the same district
    $check = $conn->prepare("SELECT id FROM taluka WHERE name=? AND district_id=? AND id!=?");
    $check->bind_param("sii", $name, $district_id, $id);
    $check->execute();
    $check->store_result();

    if ($check->num_rows > 0) {
        echo json_encode(["error" => "❌ Taluka already exists in this district"]);
        exit;
    }

    $stmt = $conn->prepare("UPDATE taluka SET name=?, district_id=? WHERE id=?");
    $stmt->bind_param("sii", $name, $district_id, $id);

    if ($stmt->execute()) {
        echo json_encode(["success" => "✅ Taluka updated successfully"]);
    } else {
        echo json_encode(["error" => "❌ Update failed"]);
    }
    exit;
}

/* 📋 TALUKA LIST */
if ($method === "GET" && isset($_GET['list'])) {
    $res = $conn->query("
        SELECT t.id, t.name, t.district_id, d.district_name
        FROM taluka t
        JOIN districts d ON t.district_id = d.id
        ORDER BY t.id DESC
    ");
    $data = [];
    while ($row = $res->fetch_assoc()) {
        $data[] = $row;
    }
    echo json_encode($data);
    exit;
}

/* 📊 TALUKA COUNT */
if ($method === "GET" && isset($_GET['count'])) {
    $res = $conn->query("SELECT COUNT(*) AS total FROM taluka");
    echo json_encode($res->fetch_assoc());
    exit;
}
?>
