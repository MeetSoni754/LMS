import { useState } from "react";
import { useCourses } from "../hooks/useCourses";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function AddCourse() {
  const { addCourse } = useCourses();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [tag, setTag] = useState("");
  const [level, setLevel] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addCourse({
      title,
      price: Number(price),
      tag,
      level,
      createdBy: user?.email
    });

    navigate("/dashboard");
  };

  return (
    <div>
      <h2>Add Course</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <br />

        <input
          placeholder="Tag"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        />
        <br />

        <input
          placeholder="Level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        />
        <br />

        <button type="submit">Add</button>
      </form>
    </div>
  );
}