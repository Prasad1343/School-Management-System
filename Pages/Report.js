
import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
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
// Main Report Component
export default function Report() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [reportType, setReportType] = useState("Fees");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [className, setClassName] = useState("");
  const [rows, setRows] = useState([]);
  const [totalFee, setTotalFee] = useState(0);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
const [month, setMonth] = useState("");
const [classes, setClasses] = useState([]);

  
  const API_URL = "http://localhost/Major_api/report.php";
  const isAttendance = reportType === "Attendance";

  const canFetch = useMemo(() => {
  if (isAttendance) return !!className && !!month;

    return !!fromDate && !!toDate;
  }, [isAttendance, className, fromDate, toDate]);
useEffect(() => {
  axios.get("http://localhost/Major_api/Report.php?getClasses=1")
    .then(res => {
      if (res.data.success) {
        setClasses(res.data.data);
      }
    })
    .catch(err => console.log(err));
}, []);

  const handleFetch = async () => {
    if (!canFetch) {
      setMsg(isAttendance ? "⚠️ Please select Class." : "⚠️ Please select From and To dates.");
      return;
    }
    setMsg("");
    setLoading(true);
    setRows([]);
    setTotalFee(0);

    try {
      const formData = new FormData();
      if (isAttendance) {
        formData.append("action", "attendance_fetch");
        formData.append("class", className);
          formData.append("month", month); 
      } else {
        formData.append("action", "fetch");
        formData.append("report_type", reportType);
        formData.append("from", fromDate);
        formData.append("to", toDate);
      }

      const res = await axios.post(API_URL, formData);
      const payload = res.data;

      if (isAttendance) {
        const data = Array.isArray(payload?.data) ? payload.data : [];
        setRows(data);
        setMsg(data.length ? "" : "No attendance found.");
      } else {
        if (payload?.success) {
          const data = Array.isArray(payload?.data) ? payload.data : [];
          setRows(data);
          setTotalFee(payload?.total_fee || 0);
          setMsg(data.length ? "" : "No records found.");
        } else {
          setMsg(payload?.message || "No records found.");
        }
      }
    } catch (e) {
      console.error(e);
      setMsg("Server error while fetching report.");
    } finally {
      setLoading(false);
    }
  };

  const handlePDF = async () => {
    if (!canFetch || isAttendance) return;
    try {
      const formData = new FormData();
      formData.append("action", "pdf");
      formData.append("report_type", reportType);
      formData.append("from", fromDate);
      formData.append("to", toDate);

      const res = await axios.post(API_URL, formData, { responseType: "blob" });
      const file = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(file);
      window.open(url, "_blank");
    } catch (err) {
      console.error("PDF Error:", err);
      setMsg("Failed to generate PDF.");
    }
  };

  const handleExcel = () => {
    if (!isAttendance) return;
    if (!rows.length) {
      setMsg("No attendance data to export.");
      return;
    }
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Attendance");
    XLSX.writeFile(wb, `Attendance_${className || "Class"}_${Date.now()}.xlsx`);
  };

  const headers = useMemo(() => {
    if (isAttendance) return ["Register_No", "Student_Name", "Class", "Date", "Status"];
    if (reportType === "Fees") return ["Register_No", "Student_Name", "class", "Fee_Entered", "date"];
    return ["Register_No", "Student_Name", "class", "date"];
  }, [isAttendance, reportType]);

  const headerLabels = {
    Register_No: "Register No",
    Student_Name: "Student Name",
    Class: "Class",
    class: "Class",
    Fee_Entered: "Fee Entered",
    date: "Date",
    Date: "Date",
    Status: "Status", 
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
        <div className="container-fluid">
          <h2 className="text-center mb-4">📊 Reports</h2>

          {/* Filters */}
          <div className="card shadow-sm p-3 mb-3">
            <div className="row g-3">
              <div className={isAttendance ? "col-md-4" : "col-md-3"}>
                <label className="form-label">Report Type</label>
                <select
                  className="form-select"
                  value={reportType}
                  onChange={(e) => {
                    setReportType(e.target.value);
                    setRows([]);
                    setTotalFee(0);
                    setMsg("");
                    setClassName("");
                  }}
                >
                  <option>Fees</option>
                  <option>Bonafide</option>
                  <option>Leaving Certificate</option>
                  <option>Attendance</option>
                </select>
              </div>

        {isAttendance ? (
  <>
<div className="col-md-4">
  <label className="form-label">Class</label>
  <select
    className="form-select"
    value={className}
    onChange={(e) => setClassName(e.target.value)}
  >
    <option value="">-- Select Class --</option>

    {classes.map((c) => (
      <option key={c.id} value={c.class_name}>
        {c.class_name}
      </option>
    ))}

  </select>
</div>


    <div className="col-md-3">
      <label className="form-label">Month</label>
      <select
        className="form-select"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
      >
        <option value="">-- Select Month --</option>
        <option value="01">January</option>
        <option value="02">February</option>
        <option value="03">March</option>
        <option value="04">April</option>
        <option value="05">May</option>
        <option value="06">June</option>
        <option value="07">July</option>
        <option value="08">August</option>
        <option value="09">September</option>
        <option value="10">October</option>
        <option value="11">November</option>
        <option value="12">December</option>
      </select>
    </div>

    <div className="col-md-3 d-flex align-items-end">
      <button className="btn btn-primary w-100" onClick={handleFetch}>
        🔍 Show Report
      </button>
    </div>
  </>
) : (

                <>
                  <div className="col-md-3">
                    <label className="form-label">From Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">To Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                    />
                  </div>
                  <div className="col-md-3 d-flex align-items-end">
                    <button className="btn btn-primary w-100" onClick={handleFetch}>
                      🔍 Show Report
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Message */}
          {msg && <div className="alert alert-info">{msg}</div>}

          {/* Table */}
          {loading ? (
            <div className="text-center p-4">Loading...</div>
          ) : rows.length > 0 ? (
            <div className="card shadow-sm p-3">
              <div className="d-flex justify-content-between mb-2 flex-wrap">
                <h5 className="mb-2">
                  {isAttendance
                    ? `Attendance - Class: ${className}`
                    : `${reportType} Report (${fromDate} to ${toDate})`}
                </h5>
                <div className="d-flex gap-2">
                  {!isAttendance && (
                    <button className="btn btn-success" onClick={handlePDF}>
                      📄 Download PDF
                    </button>
                  )}
                  {isAttendance && (
                    <button className="btn btn-success" onClick={handleExcel}>
                      📥 Export to Excel
                    </button>
                  )}
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-bordered table-striped text-center">
                  <thead className="table-dark">
                    <tr>
                      {headers.map((h) => (
                        <th key={h}>{headerLabels[h] || h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <tr key={i}>
                        {headers.map((h) => (
                          <td key={h + i}>{r[h]}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {!isAttendance && reportType === "Fees" && (
                <h5 className="text-end mt-3">
                  <b>Total Fee Collected: ₹ {totalFee}</b>
                </h5>
              )}
            </div>
          ) : null}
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
