<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conn = new mysqli("localhost","root","","school");
if($conn->connect_error) die(json_encode(["success"=>false,"message"=>"DB Connection Failed"]));

/* ================= FETCH STUDENT ================= */
if(isset($_GET['getStudent']) && isset($_GET['register_no'])){
    $reg = intval($_GET['register_no']);
    $res = $conn->query("SELECT * FROM studinfo WHERE Register_No=$reg");
    if($res->num_rows>0){
        echo json_encode(["success"=>true,"student"=>$res->fetch_assoc()]);
    } else echo json_encode(["success"=>false,"message"=>"Student Not Found"]);
    exit;
}

/* ================= GET Classes / Districts / Talukas / Cities / SubCast / MotherTongue ================= */
if(isset($_GET['getClasses'])){
    $data=[];$res=$conn->query("SELECT id,class_name FROM classes ORDER BY id");
    while($row=$res->fetch_assoc()) $data[]= ["id"=>$row['id'], "name"=>$row['class_name']];
    echo json_encode(["success"=>true,"data"=>$data]); exit;
}
if(isset($_GET['getSubCast'])){
    $data=[];$res=$conn->query("SELECT id,name FROM sub_caste ORDER BY name");
    while($row=$res->fetch_assoc()) $data[]=$row;
    echo json_encode(["success"=>true,"data"=>$data]); exit;
}
if(isset($_GET['getMotherTongue'])){
    $data=[];$res=$conn->query("SELECT id,name FROM mother_tongue ORDER BY name");
    while($row=$res->fetch_assoc()) $data[]=$row;
    echo json_encode(["success"=>true,"data"=>$data]); exit;
}
if(isset($_GET['getDistricts'])){
    $data=[];$res=$conn->query("SELECT id,district_name FROM districts ORDER BY district_name");
    while($row=$res->fetch_assoc()) $data[]=["id"=>$row['id'],"name"=>$row['district_name']];
    echo json_encode(["success"=>true,"data"=>$data]); exit;
}
if(isset($_GET['getTalukas']) && isset($_GET['district_id'])){
    $did=intval($_GET['district_id']); $data=[];
    $res=$conn->query("SELECT id,name FROM taluka WHERE district_id=$did ORDER BY name");
    while($row=$res->fetch_assoc()) $data[]=$row;
    echo json_encode(["success"=>true,"data"=>$data]); exit;
}
if(isset($_GET['getCities']) && isset($_GET['taluka_id'])){
    $tid=intval($_GET['taluka_id']); $data=[];
    $res=$conn->query("SELECT id,name FROM city WHERE taluka_id=$tid ORDER BY name");
    while($row=$res->fetch_assoc()) $data[]=$row;
    echo json_encode(["success"=>true,"data"=>$data]); exit;
}

/* ================= UPDATE STUDENT ================= */
if($_SERVER["REQUEST_METHOD"]==="POST"){
    $data = json_decode(file_get_contents("php://input"), true);
    $sql = "UPDATE studinfo SET 
        Student_Name='{$data['Student_Name']}',
        Mother_Name='{$data['Mother_Name']}',
        Student_Class='{$data['Student_Class']}',
        Class_Year='{$data['Class_Year']}',
        Mother_Tounge='{$data['Mother_Tounge']}',
        Sub_Cast='{$data['Sub_Cast']}',
        Place_brith='{$data['Place_brith']}',
        Date_Brith='{$data['Date_Brith']}',
        PSchool_Name='{$data['PSchool_Name']}',
        Date_Admission='{$data['Date_Admission']}',
        Dist='{$data['Dist']}',
        Taluka='{$data['Taluka']}',
        City='{$data['City']}',
        Gender='{$data['Gender']}'
    WHERE Register_No={$data['Register_No']}";
    
    if($conn->query($sql)) echo json_encode(["success"=>true,"message"=>"Student Updated Successfully"]);
    else echo json_encode(["success"=>false,"message"=>"Update Failed"]);
    exit;
}

$conn->close();
?>