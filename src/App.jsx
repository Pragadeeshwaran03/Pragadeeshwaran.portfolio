import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Profile from './components/Profile'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticlesBackground from './components/ParticlesBackground'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="fixed inset-0 bg-bg flex items-center justify-center z-50">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping"></div>
            <div className="absolute inset-2 rounded-full border-t-2 border-primary animate-spin"></div>
            <div className="absolute inset-4 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-primary text-lg font-bold">P</span>
            </div>
          </div>
          <p className="gradient-text text-xl font-bold tracking-widest">PRAGADEESHWARAN K</p>
          <p className="text-textSecondary text-sm mt-2 tracking-wider">Portfolio Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-bg">
      <ParticlesBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <section id="home"><Hero /></section>
          <section id="profile"><Profile /></section>
          <section id="about"><About /></section>
          <section id="skills"><Skills /></section>
          <section id="experience"><Experience /></section>
          <section id="projects"><Projects /></section>
          <section id="education"><Education /></section>
          <section id="certifications"><Certifications /></section>
          <section id="achievements"><Achievements /></section>
          <section id="services"><Services /></section>
          <section id="contact"><Contact /></section>
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </div>
  )
}

export default App
