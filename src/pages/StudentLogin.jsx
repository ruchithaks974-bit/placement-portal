import React from "react";
import { Link } from "react-router-dom";

function StudentLogin() {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "400px" }}>
        <h2 className="text-center mb-4">Student Login</h2>

        <div className="mb-3">
          <label>Email / USN</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Email or USN"
          />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter Password"
          />
        </div>

        <Link to="/student-dashboard" className="btn btn-primary w-100">
  Login
</Link>

        <p className="text-center mt-3">
          New Student? <Link to="/register">Register Here</Link>
        </p>
      </div>
    </div>
  );
}

export default StudentLogin;