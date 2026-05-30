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

// ✅ Get Classes
if ($action == "get_classes") {
    $result = mysqli_query($conn, "SELECT class_name FROM classes ORDER BY id ASC");
    $classes = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $classes[] = $row['class_name'];
    }
    echo json_encode(["success" => true, "classes" => $classes]);
    exit;
}

// ✅ Get Students + Attendance
if ($action == "get_students") {
    $class = $_POST['class'] ?? '';
    $month = $_POST['month'] ?? '';

    $students = [];
    $result = $conn->query("SELECT Register_No, Student_Name FROM studinfo WHERE Student_Class='$class'");
    while ($row = $result->fetch_assoc()) {
        $students[] = $row;
    }

    if (count($students) == 0) {
        echo json_encode(["success" => false, "message" => "❌ No students found"]);
        exit;
    }

    // Attendance data
    $attendanceData = [];
    $attRes = $conn->query("SELECT * FROM attendance WHERE Class='$class' AND MONTH(Date)='$month'");
    while ($attRow = $attRes->fetch_assoc()) {
        $regNo = $attRow['Register_No'];
        $day = date('j', strtotime($attRow['Date']));
        $attendanceData[$regNo][$day] = $attRow['Status'];
    }

    echo json_encode([
        "success" => true,
        "students" => $students,
        "attendance" => $attendanceData
    ]);
    exit;
}

// ✅ Save Attendance
if ($action == "save_attendance") {
    $class = $_POST['class'];
    $month = $_POST['month'];
    $attendance = json_decode($_POST['attendance'], true);

    if (empty($attendance)) {
        echo json_encode(["success" => false, "message" => "❌ No attendance data"]);
        exit;
    }

    foreach ($attendance as $regNo => $days) {
        foreach ($days as $day => $status) {
            if ($status == "") continue;

            $date = date("Y-m-d", strtotime("2025-$month-$day"));

            $check = $conn->query("SELECT id FROM attendance WHERE Register_No='$regNo' AND Date='$date'");
            if ($check->num_rows > 0) {
                $conn->query("UPDATE attendance SET Status='$status' WHERE Register_No='$regNo' AND Date='$date'");
            } else {
                $conn->query("INSERT INTO attendance (Register_No, Student_Name, Class, Date, Status)
                              VALUES ('$regNo',
                                      (SELECT Student_Name FROM studinfo WHERE Register_No='$regNo'),
                                      '$class', '$date', '$status')");
            }
        }
    }

    echo json_encode(["success" => true, "message" => "✅ Attendance saved successfully!"]);
    exit;
}

echo json_encode(["success" => false, "message" => "❌ Invalid Request"]);
?>