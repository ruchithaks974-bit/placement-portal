import React from "react";

function CompanyDashboard() {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">
        Company Dashboard
      </h2>

      <div className="row">

        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <h4>📝 Post Job</h4>
              <p>Create a new internship or job posting.</p>
              <button className="btn btn-primary">
                Post Job
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <h4>👨‍🎓 View Applicants</h4>
              <p>See students who applied.</p>
              <button className="btn btn-success">
                View Applicants
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow">
            <div className="card-body text-center">
              <h4>📅 Schedule Interviews</h4>
              <p>Schedule interviews with candidates.</p>
              <button className="btn btn-warning">
                Schedule
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CompanyDashboard;