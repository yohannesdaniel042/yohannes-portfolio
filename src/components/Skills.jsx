
function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      title: 'Databases',
      skills: ['PostgreSQL', 'MySQL'],
    },
    {
      title: 'Programming Languages',
      skills: ['Java', 'C++'],
    },
  ]

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <p className="section-subtitle">What I work with</p>
        <h2>Technical Skills</h2>
        <p className="skills-description">
          Technologies and tools I use to build applications
          and solve programming problems.
        </p>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-card" key={category.title}>
              <h3>{category.title}</h3>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
