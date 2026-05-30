import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";

export default function Subcast() {
  const API_URL = "http://localhost/Major_api/Subcast.php";

  const [sidebarOpen, setSidebarOpen] = useState(true);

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

  const [openDropdown, setOpenDropdown] = useState({});
  const toggleDropdown = (title) => {
    setOpenDropdown(prev => ({ ...prev, [title]: !prev[title] }));
  };

  // Mother Tongue & Sub Caste State
  const [motherTongues, setMotherTongues] = useState([]);
  const [subCastes, setSubCastes] = useState([]);
  const [newMotherTongue, setNewMotherTongue] = useState("");
  const [newSubCaste, setNewSubCaste] = useState("");
  const [editMotherTongue, setEditMotherTongue] = useState(null);
  const [editSubCaste, setEditSubCaste] = useState(null);

  const fetchData = async () => {
    try {
      const mtRes = await axios.get(`${API_URL}?getMotherTongues=1`);
      setMotherTongues(Array.isArray(mtRes.data) ? mtRes.data : []);
      const scRes = await axios.get(`${API_URL}?getSubCastes=1`);
      setSubCastes(Array.isArray(scRes.data) ? scRes.data : []);
    } catch (error) {
      console.error("❌ Fetch error:", error);
    }
  };

  useEffect(() => { fetchData(); }, []);

  // CRUD HANDLERS
  const handleAddMotherTongue = async () => {
    if (!newMotherTongue.trim()) return;
    await axios.post(`${API_URL}?addMotherTongue=1`, { name: newMotherTongue });
    setNewMotherTongue(""); fetchData();
  };

  const handleAddSubCaste = async () => {
    if (!newSubCaste.trim()) return;
    await axios.post(`${API_URL}?addSubCaste=1`, { name: newSubCaste });
    setNewSubCaste(""); fetchData();
  };

  const handleDeleteMotherTongue = async (id) => {
    if (window.confirm("❗ Delete this Mother Tongue?")) {
      await axios.post(`${API_URL}?deleteMotherTongue=1`, { id });
      fetchData();
    }
  };

  const handleDeleteSubCaste = async (id) => {
    if (window.confirm("❗ Delete this Sub Caste?")) {
      await axios.post(`${API_URL}?deleteSubCaste=1`, { id });
      fetchData();
    }
  };

  const handleUpdateMotherTongue = async (id) => {
    if (!editMotherTongue.name.trim()) return;
    await axios.post(`${API_URL}?updateMotherTongue=1`, { id, name: editMotherTongue.name });
    setEditMotherTongue(null); fetchData();
  };

  const handleUpdateSubCaste = async (id) => {
    if (!editSubCaste.name.trim()) return;
    await axios.post(`${API_URL}?updateSubCaste=1`, { id, name: editSubCaste.name });
    setEditSubCaste(null); fetchData();
  };

  return (
    <div>
      {/* Sidebar Toggle for Mobile */}
      <button className="btn btn-primary d-md-none m-3" onClick={()=>setSidebarOpen(!sidebarOpen)}>
        <i className="bi bi-list"></i>
      </button>

      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <div className={`custom-sidebar ${sidebarOpen ? "show" : ""}`}>
          <h4 className="text-center text-white mb-4">📚 SPKV School</h4>
          {sidebarItems.map((item, idx) => (
            <div key={idx}>
              {item.submenu ? (
                <>
                  <div className="sidebar-menu" onClick={()=>toggleDropdown(item.title)}>
                    <i className={`bi bi-${item.icon} me-2`}></i>
                    {item.title}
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
                  <i className={`bi bi-${item.icon} me-2`}></i>
                  {item.title}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="content-area" style={{ marginLeft: sidebarOpen ? "250px" : "0", padding:"30px", width:"100%" }}>
          <h2 className="text-center fw-bold mb-4">Manage Mother Tongue And Sub Caste </h2>

          <div className="row">
            {/* Mother Tongue */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm p-3 mb-4">
                <h4 className="fw-bold mb-3">Mother Tongue</h4>
                <div className="input-group mb-3">
                  <input type="text" className="form-control" placeholder="Enter Mother Tongue" value={newMotherTongue} onChange={(e)=>setNewMotherTongue(e.target.value)} />
                  <button className="btn btn-primary" onClick={handleAddMotherTongue}>Add</button>
                </div>
                <div className="table-responsive">
                  <table className="table table-bordered table-striped">
                    <thead className="table-dark"><tr><th>ID</th><th>Name</th><th>Action</th></tr></thead>
                    <tbody>
                      {motherTongues.length>0 ? motherTongues.map(mt=>(
                        <tr key={mt.id}>
                          <td>{mt.id}</td>
                          <td>
                            {editMotherTongue?.id===mt.id ? (
                              <input type="text" className="form-control" value={editMotherTongue.name} onChange={(e)=>setEditMotherTongue({...editMotherTongue, name:e.target.value})} />
                            ) : mt.name}
                          </td>
                          <td>
                            {editMotherTongue?.id===mt.id ? (
                              <>
                                <button className="btn btn-success btn-sm me-2" onClick={()=>handleUpdateMotherTongue(mt.id)}>✅ Save</button>
                                <button className="btn btn-secondary btn-sm" onClick={()=>setEditMotherTongue(null)}>❌ Cancel</button>
                              </>
                            ) : (
                              <>
                                <button className="btn btn-warning btn-sm me-2" onClick={()=>setEditMotherTongue(mt)}>✏ Edit</button>
                                <button className="btn btn-danger btn-sm" onClick={()=>handleDeleteMotherTongue(mt.id)}>🗑 Delete</button>
                              </>
                            )}
                          </td>
                        </tr>
                      )) : <tr><td colSpan="3" className="text-center">❌ No Mother Tongues Found</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Sub Caste */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm p-3 mb-4">
                <h4 className="fw-bold mb-3">Sub Caste</h4>
                <div className="input-group mb-3">
                  <input type="text" className="form-control" placeholder="Enter Sub Caste" value={newSubCaste} onChange={(e)=>setNewSubCaste(e.target.value)} />
                  <button className="btn btn-primary" onClick={handleAddSubCaste}>➕ Add</button>
                </div>
                <div className="table-responsive">
                  <table className="table table-bordered table-striped">
                    <thead className="table-dark"><tr><th>ID</th><th>Name</th><th>Action</th></tr></thead>
                    <tbody>
                      {subCastes.length>0 ? subCastes.map(sc=>(
                        <tr key={sc.id}>
                          <td>{sc.id}</td>
                          <td>
                            {editSubCaste?.id===sc.id ? (
                              <input type="text" className="form-control" value={editSubCaste.name} onChange={(e)=>setEditSubCaste({...editSubCaste, name:e.target.value})} />
                            ) : sc.name}
                          </td>
                          <td>
                            {editSubCaste?.id===sc.id ? (
                              <>
                                <button className="btn btn-success btn-sm me-2" onClick={()=>handleUpdateSubCaste(sc.id)}>✅ Save</button>
                                <button className="btn btn-secondary btn-sm" onClick={()=>setEditSubCaste(null)}>❌ Cancel</button>
                              </>
                            ) : (
                              <>
                                <button className="btn btn-warning btn-sm me-2" onClick={()=>setEditSubCaste(sc)}>✏ Edit</button>
                                <button className="btn btn-danger btn-sm" onClick={()=>handleDeleteSubCaste(sc.id)}>🗑 Delete</button>
                              </>
                            )}
                          </td>
                        </tr>
                      )) : <tr><td colSpan="3" className="text-center">❌ No Sub Castes Found</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar CSS */}
      <style>{`
        .custom-sidebar {
          width: 250px; height:100vh; position:fixed; top:0; left:-260px; background: linear-gradient(180deg, #0f2027, #203a43, #2c5364);
          padding:20px; overflow-y:auto; transition:all 0.3s ease; z-index:1000;
        }
        .custom-sidebar.show { left:0; }
        .sidebar-link { display:block; padding:10px 15px; margin-bottom:8px; color:white; text-decoration:none; border-radius:8px; transition:all 0.3s ease; background: rgba(255,255,255,0.05);}
        .sidebar-link:hover { background: linear-gradient(45deg,#00c6ff,#0072ff); transform:translateX(8px);}
        .sidebar-menu { padding:10px 15px; color:white; cursor:pointer; border-radius:8px; margin-bottom:5px; background: rgba(255,255,255,0.05); transition: all 0.3s ease;}
        .sidebar-menu:hover { background: linear-gradient(45deg,#00c6ff,#0072ff);}
        .submenu { padding-left:15px; margin-bottom:10px;}
        .submenu .sidebar-link { background: rgba(255,255,255,0.1);}
        .custom-sidebar::-webkit-scrollbar { width:6px;}
        .custom-sidebar::-webkit-scrollbar-thumb { background:#555; border-radius:10px;}
      `}</style>
    </div>
  );
}
