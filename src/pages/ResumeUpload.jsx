import React from "react";

function ResumeUpload() {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h2 className="text-center mb-4">Resume Upload</h2>

        <div className="mb-3">
          <label>Select Resume (PDF)</label>
          <input
            type="file"
            className="form-control"
            accept=".pdf"
          />
        </div>

        <button className="btn btn-success w-100">
          Upload Resume
        </button>

        <hr />

        <h5>Uploaded Resume</h5>

        <p>No resume uploaded.</p>
      </div>
    </div>
  );
}

export default ResumeUpload;