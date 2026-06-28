import React from "react";
import { Link } from "react-router-dom";

function AdminLogin() {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "400px" }}>
        <h2 className="text-center mb-4">Admin Login</h2>

        <div className="mb-3">
          <label>Username</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Username"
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

        <Link to="/placement-dashboard" className="btn btn-success w-100">
  Login
</Link>

      </div>
    </div>
  );
}

export default AdminLogin;