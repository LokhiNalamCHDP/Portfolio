function Education() {
  return (
    <section id="education" className="education-section">
      <div className="container">
        <h2 className="section-title">Education</h2>
      </div>
      
      <div className="education-container">
        <div className="education-image">
          <img 
            src="/images/Grad1.jpeg" 
            alt="Northeastern University"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.parentElement.innerHTML = '<div class="image-placeholder-edu"><p>Northeastern University</p></div>'
            }}
          />
        </div>
        
        <div className="education-content">
          <h3 className="education-title">Master of Science in Data Analytics Engineering</h3>
          <p className="education-meta">Northeastern University, Boston, MA — Sept 2023 - Apr 2025</p>
          
          <div className="education-details">
            <p>Focused on Product Analytics, Machine Learning, Artificial Intelligence, Risk & Compliance Analytics, Data Visualization, Big Data Technologies, and Data Management.</p>
            
            <p>Developed end-to-end analytical products that connected predictive modeling with intuitive visualization and real-time decision dashboards.</p>
            
            <p>Coursework emphasized translating complex data into actionable insights, designing scalable ML pipelines, and aligning analytical architecture with product and business strategy.</p>
            
            <p>Collaborated with cross-functional teams across healthcare, fintech, and education domains, combining data storytelling with measurable outcomes.</p>
            
            <p>Built a foundation for leading data-driven and visualization-first product development, where analytical precision meets clarity, design, and user impact.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
