import React from "react";

function JobListing() {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Available Internships & Jobs</h2>

      <div className="row">

        <div className="col-md-4 mb-4">
          <div className="card shadow">
            <div className="card-body">
              <h4>Software Developer Intern</h4>
              <p><strong>Company:</strong> Infosys</p>
              <p><strong>Location:</strong> Bengaluru</p>
              <p><strong>Salary:</strong> ₹25,000/month</p>
              <button className="btn btn-primary w-100">
                Apply
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow">
            <div className="card-body">
              <h4>Java Developer</h4>
              <p><strong>Company:</strong> TCS</p>
              <p><strong>Location:</strong> Hyderabad</p>
              <p><strong>Salary:</strong> ₹4.5 LPA</p>
              <button className="btn btn-primary w-100">
                Apply
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card shadow">
            <div className="card-body">
              <h4>Web Developer</h4>
              <p><strong>Company:</strong> Wipro</p>
              <p><strong>Location:</strong> Chennai</p>
              <p><strong>Salary:</strong> ₹5 LPA</p>
              <button className="btn btn-primary w-100">
                Apply
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default JobListing;