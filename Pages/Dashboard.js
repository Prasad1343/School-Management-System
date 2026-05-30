import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [activities, setActivities] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({});

  useEffect(() => {
    axios
      .get("http://localhost/Major_api/dashboard_stats.php")
      .then((res) => {
        if (res.data.success) {
          setStats(res.data);
          setActivities(res.data.activities || []);
        }
      })
      .catch((err) => console.error("Error fetching stats:", err));
  }, []);

  const toggleMenu = (title) => {
    setOpenMenus((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const statCards = [
    { label: "Total Students", value: stats.total_students || 0, color: "#0d6efd" },
    { label: "Total Bonafide", value: stats.total_bonafide || 0, color: "#198754" },
    { label: "Total Certificates", value: stats.total_certificates || 0, color: "#0dcaf0" },
    { label: "Fees Collected", value: `₹ ${stats.total_fee || 0}`, color: "#ffc107" },
    { label: "Pending Fees", value: `₹ ${stats.total_pending || 0}`, color: "#dc3545" },
  ];

  const sidebarItems = [
    {
      title: "Student",
      icon: "people",
      submenu: [
        { title: "Add Student", link: "/studinfo" },
        { title: "Update Student", link: "/update" },
        { title: "Delete Student", link: "/delete" },
        { title: "Student Record", link: "/allrecord" },
        { title: "Catalog", link: "/catalog" },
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
     { title: "class-students", link: "/class-students", icon: "bar-chart" },

  
    { title: "Logout", link: "/home", icon: "box-arrow-right" },
  ];

  return (
    <div>
      {/* Mobile Toggle */}
      <button
        className="btn btn-dark d-md-none"
        style={{ position: "fixed", top: "15px", left: "15px", zIndex: 1100 }}
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <i className="bi bi-list"></i>
      </button>

      {/* Sidebar */}
      <div className={`custom-sidebar ${sidebarOpen ? "show" : ""}`}>
        <h4 className="text-center text-white mb-4">🎓 SPKV School</h4>
        {sidebarItems.map((item, idx) =>
          item.submenu ? (
            <div key={idx}>
              <div
                className="sidebar-menu"
                onClick={() => toggleMenu(item.title)}
              >
                <i className={`bi bi-${item.icon} me-2`}></i>
                {item.title}
                <i
                  className={`bi float-end ${
                    openMenus[item.title] ? "bi-chevron-up" : "bi-chevron-down"
                  }`}
                ></i>
              </div>
              {openMenus[item.title] && (
                <div className="submenu">
                  {item.submenu.map((sub, sidx) => (
                    <SidebarLink
                      key={sidx}
                      to={sub.link}
                      label={sub.title}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <SidebarLink key={idx} to={item.link} icon={item.icon} label={item.title} />
          )
        )}
      </div>

      {/* Main Content */}
      <div className="content-area">
        <h2 className="mb-4">📊 Dashboard Overview</h2>
        <div className="row">
          {statCards.map((stat, index) => (
            <div key={index} className="col-lg-4 col-md-6 col-sm-12 mb-3">
              <div className="card shadow stat-card">
                <h6>{stat.label}</h6>
                <h4 style={{ color: stat.color }}>{stat.value}</h4>
              </div>
            </div>
          ))}
        </div>

        <div className="card mt-4">
          <div className="card-body">
            {activities.length > 0 ? (
              <ul className="list-group list-group-flush">
                {activities.map((act, index) => (
                  <li key={index} className="list-group-item">
                    {act.activity_text}
                    <span className="text-muted float-end small">
                      {new Date(act.created_at).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center text-muted">No recent activities found.</p>
            )}
          </div>
        </div>
      </div>

      {/* CSS */}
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
          background: rgba(206, 198, 198, 0.08);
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

        .content-area {
          margin-left: 260px;
          padding: 25px;
          transition: 0.3s;
        }

        @media (max-width: 768px) {
          .content-area {
            margin-left: 0;
          }
        }

        .stat-card {
          padding: 20px;
          border-radius: 12px;
          border: none;
          background: #ffffff;
          transition: 0.3s ease;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}

// Sidebar Link Component
const SidebarLink = ({ to, icon, label }) => (
  <Link
    to={to}
    className="d-block py-2 px-3 mb-2 text-white"
    style={{
      backgroundColor: "#222",
      borderRadius: "5px",
      textDecoration: "none",
      transition: "0.3s",
    }}
  >
    {icon && <i className={`bi bi-${icon} me-2`}></i>}
    {label}
  </Link>
);