import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Courses from "./pages/Courses";
import Dashboard from "./pages/Dashboard";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";
import CourseDetail from "./pages/CourseDetail";
import { useAuth } from "./hooks/useAuth";
import Navbar from "./components/Navbar"; 

function App() {
  const { user } = useAuth();

  const isTeacherOrAdmin =
    user && (user.role === "teacher" || user.role === "admin");

  return (
    <>
      {}
      <Navbar />

      {}
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />

          <Route
            path="/dashboard"
            element={
              isTeacherOrAdmin ? (
                <Dashboard />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/dashboard/new"
            element={
              isTeacherOrAdmin ? (
                <AddCourse />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/dashboard/edit/:id"
            element={
              isTeacherOrAdmin ? (
                <EditCourse />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
      </div>
    </>
  );
}

export default App;