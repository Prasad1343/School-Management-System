import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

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

// ✅ Main Download Component
export default function Download() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [regNo, setRegNo] = useState("");
  const [message, setMessage] = useState("");

  const handleDownload = async () => {
    if (!regNo) {
      alert("Enter Registration Number");
      return;
    }

    try {
      // Use GET request for your PHP Download.php
      const res = await axios.get(`http://localhost/Major_api/Download.php`, {
        params: { regno: regNo },
        responseType: "blob", // Important
      });

      // Check if PDF returned
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `Bonafide_${regNo}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      setMessage("✅ PDF downloaded successfully!");
    } catch (err) {
      console.error(err);
      setMessage("❌ Error: Student not found or server issue.");
    }
  };

  return (
    <div>
      {/* Mobile toggle */}
      <button className="btn btn-primary d-md-none m-3" onClick={() => setSidebarOpen(!sidebarOpen)}>
        <i className="bi bi-list"></i>
      </button>

      <Sidebar sidebarOpen={sidebarOpen} />

      <div className="content-area container mt-4">
        <h2 className="text-center mb-4">Download Bonafide Certificate</h2>

        <div className="mx-auto" style={{ maxWidth: "400px" }}>
          <div className="mb-3">
            <label htmlFor="reg_no" className="form-label">
              Enter Registration Number
            </label>
            <input
              type="text"
              id="reg_no"
              className="form-control text-center"
              value={regNo}
              onChange={(e) => setRegNo(e.target.value)}
            />
          </div>
          <button className="btn btn-success w-100" onClick={handleDownload}>
            ⬇ Download Bonafide PDF
          </button>
        </div>

        {message && <div className="alert alert-info mt-3 text-center">{message}</div>}
      </div>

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
          transition: all 0.3s ease;
          z-index: 1000;
        }
        .custom-sidebar.show { left: 0; }
        .content-area { margin-left: 250px; padding: 25px; transition: 0.3s; }
        @media (max-width: 768px) { .content-area { margin-left: 0; } }
        .sidebar-link { display: block; padding: 10px 15px; margin-bottom: 8px; color: white; text-decoration: none; border-radius: 8px; transition: all 0.3s ease; background: rgba(255,255,255,0.05); }
        .sidebar-link:hover { background: linear-gradient(45deg, #00c6ff, #0072ff); transform: translateX(8px); box-shadow: 0 5px 10px rgba(0,0,0,0.3); }
        .sidebar-menu { padding: 10px 15px; color: white; cursor: pointer; border-radius: 8px; margin-bottom: 5px; background: rgba(255,255,255,0.05); }
        .sidebar-menu:hover { background: linear-gradient(45deg, #00c6ff, #0072ff); }
        .submenu { padding-left: 15px; margin-bottom: 10px; }
        .submenu .sidebar-link { background: rgba(255,255,255,0.1); }
      `}</style>
    </div>
  );
}
