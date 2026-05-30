<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "school");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "❌ DB Connection Failed"]);
    exit;
}

$action = $_POST['action'] ?? '';
if ($_POST['action'] == "get_classes") {
    $result = mysqli_query($conn, "SELECT class_name FROM classes ORDER BY id ASC");
    $classes = [];

    while ($row = mysqli_fetch_assoc($result)) {
        $classes[] = $row['class_name'];
    }

    echo json_encode(["success" => true, "classes" => $classes]);
    exit;
}

if ($action === "search") {
    $reg = $_POST['reg'] ?? '';

    $stmt = $conn->prepare("SELECT * FROM student_fee_entry WHERE Register_No LIKE CONCAT(?, '%')");
    $stmt->bind_param("s", $reg);
    $stmt->execute();
    $result = $stmt->get_result();

    $students = [];
    while ($row = $result->fetch_assoc()) {
        $row['pending_fee'] = $row['Total_Fee'] - $row['Fee_Entered'];
        $students[] = $row;
    }

    if (!empty($students)) {
        echo json_encode(["success" => true, "students" => $students]);
    } else {
        echo json_encode(["success" => false, "message" => "❌ No students found"]);
    }
}

elseif ($action === "pay_fee") {
    $reg = $_POST['reg'];
    $fee_paid = (int)$_POST['fee_paid'];

    $stmt = $conn->prepare("SELECT * FROM student_fee_entry WHERE Register_No = ?");
    $stmt->bind_param("s", $reg);
    $stmt->execute();
    $result = $stmt->get_result();
    $student = $result->fetch_assoc();

    if ($student) {
        $new_fee_entered = $student['Fee_Entered'] + $fee_paid;
        $pending_fee = $student['Total_Fee'] - $new_fee_entered;

        $update = $conn->prepare("UPDATE student_fee_entry SET Fee_Entered = ? WHERE Register_No = ?");
        $update->bind_param("is", $new_fee_entered, $reg);
        $update->execute();

        $student['Fee_Entered'] = $new_fee_entered;

        echo json_encode([
            "success" => true,
            "student" => $student,
            "pending_fee" => max(0, $pending_fee)
        ]);
    } else {
        echo json_encode(["success" => false, "message" => "❌ Student not found"]);
    }
}

elseif ($action === "promote") {
    $reg = $_POST['reg'];
    $new_class = $_POST['new_class'];
    $new_class_fee = (int)$_POST['new_class_fee'];

    $stmt = $conn->prepare("SELECT * FROM student_fee_entry WHERE Register_No = ?");
    $stmt->bind_param("s", $reg);
    $stmt->execute();
    $result = $stmt->get_result();
    $student = $result->fetch_assoc();

    if ($student) {
        $old_pending = $student['Total_Fee'] - $student['Fee_Entered'];
        $total_pending_fee = $old_pending + $new_class_fee;

        // Update student_fee_entry table
        $update = $conn->prepare("UPDATE student_fee_entry SET Stud_Studying = ?, Total_Fee = ?, Fee_Entered = 0 WHERE Register_No = ?");
        $update->bind_param("sis", $new_class, $total_pending_fee, $reg);
        $update->execute();

        // Update studinfo table with new class
        $updateStudinfo = $conn->prepare("UPDATE studinfo SET Student_Class = ? WHERE Register_No = ?");
        $updateStudinfo->bind_param("ss", $new_class, $reg);
        $updateStudinfo->execute();

        // Update student object to send back
        $student['Stud_Studying'] = $new_class;
        $student['Total_Fee'] = $total_pending_fee;
        $student['Fee_Entered'] = 0;

        echo json_encode([
            "success" => true,
            "student" => $student,
            "pending_fee" => $total_pending_fee
        ]);
    } else {
        echo json_encode(["success" => false, "message" => "❌ Student not found"]);
    }
}

elseif ($action === "update_student") {
    $reg = $_POST['reg'];
    $name = $_POST['name'];
    $cls = $_POST['class'];
    $fee = (int)$_POST['fee'];

    $stmt = $conn->prepare("UPDATE student_fee_entry SET Student_Name = ?, Stud_Studying = ?, Total_Fee = ? WHERE Register_No = ?");
    $stmt->bind_param("ssis", $name, $cls, $fee, $reg);
    $stmt->execute();

    $stmt2 = $conn->prepare("UPDATE studinfo SET Student_Name = ?, Student_Class = ? WHERE Register_No = ?");
    $stmt2->bind_param("sss", $name, $cls, $reg);
    $stmt2->execute();

    $stmt3 = $conn->prepare("SELECT * FROM student_fee_entry WHERE Register_No = ?");
    $stmt3->bind_param("s", $reg);
    $stmt3->execute();
    $result = $stmt3->get_result();
    $student = $result->fetch_assoc();

    if ($student) {
        echo json_encode(["success" => true, "student" => $student]);
    } else {
        echo json_encode(["success" => false, "message" => "❌ Update failed"]);
    }
}

else {
    echo json_encode(["success" => false, "message" => "❌ Invalid action"]);
}

$conn->close();
?>
