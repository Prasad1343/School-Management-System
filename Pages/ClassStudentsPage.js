import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ClassStudentsPage() {
  const API_URL = "http://localhost/Major_api/ClassStudents.php";

  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState("");

  // Load classes for dropdown
  useEffect(() => {
    axios
      .get(`${API_URL}?getClasses=1`)
      .then((res) => {
        if (res.data.success) {
          setClasses(res.data.data);
        } else {
          setMessage("No classes found");
        }
      })
      .catch(() => setMessage("Server Error"));
  }, []);

  // Fetch students by class
  const fetchStudents = async (cls) => {
    if (!cls) {
      setStudents([]);
      setMessage("Please select a class");
      return;
    }

    try {
      const res = await axios.get(
        `${API_URL}?getStudentsByClass=1&class=${cls}`
      );

      if (res.data.success) {
        setStudents(res.data.students);
        setMessage("");
      } else {
        setStudents([]);
        setMessage(res.data.message || "No students found");
      }
    } catch (error) {
      console.error(error);
      setMessage("Server Error");
    }
  };

  const handleClassChange = (e) => {
    const cls = e.target.value;
    setSelectedClass(cls);
    fetchStudents(cls);
  };

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="col-lg-2 col-md-3 col-sm-12 p-0 bg-light">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="col-lg-10 col-md-9 col-sm-12 p-4">
          <div className="card shadow-sm p-3">
            <h3 className="text-center mb-4 text-primary">
              Students by Class
            </h3>

            {/* Class Dropdown */}
            <div className="row mb-3">
              <div className="col-md-4 col-sm-12">
                <select
                  className="form-select"
                  value={selectedClass}
                  onChange={handleClassChange}
                >
                  <option value="">Select Class</option>
                  {classes.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {message && (
              <div className="alert alert-info text-center">
                {message}
              </div>
            )}

            {/* Students Table */}
            {students.length > 0 && (
              <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover">
                  <thead className="table-dark text-center">
                    <tr>
                      <th>Register No</th>
                      <th>Student Name</th>
                      <th>Mother Name</th>
                      <th>Class</th>
                      <th>Class Year</th>
                      <th>Mother Tongue</th>
                      <th>Sub Cast</th>
                      <th>Place of Birth</th>
                      <th>Date of Birth</th>
                      <th>Previous School</th>
                      <th>Date of Admission</th>
                      <th>District</th>
                      <th>Taluka</th>
                      <th>City</th>
                      <th>Gender</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((st) => (
                      <tr key={st.Register_No} className="text-center">
                        <td>{st.Register_No}</td>
                        <td>{st.Student_Name}</td>
                        <td>{st.Mother_Name}</td>
                        <td>{st.Student_Class}</td>
                        <td>{st.Class_Year}</td>
                        <td>{st.Mother_Tounge}</td>
                        <td>{st.Sub_Cast}</td>
                        <td>{st.Place_brith}</td>
                        <td>{st.Date_Brith}</td>
                        <td>{st.PSchool_Name}</td>
                        <td>{st.Date_Admission}</td>
                        <td>{st.Dist}</td>
                        <td>{st.Taluka}</td>
                        <td>{st.City}</td>
                        <td>{st.Gender}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}