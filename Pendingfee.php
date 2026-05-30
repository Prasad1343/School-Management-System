<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET");
header("Access-Control-Allow-Headers: Content-Type");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "DB Connection Failed"]));
}

$action = $_POST['action'] ?? $_GET['action'] ?? '';

if ($action == "search") {
    $regno = $_POST['regno'];
    $res = $conn->query("SELECT * FROM student_fee_entry WHERE Register_No = '$regno'");
    if ($res->num_rows > 0) {
        $student = $res->fetch_assoc();
        echo json_encode(["success" => true, "student" => $student]);
    } else {
        echo json_encode(["success" => false, "message" => "Student not found"]);
    }
    exit;
}

if ($action == "update_fee") {
    $regno = $_POST['regno'];
    $new_fee = $_POST['new_fee'];

    $update = $conn->query("UPDATE student_fee_entry 
                            SET Fee_Entered = Fee_Entered + $new_fee 
                            WHERE Register_No = '$regno'");

    if ($update) {
        echo json_encode(["success" => true, "message" => "Fee updated successfully"]);
    } else {
        echo json_encode(["success" => false, "message" => "Update failed"]);
    }
    exit;
}

if ($action == "receipt") {
    require("fpdf/fpdf.php"); 

    $regno = $_GET['regno'];
    $new_fee = $_GET['new_fee'];

    $res = $conn->query("SELECT * FROM student_fee_entry WHERE Register_No = '$regno'");
    $student = $res->fetch_assoc();

    $pending = $student['Total_Fee'] - $student['Fee_Entered'];

    // ✅ PDF Start
    $pdf = new FPDF();
    $pdf->AddPage();

    // ✅ Header Image (Top Banner - Responsive)
    // ➡ header.png file MUST be inside the SAME folder as this PHP
    if (file_exists(__DIR__ . "img/header.png")) {
        $pdf->Image(__DIR__ . "img/header.png", 10, 8, 190); // Full width
        $pdf->Ln(35); // खाली space
    }

    // ✅ Title
    $pdf->SetFont("Arial", "B", 16);
    $pdf->Cell(0, 10, utf8_decode("SPKV SCHOOL FEE RECEIPT"), 0, 1, "C");
    $pdf->Ln(5);

    // ✅ Table Header
    $pdf->SetFont("Arial", "B", 12);
    $pdf->SetFillColor(230, 230, 230);
    $pdf->Cell(60, 10, "Field", 1, 0, "C", true);
    $pdf->Cell(120, 10, "Details", 1, 1, "C", true);

    // ✅ Table Data
    $pdf->SetFont("Arial", "", 12);

    $pdf->Cell(60, 10, "Register No", 1);
    $pdf->Cell(120, 10, $student['Register_No'], 1, 1);

    $pdf->Cell(60, 10, "Student Name", 1);
    $pdf->Cell(120, 10, $student['Student_Name'], 1, 1);

    $pdf->Cell(60, 10, "Class", 1);
    $pdf->Cell(120, 10, $student['Stud_Studying'], 1, 1);

    $pdf->Cell(60, 10, "Fee Paid Now", 1);
    $pdf->Cell(120, 10, "Rs " . number_format($new_fee, 2), 1, 1);

    $pdf->Cell(60, 10, "Total Paid Till Date", 1);
    $pdf->Cell(120, 10, "Rs " . number_format($student['Fee_Entered'], 2), 1, 1);

    $pdf->Cell(60, 10, "Pending Fee", 1);
    $pdf->Cell(120, 10, "Rs " . number_format($pending, 2), 1, 1);

    // ✅ Footer Message
    $pdf->Ln(10);
    $pdf->SetFont("Arial", "I", 12);
    $pdf->Cell(0, 10, utf8_decode("Thank you for your payment!"), 0, 1, "C");

    // ✅ Signature Section
    $pdf->Ln(15);
    $pdf->SetFont("Arial", "", 11);
    $pdf->Cell(0, 10, "_______________________", 0, 1, "R");
    $pdf->Cell(0, 5, "Principal Signature", 0, 1, "R");

    $pdf->Output();
    exit;
}

 