<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET");

// ✅ DB Connect
$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    http_response_code(500);
    die(json_encode(["success" => false, "message" => "❌ Database connection failed"]));
}

// ✅ SEARCH STUDENT (React साठी JSON)
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST['reg_no']) && !isset($_POST['action'])) {
    header("Content-Type: application/json");
    $regno = $_POST['reg_no'];

    $stmt = $conn->prepare("SELECT * FROM studinfo WHERE Register_No = ?");
    $stmt->bind_param("s", $regno);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($row = $result->fetch_assoc()) {
        // 🔴 Talukha 1 काढला (म्हणजे react मध्ये दिसणार नाही)
        unset($row['Talukha']);
        echo json_encode(["success" => true, "student" => $row]);
    } else {
        echo json_encode(["success" => false, "message" => "❌ Student not found"]);
    }
    exit;
}

// ✅ LOG INSERT – Print बटणावर क्लिक केल्यावर
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST['action']) && $_POST['action'] === "log") {
    $regno = $_POST['reg_no'];

    // 🔍 Student fetch
    $stmt = $conn->prepare("SELECT * FROM studinfo WHERE Register_No = ?");
    $stmt->bind_param("s", $regno);
    $stmt->execute();
    $result = $stmt->get_result();
    $student = $result->fetch_assoc();

    if (!$student) {
        http_response_code(404);
        die("❌ Student not found");
    }

    // ✅ leaving_certificate_log मध्ये insert
    $log = $conn->prepare("INSERT INTO leaving_certificate_log (Register_No, Student_Name, class, date) VALUES (?,?,?,?)");
    $today = date("Y-m-d");
    $log->bind_param("ssss", $student['Register_No'], $student['Student_Name'], $student['Student_Class'], $today);
    $log->execute();

    echo json_encode(["success" => true, "message" => "✅ Log saved"]);
    exit;
}
?>
