import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";

// Sidebar Link Component
const SidebarLink = ({ to, icon, label }) => (
  <Link to={to} className="sidebar-link">
    {icon && <i className={`bi bi-${icon} me-2`}></i>}
    {label}
  </Link>
);

// Sidebar Component
function Sidebar({ sidebarOpen }) {
  const [studentOpen, setStudentOpen] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [feeOpen, setFeeOpen] = useState(false);

  return (
    <div className={`custom-sidebar ${sidebarOpen ? "show" : ""}`}>
      <h4 className="text-center text-white mb-4">📚 SPKV School</h4>

      <SidebarLink to="/admin" icon="person-lock" label="Admin Login" />

      {/* Student Dropdown */}
      <div className="sidebar-menu" onClick={() => setStudentOpen(!studentOpen)}>
        <i className="bi bi-people me-2"></i> Student
        <i className={`bi float-end ${studentOpen ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
      </div>
      {studentOpen && (
        <div className="submenu">
          <SidebarLink to="/studinfo" label="Add Student" />
          <SidebarLink to="/update" label="Update Student" />
          <SidebarLink to="/delete" label="Delete Student" />
          <SidebarLink to="/allrecord" label="Student Record" />
          <SidebarLink to="/catalog" label="Catalog" />
          <SidebarLink to="/Addclass" label="Add Class" />
        </div>
      )}

      {/* Certificate Dropdown */}
      <div className="sidebar-menu" onClick={() => setCertificateOpen(!certificateOpen)}>
        <i className="bi bi-award me-2"></i> Certificate
        <i className={`bi float-end ${certificateOpen ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
      </div>
      {certificateOpen && (
        <div className="submenu">
          <SidebarLink to="/certificate" label="Leaving Certificate" />
          <SidebarLink to="/download" label="Bonafide" />
        </div>
      )}

      {/* Fee Dropdown */}
      <div className="sidebar-menu" onClick={() => setFeeOpen(!feeOpen)}>
        <i className="bi bi-cash-stack me-2"></i> Student Fee
        <i className={`bi float-end ${feeOpen ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
      </div>
      {feeOpen && (
        <div className="submenu">
          <SidebarLink to="/fee" label="Student Fee Entry" />
          <SidebarLink to="/pendingfee" label="Pending Fee" />
          <SidebarLink to="/studfee" label="Add Fee" />
        </div>
      )}

      <SidebarLink to="/enrollment" icon="journal-plus" label="Enrollment" />
      <SidebarLink to="/attendance" icon="calendar-check" label="Attendance" />
      <SidebarLink to="/talukha" icon="geo-alt" label="Taluka" />
      <SidebarLink to="/city" icon="building" label="City" />
      <SidebarLink to="/Subcast" icon="diagram-3" label="Subcast" />
      <SidebarLink to="/report" icon="bar-chart" label="Report" />
      <SidebarLink to="/home" icon="box-arrow-right" label="Logout" />
    </div>
  );
}

// Main Fee Component
export default function FeeWithSidebar() {
  const API_URL = "http://localhost/Major_api/Fee.php";

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [regno, setRegno] = useState("");
  const [student, setStudent] = useState(null);
  const [enteredFee, setEnteredFee] = useState("");
  const [message, setMessage] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`${API_URL}?search=1&regno=${regno}`);
      if (res.data.success) {
        setStudent(res.data.student);
        setEnteredFee(res.data.student.Fee_Entered || "");
        setMessage("");
      } else {
        setStudent(null);
        setEnteredFee("");
        setMessage(res.data.message);
      }
    } catch (err) {
      setMessage("⚠️ Error fetching student.");
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!student) return;

    try {
      const res = await axios.post(
        API_URL,
        {
          save: true,
          Register_No: student.Register_No,
          Fee_Entered: enteredFee,
        },
        { responseType: "blob" }
      );

      const file = new Blob([res.data], { type: "application/pdf" });
      const fileURL = window.URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = fileURL;
      a.download = `Fee_Receipt_${student.Register_No}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      setMessage("✅ Fee saved & receipt downloaded.");
      setEnteredFee("");
      setStudent(null);
      setRegno("");
    } catch (err) {
      setMessage("⚠️ Error saving fee.");
    }
  };

  return (
    <div>
      {/* Sidebar toggle button */}
      <button
        className="btn btn-primary d-md-none m-3"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <i className="bi bi-list"></i>
      </button>

      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} />

      {/* Main Content */}
      <div className="content-area">
        <div className="container">
          <h2 className="text-center mb-4 text-primary">💰 Student Fee Entry</h2>

          {message && <div className="alert alert-info text-center">{message}</div>}

          {/* Search Form */}
          <form onSubmit={handleSearch} className="mb-4">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Register No"
                value={regno}
                onChange={(e) => setRegno(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-success">🔍 Search</button>
            </div>
          </form>

          {/* Fee Entry */}
          {student && (
            <form onSubmit={handleSave} className="bg-white p-4 rounded shadow-sm">
              <div className="mb-3">
                <label className="form-label">Student Name</label>
                <input type="text" className="form-control" value={student.Student_Name} readOnly />
              </div>

              <div className="mb-3">
                <label className="form-label">Class</label>
                <input type="text" className="form-control" value={student.Student_Class} readOnly />
              </div>

              <div className="mb-3">
                <label className="form-label">Total Fee</label>
                <input type="text" className="form-control" value={student.Total_Fee} readOnly />
              </div>

              <div className="mb-3">
                <label className="form-label">Fee Entered</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter new total fee (overwrite)"
                  value={enteredFee}
                  onChange={(e) => setEnteredFee(e.target.value)}
                  required
                />
              </div>

              <div className="text-center">
                <button type="submit" className="btn btn-success px-5">Update Fee Entry</button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .custom-sidebar {
          width: 250px;
          height: 100vh;
          position: fixed;
          background: linear-gradient(180deg, #0f2027, #203a43, #2c5364);
          padding: 20px;
          top: 0;
          left: -260px;
          overflow-y: auto;
          box-shadow: 4px 0 15px rgba(0,0,0,0.4);
          transition: all 0.3s ease;
          z-index: 1000;
        }
        .custom-sidebar.show { left: 0; }
        .content-area { margin-left: 250px; padding: 25px; transition: 0.3s; }
        @media (max-width: 768px) { .content-area { margin-left: 0; } }
        .sidebar-link { display: block; padding: 10px 15px; margin-bottom: 8px; color: white; text-decoration: none; border-radius: 8px; transition: all 0.3s ease; background: rgba(255,255,255,0.05); }
        .sidebar-link:hover { background: linear-gradient(45deg, #00c6ff, #0072ff); transform: translateX(8px); box-shadow: 0 5px 10px rgba(0,0,0,0.3); }
        .sidebar-menu { padding: 10px 15px; color: white; cursor: pointer; border-radius: 8px; margin-bottom: 5px; background: rgba(255,255,255,0.05); transition: all 0.3s ease; }
        .sidebar-menu:hover { background: linear-gradient(45deg, #00c6ff, #0072ff); }
        .submenu { padding-left: 15px; margin-bottom: 10px; }
        .submenu .sidebar-link { background: rgba(255,255,255,0.1); }
        .custom-sidebar::-webkit-scrollbar { width: 6px; }
        .custom-sidebar::-webkit-scrollbar-thumb { background: #555; border-radius: 10px; }
      `}</style>
    </div>
  );
}
