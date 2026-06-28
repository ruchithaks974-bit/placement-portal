import React from "react";
import { Link } from "react-router-dom";

function CompanyLogin() {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "400px" }}>
        <h2 className="text-center mb-4">Company Login</h2>

        <div className="mb-3">
          <label>Company Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter Company Email"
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

        <Link to="/company-dashboard" className="btn btn-warning w-100">
  Login
</Link>
      </div>
    </div>
  );
}

export default CompanyLogin;