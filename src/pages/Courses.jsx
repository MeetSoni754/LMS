import { useEffect, useState } from "react";
import { useCourses } from "../hooks/useCourses";
import { Link } from "react-router-dom";

export default function Courses() {
  const { courses, fetchCourses } = useCourses();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  let filtered = (courses || []).filter((c) =>
    (c.title || "").toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);

  return (
    <div style={container}>
      <h2>Browse Courses</h2>

      <div style={controls}>
        <input
          placeholder="Search courses..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="low">Price Low</option>
          <option value="high">Price High</option>
        </select>
      </div>

      <div style={grid}>
        {filtered.map((c) => (
          <div key={c.id} style={card}>
            

            <div style={content}>
              <h3>{c.title}</h3>
              <p>{c.tag}</p>
              <h4>₹{c.price}</h4>

              <Link to={`/courses/${c.id}`}>
                <button style={btn}>View</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const container = {
  padding: "20px",
};

const controls = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "20px",
};

const card = {
  background: "#fff",
  borderRadius: "10px",
  overflow: "hidden",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const content = {
  padding: "10px",
};

const btn = {
  marginTop: "10px",
  width: "280px",
  padding: "8px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
};