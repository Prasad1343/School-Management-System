import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../components/Sidebar";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";

// Sidebar Link Component
const SidebarLink = ({ to, icon, label }) => (
  <Link to={to} className="sidebar-link">
    {icon && <i className={`bi bi-${icon} me-2`}></i>}
    {label}
  </Link>
);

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


// Main Attendance Component
export default function Attendance() {
  const API_URL = "http://localhost/Major_api/Attendance.php";

  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [month, setMonth] = useState("");
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [message, setMessage] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const formData = new FormData();
      formData.append("action", "get_classes");
      const res = await axios.post(API_URL, formData);
      if (res.data.success) setClasses(res.data.classes);
    } catch (error) {
      console.error("Class Fetch Error:", error);
    }
  };

  const fetchStudents = async () => {
    if (!selectedClass || !month) {
      setMessage("⚠️ Please select Class & Month");
      return;
    }
    try {
      const formData = new FormData();
      formData.append("action", "get_students");
      formData.append("class", selectedClass);
      formData.append("month", month);

      const res = await axios.post(API_URL, formData);
      if (res.data.success) {
        setStudents(res.data.students);
        setAttendance(res.data.attendance || {});
        setMessage("");
      } else {
        setStudents([]);
        setMessage(res.data.message);
      }
    } catch (err) {
      console.error("❌ Server Error:", err);
      setMessage("⚠️ Server error");
    }
  };

  const handleAttendanceChange = (day, regNo, status) => {
    setAttendance((prev) => ({
      ...prev,
      [regNo]: {
        ...prev[regNo],
        [day]: status,
      },
    }));
  };

  const saveAttendance = async () => {
    try {
      const formData = new FormData();
      formData.append("action", "save_attendance");
      formData.append("class", selectedClass);
      formData.append("month", month);
      formData.append("attendance", JSON.stringify(attendance));

      const res = await axios.post(API_URL, formData);
      if (res.data.success) {
        setMessage("✅ Attendance saved successfully!");
        setEditMode(false);
        fetchStudents();
      } else {
        setMessage("❌ Attendance save failed.");
      }
    } catch (err) {
      console.error("❌ Save Error:", err);
      setMessage("⚠️ Error saving attendance");
    }
  };

  const getDaysInMonth = (month) => (month ? new Date(2025, month, 0).getDate() : 31);

  // Helper: check if a day is Sunday
  const isSunday = (year, month, day) => {
    const date = new Date(year, month - 1, day);
    return date.getDay() === 0; // 0 = Sunday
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
        <div className="container col-lg-10 col-md-12 p-4">
          <h2 className="mb-4 text-center">📅 Monthly Attendance</h2>

          {message && <div className="alert alert-info text-center">{message}</div>}

          {/* Class & Month Select */}
          <div className="row g-3 mb-2">
            <div className="col-md-4">
              <label className="form-label">Select Class</label>
              <select
                className="form-select"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                <option value="">-- Select Class --</option>
                {classes.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Select Month</label>
              <select
                className="form-select"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
              >
                <option value="">-- Select Month --</option>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    {new Date(0, m - 1).toLocaleString("en", { month: "long" })}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4 align-self-end">
              <button className="btn btn-primary w-100" onClick={fetchStudents}>
                🔍 Show Students
              </button>
            </div>
          </div>

          {students.length > 0 && (
            <div className="card shadow-sm p-3">
              <div className="mb-2 text-danger">
                Sundays are highlighted in red and cannot be edited.
              </div>
              <div className="d-flex justify-content-between mb-3">
                <h5>
                  Class: {selectedClass} | Month:{" "}
                  {new Date(0, month - 1).toLocaleString("en", { month: "long" })}
                </h5>
                <button
                  className={`btn ${editMode ? "btn-warning" : "btn-secondary"}`}
                  onClick={() => setEditMode(!editMode)}
                >
                  {editMode ? "🔒 Lock Editing" : "✏ Edit Attendance"}
                </button>
              </div>

              <div className="table-responsive">
                <table className="table table-bordered text-center align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>Day</th>
                      {students.map((stud) => (
                        <th key={stud.Register_No}>{stud.Student_Name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: getDaysInMonth(month) }, (_, i) => i + 1).map((day) => {
                      const sunday = isSunday(2025, month, day);
                      return (
                        <tr key={day} className={sunday ? "table-danger" : ""}>
                          <td><b>{day}</b></td>
                          {students.map((stud) => (
                            <td key={stud.Register_No}>
                              <select
                                className="form-select form-select-sm"
                                value={attendance[stud.Register_No]?.[day] || ""}
                                onChange={(e) =>
                                  handleAttendanceChange(day, stud.Register_No, e.target.value)
                                }
                                disabled={!editMode || sunday} // disable Sundays
                              >
                                <option value="">-</option>
                                <option value="Present">P</option>
                                <option value="Absent">A</option>
                              </select>
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {editMode && (
                <div className="text-center">
                  <button className="btn btn-success mt-3" onClick={saveAttendance}>
                    Save Attendance
                  </button>
                </div>
              )}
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