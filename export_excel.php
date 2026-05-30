<?php
header("Access-Control-Allow-Origin: *");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    die("DB Connection Failed");
}

$regNo = $_GET['regNo'] ?? '';
$month = (int)($_GET['month'] ?? 0);
$year  = date("Y");

if (empty($regNo) || $month < 1 || $month > 12) {
    die("Invalid Student or Month");
}

// Get student name
$stmtName = $conn->prepare("SELECT Student_Name FROM studinfo WHERE Register_No=?");
$stmtName->bind_param("s", $regNo);
$stmtName->execute();
$nameRes = $stmtName->get_result();
$studentData = $nameRes->fetch_assoc();
$studentName = $studentData['Student_Name'] ?? 'Unknown';

// Get attendance
$stmt = $conn->prepare("
    SELECT Date, Status 
    FROM attendance 
    WHERE Register_No=? 
      AND MONTH(Date)=? 
      AND YEAR(Date)=?
    ORDER BY Date ASC
");
$stmt->bind_param("sii", $regNo, $month, $year);
$stmt->execute();
$result = $stmt->get_result();

$catalog = [];
$presentCount = 0;
$absentCount = 0;

$totalDaysInMonth = cal_days_in_month(CAL_GREGORIAN, $month, $year);

while ($row = $result->fetch_assoc()) {
    $day = (int)date('j', strtotime($row['Date']));
    $catalog[$day] = $row['Status'];

    if ($row['Status'] === "Present") $presentCount++;
    if ($row['Status'] === "Absent")  $absentCount++;
}

// ✅ Excel Headers (Very Important)
header("Content-Type: application/vnd.ms-excel");
header("Content-Disposition: attachment; filename=Attendance_Report_{$studentName}_{$month}.xls");
header("Pragma: no-cache");
header("Expires: 0");

// ✅ Output Excel Content
echo "Attendance Report\n\n";
echo "Student Name:\t$studentName\n";
echo "Register No:\t$regNo\n";
echo "Month:\t" . date('F', mktime(0,0,0,$month,1,$year)) . "\n";
echo "Total Days:\t$totalDaysInMonth\n";
echo "Present Days:\t$presentCount\n";
echo "Absent Days:\t$absentCount\n\n";

echo "Day\tStatus\n";

for ($d = 1; $d <= $totalDaysInMonth; $d++) {
    $status = $catalog[$d] ?? "-";
    echo "$d\t$status\n";
}

$conn->close();
exit;
?>
