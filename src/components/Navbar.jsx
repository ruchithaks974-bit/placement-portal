import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Placement Portal
        </Link>

        <div className="ms-auto">
          <Link className="btn btn-light me-2" to="/student-login">
            Student
          </Link>

          <Link className="btn btn-warning me-2" to="/company-login">
            Company
          </Link>

          <Link className="btn btn-success" to="/admin-login">
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;