import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";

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

/* ================= Main Allrecord Component ================= */
export default function Allrecord() {

  const API_URL = "http://localhost/Major_api/Allrecord.php";

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [regNo, setRegNo] = useState("");
  const [student, setStudent] = useState(null);
  const [message, setMessage] = useState("");

  const fetchStudent = async () => {
    if (!regNo.trim()) {
      setMessage("Please Enter Register Number");
      setStudent(null);
      return;
    }

    try {
      const res = await axios.get(`${API_URL}?regNo=${regNo}`);
      if (res.data.success) {
        setStudent(res.data.student);
        setMessage("");
      } else {
        setStudent(null);
        setMessage("Student Not Found");
      }
    } catch (error) {
      setMessage("Server Error! Check API.");
      setStudent(null);
    }
  };

  const downloadPDF = () => {
    window.open(`${API_URL}?regNo=${regNo}&action=pdf`, "_blank");
  };

  return (
    <div>
      {/* Mobile Toggle Button */}
      <button
        className="btn btn-primary d-md-none m-3"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <i className="bi bi-list"></i>
      </button>

      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} />

      {/* Content Area */}
      <div className="content-area">
        <div className="container mt-4">
          <div className="card shadow p-4">

            <h3 className="text-center mb-4">📋 Student Record</h3>

            <div className="input-group mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Register Number"
                value={regNo}
                onChange={(e)=>setRegNo(e.target.value)}
              />
              <button className="btn btn-primary" onClick={fetchStudent}>
                Search
              </button>
            </div>

            {message && (
              <div className="alert alert-warning text-center">
                {message}
              </div>
            )}

            {student && (
              <>
                <div className="row">
                  {Object.entries(student).map(([key,value])=>(
                    <div className="col-md-6 mb-3" key={key}>
                      <label className="fw-bold">
                        {key.replace(/_/g," ")}
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={value}
                        readOnly
                      />
                    </div>
                  ))}
                </div>

                <div className="text-center mt-3">
                  <button
                    className="btn btn-success"
                    onClick={downloadPDF}
                  >
                    Download PDF
                  </button>
                </div>
              </>
            )}

          </div>
        </div>
      </div>

      {/* Sidebar CSS */}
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
        .sidebar-link:hover { background: linear-gradient(45deg, #00c6ff, #0072ff); transform: translateX(8px); }
        .sidebar-menu { padding: 10px 15px; color: white; cursor: pointer; border-radius: 8px; margin-bottom: 5px; background: rgba(255,255,255,0.05); }
        .sidebar-menu:hover { background: linear-gradient(45deg, #00c6ff, #0072ff); }
        .submenu { padding-left: 15px; margin-bottom: 10px; }
        .submenu .sidebar-link { background: rgba(255,255,255,0.1); }
      `}</style>
    </div>
  );
}
