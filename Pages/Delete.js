import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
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


// Main Delete Component
export default function DeleteWithSidebar() {
  const API_URL = "http://localhost/Major_api/Delete.php";

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [regno, setRegno] = useState("");
  const [student, setStudent] = useState(null);
  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`${API_URL}?search=1&regno=${regno}`);
      if (res.data.success) {
        setStudent(res.data.student);
        setMessage("");
        setMsgType("");
      } else {
        setStudent(null);
        setMessage(res.data.message);
        setMsgType("warning");
      }
    } catch (error) {
      console.error("❌ Search Error:", error);
      setMessage("⚠️ Error fetching student data.");
      setMsgType("danger");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      const res = await axios.post(API_URL, { delete: true, Register_No: student?.Register_No });
      if (res.data.success) {
        setMessage(res.data.message);
        setMsgType("success");
        setStudent(null);
        setRegno("");
      } else {
        setMessage(res.data.message);
        setMsgType("danger");
      }
    } catch (error) {
      console.error("❌ Delete Error:", error);
      setMessage("⚠️ Error deleting student.");
      setMsgType("danger");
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

      {/* Content Area */}
      <div className="content-area">
        <div className="container">
          <h2 className="mb-4 text-danger text-center">🗑️ Search & Delete Student</h2>

          {message && <div className={`alert alert-${msgType} text-center`}>{message}</div>}

          {/* 🔍 Search Box */}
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

          {/* Student Info */}
          {student && (
            <div className="bg-white p-4 rounded shadow-sm">
              <div className="row">
                {Object.entries(student).map(([key, value]) => (
                  <div className="col-md-6 mb-3" key={key}>
                    <label className="fw-bold">{key.replace(/_/g, " ")}</label>
                    <input type={key.includes("Date") ? "date" : "text"} className="form-control" value={value || ""} readOnly />
                  </div>
                ))}
              </div>
              <div className="text-center mt-4">
                <button className="btn btn-danger px-4" onClick={handleDelete}>
                  <i className="bi bi-trash"></i> Delete Student
                </button>
              </div>
            </div>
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
