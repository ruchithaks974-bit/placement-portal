import axios from "axios";
import { useEffect, useState } from "react";

function PlacementDashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000")
      .then((res) => {
        console.log(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  useEffect(() => {
    fetch("http://localhost:5000/api/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
      });
  }, []);

  return (
    <div>
      <h2>Placement Dashboard</h2>

      {students.map((student, index) => (
        <div key={index}>
          <h3>{student.name}</h3>
          <p>{student.email}</p>
          <p>{student.branch}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default PlacementDashboard;