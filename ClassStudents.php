<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "❌ DB Connection Failed"]);
    exit;
}

/* ===============================
   ✅ 1️⃣ FIXED CLASSES (5th–12th)
   =============================== */
if (isset($_GET['getClasses'])) {
    $classes = [
        ["name" => "5th"],
        ["name" => "6th"],
        ["name" => "7th"],
        ["name" => "8th"],
        ["name" => "9th"],
        ["name" => "10th"],
        ["name" => "11th"],
        ["name" => "12th"]
    ];

    echo json_encode([
        "success" => true,
        "data" => $classes
    ]);
    exit;
}

/* ===================================
   ✅ 2️⃣ GET STUDENTS BY CLASS
   =================================== */
if (isset($_GET['getStudentsByClass'])) {
    $cls = $conn->real_escape_string($_GET['class']);

    $sql = "SELECT 
        Register_No,
        Student_Name,
        Mother_Name,
        Student_Class,
        Class_Year,
        Mother_Tounge,
        Sub_Cast,
        Place_brith,
        Date_Brith,
        PSchool_Name,
        Date_Admission,
        Dist,
        Taluka,
        City,
        Gender
    FROM studinfo
    WHERE Student_Class = '$cls'
    ORDER BY Register_No";

    $result = $conn->query($sql);

    if ($result && $result->num_rows > 0) {
        $students = [];
        while ($row = $result->fetch_assoc()) {
            $students[] = $row;
        }

        echo json_encode([
            "success" => true,
            "students" => $students
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "❌ No students found for class $cls"
        ]);
    }
    exit;
}

$conn->close();

echo json_encode([
    "success" => false,
    "message" => "❌ Invalid Request"
]);