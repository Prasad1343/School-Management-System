<?php
header("Access-Control-Allow-Origin: *");

$conn = new mysqli("localhost", "root", "", "school");

if ($conn->connect_error) {
    die("Database Connection Failed");
}

$regNo = $_GET['regNo'] ?? '';
$action = $_GET['action'] ?? '';

/* ================= PDF SECTION ================= */
if ($action == "pdf") {

    require('fpdf/fpdf.php');

    $stmt = $conn->prepare("SELECT * FROM studinfo WHERE Register_No = ?");
    $stmt->bind_param("s", $regNo); // if INT use "i"
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows == 0) {
        die("Student Not Found");
    }

    $row = $result->fetch_assoc();

    $pdf = new FPDF();
    $pdf->AddPage();

    $pdf->SetFont("Arial","B",16);
    $pdf->Cell(0,10,"Shree Parvati Khemchhand Vidhyamandir High School",0,1,"C");
    $pdf->Cell(0,8,"Student Record",0,1,"C");
    $pdf->Ln(5);

    $pdf->SetFont("Arial","",12);

    foreach($row as $key=>$value){
        $label = str_replace("_"," ",$key);
        $pdf->Cell(60,8,$label,1);
        $pdf->Cell(130,8,$value,1);
        $pdf->Ln();
    }

    $pdf->Output("D","Student_Record_".$regNo.".pdf");
    exit;
}

/* ================= JSON SECTION ================= */
header("Content-Type: application/json");

if ($regNo == "") {
    echo json_encode(["success"=>false]);
    exit;
}

$stmt = $conn->prepare("SELECT * FROM studinfo WHERE Register_No = ?");
$stmt->bind_param("s", $regNo); // if INT use "i"
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode([
        "success"=>true,
        "student"=>$result->fetch_assoc()
    ]);
} else {
    echo json_encode(["success"=>false]);
}

$conn->close();
?>
