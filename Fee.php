<?php
require("fpdf/fpdf.php");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "DB connection failed"]));
}

// 🔍 SEARCH STUDENT
if (isset($_GET['search']) && $_GET['search'] == 1) {
    header("Content-Type: application/json");
    $regno = $_GET['regno'];

    $stmt = $conn->prepare("SELECT Register_No, Student_Name, Student_Class FROM studinfo WHERE Register_No = ?");
    $stmt->bind_param("s", $regno);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($row = $result->fetch_assoc()) {
        $class = $row['Student_Class'];

        $stmt_fee = $conn->prepare("SELECT Totalfee FROM studfee WHERE Class = ?");
        $stmt_fee->bind_param("s", $class);
        $stmt_fee->execute();
        $fee_result = $stmt_fee->get_result();
        $fee_data = $fee_result->fetch_assoc();
        $row['Total_Fee'] = $fee_data ? $fee_data['Totalfee'] : 0;

        $stmt_prev = $conn->prepare("SELECT Fee_Entered FROM student_fee_entry WHERE Register_No = ?");
        $stmt_prev->bind_param("s", $regno);
        $stmt_prev->execute();
        $prev_result = $stmt_prev->get_result();
        $prev_data = $prev_result->fetch_assoc();

        $row['Fee_Entered'] = $prev_data ? $prev_data['Fee_Entered'] : "";

        echo json_encode(["success" => true, "student" => $row]);
    } else {
        echo json_encode(["success" => false, "message" => "❌ Student not found"]);
    }
    exit;
}

// 💾 SAVE OR UPDATE FEE ENTRY
if ($_SERVER['REQUEST_METHOD'] === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    if (isset($data['save']) && $data['save'] === true) {
        $reg = $data['Register_No'];
        $fee_entered = (int)$data['Fee_Entered'];

        $stmt = $conn->prepare("SELECT * FROM student_fee_entry WHERE Register_No = ?");
        $stmt->bind_param("s", $reg);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($fee_record = $result->fetch_assoc()) {
            $update = $conn->prepare("UPDATE student_fee_entry SET Fee_Entered = ? WHERE Register_No = ?");
            $update->bind_param("is", $fee_entered, $reg);
            $update->execute();

            $student_name = $fee_record['Student_Name'];
            $class = $fee_record['Stud_Studying'];
            $total_fee = $fee_record['Total_Fee'];
            $paid_till_now = $fee_entered;
        } else {
            $info = $conn->prepare("SELECT Student_Name, Student_Class FROM studinfo WHERE Register_No = ?");
            $info->bind_param("s", $reg);
            $info->execute();
            $info_result = $info->get_result();
            $stud_data = $info_result->fetch_assoc();

            if ($stud_data) {
                $student_name = $stud_data['Student_Name'];
                $class = $stud_data['Student_Class'];

                $fee_stmt = $conn->prepare("SELECT Totalfee FROM studfee WHERE Class = ?");
                $fee_stmt->bind_param("s", $class);
                $fee_stmt->execute();
                $fee_result = $fee_stmt->get_result();
                $fee_data = $fee_result->fetch_assoc();
                $total_fee = $fee_data ? $fee_data['Totalfee'] : 0;

                $insert = $conn->prepare("INSERT INTO student_fee_entry (Register_No, Student_Name, Stud_Studying, Total_Fee, Fee_Entered) VALUES (?,?,?,?,?)");
                $insert->bind_param("sssid", $reg, $student_name, $class, $total_fee, $fee_entered);
                $insert->execute();

                $paid_till_now = $fee_entered;
            } else {
                echo json_encode(["success" => false, "message" => "❌ Student not found"]);
                exit;
            }
        }

        $pending_fee = $total_fee - $paid_till_now;

        // ✅ PDF
        ob_end_clean();
        $pdf = new FPDF();
        $pdf->AddPage();

        if (file_exists('header.png')) {
            $pdf->Image('header.png', 10, 8, 190);
        }

        $pdf->Ln(45);
        $pdf->SetFont('Arial','B',20);
        $pdf->Cell(0,12,'SPKV School - Fee Receipt',0,1,'C');
        $pdf->Ln(5);
        $pdf->SetFont('Arial','',12);
        $pdf->Cell(95,8,'Date: '.date("d-m-Y"),0,0,'L');
        $pdf->Cell(95,8,'Receipt No: '.$reg,0,1,'R');
        $pdf->Ln(8);

        $pdf->SetFont('Arial','B',13);
        $pdf->Cell(60,10,'Field',1,0,'C');
        $pdf->Cell(130,10,'Details',1,1,'C');
        $pdf->SetFont('Arial','',12);
        $pdf->Cell(60,10,'Register No',1); $pdf->Cell(130,10,$reg,1,1);
        $pdf->Cell(60,10,'Student Name',1); $pdf->Cell(130,10,$student_name,1,1);
        $pdf->Cell(60,10,'Class',1); $pdf->Cell(130,10,$class,1,1);
        $pdf->Ln(10);

        $pdf->SetFont('Arial','B',13);
        $pdf->Cell(60,10,'Fee Type',1,0,'C');
        $pdf->Cell(65,10,'Amount (Rs.)',1,0,'C');
        $pdf->Cell(65,10,'Status',1,1,'C');
        $pdf->SetFont('Arial','',12);
        $pdf->Cell(60,10,'Updated Fee',1); $pdf->Cell(65,10,number_format($fee_entered,2),1); $pdf->Cell(65,10,'Updated',1,1);
        $pdf->Cell(60,10,'Total Fee',1); $pdf->Cell(65,10,number_format($total_fee,2),1); $pdf->Cell(65,10,'Fixed',1,1);
        $pdf->Cell(60,10,'Pending Fee',1); $pdf->Cell(65,10,number_format($pending_fee,2),1); $pdf->Cell(65,10, $pending_fee > 0 ? 'Due' : 'Cleared',1,1);
        $pdf->Ln(15);
        $pdf->SetFont('Arial','I',10);
        $pdf->MultiCell(0,8,'This is a system-generated receipt. No signature required.',0,'C');

        header('Content-Type: application/pdf');
        header('Content-Disposition: attachment; filename="Fee_Receipt_'.$reg.'.pdf"');
        $pdf->Output('I');
        exit;
    }
}
?>
