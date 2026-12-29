
function Education() {
  return (
    <section className="education" id="education">
      <div className="education-container">
        <p className="section-subtitle">Academic background</p>
        <h2>Education & Certifications</h2>

        <div className="education-grid">
          <div className="education-card">
            <span className="education-label">Education</span>
            <h3>Bachelor of Science in Computer Science</h3>
            <h4>American College of Technology</h4>
            <p className="education-date">2025 – 2028</p>
            <p className="education-description">
              Currently pursuing a Computer Science degree,
              building a strong foundation in programming,
              software development, databases, and computer science.
            </p>
            <div className="education-highlight">
              <strong>3.91 / 4.00</strong>
              <span>Current CGPA</span>
            </div>
          </div>

          <div className="education-card">
            <span className="education-label">Certification</span>
            <h3>Full-Stack Web Development</h3>
            <h4>Dr. Angela Yu — Udemy</h4>
            <p className="education-date">Completed October 2026</p>
            <p className="education-description">
              Completed full-stack web development training
              covering frontend development, backend development,
              databases, and building web applications.
            </p>
            <div className="education-highlight">
              <strong>Completed</strong>
              <span>Full-Stack Development Certificate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
