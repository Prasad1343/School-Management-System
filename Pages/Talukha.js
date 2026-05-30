import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";
 
const API_URL = "http://localhost/Major_api/Talukha.php";
const DISTRICT_API_URL = "http://localhost/Major_api/addDistrict.php"; // For districts

export default function Talukha() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [districts, setDistricts] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState(""); 
  const [name, setName] = useState(""); 
  const [searchId, setSearchId] = useState("");
  const [edit, setEdit] = useState(null);
  const [list, setList] = useState([]);
  const [count, setCount] = useState(0); 
  const [msg, setMsg] = useState("");

  /* SIDEBAR ITEMS WITH DROPDOWNS */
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


  /* DROPDOWN STATES */
  const [openDropdown, setOpenDropdown] = useState({});
  const toggleDropdown = (title) => setOpenDropdown(prev => ({ ...prev, [title]: !prev[title] }));

  /* LOAD DISTRICTS */
  const loadDistricts = async () => {
    try {
      const res = await axios.get(`${DISTRICT_API_URL}?list=1`);
      setDistricts(res.data || []);
    } catch (error) { console.error(error); setMsg("Failed to load districts"); }
  };

  /* LOAD TALUKA LIST */
  const loadList = async () => {
    try {
      const res = await axios.get(`${API_URL}?list=1`);
      setList(res.data || []);
    } catch (error) { console.error(error); setMsg("Failed to load Taluka list"); }
  };

  /* LOAD COUNT */
  const loadCount = async () => {
    try {
      const res = await axios.get(`${API_URL}?count=1`);
      setCount(res.data.total || 0);
    } catch (error) { console.error(error); setCount(0); }
  };

  useEffect(() => {
    loadDistricts();
    loadList();
    loadCount();
  }, []);

  /* ADD TALUKA */
  const addTaluka = async (e) => {
    e.preventDefault();
    if (!name.trim() || !selectedDistrict) {
      setMsg("Select a district and enter Taluka name");
      return;
    }
    try {
      const res = await axios.post(API_URL, { action: "add", name, district_id: selectedDistrict });
      setMsg(res.data.success || res.data.error);
      setName("");
      setSelectedDistrict("");
      loadList();
      loadCount();
    } catch (error) { console.error(error); setMsg("Error adding Taluka"); }
  };

  return (
    <div>
      {/* Sidebar Toggle Button for Mobile */}
      <button className="btn btn-primary d-md-none m-3" onClick={()=>setSidebarOpen(!sidebarOpen)}>
        <i className="bi bi-list"></i>
      </button>

      {/* MAIN LAYOUT */}
      <div style={{ display: "flex" }}>
        {/* SIDEBAR */}
        <div className={`custom-sidebar ${sidebarOpen ? "show" : ""}`}>
          <h4 className="text-center text-white mb-4">🎓 SPKV School</h4>
          {sidebarItems.map((item, idx) => (
            <div key={idx}>
              {item.submenu ? (
                <>
                  <div className="sidebar-menu" onClick={()=>toggleDropdown(item.title)}>
                    <i className={`bi bi-${item.icon} me-2`}></i>{item.title}
                    <i className={`bi float-end ${openDropdown[item.title] ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
                  </div>
                  {openDropdown[item.title] && (
                    <div className="submenu">
                      {item.submenu.map((sub, i)=><Link key={i} to={sub.link} className="sidebar-link">{sub.title}</Link>)}
                    </div>
                  )}
                </>
              ) : (
                <Link to={item.link} className="sidebar-link">
                  <i className={`bi bi-${item.icon} me-2`}></i>{item.title}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* MAIN CONTENT */}
        <div className="content-area" style={{ marginLeft: sidebarOpen ? "250px" : "0", padding:"30px", width:"100%" }}>
          <h3 className="text-center text-primary mb-3">🏷️ Taluka Management</h3>

          <div className="alert alert-success text-center">
            Total Taluka : <b>{count}</b>
          </div>

          {msg && <div className="alert alert-info">{msg}</div>}

          {/* ADD TALUKA */}
          <form onSubmit={addTaluka} className="mb-3">
            <select className="form-control mb-2" value={selectedDistrict} onChange={(e)=>setSelectedDistrict(e.target.value)}>
              <option value="">-- Select District --</option>
              {districts.map(d => <option key={d.id} value={d.id}>{d.district_name}</option>)}
            </select>
            <input className="form-control mb-2" placeholder="Taluka Name" value={name} onChange={(e)=>setName(e.target.value)} />
            <button className="btn btn-success w-100">Add Taluka</button>
          </form>

          {/* LIST TALUKA */}
          <table className="table table-bordered">
            <thead className="table-dark">
              <tr><th>ID</th><th>Taluka Name</th><th>District</th></tr>
            </thead>
            <tbody>
              {list.map(t=>(
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.name}</td>
                  <td>{t.district_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SIDEBAR STYLES */}
      <style>{`
        .custom-sidebar { width: 250px; height: 100vh; position: fixed; top:0; left:-260px; background: linear-gradient(180deg,#0f2027,#203a43,#2c5364); padding:20px; overflow-y:auto; transition:all 0.3s ease; z-index:1000;}
        .custom-sidebar.show{left:0;}
        .sidebar-link{display:block;padding:10px 15px;margin-bottom:8px;color:white;text-decoration:none;border-radius:8px;transition:all 0.3s ease;background: rgba(255,255,255,0.05);}
        .sidebar-link:hover{background:linear-gradient(45deg,#00c6ff,#0072ff);transform:translateX(8px);}
        .sidebar-menu{padding:10px 15px;color:white;cursor:pointer;border-radius:8px;margin-bottom:5px;background: rgba(255,255,255,0.05);transition:all 0.3s ease;}
        .sidebar-menu:hover{background:linear-gradient(45deg,#00c6ff,#0072ff);}
        .submenu{padding-left:15px;margin-bottom:10px;}
        .submenu .sidebar-link{background: rgba(255,255,255,0.1);}
        .custom-sidebar::-webkit-scrollbar{width:6px;}
        .custom-sidebar::-webkit-scrollbar-thumb{background:#555;border-radius:10px;}
      `}</style>
    </div>
  );
}
