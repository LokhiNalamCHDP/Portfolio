function Hero() {
  // Check if hero image exists, otherwise show placeholder
  const heroImagePath = "/images/Lokhi_Photo.jpeg"
  
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm Lokhi Nalam.
          </h1>
          <p className="hero-subtitle">
          A data-driven product strategist who turns complex problems into clear, actionable solutions. I connect analytics, execution, and strategy to help teams build products that make sense, scale fast, and deliver real impact.
          </p>
          
          <div className="hero-logos">
            <img src="/images/Logo1.png" alt="Deloitte" className="company-logo" />
            <img src="/images/Logo2.png" alt="Northeastern" className="company-logo" />
            <img src="/images/Logo3.png" alt="Convergence Health" className="company-logo" />
          </div>
        </div>
        
        <div className="hero-image">
          <div className="image-placeholder">
            <img 
              src={heroImagePath} 
              alt="Your Name" 
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'block'
              }}
            />
            <p style={{ display: 'none' }}></p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
