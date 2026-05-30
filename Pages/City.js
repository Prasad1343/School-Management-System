import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";

export default function City() {
  const API_URL = "http://localhost/Major_api/city_api.php";

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [talukaId, setTalukaId] = useState("");
  const [cityName, setCityName] = useState("");
  const [searchId, setSearchId] = useState("");
  const [searchTalukaId, setSearchTalukaId] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [cities, setCities] = useState([]);
  const [message, setMessage] = useState("");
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

  // FETCH ALL CITIES
  const fetchCities = async () => {
    try {
      const res = await axios.get(API_URL);
      setCities(Array.isArray(res.data) ? res.data : []);
    } catch {
      setMessage("❌ Error fetching cities");
    }
  };

  useEffect(() => { fetchCities(); }, []);

  // ADD CITY
  const addCity = async (e) => {
    e.preventDefault();
    const res = await axios.post(API_URL, { taluka_id: talukaId, name: cityName });
    setMessage(res.data.success || res.data.error);
    setTalukaId(""); setCityName("");
    fetchCities();
  };

  // SEARCH CITY
  const searchCity = async (e) => {
    e.preventDefault();
    const res = await axios.get(`${API_URL}?id=${searchId}&taluka_id=${searchTalukaId}`);
    if (res.data.error) { setMessage(res.data.error); setSearchResult(null); } 
    else { setSearchResult(res.data); setMessage(""); }
  };

  // UPDATE CITY
  const updateCity = async (id, taluka_id, name) => {
    const res = await axios.put(API_URL, { id, taluka_id, name });
    setMessage(res.data.success || res.data.error);
    fetchCities();
  };

  // DELETE CITY
  const deleteCity = async (id) => {
    if (!window.confirm("Delete this city?")) return;
    const res = await axios.delete(API_URL, { data: { id } });
    setMessage(res.data.success || res.data.error);
    fetchCities();
  };

  return (
    <div>
      {/* Sidebar Toggle Button for Mobile */}
      <button className="btn btn-primary d-md-none m-3" onClick={()=>setSidebarOpen(!sidebarOpen)}>
        <i className="bi bi-list"></i>
      </button>

      <div style={{ display: "flex" }}>
        {/* SIDEBAR */}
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

        {/* MAIN CONTENT */}
        <div className="content-area" style={{ marginLeft: sidebarOpen ? "250px" : "0", padding:"30px", width:"100%" }}>
          <h3 className="text-center text-primary mb-4">🏙️ City Management</h3>
          {message && <div className="alert alert-info">{message}</div>}

          {/* ADD CITY */}
          <div className="card mb-4 shadow">
            <div className="card-header bg-success text-white">➕ Add City</div>
            <div className="card-body">
              <form onSubmit={addCity} className="row g-3">
                <div className="col-md-4">
                  <input type="number" className="form-control" placeholder="Taluka ID" value={talukaId} onChange={(e)=>setTalukaId(e.target.value)} required />
                </div>
                <div className="col-md-4">
                  <input type="text" className="form-control" placeholder="City Name" value={cityName} onChange={(e)=>setCityName(e.target.value)} required />
                </div>
                <div className="col-md-4">
                  <button className="btn btn-success w-100">Add City</button>
                </div>
              </form>
            </div>
          </div>

          {/* SEARCH CITY */}
          <div className="card mb-4 shadow">
            <div className="card-header bg-primary text-white">🔍 Search City</div>
            <div className="card-body">
              <form onSubmit={searchCity} className="row g-3">
                <div className="col-md-4">
                  <input type="number" className="form-control" placeholder="City ID" value={searchId} onChange={(e)=>setSearchId(e.target.value)} required />
                </div>
                <div className="col-md-4">
                  <input type="number" className="form-control" placeholder="Taluka ID" value={searchTalukaId} onChange={(e)=>setSearchTalukaId(e.target.value)} required />
                </div>
                <div className="col-md-4">
                  <button className="btn btn-primary w-100">Search</button>
                </div>
              </form>
            </div>
          </div>

          {/* UPDATE / DELETE CITY */}
          {searchResult && (
            <div className="card mb-4 shadow">
              <div className="card-header bg-warning">✏️ Update / Delete City</div>
              <div className="card-body">
                <input className="form-control mb-2" value={searchResult.taluka_id} onChange={(e)=>setSearchResult({...searchResult, taluka_id:e.target.value})} />
                <input className="form-control mb-2" value={searchResult.name} onChange={(e)=>setSearchResult({...searchResult, name:e.target.value})} />
                <button className="btn btn-warning me-2" onClick={()=>updateCity(searchResult.id, searchResult.taluka_id, searchResult.name)}>Update</button>
                <button className="btn btn-danger" onClick={()=>deleteCity(searchResult.id)}>Delete</button>
              </div>
            </div>
          )}

          {/* LIST OF CITIES */}
          <table className="table table-bordered">
            <thead className="table-dark">
              <tr><th>ID</th><th>Taluka ID</th><th>City</th><th>Action</th></tr>
            </thead>
            <tbody>
              {cities.map(c=>(
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.taluka_id}</td>
                  <td>{c.name}</td>
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={()=>deleteCity(c.id)}>Delete</button>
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
          width: 250px;
          height: 100vh;
          position: fixed;
          top: 0;
          left: -260px;
          background: linear-gradient(180deg, #0f2027, #203a43, #2c5364);
          padding: 20px;
          overflow-y: auto;
          transition: all 0.3s ease;
          z-index: 1000;
        }
        .custom-sidebar.show { left: 0; }
        .sidebar-link { display: block; padding: 10px 15px; margin-bottom: 8px; color: white; text-decoration: none; border-radius: 8px; transition: all 0.3s ease; background: rgba(255,255,255,0.05);}
        .sidebar-link:hover { background: linear-gradient(45deg,#00c6ff,#0072ff); transform: translateX(8px); }
        .sidebar-menu { padding: 10px 15px; color: white; cursor: pointer; border-radius: 8px; margin-bottom: 5px; background: rgba(255,255,255,0.05); transition: all 0.3s ease; }
        .sidebar-menu:hover { background: linear-gradient(45deg,#00c6ff,#0072ff); }
        .submenu { padding-left: 15px; margin-bottom: 10px; }
        .submenu .sidebar-link { background: rgba(255,255,255,0.1); }
        .custom-sidebar::-webkit-scrollbar { width: 6px; }
        .custom-sidebar::-webkit-scrollbar-thumb { background: #555; border-radius: 10px; }
      `}</style>
    </div>
  );
}
