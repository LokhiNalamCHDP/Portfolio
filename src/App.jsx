import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Values from './components/Values'
import Contact from './components/Contact'
import Footer from './components/Footer'
import More from './pages/More'
import './App.css'

function Home({ scrolled }) {
  useEffect(() => {
    // Handle hash-based navigation
    const handleHashScroll = () => {
      const hash = window.location.hash
      if (hash) {
        const element = document.querySelector(hash)
        if (element) {
          setTimeout(() => {
            const offset = 80
            const elementPosition = element.offsetTop - offset
            window.scrollTo({
              top: elementPosition,
              behavior: 'smooth'
            })
          }, 100)
        }
      }
    }

    handleHashScroll()
    window.addEventListener('hashchange', handleHashScroll)
    return () => window.removeEventListener('hashchange', handleHashScroll)
  }, [])

  return (
    <div className="App">
      <Navbar scrolled={scrolled} />
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      {/* <Values /> */}
      <Contact />
      <Footer />
    </div>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home scrolled={scrolled} />} />
        <Route path="/more" element={<More />} />
      </Routes>
    </Router>
  )
}

export default App
