import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role) => {
    login(role);

    // ✅ ROLE BASED REDIRECT
    if (role === "teacher" || role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/courses");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <button onClick={() => handleLogin("student")}>
        Student
      </button>

      <button onClick={() => handleLogin("teacher")}>
        Teacher
      </button>

      <button onClick={() => handleLogin("admin")}>
        Admin
      </button>
    </div>
  );
}