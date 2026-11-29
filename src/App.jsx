import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import ProfessionalSkills from './components/ProfessionalSkills'
import SelectedProjects from './components/SelectedProjects'
import Projects from './components/Projects'
import Footer from './components/Footer'
import './App.css';
import ScrollButtons from './components/ScrollButtons.jsx'

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <ProfessionalSkills />
      <SelectedProjects />
      <Projects />
      <Footer />
      <ScrollButtons />
    </div>
  )
}

export default App
