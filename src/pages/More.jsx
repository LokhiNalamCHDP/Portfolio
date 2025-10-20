import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function More() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="more-page">
      <nav className="navbar scrolled">
        <div className="nav-container">
          <ul className="nav-menu">
            <li><Link to="/">← BACK TO HOME</Link></li>
          </ul>
        </div>
      </nav>

      <div className="more-container">
        <h1>More About Me</h1>
        
        <section className="more-section">
          <h2>Publications & Articles</h2>
          <p>
            I supported a published academic study examining how AI influences jobseeker participation in digital labor markets, analyzing behavioral data. I helped design and scale AI-driven job-matching workflows that delivered personalized recommendations to more than 100,000 users. My work translated research findings into actionable insights that informed platform design, user engagement strategies, and data-driven product decisions.
          </p>
          <p style={{ marginTop: '1rem' }}>
            <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5437196" target="_blank" rel="noopener noreferrer" style={{ color: '#b19cd9', textDecoration: 'none', fontWeight: '500' }}>
              AI-Enabled Job Markets & Market Participation →
            </a>
          </p>
        </section>

        <section className="more-section">
          <h2>Certifications</h2>
          <ul>
            <li>Microsoft Azure Fundamentals Certified</li>
            <li>Walkme Digital Adoption</li>
            <li>Coursera SQL</li>
            <li>Coursera Angular</li>
          </ul>
        </section>

        <section className="more-section">
          <h2>Speaking Engagements</h2>
          <p>
            From hosting cultural shows to speaking at data meetups, I thrive at the intersection of storytelling and systems. I bring energy, clarity, and the occasional improv to every stage. I've spoken at Deloitte, Northeastern University, GITAM University, and various social and community events.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
            <img 
              src="/images/Speaking1.jpeg" 
              alt="Speaking Engagement 1" 
              style={{ width: '100%', borderRadius: '8px', objectFit: 'cover', height: '250px' }}
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.parentElement.innerHTML += '<div style="background-color: #f0f0f0; borderRadius: "8px"; display: flex; alignItems: center; justifyContent: center; height: "250px"; color: #999;">Speaking1.jpg</div>'
              }}
            />
            <img 
              src="/images/Speaking2.jpeg" 
              alt="Speaking Engagement 2" 
              style={{ width: '100%', borderRadius: '8px', objectFit: 'cover', height: '250px' }}
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.parentElement.innerHTML += '<div style="background-color: #f0f0f0; borderRadius: "8px"; display: flex; alignItems: center; justifyContent: center; height: "250px"; color: #999;">Speaking2.jpg</div>'
              }}
            />
          </div>
        </section>

        <section className="more-section">
          <h2>Interests & Hobbies</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
            <div>
              <img 
                src="/images/Hobby1.jpeg" 
                alt="Hobby - Watercolor Painting" 
                style={{ width: '100%', borderRadius: '8px', objectFit: 'cover', height: '300px' }}
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.parentElement.innerHTML += '<div style="background-color: #f0f0f0; borderRadius: 8px; display: flex; alignItems: center; justifyContent: center; height: 300px; color: #999;">Hobby1.jpeg</div>'
                }}
              />
            </div>
            <div>
              <p>
                Beyond my professional work, I'm passionate about continuous learning and exploring emerging technologies. I enjoy contributing to open-source projects, building websites, and staying in sync with industry trends. When I'm not working with data or code, you'll find me watercolor painting. Colors are my playground, and I like to think I have a pretty good eye for them.
              </p>
            </div>
          </div>
        </section>

        <section className="more-section" id="get-in-touch">
          <h2>Get In Touch</h2>
          <p>
            Interested in collaborating or just want to chat? Feel free to reach out through the contact form.
          </p>
          <a href="/#contact" className="cta-button" onClick={(e) => {
            e.preventDefault()
            window.location.href = '/#contact'
          }}>Contact Me</a>
        </section>
      </div>
    </div>
  )
}

export default More
