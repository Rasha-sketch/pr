import React, { useEffect, useState } from "react";

function MyCourses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/student-courses/2")
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  return (
    <div>
      <h2>My Courses</h2>
      <ul>
        {courses.map((c, i) => (
          <li key={i}>
            {c.course_name} - {c.semester} ({c.grade})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MyCourses;
