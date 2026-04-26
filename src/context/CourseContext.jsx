import { createContext, useState } from "react";
import { BASE_URL } from "../services/firebase";

export const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    try {
      const res = await fetch(BASE_URL + "courses.json");
      const data = await res.json();

      console.log("Firebase Data:", data); 

     
      if (!data) {
        setCourses([]);
        return;
      }

      const arr = [];

      for (let key in data) {
        arr.push({
          id: key,
          ...data[key],
        });
      }

      setCourses(arr);
    } catch (err) {
      console.error("Fetch Error:", err);
      setCourses([]);
    }
  };

  const addCourse = async (course) => {
    try {
      await fetch(BASE_URL + "courses.json", {
        method: "POST",
        body: JSON.stringify(course),
      });
      fetchCourses();
    } catch (err) {
      console.error("Add Error:", err);
    }
  };

  const deleteCourse = async (id) => {
    try {
      await fetch(BASE_URL + `courses/${id}.json`, {
        method: "DELETE",
      });
      fetchCourses();
    } catch (err) {
      console.error("Delete Error:", err);
    }
  };

  const updateCourse = async (id, updatedData) => {
    try {
      await fetch(BASE_URL + `courses/${id}.json`, {
        method: "PATCH",
        body: JSON.stringify(updatedData),
      });
      fetchCourses();
    } catch (err) {
      console.error("Update Error:", err);
    }
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        fetchCourses,
        addCourse,
        deleteCourse,
        updateCourse,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};