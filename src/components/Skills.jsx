function Skills() {
  const skillsLeft = [
    "Product Strategy & Roadmapping",
    "Data Visualization & Analytics (Power BI, Tableau, SQL)",
    "User Research & Experience Design",
    "AI Automation & Machine Learning",
    "NLP & Recommendation Systems"
  ]

  const skillsRight = [
    "Process Optimization & Workflow Design",
    "Agile Execution & Continuous Improvement",
    "Compliance & Risk Awareness (HIPAA, AML, Data Governance)",
    "Cross-Functional Collaboration & Communication"
  ]

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        
        <div className="skills-grid">
          <div className="skills-column">
            {skillsLeft.map((skill, index) => (
              <div key={index} className="skill-item">
                <span className="skill-bullet">●</span>
                <span className="skill-text">{skill}</span>
              </div>
            ))}
          </div>
          
          <div className="skills-column">
            {skillsRight.map((skill, index) => (
              <div key={index} className="skill-item">
                <span className="skill-bullet">●</span>
                <span className="skill-text">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
