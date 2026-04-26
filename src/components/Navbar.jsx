import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={nav}>
      <div style={logo}>🎓 EduPlatform</div>

      <div style={links}>
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>

        {user && (user.role === "teacher" || user.role === "admin") && (
          <Link to="/dashboard">Dashboard</Link>
        )}

        {!user && <Link to="/login">Login</Link>}

        {user && (
          <>
            <span style={userText}>👤 {user.role}</span>
            <button style={logoutBtn} onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 30px",
  background: "#0f172a",
  color: "#fff",
};

const logo = {
  fontSize: "20px",
  fontWeight: "bold",
};

const links = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
};

const userText = {
  color: "#ccc",
};

const logoutBtn = {
  background: "#ef4444",
  border: "none",
  padding: "6px 10px",
  color: "#fff",
  borderRadius: "5px",
};