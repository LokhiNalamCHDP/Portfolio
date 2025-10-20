import { useState, useEffect, useRef } from 'react'

function Stats() {
  const [hasAnimated, setHasAnimated] = useState(false)
  const sectionRef = useRef(null)

  const stats = [
    {
      number: '12+',
      label: 'BRANDS LAUNCHED',
      description: "From idea to visual identity, we've helped shape and launch over a dozen new brands."
    },
    {
      number: '40+',
      label: 'PROJECTS DELIVERED',
      description: 'Across web, product, and branding — each one built with care and precision.'
    },
    {
      number: '95%',
      label: 'REPEAT CLIENTS',
      description: 'Most of our collaborations turn into long-term partnerships.'
    },
    {
      number: '100%',
      label: 'INDEPENDENT STUDIO',
      description: 'Creative freedom. Client attention. No middle layers.'
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [hasAnimated])

  return (
    <section id="stats" className="stats-section" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">By The Numbers</h2>
        <p className="section-subtitle">
          A few things we're proud of — and always building.
        </p>
        
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className={`stat-card ${hasAnimated ? 'animated' : ''}`}>
              <h3 className="stat-number">{stat.number}</h3>
              <p className="stat-label">{stat.label}</p>
              <p className="stat-description">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
