import React from "react";
import "../styles/Program.css"; // <-- create this file

function Program() {
  return (
    <div className="program-container">

      {/* Hero Section */}
      <section className="program-hero">
        <h1>Academic Programs</h1>
        <p>Explore the variety of programs we offer to help shape your future.</p>
      </section>

      {/* Programs Grid */}
      <section className="program-grid">

        <div className="program-card">
          <span className="program-icon">🎓</span>
          <h3>Computer Science</h3>
          <p>
            Learn programming, algorithms, AI, and develop modern software solutions.
          </p>
        </div>

        <div className="program-card">
          <span className="program-icon">💻</span>
          <h3>Information Technology</h3>
          <p>
            Study networking, cybersecurity, database systems, and IT management.
          </p>
        </div>

        <div className="program-card">
          <span className="program-icon">📈</span>
          <h3>Business Administration</h3>
          <p>
            Build leadership skills in finance, marketing, strategy, and HR.
          </p>
        </div>

        <div className="program-card">
          <span className="program-icon">⚙️</span>
          <h3>Engineering</h3>
          <p>
            Explore mechanical, electrical, and civil engineering fundamentals.
          </p>
        </div>

      </section>
    </div>
  );
}

export default Program;
