<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$host = "localhost";
$user = "root"; // MySQL username
$pass = "";     // MySQL password
$db = "school"; // ✅ school database

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    echo json_encode(["error" => "Database Connection Failed"]);
    exit;
}

$action = $_POST['action'] ?? '';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $result = $conn->query("SELECT * FROM classes ORDER BY id DESC");
    $classes = [];
    while ($row = $result->fetch_assoc()) {
        $classes[] = $row;
    }
    echo json_encode($classes);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if ($action === 'add') {
        $name = $_POST['class_name'] ?? '';
        if (!empty($name)) {
            $stmt = $conn->prepare("INSERT INTO classes (class_name) VALUES (?)");
            $stmt->bind_param("s", $name);
            $stmt->execute();
            echo json_encode(["success" => true]);
        }
    } elseif ($action === 'update') {
        $id = intval($_POST['id'] ?? 0);
        $name = $_POST['class_name'] ?? '';
        if ($id > 0 && !empty($name)) {
            $stmt = $conn->prepare("UPDATE classes SET class_name=? WHERE id=?");
            $stmt->bind_param("si", $name, $id);
            $stmt->execute();
            echo json_encode(["success" => true]);
        }
    } elseif ($action === 'delete') {
        $id = intval($_POST['id'] ?? 0);
        if ($id > 0) {
            $stmt = $conn->prepare("DELETE FROM classes WHERE id=?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            echo json_encode(["success" => true]);
        }
    }
}

$conn->close();
?>
