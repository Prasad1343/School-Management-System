<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "DB Connection Failed"]));
}

$action = $_POST['action'] ?? '';
// ================= FETCH CLASSES =================
if (isset($_GET['getClasses'])) {

    header("Content-Type: application/json; charset=UTF-8");

    $result = $conn->query("SELECT id, class_name FROM classes ORDER BY id ASC");

    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode([
        "success" => true,
        "data" => $data
    ]);
    exit;
}

/**
 * =========================
 * 1) GET CLASSES
 * =========================
 */
if ($action === "get_classes") {
    $classes = [];
    $res = $conn->query("SELECT DISTINCT Stud_Studying FROM studinfo ORDER BY Stud_Studying ASC");
    while ($row = $res->fetch_assoc()) {
        $classes[] = $row['Stud_Studying'];
    }
    echo json_encode(["success" => true, "classes" => $classes]);
    exit;
}

/**
 * =========================
 * 2) DATA FETCH (Fees/Bonafide/LC)
 * =========================
 */
if ($action === "fetch") {
    header("Content-Type: application/json; charset=UTF-8");

    $report_type = $_POST['report_type'] ?? '';
    $from = $_POST['from'] ?? '';
    $to = $_POST['to'] ?? '';

    $data = [];
    $total_fee = 0;

    if ($report_type === "Fees") {
        $stmt = $conn->prepare("
            SELECT Register_No, Student_Name, Stud_Studying AS class, Fee_Entered, fee_date AS date
            FROM student_fee_entry
            ORDER BY fee_date DESC
        ");
    } else if ($report_type === "Leaving Certificate") {
        $stmt = $conn->prepare("
            SELECT l.Register_No, l.Student_Name, class, l.date
            FROM leaving_certificate_log l
            LEFT JOIN studinfo s ON l.Register_No = s.Register_No
            WHERE l.date BETWEEN ? AND ?
            ORDER BY l.date DESC
        ");
        $stmt->bind_param("ss", $from, $to);
    } else { // Bonafide
        $stmt = $conn->prepare("
            SELECT b.Register_No, b.Student_Name,  class, b.date
            FROM bonafide_log b
            LEFT JOIN studinfo s ON b.Register_No = s.Register_No
            WHERE b.date BETWEEN ? AND ?
            ORDER BY b.date DESC
        ");
        $stmt->bind_param("ss", $from, $to);
    }

    $stmt->execute();
    $result = $stmt->get_result();

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
        if ($report_type === "Fees") $total_fee += (int)$row['Fee_Entered'];
    }

    echo json_encode([
        "success" => true,
        "data" => $data,
        "total_fee" => $total_fee
    ]);
    exit;
}

/**
 * =========================
 * 3) PDF (Fees/Bonafide/LC)
 * =========================
 */
if ($action === "pdf") {
    require("fpdf/fpdf.php");

    $report_type = $_POST['report_type'] ?? '';
    $from = $_POST['from'] ?? '';
    $to = $_POST['to'] ?? '';

    if ($report_type === "Fees") {
        $stmt = $conn->prepare("
            SELECT Register_No, Student_Name, Stud_Studying AS class, Fee_Entered, fee_date AS date
            FROM student_fee_entry
            ORDER BY fee_date DESC
        ");
    } else if ($report_type === "Leaving Certificate") {
        $stmt = $conn->prepare("
            SELECT l.Register_No, l.Student_Name, class, l.date
            FROM leaving_certificate_log l
            LEFT JOIN studinfo s ON l.Register_No = s.Register_No
            WHERE l.date BETWEEN ? AND ?
            ORDER BY l.date DESC
        ");
        $stmt->bind_param("ss", $from, $to);
    } else { // Bonafide
        $stmt = $conn->prepare("
            SELECT b.Register_No, b.Student_Name,  class, b.date
            FROM bonafide_log b
            LEFT JOIN studinfo s ON b.Register_No = s.Register_No
            WHERE b.date BETWEEN ? AND ?
            ORDER BY b.date DESC
        ");
        $stmt->bind_param("ss", $from, $to);
    }

    $stmt->execute();
    $result = $stmt->get_result();

    $pdf = new FPDF();
    $pdf->AddPage();
    $pdf->SetFont("Arial", "B", 16);
    $pdf->Cell(0, 10, utf8_decode("📊 {$report_type} Report ($from ते $to)"), 0, 1, "C");
    $pdf->Ln(6);

    $pdf->SetFont("Arial", "B", 12);
    $pdf->SetFillColor(200, 220, 255);
    $pdf->Cell(30, 10, "Reg No", 1, 0, "C", true);
    $pdf->Cell(60, 10, "Name", 1, 0, "C", true);
    $pdf->Cell(30, 10, "Class", 1, 0, "C", true);
    if ($report_type === "Fees") $pdf->Cell(30, 10, "Fee", 1, 0, "C", true);
    $pdf->Cell(40, 10, "Date", 1, 1, "C", true);

    $pdf->SetFont("Arial", "", 11);
    $total_fee = 0;
    while ($row = $result->fetch_assoc()) {
        $pdf->Cell(30, 10, $row['Register_No'], 1);
        $pdf->Cell(60, 10, $row['Student_Name'], 1);
        $pdf->Cell(30, 10, $row['class'], 1);
        if ($report_type === "Fees") {
            $pdf->Cell(30, 10, $row['Fee_Entered'], 1);
            $total_fee += (int)$row['Fee_Entered'];
        }
        $pdf->Cell(40, 10, $row['date'], 1, 1);
    }

    if ($report_type === "Fees") {
        $pdf->SetFont("Arial", "B", 12);
        $pdf->Cell(120, 10, "Total Fee Collected:", 1);
        $pdf->Cell(40, 10, "₹ " . number_format($total_fee), 1, 1, "C");
    }

    ob_end_clean();
    header("Content-Type: application/pdf");
    header("Content-Disposition: inline; filename={$report_type}_Report.pdf");
    $pdf->Output("I");
    exit;
}

/**
 * =========================
 * 4) ATTENDANCE FETCH
 * =========================
 */
if ($action === "attendance_fetch") {
    header("Content-Type: application/json; charset=UTF-8");
    $class = $_POST['class'] ?? '';

    if (!$class) {
        echo json_encode(["success" => true, "data" => []]);
        exit;
    }

    $stmt = $conn->prepare("
        SELECT Register_No, Student_Name, Class, Date, Status
        FROM attendance
        WHERE Class = ?
        ORDER BY Date ASC, Register_No ASC
    ");
    $stmt->bind_param("s", $class);
    $stmt->execute();
    $res = $stmt->get_result();

    $data = [];
    while ($r = $res->fetch_assoc()) $data[] = $r;

    echo json_encode(["success" => true, "data" => $data]);
    exit;
}

echo json_encode(["success" => false, "message" => "❌ Invalid Request"]);
?>
