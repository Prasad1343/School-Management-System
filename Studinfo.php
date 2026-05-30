<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "school");

if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "DB Connection Failed"]));
}
// GET NEXT STUDENT ID
if(isset($_GET['getNextStudentID'])) {

    $result = mysqli_query($conn, "SELECT MAX(Student_ID) as last_id FROM studinfo");
    $row = mysqli_fetch_assoc($result);

    $next = 1001; // starting ID

    if($row['last_id'] != NULL){
        $next = $row['last_id'] + 1;
    }

    echo json_encode([
        "success" => true,
        "next_student_id" => $next
    ]);
    exit;
}

/* ================= GET NEXT REGISTER NO ================= */
if (isset($_GET['getNextRegisterNo'])) {

    $res = $conn->query("SELECT MAX(Register_No) AS max_no FROM studinfo");
    $row = $res->fetch_assoc();

    $next = ($row['max_no']) ? $row['max_no'] + 1 : 1201;

    echo json_encode(["success" => true, "next_register" => $next]);
    exit;
}

if (isset($_GET['getSubCast'])) {

    $data = [];
    $res = $conn->query("SELECT id, name FROM sub_caste ORDER BY name");

    while ($row = $res->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode(["success" => true, "data" => $data]);
    exit;
}
if (isset($_GET['getMotherTongue'])) {

    $data = [];
    $res = $conn->query("SELECT id, name FROM mother_tongue ORDER BY name");

    while ($row = $res->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode(["success" => true, "data" => $data]);
    exit;
}
if (isset($_GET['getClasses'])) {

    $data = [];
    $res = $conn->query("SELECT id, class_name FROM classes ORDER BY id");

    while ($row = $res->fetch_assoc()) {
        $data[] = [
            "id" => $row["id"],
            "name" => $row["class_name"]
        ];
    }

    echo json_encode(["success" => true, "data" => $data]);
    exit;
}

/* ================= GET DISTRICTS ================= */
if (isset($_GET['getDistricts'])) {

    $data = [];
    $res = $conn->query("SELECT id, district_name FROM districts ORDER BY district_name");

    while ($row = $res->fetch_assoc()) {
        $data[] = [
            "id" => $row["id"],
            "name" => $row["district_name"]
        ];
    }

    echo json_encode(["success" => true, "data" => $data]);
    exit;
}

/* ================= GET TALUKAS ================= */
if (isset($_GET['getTalukas']) && isset($_GET['district_id'])) {

    $district_id = intval($_GET['district_id']);
    $data = [];

    $res = $conn->query("SELECT id, name FROM taluka WHERE district_id = $district_id ORDER BY name");

    while ($row = $res->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode(["success" => true, "data" => $data]);
    exit;
}

/* ================= GET CITIES ================= */
if (isset($_GET['getCities']) && isset($_GET['taluka_id'])) {

    $taluka_id = intval($_GET['taluka_id']);
    $data = [];

    $res = $conn->query("SELECT id, name FROM city WHERE taluka_id = $taluka_id ORDER BY name");

    while ($row = $res->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode(["success" => true, "data" => $data]);
    exit;
}

/* ================= INSERT STUDENT ================= */
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $data = json_decode(file_get_contents("php://input"), true);

    $sql = "INSERT INTO studinfo (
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
    ) VALUES (
        '{$data['Register_No']}',
        '{$data['Student_Name']}',
        '{$data['Mother_Name']}',
         
        '{$data['Student_Class']}',
        '{$data['Class_Year']}',
        '{$data['Mother_Tounge']}',
        '{$data['Sub_Cast']}',
        '{$data['Place_brith']}',
        '{$data['Date_Brith']}',
        '{$data['PSchool_Name']}',
        '{$data['Date_Admission']}',
        '{$data['Dist']}',
        '{$data['Taluka']}',
        '{$data['City']}',
        '{$data['Gender']}'
    )";

    if ($conn->query($sql)) {
        echo json_encode(["success" => true, "message" => "Student Added Successfully"]);
    } else {
        echo json_encode(["success" => false, "message" => "Insert Failed"]);
    }

    exit;
}

$conn->close();
?>
