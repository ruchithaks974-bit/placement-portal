import React from "react";

function Register() {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "700px" }}>
        <h2 className="text-center mb-4">Student Registration</h2>

        <div className="row">

          <div className="col-md-6 mb-3">
            <label>Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Full Name"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>USN</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter USN"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Phone Number</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Phone Number"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Confirm Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Confirm Password"
            />
          </div>

          <div className="col-12 mb-3">
            <label>Upload Resume</label>
            <input
              type="file"
              className="form-control"
            />
          </div>

        </div>

        <button className="btn btn-success w-100">
          Register
        </button>

      </div>
    </div>
  );
}

export default Register;