import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../components/Sidebar";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";

const API_URL = "http://localhost/Major_api/enrollment.php";

const classFeeMap = { "5th":3500,"6th":4000,"7th":4500,"8th":5000,"9th":5500,"10th":6000 };
//classes



const sidebarItems = [
    {
      title: "Student",
      icon: "people",
      submenu: [
        { title: "Add Student", link: "/studinfo" },
        { title: "Update Student", link: "/update" },
        { title: "Delete Student", link: "/delete" },
        { title: "Student Record", link: "/allrecord" },
      ],
    },
    {
      title: "Certificate",
      icon: "award",
      submenu: [
        { title: "Leaving Certificate", link: "/certificate" },
        { title: "Bonafide", link: "/download" },
      ],
    },
    {
      title: "Student Fee",
      icon: "cash-stack",
      submenu: [
        { title: "Student Fee Entry", link: "/fee" },
        { title: "Pending Fee", link: "/pendingfee" },
        { title: "Add Fee", link: "/studfee" },
      ],
    },

    { title: "Enrollment", link: "/enrollment", icon: "journal-plus" },
    { title: "Attendance", link: "/attendance", icon: "calendar-check" },
    { title: "Catalog", link: "/catalog", icon: "journal-text" },

    // ✅ FIXED VALUE SECTION
    {
      title: "Fixed Value",
      icon: "gear",
      submenu: [
        { title: "Add Class", link: "/addclass" },
        { title: "District", link: "/adddistrict" },
        { title: "Taluka", link: "/talukha" },
        { title: "City", link: "/city" },
        { title: "Sub Cast", link: "/subcast" },
        
      ],
    },

    { title: "Report", link: "/report", icon: "bar-chart" },
    { title: "Logout", link: "/home", icon: "box-arrow-right" },
  ];

// Main Enrollment Component
export default function Enrollment() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [regNo, setRegNo] = useState("");
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [pendingFee, setPendingFee] = useState(0);
  const [newClass, setNewClass] = useState("");
  const [newClassFee, setNewClassFee] = useState(0);
  const [totalPending, setTotalPending] = useState(0);
  const [message, setMessage] = useState("");
  const [showReceipt, setShowReceipt] = useState(false);
const [classes, setClasses] = useState([]);

useEffect(() => {
  fetchClasses();
}, []);

const fetchClasses = async () => {
  try {
    const formData = new FormData();
    formData.append("action", "get_classes");

    const res = await axios.post(API_URL, formData);
    if (res.data.success) {
      setClasses(res.data.classes);
    }
  } catch (error) {
    console.error("Error fetching classes", error);
  }
};
  // Search student
  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const formData = new FormData();
      formData.append("action","search");
      formData.append("reg",regNo);
      const res = await axios.post(API_URL, formData);
      if(res.data.success){setStudents(res.data.students); setShowReceipt(false);}
      else{setStudents([]); setMessage(res.data.message);}
    } catch(err){console.error(err); setMessage("Server error");}
  };

  const handleSelectStudent = (stud) => {
    setSelectedStudent(stud);
    setPendingFee(stud.pending_fee);
    setTotalPending(stud.pending_fee);
    setShowReceipt(false);
  };

  const handleClassChange = (value) => {
    setNewClass(value);
    const fee = classFeeMap[value] || 0;
    setNewClassFee(fee);
    setTotalPending(pendingFee + fee);
  };

  const handlePayFee = async (e) => {
    e.preventDefault();
    const feePaid = document.getElementById("fee_paid").value;
    try {
      const formData = new FormData();
      formData.append("action","pay_fee");
      formData.append("reg",selectedStudent.Register_No);
      formData.append("fee_paid",feePaid);
      const res = await axios.post(API_URL,formData);
      if(res.data.success){
        setSelectedStudent(res.data.student);
        setPendingFee(res.data.pending_fee);
        setTotalPending(res.data.pending_fee + newClassFee);
        setMessage("✅ Fee updated successfully.");
      }
    } catch(err){console.error(err); setMessage("⚠️ Server error");}
  };

  const handlePromote = async (e) => {
    e.preventDefault();
    if(!newClass){setMessage("⚠️ Please select class"); return;}
    try {
      const formData = new FormData();
      formData.append("action","promote");
      formData.append("reg",selectedStudent.Register_No);
      formData.append("new_class",newClass);
      formData.append("new_class_fee",newClassFee);
      const res = await axios.post(API_URL,formData);
      if(res.data.success){
        setSelectedStudent(res.data.student);
        setPendingFee(res.data.pending_fee);
        setTotalPending(res.data.pending_fee);
        setShowReceipt(true);
        setMessage("✅ Promotion successful.");
      } else { setMessage("❌ Promotion failed"); }
    } catch(err){console.error(err); setMessage("⚠️ Server error");}
  };

  const handleUpdateStudent = async (e) => {
    e.preventDefault();
    const name = document.getElementById("update_name").value;
    const cls = document.getElementById("update_class").value;
    const fee = document.getElementById("update_fee").value;

    try {
      const formData = new FormData();
      formData.append("action","update_student");
      formData.append("reg",selectedStudent.Register_No);
      formData.append("name",name);
      formData.append("class",cls);
      formData.append("fee",fee);
      const res = await axios.post(API_URL,formData);
      if(res.data.success){ setSelectedStudent(res.data.student); setMessage("✅ Updated!"); }
      else{ setMessage("❌ Update failed"); }
    } catch(err){console.error(err); setMessage("⚠️ Server error");}
  };

  return (
    <div>
      <button className="btn btn-primary d-md-none m-3" onClick={()=>setSidebarOpen(!sidebarOpen)}>
        <i className="bi bi-list"></i>
      </button>

      <Sidebar sidebarOpen={sidebarOpen} />

      <div className="content-area" style={{ marginLeft: sidebarOpen?"250px":"0", padding:"25px" }}>
        <h3 className="text-center text-primary mb-4">🎓 Student Enrollment & Promotion</h3>
        {message && <div className="alert alert-warning">{message}</div>}

        {/* Search */}
        <form onSubmit={handleSearch} className="row g-3 mb-3">
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Enter Register No" value={regNo} onChange={(e)=>setRegNo(e.target.value)} required />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-success w-100">Search</button>
          </div>
        </form>

        {/* Students Table */}
        {students.length>0 && (
          <div className="table-responsive mb-4">
            <table className="table table-striped table-bordered text-center">
              <thead className="table-dark">
                <tr>
                  <th>Register No</th><th>Name</th><th>Class</th><th>Total Fee</th><th>Fee Paid</th><th>Pending Fee</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((stud,idx)=>(
                  <tr key={idx}>
                    <td>{stud.Register_No}</td>
                    <td>{stud.Student_Name}</td>
                    <td>{stud.Stud_Studying}</td>
                    <td>₹{stud.Total_Fee}</td>
                    <td>₹{stud.Fee_Entered}</td>
                    <td>₹{stud.pending_fee}</td>
                    <td><button className="btn btn-primary btn-sm" onClick={()=>handleSelectStudent(stud)}>Select</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Selected Student */}
        {selectedStudent && (
          <div className="card shadow mb-4">
            <div className="card-body">
              <h5 className="mb-3">Selected Student Details</h5>
              <table className="table table-bordered mb-3">
                <tbody>
                  <tr><th>Register No</th><td>{selectedStudent.Register_No}</td></tr>
                  <tr><th>Name</th><td>{selectedStudent.Student_Name}</td></tr>
                  <tr><th>Class</th><td>{selectedStudent.Stud_Studying}</td></tr>
                  <tr><th>Total Fee</th><td>₹{selectedStudent.Total_Fee}</td></tr>
                  <tr><th>Fee Paid</th><td>₹{selectedStudent.Fee_Entered}</td></tr>
                  <tr><th>Pending Fee</th><td>₹{pendingFee}</td></tr>
                </tbody>
              </table>

              {/* Pay Fee */}
              <form onSubmit={handlePayFee} className="row g-3 mb-3">
                <div className="col-md-3">
                  <label>Enter Fee Paid:</label>
                  <input type="number" id="fee_paid" className="form-control" required />
                </div>
                <div className="col-md-2 mt-4">
                  <button type="submit" className="btn btn-warning w-100">Submit Fee</button>
                </div>
              </form>

              {/* Promote */}
              <form onSubmit={handlePromote} className="row g-3 mb-3">
                <div className="col-md-3">
                  <label>Promote To:</label>
                 <select
  className="form-select"
  value={newClass}
  onChange={(e) => handleClassChange(e.target.value)}
  required
>
  <option value="">Select</option>

  {classes
    .filter(cls => cls !== selectedStudent?.Stud_Studying)
    .map(cls => (
      <option key={cls} value={cls}>
        {cls}
      </option>
    ))
  }

</select>

                </div>
                <div className="col-md-2">
                  <label>New Class Fee:</label>
                  <input type="number" className="form-control" value={newClassFee} readOnly />
                </div>
                <div className="col-md-2">
                  <label>Total Pending:</label>
                  <input type="number" className="form-control" value={totalPending} readOnly />
                </div>
                <div className="col-md-2 mt-4">
                  <button type="submit" className="btn btn-primary w-100">Promote</button>
                </div>
              </form>

              {/* Update Student */}
              {/* Update Student */}
<form onSubmit={handleUpdateStudent} className="row g-3 mt-4 border-top pt-3">
  <h5>✏ Update Student Details</h5>

  <div className="col-md-3">
    <label>Name:</label>
    <input
      type="text"
      className="form-control"
      id="update_name"
      defaultValue={selectedStudent.Student_Name}
      required
    />
  </div>

  <div className="col-md-3">
    <label>Class:</label>
    <select
      className="form-select"
      id="update_class"
      defaultValue={selectedStudent.Stud_Studying}
      required
    >
      <option value="">Select Class</option>

      {classes.map((cls, index) => (
        <option key={index} value={cls}>
          {cls}
        </option>
      ))}
    </select>
  </div>

  <div className="col-md-3">
    <label>Total Fee:</label>
    <input
      type="number"
      className="form-control"
      id="update_fee"
      defaultValue={selectedStudent.Total_Fee}
      required
    />
  </div>

  <div className="col-md-2 mt-4">
    <button type="submit" className="btn btn-info w-100">
      🔄 Update
    </button>
  </div>
</form>

            </div>
          </div>
        )} 

        {/* Promotion Receipt */}
        {showReceipt && (
          <div className="card shadow p-3 mb-4">
            <h5 className="text-success">Promotion Receipt</h5>
            <table className="table table-bordered">
              <tbody>
                <tr><th>Register No</th><td>{selectedStudent.Register_No}</td></tr>
                <tr><th>Name</th><td>{selectedStudent.Student_Name}</td></tr>
                <tr><th>Promoted To</th><td>{selectedStudent.Stud_Studying}</td></tr>
                <tr><th>Total Fee</th><td>₹{selectedStudent.Total_Fee}</td></tr>
                <tr><th>Pending Fee</th><td>₹{selectedStudent.Total_Fee - selectedStudent.Fee_Entered}</td></tr>
              </tbody>
            </table>
            <button onClick={()=>window.print()} className="btn btn-outline-dark">🖨️ Print / Save as PDF</button>
          </div>
        )}
      </div>
    </div>
  );
}
