const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT|| 5000;

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "uni"   // ⚠️ MUST match phpMyAdmin
});

db.connect(err => {
  if (err) {
    console.error("❌ MySQL connection failed:", err);
    return;
  }
  console.log("✅ MySQL connected");
});

// Test routes
app.get("/", (req, res) => {
  res.send("Server running");
});

app.get("/db-test", (req, res) => {
  db.query("SELECT 1", (err) => {
    if (err) return res.status(500).json({ message: "DB FAILED" });
    res.json({ message: "DB CONNECTED" });
  });
});

//courses
app.get("/api/student-courses/:studentId", (req, res) => {
  const { studentId } = req.params;

  const sql = `
    SELECT c.course_name, sc.semester, sc.grade
    FROM student_courses sc
    JOIN courses c ON sc.course_id = c.id
    WHERE sc.student_id = ?
  `;

  db.query(sql, [studentId], (err, results) => {
    if (err) return res.status(500).json({ message: "Error" });
    res.json(results);
  });
});

//contact message

app.post("/api/contact", (req, res) => {
  console.log("CONTACT BODY:", req.body);

  const { name, email, message } = req.body;

  const sql =
    "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({ message: "Server error" });
    }

    console.log("INSERT OK, ID:", result.insertId);
    return res.status(200).json({ message: "Message sent successfully" });
  });
});

//login

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  console.log("LOGIN BODY:", req.body);

  const sql = "SELECT * FROM students WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      console.error("LOGIN ERROR:", err);
      return res.status(500).json({ message: "Server error" });
    }

    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      message: "Login successful",
      student: {
        id: results[0].id,
        name: results[0].name,
        email: results[0].email
      }
    });
  });
});




// Course register API
app.post("/api/course-register", (req, res) => {
  const { studentId, courseId, semester, grade } = req.body;

  if (!studentId || !courseId || !semester) {
    return res.status(400).json({
      message: "Missing required fields"
    });
  }

  const sql = `
    INSERT INTO student_courses (student_id, course_id, semester, grade)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [studentId, courseId, semester, grade || null], (err) => {
    if (err) {
      // Duplicate registration
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "You are already registered for this course"
        });
      }

      console.error(err);
      return res.status(500).json({
        message: "Registration failed"
      });
    }

    res.json({ message: "Course registered successfully" });
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
