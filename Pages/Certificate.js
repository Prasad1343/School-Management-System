import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../components/Sidebar";
import "bootstrap-icons/font/bootstrap-icons.css";

const API_URL = "http://localhost/Major_api/Certificate.php";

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

export default function Certificate() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [regNo, setRegNo] = useState("");
  const [student, setStudent] = useState(null);
  const [message, setMessage] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage("");
    setStudent(null);

    try {
      const formData = new FormData();
      formData.append("reg_no", regNo);

      const res = await axios.post(API_URL, formData);

      if (res.data.success) setStudent(res.data.student);
      else setMessage(res.data.message);
    } catch (err) {
      console.error("❌ Error:", err);
      setMessage("⚠️ Server error");
    }
  };

  const handlePrint = async () => {
    try {
      const formData = new FormData();
      formData.append("reg_no", regNo);
      formData.append("action", "log");
      await axios.post(API_URL, formData);

      window.print();
    } catch (err) {
      console.error("❌ Error inserting log:", err);
      alert("⚠️ Log insert करताना error आलं!");
    }
  };

  return (
    <div>
      {/* Sidebar toggle button for mobile */}
      <button
        className="btn btn-primary d-md-none m-3"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <i className="bi bi-list"></i>
      </button>

      <Sidebar sidebarOpen={sidebarOpen} />

      <div className="content-area container mt-4">
        <h2 className="text-center">Leaving Certificate Generator</h2>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-3"
          style={{ maxWidth: "400px" }}
        >
          <div className="mb-3">
            <label htmlFor="reg_no" className="form-label">
              Enter Registration Number
            </label>
            <input
              type="text"
              className="form-control text-center"
              id="reg_no"
              value={regNo}
              onChange={(e) => setRegNo(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Search Student
          </button>
        </form>

        {message && <div className="alert alert-warning text-center mt-4">{message}</div>}

        {/* Certificate Card */}
        {student && (
          <div className="certificate-wrapper w-100 d-flex justify-content-center mt-4">
            <div
              className="certificate-card shadow-lg p-4 bg-white rounded"
              style={{ maxWidth: "850px", width: "100%" }}
            >
              <div className="text-center">
                <img
                  src="img/header.png"
                  alt="School Header"
                  className="img-fluid mb-3"
                  style={{ maxHeight: "140px" }}
                />
              </div>

              <h3 className="text-center fw-bold mb-3">Leaving Certificate</h3>

              <table className="table table-bordered text-center">
                <tbody>
                  {Object.keys(student)
                    .filter((key) => key !== "Talukha")
                    .map((key, index) => (
                      <tr key={index}>
                        <th className="w-50">{key.replace(/_/g, " ")}</th>
                        <td
                          className="w-50"
                          dangerouslySetInnerHTML={{ __html: student[key] }}
                        />
                      </tr>
                    ))}
                </tbody>
              </table>

              <div className="text-end mt-5">
                <p>
                  <strong>Principal's Signature</strong>
                </p>
                <p>__________________________</p>
              </div>

              <div className="text-center mt-4">
                <button onClick={handlePrint} className="btn btn-success px-4 py-2">
                  🖨️ Print Certificate
                </button>
              </div>
            </div>
          </div>
        )}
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
        .sidebar-menu { padding: 10px 15px; color: white; cursor: pointer; border-radius: 8px; margin-bottom: 5px; background: rgba(255,255,255,0.05); }
        .sidebar-menu:hover { background: linear-gradient(45deg, #00c6ff, #0072ff); }
        .submenu { padding-left: 15px; margin-bottom: 10px; }
        .submenu .sidebar-link { background: rgba(255,255,255,0.1); }
        .custom-sidebar::-webkit-scrollbar { width: 6px; }
        .custom-sidebar::-webkit-scrollbar-thumb { background: #555; border-radius: 10px; }

        @media print {
          @page { size: A4; margin: 20mm; }
          body * { visibility: hidden; }
          .certificate-card, .certificate-card * { visibility: visible; }
          .certificate-card { position: absolute; left: 50%; top: 0; transform: translateX(-50%); width: 190mm; min-height: 260mm; box-shadow: none; }
        }
      `}</style>
    </div>
  );
}
