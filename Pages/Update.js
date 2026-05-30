import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";

export default function UpdateStudent() {
  const API_URL = "http://localhost/Major_api/Update.php";

  const [districts, setDistricts] = useState([]);
  const [talukas, setTalukas] = useState([]);
  const [cities, setCities] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subCastes, setSubCastes] = useState([]);
  const [motherTongues, setMotherTongues] = useState([]);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    Register_No: "",
    Student_ID: "",
    Student_Name: "",
    Mother_Name: "",
    Student_Class: "",
    Class_Year: "",
    Mother_Tounge: "",
    Sub_Cast: "",
    Place_brith: "",
    PSchool_Name: "",
    Date_Brith: "",
    Date_Admission: "",
    Dist: "",
    Taluka: "",
    City: "",
    Gender: ""
  });

  /* ================= LOAD INITIAL DATA ================= */
  useEffect(() => {
    axios.get(`${API_URL}?getClasses=1`).then(res => res.data.success && setClasses(res.data.data));
    axios.get(`${API_URL}?getSubCast=1`).then(res => res.data.success && setSubCastes(res.data.data));
    axios.get(`${API_URL}?getMotherTongue=1`).then(res => res.data.success && setMotherTongues(res.data.data));
    axios.get(`${API_URL}?getDistricts=1`).then(res => res.data.success && setDistricts(res.data.data));
  }, []);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    let updated = { ...formData, [name]: value };

    // Auto set class year from admission date
    if (name === "Date_Admission") {
      updated.Class_Year = new Date(value).getFullYear();
    }

    setFormData(updated);
  };

  /* ================= DISTRICT CHANGE ================= */
  const handleDistrictChange = async (value) => {
    setFormData(prev => ({ ...prev, Dist: value, Taluka: "", City: "" }));
    const selected = districts.find(d => d.name === value);
    if (!selected) return;

    const res = await axios.get(`${API_URL}?getTalukas=1&district_id=${selected.id}`);
    if (res.data.success) {
      setTalukas(res.data.data);
      setCities([]);
    }
  };

  /* ================= TALUKA CHANGE ================= */
  const handleTalukaChange = async (value) => {
    setFormData(prev => ({ ...prev, Taluka: value, City: "" }));
    const selected = talukas.find(t => t.name === value);
    if (!selected) return;

    const res = await axios.get(`${API_URL}?getCities=1&taluka_id=${selected.id}`);
    if (res.data.success) setCities(res.data.data);
  };

  /* ================= FETCH STUDENT ================= */
  const fetchStudent = async () => {
    if (!formData.Register_No) return setMessage("Enter Register No");
    try {
      const regNo = parseInt(formData.Register_No);
      const res = await axios.get(`${API_URL}?getStudent=1&register_no=${regNo}`);
      if (res.data.success) {
        setFormData(res.data.student);

        // Load dependent dropdowns
        if(res.data.student.Dist) await handleDistrictChange(res.data.student.Dist);
        if(res.data.student.Taluka) await handleTalukaChange(res.data.student.Taluka);

        setMessage("");
      } else {
        setMessage(res.data.message);
      }
    } catch (err) {
      console.log(err);
      setMessage("⚠️ Server Error");
    }
  };

  /* ================= AGE VALIDATION ================= */
  const validateAge = () => {
    if (!formData.Date_Brith || !formData.Student_Class) return true;

    const birthYear = new Date(formData.Date_Brith).getFullYear();
    const currentYear = new Date().getFullYear();
    const age = currentYear - birthYear;

    const ageRules = {
      "5th": 10,
      "6th": 11,
      "7th": 12,
      "8th": 13,
      "9th": 14,
      "10th": 15
    };

    if (age !== ageRules[formData.Student_Class]) {
      alert(`❌ The age for ${formData.Student_Class} must be ${ageRules[formData.Student_Class]} years`);
      return false;
    }
    return true;
  };

  /* ================= UPDATE STUDENT ================= */
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!validateAge()) return;

    try {
      const res = await axios.post(API_URL, formData);
      alert(res.data.message);
    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  return (
    <div className="container-fluid">
      <div className="row">

        {/* Sidebar */}
        <div className="col-md-2 p-0 bg-light">
          <Sidebar />
        </div>

        {/* Form */}
        <div className="col-md-10 p-4">
          <div className="card shadow-lg p-4">
            <h3 className="text-center mb-4 text-primary">Update Student</h3>

            <div className="mb-3 row">
              <div className="col-md-4">
                <input type="number" className="form-control" placeholder="Enter Register No"
                  value={formData.Register_No} onChange={e => setFormData({...formData, Register_No:e.target.value})} />
              </div>
              <div className="col-md-2">
                <button className="btn btn-primary" onClick={fetchStudent}>Fetch</button>
              </div>
            </div>

            {message && <div className="alert alert-info">{message}</div>}

            <form onSubmit={handleUpdate}>
              <div className="row">

                {/* All 16 Fields */}
                 
                <div className="col-md-3 mb-3">
                  <label>Student Name</label>
                  <input type="text" className="form-control" name="Student_Name" value={formData.Student_Name} onChange={handleChange} required />
                </div>
                <div className="col-md-3 mb-3">
                  <label>Mother Name</label>
                  <input type="text" className="form-control" name="Mother_Name" value={formData.Mother_Name} onChange={handleChange} required />
                </div>
                <div className="col-md-3 mb-3">
                  <label>Gender</label>
                  <select className="form-select" name="Gender" value={formData.Gender} onChange={handleChange} required>
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div className="col-md-3 mb-3">
                  <label>Student Class</label>
                  <select className="form-select" name="Student_Class" value={formData.Student_Class} onChange={handleChange} required>
                    <option value="">Select Class</option>
                    {classes.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div className="col-md-3 mb-3">
                  <label>Date of Birth</label>
                  <input type="date" className="form-control" name="Date_Brith" value={formData.Date_Brith} onChange={handleChange} required />
                </div>
                <div className="col-md-3 mb-3">
                  <label>Date of Admission</label>
                  <input type="date" className="form-control" name="Date_Admission" value={formData.Date_Admission} onChange={handleChange} required />
                </div>
                <div className="col-md-3 mb-3">
                  <label>Class Year</label>
                  <input type="text" className="form-control" value={formData.Class_Year} readOnly />
                </div>
                <div className="col-md-3 mb-3">
                  <label>Mother Tongue</label>
                  <select className="form-select" name="Mother_Tounge" value={formData.Mother_Tounge} onChange={handleChange} required>
                    <option value="">Select Mother Tongue</option>
                    {motherTongues.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
                  </select>
                </div>
                <div className="col-md-3 mb-3">
                  <label>Sub Cast</label>
                  <select className="form-select" name="Sub_Cast" value={formData.Sub_Cast} onChange={handleChange} required>
                    <option value="">Select Sub Cast</option>
                    {subCastes.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                  </select>
                </div>
                <div className="col-md-3 mb-3">
                  <label>Place of Birth</label>
                  <input type="text" className="form-control" name="Place_brith" value={formData.Place_brith} onChange={handleChange} required />
                </div>
                <div className="col-md-3 mb-3">
                  <label>Previous School</label>
                  <input type="text" className="form-control" name="PSchool_Name" value={formData.PSchool_Name} onChange={handleChange} required />
                </div>
                <div className="col-md-4 mb-3">
                  <label>District</label>
                  <select className="form-select" value={formData.Dist} onChange={e => handleDistrictChange(e.target.value)} required>
                    <option value="">Select District</option>
                    {districts.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div className="col-md-4 mb-3">
                  <label>Taluka</label>
                  <select className="form-select" value={formData.Taluka} onChange={e => handleTalukaChange(e.target.value)} required>
                    <option value="">Select Taluka</option>
                    {talukas.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                  </select>
                </div>
                <div className="col-md-4 mb-3">
                  <label>City</label>
                  <select className="form-select" name="City" value={formData.City} onChange={handleChange} required>
                    <option value="">Select City</option>
                    {cities.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>

                <div className="col-12 text-center mt-4">
                  <button className="btn btn-success px-5">Update</button>
                </div>

              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}