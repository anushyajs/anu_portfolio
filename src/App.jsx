import { useState, useEffect, useRef } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import CodingProfiles from './components/CodingProfiles'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [scrollWidth, setScrollWidth] = useState(0)
  const mouseRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      setScrollWidth(pct)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      if (mouseRef.current) {
        mouseRef.current.style.left = e.clientX + 'px'
        mouseRef.current.style.top = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  if (loading) return <Loader onDone={() => setLoading(false)} />

  return (
    <>
      <div id="scroll-bar" style={{ width: scrollWidth + '%' }} />
      <div id="mouse-glow" ref={mouseRef} />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Certifications />
      <CodingProfiles />
      <Contact />
      <Footer />
    </>
  )
}
