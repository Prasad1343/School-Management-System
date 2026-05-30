<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

// ✅ Fetch Mother Tongues
if (isset($_GET['getMotherTongues'])) {
    $result = $conn->query("SELECT * FROM mother_tongue ORDER BY name ASC");
    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
    echo json_encode($data);
    exit;
}

// ✅ Fetch Sub Castes
if (isset($_GET['getSubCastes'])) {
    $result = $conn->query("SELECT * FROM sub_caste ORDER BY name ASC");
    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
    echo json_encode($data);
    exit;
}

// ✅ Add Mother Tongue
if (isset($_GET['addMotherTongue'])) {
    $data = json_decode(file_get_contents("php://input"), true);
    $name = trim($data['name']);
    if ($name != "") {
        $stmt = $conn->prepare("INSERT INTO mother_tongue (name) VALUES (?)");
        $stmt->bind_param("s", $name);
        $stmt->execute();
        echo json_encode(["success" => true, "message" => "Mother Tongue added"]);
    }
    exit;
}

// ✅ Add Sub Caste
if (isset($_GET['addSubCaste'])) {
    $data = json_decode(file_get_contents("php://input"), true);
    $name = trim($data['name']);
    if ($name != "") {
        $stmt = $conn->prepare("INSERT INTO sub_caste (name) VALUES (?)");
        $stmt->bind_param("s", $name);
        $stmt->execute();
        echo json_encode(["success" => true, "message" => "Sub Caste added"]);
    }
    exit;
}

// ✅ Delete Mother Tongue
if (isset($_GET['deleteMotherTongue'])) {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = intval($data['id']);
    $stmt = $conn->prepare("DELETE FROM mother_tongue WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    echo json_encode(["success" => true, "message" => "Mother Tongue deleted"]);
    exit;
}

// ✅ Delete Sub Caste
if (isset($_GET['deleteSubCaste'])) {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = intval($data['id']);
    $stmt = $conn->prepare("DELETE FROM sub_caste WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    echo json_encode(["success" => true, "message" => "Sub Caste deleted"]);
    exit;
}

// ✅ Update Mother Tongue
if (isset($_GET['updateMotherTongue'])) {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = intval($data['id']);
    $name = trim($data['name']);
    $stmt = $conn->prepare("UPDATE mother_tongue SET name=? WHERE id=?");
    $stmt->bind_param("si", $name, $id);
    $stmt->execute();
    echo json_encode(["success" => true, "message" => "Mother Tongue updated"]);
    exit;
}

// ✅ Update Sub Caste
if (isset($_GET['updateSubCaste'])) {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = intval($data['id']);
    $name = trim($data['name']);
    $stmt = $conn->prepare("UPDATE sub_caste SET name=? WHERE id=?");
    $stmt->bind_param("si", $name, $id);
    $stmt->execute();
    echo json_encode(["success" => true, "message" => "Sub Caste updated"]);
    exit;
}
?>
