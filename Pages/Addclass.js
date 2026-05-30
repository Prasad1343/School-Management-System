import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../components/Sidebar";
import "bootstrap-icons/font/bootstrap-icons.css";

const API_URL = "http://localhost/Major_api/Addclass.php";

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
export default function Addclass() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [className, setClassName] = useState("");
  const [classes, setClasses] = useState([]);
  const [editId, setEditId] = useState(null);

  // Fetch all classes
  const fetchClasses = () => {
    axios
      .get(API_URL)
      .then((res) => {
        if (Array.isArray(res.data)) setClasses(res.data);
        else setClasses([]);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("class_name", className);
    if (editId) {
      formData.append("id", editId);
      formData.append("action", "update");
    } else {
      formData.append("action", "add");
    }

    axios
      .post(API_URL, formData)
      .then(() => {
        setClassName("");
        setEditId(null);
        fetchClasses();
      })
      .catch((err) => console.error(err));
  };

  const handleEdit = (id, name) => {
    setEditId(id);
    setClassName(name);
  };

  const handleDelete = (id) => {
    const formData = new FormData();
    formData.append("id", id);
    formData.append("action", "delete");

    axios.post(API_URL, formData).then(() => fetchClasses()).catch((err) => console.error(err));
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
        <h3 className="mb-3">{editId ? "Update Class" : "Add Class"}</h3>
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="row g-2">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Enter Class Name"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                required
              />
            </div>
            <div className="col-md-3">
              <button type="submit" className="btn btn-primary w-100">
                {editId ? "Update" : "Add"}
              </button>
            </div>
          </div>
        </form>

        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Class Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(classes) &&
                classes.map((cls) => (
                  <tr key={cls.id}>
                    <td>{cls.id}</td>
                    <td>{cls.class_name}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(cls.id, cls.class_name)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(cls.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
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
        .sidebar-menu { padding: 10px 15px; color: white; cursor: pointer; border-radius: 8px; margin-bottom: 5px; background: rgba(255,255,255,0.05); }
        .sidebar-menu:hover { background: linear-gradient(45deg, #00c6ff, #0072ff); }
        .submenu { padding-left: 15px; margin-bottom: 10px; }
        .submenu .sidebar-link { background: rgba(255,255,255,0.1); }
        .custom-sidebar::-webkit-scrollbar { width: 6px; }
        .custom-sidebar::-webkit-scrollbar-thumb { background: #555; border-radius: 10px; }
      `}</style>
    </div>
  );
}
