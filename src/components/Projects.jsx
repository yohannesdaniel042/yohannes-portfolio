
function Projects() {
  const projects = [
    {
      title: 'Book Notes',
      category: 'Full-Stack Web Application',
      description:
        'A book collection application where users can add, manage, and organize their books with PostgreSQL database integration.',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'EJS'],
      github: 'https://github.com/yohannesdaniel042/book-note',
    },
    {
      title: 'Shop List',
      category: 'Full-Stack Web Application',
      description:
        'A shopping list application featuring user authentication, session management, and database operations.',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'EJS'],
      github: 'https://github.com/yohannesdaniel042',
    },
    {
      title: 'Products REST API',
      category: 'Backend Development',
      description:
        'A RESTful API for managing products with database integration and request validation.',
      technologies: ['Node.js', 'Express', 'PostgreSQL'],
      github: 'https://github.com/yohannesdaniel042/REST-API-PRODUCT',
    },
    {
      title: 'Authentication API',
      category: 'Backend Development',
      description:
        'An authentication system featuring user registration, login, password hashing, and protected routes.',
      technologies: ['Node.js', 'Express', 'JWT', 'PostgreSQL'],
      github: 'https://github.com/yohannesdaniel042/codveda-authentication-api',
    },
    {
      title: 'Database Integration',
      category: 'Backend Development',
      description:
        'A backend project integrating Prisma ORM with PostgreSQL for database operations.',
      technologies: ['Node.js', 'Express', 'Prisma', 'PostgreSQL'],
      github: 'https://github.com/yohannesdaniel042/codveda-database-integration',
    },
    {
      title: 'Advanced Full-Stack',
      category: 'Full-Stack Development',
      description:
        'An advanced full-stack internship project combining backend development and database integration.',
      technologies: ['Node.js', 'Express', 'PostgreSQL'],
      github: 'https://github.com/yohannesdaniel042/codveda-advanced-fullstack',
    },
    {
      title: 'WebSocket Application',
      category: 'Real-Time Development',
      description:
        'A real-time communication project built using WebSocket technology and Socket.IO.',
      technologies: ['Node.js', 'Express', 'Socket.IO'],
      github: 'https://github.com/yohannesdaniel042/codveda-advanced-websockets',
    },
  ]

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <p className="section-subtitle">My recent work</p>
        <h2>Featured Projects</h2>

        <p className="projects-description">
          A selection of projects I've built while learning,
          experimenting, and developing my software engineering skills.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <p className="project-category">{project.category}</p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View on GitHub ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
