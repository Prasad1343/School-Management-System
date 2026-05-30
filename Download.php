<?php
require('fpdf/fpdf.php');

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

// ✅ Database connect
$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    die("DB Connection Failed");
}

// ✅ Search API (React साठी)
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    header("Content-Type: application/json");
    $rawData = file_get_contents("php://input");
    $data = json_decode($rawData, true);

    $regno = $conn->real_escape_string($data['regno']);
    $result = $conn->query("SELECT * FROM studinfo WHERE Register_No = '$regno'");

    if ($result && $result->num_rows > 0) {
        $row = $result->fetch_assoc();
        echo json_encode(["success" => true, "student" => $row]);
    } else {
        echo json_encode(["success" => false, "message" => "❌ Student Not Found"]);
    }
    exit;
}

// ✅ PDF Download + Log Entry
if ($_SERVER["REQUEST_METHOD"] === "GET" && isset($_GET['regno'])) {
    $regno = $_GET['regno'];
    $result = $conn->query("SELECT * FROM studinfo WHERE Register_No = '$regno'");
    $row = $result->fetch_assoc();

    if (!$row) {
        die("❌ Student Not Found");
    }

    // ✅ Log Insert
    $stmt = $conn->prepare("INSERT INTO bonafide_log (Register_No, Student_Name, class, date) VALUES (?, ?, ?, CURDATE())");
    $stmt->bind_param("sss", $row['Register_No'], $row['Student_Name'], $row['Student_Class']);
    $stmt->execute();
    $stmt->close();

    // ✅ PDF तयार करा
    $pdf = new FPDF();
    $pdf->AddPage();
    $pdf->Image('img/header.png',10,6,190);
    $pdf->Ln(50);
    $pdf->SetFont('Arial','B',14);
    $pdf->Cell(0,10,'Bonafide Certificate',0,1,'C');
    $pdf->Ln(10);

    $pdf->SetFont('Arial','',12);
    $pdf->MultiCell(0,10,"This is to certify that " .
        $row['Student_Name'] . ", son/daughter of " .
        $row['Mother_Name'] . ", is a bonafide student of Shree Parvati Khemchhand Vidhyamandhir High School Takari. " .
        "He/She is studying in class " . $row['Student_Class'] . ", academic year " .
        $row['Class_Year'] . ", Date of birth " . $row['Date_Brith'] . ".");

    $pdf->Ln(5);
    $pdf->SetFont('Arial','B',12);
    $pdf->Cell(60,10,"Register No: " . $row['Register_No']);
    $pdf->Ln();
    $pdf->Cell(60,10,"Date of Birth: " . $row['Date_Brith']);
    $pdf->Ln();
    $pdf->Cell(60,10,"Place of Birth: " . $row['Place_brith']);
    $pdf->Ln(20);

    $pdf->Cell(60,10,"Principal Signature: ________________");
    $pdf->Ln();
    $pdf->Cell(60,10,"School Seal: ________________");
    $pdf->Ln();
    $pdf->Cell(60,10,"Date of Issue: " . date("d-m-Y"));

    // ✅ PDF Download करा
    $pdf->Output('D','Bonafide_Certificate.pdf');
    exit;
}
?>
