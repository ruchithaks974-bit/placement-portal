import React from "react";

function Reports() {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Placement Reports</h2>

      <div className="row">

        <div className="col-md-3 mb-3">
          <div className="card text-center shadow">
            <div className="card-body">
              <h3>250</h3>
              <p>Total Students</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card text-center shadow">
            <div className="card-body">
              <h3>35</h3>
              <p>Companies</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card text-center shadow">
            <div className="card-body">
              <h3>60</h3>
              <p>Jobs Posted</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card text-center shadow">
            <div className="card-body">
              <h3>80%</h3>
              <p>Placement Rate</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Reports;