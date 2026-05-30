import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';

// Import All Pages (exact names matching folder & file)
import Studinfo from './Pages/Studinfo';
import Update from './Pages/Update';
import Delete from './Pages/Delete';
import Fee from './Pages/Fee';
import Pendingfee from './Pages/Pendingfee';
import Studfee from './Pages/Studfee';
import Enrollment from './Pages/Enrollment';
import Certificate from './Pages/Certificate';
import Attendance from './Pages/Attendance';
import Catalog from './Pages/Catalog';
import Allrecord from './Pages/Allrecord';
import Talukha from './Pages/Talukha';
import City from './Pages/City';
import Dashboard from './Pages/Dashboard';
import Index from './Pages/Index';
import Aboutus from './Pages/Aboutus';
import Contactus from './Pages/Contactus';
import Login from './Pages/Login';
import Report from './Pages/Report';  
import Subcast from './Pages/Subcast'; 
import AddClass from './Pages/Addclass';
import Download from './Pages/Download';
import AddDistrict from './Pages/AddDistrict'; 
import ClassStudentsPage from './Pages/ClassStudentsPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* DEFAULT PAGE */}
        <Route path="/" element={<Index />} />

        {/* Other Pages */}
        <Route path="/home" element={<Dashboard />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/contactus" element={<Contactus />} />
        <Route path="/login" element={<Login />} />

        <Route path="/studinfo" element={<Studinfo />} />
        <Route path="/update" element={<Update />} />
        <Route path="/delete" element={<Delete />} />
        <Route path="/fee" element={<Fee />} />
        <Route path="/pendingfee" element={<Pendingfee />} />
        <Route path="/studfee" element={<Studfee />} />
        <Route path="/enrollment" element={<Enrollment />} />
        
        <Route path="/certificate" element={<Certificate />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/allrecord" element={<Allrecord />} />
        <Route path="/download" element={<Download />} />
        <Route path="/adddistrict" element={<AddDistrict />} />

        <Route path="/talukha" element={<Talukha />} />
        <Route path="/city" element={<City />} /> 
        <Route path="/report" element={<Report />} /> 
        <Route path="/subcast" element={<Subcast />} />
        <Route path="/addclass" element={<AddClass />} />
        <Route path="/class-students" element={<ClassStudentsPage />} />
      </Routes>
    </Router>
  );
}

export default App;