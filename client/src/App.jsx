import React from "react";
import { Routes, Route } from "react-router-dom";

// Common Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import Profile from "./pages/Profile";

// Student Pages
import MyApplications from "./pages/MyApplications";

// Recruiter Pages
import RecruiterDashboard from "./pages/RecruiterDashboard";
import CreateCompany from "./pages/CreateCompany";
import CreateJob from "./pages/CreateJob";
import MyJobs from "./pages/MyJobs";
import RecruiterApplicants from "./pages/RecruiterApplicants";

const App = () => {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Jobs */}
      <Route path="/jobs" element={<Jobs />} />

      {/* Student */}
      <Route
        path="/my-applications"
        element={<MyApplications />}
      />

      {/* Recruiter */}
      <Route
        path="/recruiter-dashboard"
        element={<RecruiterDashboard />}
      />

      <Route
        path="/create-company"
        element={<CreateCompany />}
      />

      <Route
        path="/create-job"
        element={<CreateJob />}
      />

      <Route
        path="/my-jobs"
        element={<MyJobs />}
      />

      <Route
        path="/job-applicants/:jobId"
        element={<RecruiterApplicants />}
      />

      {/* Profile */}
      <Route
        path="/profile"
        element={<Profile />}
      />

      {/* 404 Page */}
      <Route
        path="*"
        element={
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
              fontSize: "28px",
              fontWeight: "bold",
            }}
          >
            404 - Page Not Found
          </div>
        }
      />
    </Routes>
  );
};

export default App;