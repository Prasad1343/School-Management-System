import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Sidebar() {

  const [openDropdown, setOpenDropdown] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleDropdown = (title) => {
    setOpenDropdown(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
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
      {/* Mobile Toggle */}
      <button
        className="btn btn-primary d-md-none m-2"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <i className="bi bi-list"></i>
      </button>

      <div className={`custom-sidebar ${sidebarOpen ? "show" : ""}`}>
        <h4 className="text-center text-white mb-4">🎓 SPKV School</h4>

        {sidebarItems.map((item, idx) => (
          <div key={idx}>
            {item.submenu ? (
              <>
                <div
                  className="sidebar-menu"
                  onClick={() => toggleDropdown(item.title)}
                >
                  <i className={`bi bi-${item.icon} me-2`}></i>
                  {item.title}
                  <i
                    className={`bi float-end ${
                      openDropdown[item.title]
                        ? "bi-chevron-up"
                        : "bi-chevron-down"
                    }`}
                  ></i>
                </div>

                {openDropdown[item.title] && (
                  <div className="submenu">
                    {item.submenu.map((sub, i) => (
                      <Link key={i} to={sub.link} className="sidebar-link">
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link to={item.link} className="sidebar-link">
                <i className={`bi bi-${item.icon} me-2`}></i>
                {item.title}
              </Link>
            )}
          </div>
        ))}
      </div>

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
      `}</style> <style>{`
        .custom-sidebar {
          width: 240px;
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

        @media (min-width: 568px) {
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
}