import React from "react";
import { Link } from "react-router-dom";

function StudentDashboard() {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">
        Welcome to Student Dashboard
      </h2>

      <div className="row">

        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <h4>👤 My Profile</h4>
              <p>View and update your profile.</p>
              <button className="btn btn-primary">
                View Profile
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <h4>📄 Resume</h4>
              <p>Upload or update your resume.</p>
              <Link to="/resume" className="btn btn-success">
  Upload Resume
</Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <h4>💼 Jobs</h4>
              <p>View available internships and jobs.</p>
              <Link to="/jobs" className="btn btn-warning">
  View Jobs
</Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <h4>📋 Applied Jobs</h4>
              <p>Track your job applications.</p>
              <button className="btn btn-info">
                View Applications
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <h4>📅 Interview Schedule</h4>
              <p>Check upcoming interviews.</p>
              <button className="btn btn-secondary">
                View Schedule
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <h4>🚪 Logout</h4>
              <p>Sign out of your account.</p>
              <button className="btn btn-danger">
                Logout
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;