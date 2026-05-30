import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";

const API_URL = "http://localhost/Major_api/addDistrict.php";

const AddDistrict = () => {
  const [districtName, setDistrictName] = useState("");
  const [list, setList] = useState([]);
  const [edit, setEdit] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
  const [openDropdown, setOpenDropdown] = useState({});

  /* ================= LOAD LIST ================= */
  const loadList = async () => {
    const res = await axios.get(`${API_URL}?list=1`);
    setList(res.data || []);
  };

  useEffect(() => {
    loadList();
  }, []);

  /* ================= ADD / UPDATE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!districtName.trim()) return alert("District name required");

    const res = await axios.post(API_URL, {
      action: edit ? "update" : "add",
      id: edit?.id,
      district_name: districtName,
    });

    alert(res.data.success || res.data.error);
    setDistrictName("");
    setEdit(null);
    loadList();
  };

  /* ================= DELETE ================= */
  const deleteDistrict = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    const res = await axios.post(API_URL, { action: "delete", id });
    alert(res.data.success || res.data.error);
    loadList();
  };

  /* ================= EDIT ================= */
  const editDistrict = (item) => {
    setDistrictName(item.district_name);
    setEdit(item);
  };

  /* ================= SIDEBAR ================= */
  const toggleDropdown = (title) => {
    setOpenDropdown((prev) => ({ ...prev, [title]: !prev[title] }));
  };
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

  return (
    <>
      {/* MOBILE BUTTON */}
      <button
        className="btn btn-primary d-md-none m-2"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <i className="bi bi-list"></i>
      </button>

      <div className="d-flex">
        {/* SIDEBAR */}
        <div className={`custom-sidebar ${sidebarOpen ? "show" : ""}`}>
          <h4 className="text-center text-white mb-4">🎓 SPKV School</h4>

          {sidebarItems.map((item, i) => (
            <div key={i}>
              {item.submenu ? (
                <>
                  <div
                    className="sidebar-menu"
                    onClick={() => toggleDropdown(item.title)}
                  >
                    <span>
                      <i className={`bi bi-${item.icon} me-2`}></i>
                      {item.title}
                    </span>
                    <i
                      className={`bi ${
                        openDropdown[item.title]
                          ? "bi-chevron-down"
                          : "bi-chevron-right"
                      }`}
                    ></i>
                  </div>

                  {openDropdown[item.title] && (
                    <div className="submenu">
                      {item.submenu.map((sub, j) => (
                        <Link
                          key={j}
                          to={sub.link}
                          className="sidebar-link"
                          onClick={() =>
                            window.innerWidth < 768 && setSidebarOpen(false)
                          }
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.link}
                  className="sidebar-link"
                  onClick={() =>
                    window.innerWidth < 768 && setSidebarOpen(false)
                  }
                >
                  <i className={`bi bi-${item.icon} me-2`}></i>
                  {item.title}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* MAIN */}
        <div
          className="container-fluid"
          style={{
            marginLeft: sidebarOpen && window.innerWidth >= 768 ? "260px" : "0",
            padding: "30px",
          }}
        >
          <h3 className="text-primary mb-3">Add District</h3>

          <form onSubmit={handleSubmit}>
            <input
              className="form-control mb-2"
              placeholder="District Name"
              value={districtName}
              onChange={(e) => setDistrictName(e.target.value)}
            />
            <button className="btn btn-success">
              {edit ? "Update District" : "Add District"}
            </button>
          </form>

          <table className="table table-bordered mt-4">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>District</th>
                <th width="140">Action</th>
              </tr>
            </thead>
            <tbody>
              {list.map((d) => (
                <tr key={d.id}>
                  <td>{d.id}</td>
                  <td>{d.district_name}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => editDistrict(d)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteDistrict(d.id)}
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

      {/* STYLES */}
      <style>{`
        .custom-sidebar {
          width: 260px;
          height: 100vh;
          position: fixed;
          top: 0;
          left: -270px;
          background: linear-gradient(180deg,#0f2027,#203a43,#2c5364);
          padding: 20px;
          overflow-y: auto;
          transition: all 0.3s ease;
          z-index: 1000;
        }

        .custom-sidebar.show {
          left: 0;
        }

        @media (min-width: 768px) {
          .custom-sidebar {
            left: 0;
          }
        }

        .sidebar-link,
        .sidebar-menu {
          display: block;
          padding: 10px 15px;
          margin-bottom: 8px;
          color: white;
          text-decoration: none;
          border-radius: 8px;
          background: rgba(255,255,255,0.08);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .sidebar-link:hover,
        .sidebar-menu:hover {
          background: linear-gradient(45deg,#00c6ff,#0072ff);
          transform: translateX(6px);
        }

        .submenu {
          margin-left: 15px;
        }

        .submenu .sidebar-link {
          font-size: 13px;
          border-left: 3px solid #00c6ff;
        }
      `}</style>
    </>
  );
};

export default AddDistrict;