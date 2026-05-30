import React, { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Sidebar from "../components/Sidebar";

// Sunday check
const isSunday = (year, month, day) => {
  const date = new Date(year, month - 1, day);
  return date.getDay() === 0;
};

export default function CatalogPage() {
  const API_URL = "http://localhost/Major_api/Catalog.php";

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");
  const [month, setMonth] = useState("");
  const [attendance, setAttendance] = useState({});
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchClasses();
  }, []);

  // Fetch Classes
  const fetchClasses = async () => {
    const fd = new FormData();
    fd.append("action", "get_classes");
    const res = await axios.post(API_URL, fd);
    if (res.data.success) setClasses(res.data.classes);
  };

  // Fetch Students
  const fetchStudents = async (cls) => {
    setStudents([]);
    setSelectedStudent("");
    setAttendance({});
    if (!cls) return;

    const fd = new FormData();
    fd.append("action", "get_students");
    fd.append("class", cls);
    const res = await axios.post(API_URL, fd);
    if (res.data.success) setStudents(res.data.students);
    else setStudents([]);
  };

  // Show Attendance
  const fetchCatalog = async () => {
    if (!selectedClass || !selectedStudent || !month) {
      setMessage("⚠️ Please select Class, Student & Month");
      setAttendance({});
      return;
    }

    const fd = new FormData();
    fd.append("action", "get_catalog");
    fd.append("class", selectedClass);
    fd.append("student", selectedStudent);
    fd.append("month", month);

    const res = await axios.post(API_URL, fd);
    if (res.data.success) {
      setAttendance(res.data.attendance);
      setMessage("✅ Attendance loaded");
    } else {
      setAttendance({});
      setMessage("❌ No attendance found");
    }
  };

  // Days in month
  const getDaysInMonth = (m) => new Date(2025, m, 0).getDate();

  // Download XLS
  const exportXLS = () => {
    if (!Object.keys(attendance).length) {
      alert("❌ First click SHOW button");
      return;
    }

    const monthName = new Date(0, month - 1).toLocaleString("en", {
      month: "long",
    });
    const days = getDaysInMonth(month);

    const wsData = [
      ["STUDENT ATTENDANCE REPORT"],
      [],
      ["Class", selectedClass],
      ["Register No", selectedStudent],
      ["Month", monthName],
      [],
      ["Day", "Status", "Remark"],
    ];

    for (let d = 1; d <= days; d++) {
      let status = attendance[d] || "Absent";
      let remark = "";
      if (isSunday(2025, month, d)) {
        status = "Sunday";
        remark = "Holiday";
      }
      wsData.push([d, status, remark]);
    }

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    ws["!cols"] = [{ wch: 10 }, { wch: 15 }, { wch: 20 }];
    XLSX.utils.book_append_sheet(wb, ws, "Attendance Report");
    XLSX.writeFile(
      wb,
      `Attendance_Report_${selectedStudent}_${monthName}.xlsx`
    );
  };

  return (
    <div>
      {/* Mobile Sidebar Toggle */}
      <button
        className="btn btn-primary d-md-none m-2"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <i className="bi bi-list"></i>
      </button>

      <Sidebar sidebarOpen={sidebarOpen} />

      {/* Main Content */}
      <div className="content-area">
        <div className="container-fluid p-4">
          <h3 className="text-center mb-3">📑 Student Attendance Catalog</h3>

          {message && <div className="alert alert-info">{message}</div>}

          {/* Filters */}
          <div className="row g-3 mb-3">
            <div className="col-md-4">
              <label>Class</label>
              <select
                className="form-select"
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  fetchStudents(e.target.value);
                }}
              >
                <option value="">Select Class</option>
                {classes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label>Student</label>
              <select
                className="form-select"
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
              >
                <option value="">Select Student</option>
                {students.map((s) => (
                  <option key={s.Register_No} value={s.Register_No}>
                    {s.Student_Name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label>Month</label>
              <select
                className="form-select"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
              >
                <option value="">Select Month</option>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    {new Date(0, m - 1).toLocaleString("en", { month: "long" })}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="text-end mb-3">
            <button className="btn btn-primary" onClick={fetchCatalog}>
              🔍 Show
            </button>

            {Object.keys(attendance).length > 0 && (
              <button className="btn btn-success ms-2" onClick={exportXLS}>
                📥 Download Excel
              </button>
            )}
          </div>

          {/* Attendance Cards */}
          {Object.keys(attendance).length > 0 && (
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              {Array.from({ length: getDaysInMonth(month) }, (_, i) => {
                const day = i + 1;
                const status = attendance[day] || "-";
                let bg = "#eee";
                if (status === "Present") bg = "#4ecb53";
                if (status === "Absent") bg = "#db3d32";
                if (isSunday(2025, month, day)) bg = "#fff3cd";

                return (
                  <div
                    key={day}
                    style={{
                      width: 70,
                      padding: 10,
                      textAlign: "center",
                      background: bg,
                      borderRadius: 8,
                      fontWeight: "bold",
                    }}
                  >
                    {day}
                    <br />
                    {status}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .content-area {
          margin-left: 260px;
          transition: 0.3s;
        }
        @media (max-width: 768px) {
          .content-area {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  );
}