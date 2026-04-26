import { useCourses } from "../hooks/useCourses";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { courses, deleteCourse } = useCourses();

  return (
    <div style={container}>
      <h2>Admin Dashboard</h2>

      <Link to="/dashboard/new">
        <button style={addBtn}>+ Add Course</button>
      </Link>

      <table style={table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((c) => (
            <tr key={c.id}>
              <td>{c.title}</td>
              <td>₹{c.price}</td>
              <td>
                <Link to={`/dashboard/edit/${c.id}`}>
                  <button>Edit</button>
                </Link>

                <button onClick={() => deleteCourse(c.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const container = {
  padding: "20px",
};

const addBtn = {
  marginBottom: "15px",
  padding: "8px",
  background: "#22c55e",
  color: "#fff",
  border: "none",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};
