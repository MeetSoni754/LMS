import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Course Platform</h1>

      <Link to="/courses">Browse Courses</Link>
      <br />
      <Link to="/login">Login</Link>
    </div>
  );
}