import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import Sidebar from "../components/Sidebar";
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
// Main Studfee Component
export default function StudfeeWithSidebar() {
  const API_URL = "http://localhost/Major_api/Studfee.php";

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [form, setForm] = useState({ class: "", totalfee: "" });
  const [newClassForm, setNewClassForm] = useState({ class: "", totalfee: "" });
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [classList, setClassList] = useState([]);

  const fetchClasses = async () => {
    try {
      const res = await axios.post(API_URL, { action: "getClasses" });
      if (res.data.success) setClassList(res.data.classes);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleNewClassChange = (e) => {
    setNewClassForm({ ...newClassForm, [e.target.name]: e.target.value });
  };

  const sendRequest = async (actionType, isNew = false) => {
    const currentForm = isNew ? newClassForm : form;

    if (!currentForm.class) {
      setMessage(<div className="alert alert-warning">Please enter/select a class</div>);
      return;
    }

    try {
      const res = await axios.post(API_URL, {
        action: actionType,
        class: currentForm.class,
        totalfee: currentForm.totalfee,
      });

      if (res.data.success) {
        setMessage(<div className="alert alert-success">{res.data.message}</div>);

        if (actionType === "search" && res.data.totalfee !== undefined) {
          setForm({ ...form, totalfee: res.data.totalfee });
          setShowForm(true);
        }

        if (["add", "update", "delete"].includes(actionType)) {
          setForm({ class: "", totalfee: "" });
          setShowForm(false);
          setNewClassForm({ class: "", totalfee: "" });
          fetchClasses();
        }
      } else {
        setMessage(<div className="alert alert-danger">{res.data.message}</div>);
        if (actionType === "search") setShowForm(false);
      }
    } catch (error) {
      setMessage(<div className="alert alert-danger">Server error</div>);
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

      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} />

      {/* Main Content */}
      <main className="content-area">
        <div className="container col-lg-6 col-md-8 col-sm-12 p-4">
          <div className="shadow p-4 bg-white rounded">
            <h3 className="text-center text-danger mb-4">Student Fee Management</h3>

            {message && <div>{message}</div>}

            {/* Add New Class */}
            <div className="mb-4 border p-3 rounded">
              <h5 className="text-primary mb-3">Add New Class</h5>
              <div className="mb-3">
                <label className="form-label">Class</label>
                <input
                  type="text"
                  name="class"
                  className="form-control"
                  value={newClassForm.class}
                  onChange={handleNewClassChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Total Fee</label>
                <input
                  type="number"
                  name="totalfee"
                  className="form-control"
                  value={newClassForm.totalfee}
                  onChange={handleNewClassChange}
                />
              </div>
              <button type="button" className="btn btn-success" onClick={() => sendRequest("add", true)}>Add Class</button>
            </div>

            {/* Search Class */}
            <div className="mb-3">
              <label className="form-label">Select Class to Search</label>
              <div className="input-group">
                <select
                  name="class"
                  className="form-select"
                  value={form.class}
                  onChange={handleChange}
                >
                  <option value="">-- Select Class --</option>
                  {classList.map((cls, i) => (
                    <option key={i} value={cls}>{cls}</option>
                  ))}
                </select>
                <button type="button" className="btn btn-info" onClick={() => sendRequest("search")}>🔍 Search</button>
              </div>
            </div>

            {/* Update / Delete Form */}
            {showForm && (
              <form>
                <div className="mb-3">
                  <label className="form-label">Class</label>
                  <input type="text" className="form-control" name="class" value={form.class} readOnly />
                </div>

                <div className="mb-3">
                  <label className="form-label">Total Fee</label>
                  <input type="number" className="form-control" name="totalfee" value={form.totalfee} onChange={handleChange} />
                </div>

                <div className="d-flex justify-content-between">
                  <button type="button" className="btn btn-primary" onClick={() => sendRequest("update")}>✏️ Update</button>
                  <button type="button" className="btn btn-danger" onClick={() => sendRequest("delete")}>🗑️ Delete</button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Styles */}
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
