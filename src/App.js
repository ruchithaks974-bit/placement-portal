import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StudentLogin from "./pages/StudentLogin";
import CompanyLogin from "./pages/CompanyLogin";
import AdminLogin from "./pages/AdminLogin";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import JobListing from "./pages/JobListing";
import ResumeUpload from "./pages/ResumeUpload";
import CompanyDashboard from "./pages/CompanyDashboard";
import PlacementDashboard from "./pages/PlacementDashboard";
import Reports from "./pages/Reports";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/company-login" element={<CompanyLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/jobs" element={<JobListing />} />
        <Route path="/resume" element={<ResumeUpload />} />
        <Route path="/company-dashboard" element={<CompanyDashboard />} />
        <Route path="/placement-dashboard" element={<PlacementDashboard />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;