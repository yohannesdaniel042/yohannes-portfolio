
function Experiences() {
  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <p className="section-subtitle">My journey</p>
        <h2>Experience</h2>

        <div className="experience-card">
          <div className="experience-header">
            <div>
              <h3>Full-Stack Development Intern</h3>
              <h4>Codveda Technologies</h4>
            </div>

            <span className="experience-type">Remote</span>
          </div>

          <p className="experience-date">
            November 2026 – December 2026
          </p>

          <p className="experience-description">
            Completed a remote Full-Stack Development internship
            focused on building practical web development solutions
            and strengthening backend development skills.
          </p>

          <ul className="experience-list">
            <li>Completed six projects across Basic, Intermediate, and Advanced levels.</li>
            <li>Developed REST APIs and authentication systems.</li>
            <li>Worked with PostgreSQL and Prisma for database integration.</li>
            <li>Built backend applications using Node.js and Express.</li>
            <li>Explored real-time communication using Socket.IO.</li>
          </ul>

          <div className="experience-tags">
            <span>Node.js</span>
            <span>Express.js</span>
            <span>PostgreSQL</span>
            <span>Prisma</span>
            <span>REST APIs</span>
            <span>Socket.IO</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experiences
