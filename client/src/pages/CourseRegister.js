import React, { useState } from "react";

function CourseRegister() {
  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [semester, setSemester] = useState("");
  const [grade, setGrade] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/course-register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            studentId,
            courseId,
            semester,
            grade
          })
        }
      );

      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Backend not reachable");
    }
  };

  return (
    <div>
      <h2>Course Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Course ID"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Grade (optional)"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />

        <button type="submit">Register Course</button>
      </form>
    </div>
  );
}

export default CourseRegister;