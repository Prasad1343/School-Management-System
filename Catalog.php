<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "❌ DB Connection Failed"]);
    exit;
}

$action = $_POST['action'] ?? '';

# ✅ 1️⃣ Get Classes
if ($action == "get_classes") {
    $result = $conn->query("SELECT class_name FROM classes ORDER BY id ASC");
    $classes = [];
    while ($row = $result->fetch_assoc()) $classes[] = $row['class_name'];
    echo json_encode(["success" => true, "classes" => $classes]);
    exit;
}

# ✅ 2️⃣ Get Students by Class
if ($action == "get_students") {
    $class = $_POST['class'] ?? '';
    $result = $conn->query("SELECT Register_No, Student_Name FROM studinfo WHERE Student_Class='$class'");
    $students = [];
    while ($row = $result->fetch_assoc()) $students[] = $row;
    if (empty($students)) echo json_encode(["success" => false, "message" => "❌ No students found"]);
    else echo json_encode(["success" => true, "students" => $students]);
    exit;
}

# ✅ 3️⃣ Get Catalog / Attendance for Student
if ($action == "get_catalog") {
    $class = $_POST['class'] ?? '';
    $student = $_POST['student'] ?? '';
    $month = $_POST['month'] ?? '';

    if (!$class || !$student || !$month) {
        echo json_encode(["success" => false, "message" => "⚠️ Missing data"]);
        exit;
    }

    $attendanceData = [];
    $daysInMonth = cal_days_in_month(CAL_GREGORIAN, $month, 2025);
    for ($d = 1; $d <= $daysInMonth; $d++) $attendanceData[$d] = "-";

    $res = $conn->query("SELECT Date, Status FROM attendance WHERE Class='$class' AND Register_No='$student' AND MONTH(Date)='$month'");
    while ($row = $res->fetch_assoc()) {
        $day = date('j', strtotime($row['Date']));
        $attendanceData[$day] = $row['Status'];
    }

    echo json_encode(["success" => true, "attendance" => $attendanceData]);
    exit;
}

echo json_encode(["success" => false, "message" => "❌ Invalid Request"]);
?>