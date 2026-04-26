import { useParams, useNavigate } from "react-router-dom";
import { useCourses } from "../hooks/useCourses";
import { useState, useEffect } from "react";

export default function EditCourse() {
  const { id } = useParams();
  const { courses, updateCourse } = useCourses();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === id);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (course) {
      setTitle(course.title);
      setPrice(course.price);
    }
  }, [course]);

  const submit = (e) => {
    e.preventDefault();
    updateCourse(id, { title, price: Number(price) });
    navigate("/dashboard");
  };

  if (!course) return <p>Loading...</p>;

  return (
    <form onSubmit={submit}>
      <h2>Edit</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <br />

      <input value={price} onChange={(e) => setPrice(e.target.value)} />
      <br />

      <button>Update</button>
    </form>
  );
}