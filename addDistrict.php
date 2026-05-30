<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "school");

if ($conn->connect_error) {
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

/* =========================
   GET ALL DISTRICTS
========================= */
if (isset($_GET['list'])) {
    $result = $conn->query("SELECT * FROM districts ORDER BY id DESC");
    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
    echo json_encode($data);
    exit;
}

/* =========================
   GET SINGLE DISTRICT
========================= */
if (isset($_GET['id'])) {
    $id = intval($_GET['id']);
    $stmt = $conn->prepare("SELECT * FROM districts WHERE id=?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    echo json_encode($result->fetch_assoc());
    exit;
}

/* =========================
   HANDLE POST ACTIONS
========================= */
$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !isset($data['action'])) {
    echo json_encode(["error" => "Invalid request"]);
    exit;
}

/* ADD DISTRICT */
if ($data['action'] === "add") {

    if (empty(trim($data['district_name']))) {
        echo json_encode(["error" => "District name required"]);
        exit;
    }

    $name = trim($data['district_name']);

    // Duplicate check
    $check = $conn->prepare("SELECT id FROM districts WHERE district_name=?");
    $check->bind_param("s", $name);
    $check->execute();
    $check->store_result();

    if ($check->num_rows > 0) {
        echo json_encode(["error" => "District already exists"]);
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO districts (district_name) VALUES (?)");
    $stmt->bind_param("s", $name);

    if ($stmt->execute()) {
        echo json_encode(["success" => "District added successfully"]);
    } else {
        echo json_encode(["error" => "Insert failed"]);
    }

    exit;
}

/* UPDATE DISTRICT */
if ($data['action'] === "update") {

    $id = intval($data['id']);
    $name = trim($data['district_name']);

    if (!$id || empty($name)) {
        echo json_encode(["error" => "Invalid data"]);
        exit;
    }

    $stmt = $conn->prepare("UPDATE districts SET district_name=? WHERE id=?");
    $stmt->bind_param("si", $name, $id);

    if ($stmt->execute()) {
        echo json_encode(["success" => "District updated successfully"]);
    } else {
        echo json_encode(["error" => "Update failed"]);
    }

    exit;
}

/* DELETE DISTRICT */
if ($data['action'] === "delete") {

    $id = intval($data['id']);

    $stmt = $conn->prepare("DELETE FROM districts WHERE id=?");
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        echo json_encode(["success" => "District deleted successfully"]);
    } else {
        echo json_encode(["error" => "Delete failed"]);
    }

    exit;
}

$conn->close();
?>
