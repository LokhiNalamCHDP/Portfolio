import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar({ scrolled }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (e, id) => {
    e.preventDefault()
    const element = document.querySelector(id)
    if (element) {
      const offset = 80
      const elementPosition = element.offsetTop - offset
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
      setMobileMenuOpen(false)
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <ul className="nav-menu">
          <li><a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="nav-button">HOME</a></li>
          <li><a href="#experience" onClick={(e) => scrollToSection(e, '#experience')}>EXPERIENCE</a></li>
          <li><a href="#projects" onClick={(e) => scrollToSection(e, '#projects')}>PROJECTS</a></li>
          <li><a href="#skills" onClick={(e) => scrollToSection(e, '#skills')}>SKILLS</a></li>
          <li><Link to="/more" className="nav-button">MORE</Link></li>
          <li><a href="#contact" onClick={(e) => scrollToSection(e, '#contact')}>CONTACT</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
