function Services() {
  const services = [
    {
      title: 'Brand Identity',
      description: 'Logo design, color systems, typography, and visual guidelines that define your brand.'
    },
    {
      title: 'Web Design',
      description: 'Clean, responsive websites that look great and work seamlessly across all devices.'
    },
    {
      title: 'UI/UX Design',
      description: 'User-centered interfaces that prioritize clarity, usability, and aesthetic appeal.'
    },
    {
      title: 'Creative Direction',
      description: 'Strategic visual direction for campaigns, products, and brand experiences.'
    }
  ]

  return (
    <section id="services" className="services-section">
      <div className="container">
        <p className="section-label">● WHAT I DO</p>
        <h2 className="section-title">
          Design That Balances<br />
          Clarity And Personality
        </h2>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
