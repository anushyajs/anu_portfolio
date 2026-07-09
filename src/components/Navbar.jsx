import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const links = ['About', 'Skills', 'Projects', 'Achievements', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scroll = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'py-5'}`}
      initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <span className="font-mono text-[#00BFFF] font-bold text-lg cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {'<AJS />'}
        </span>
        <div className="hidden md:flex gap-6">
          {links.map(l => (
            <button key={l} onClick={() => scroll(l)}
              className="text-sm text-gray-300 hover:text-[#00BFFF] transition-colors duration-200 font-medium">
              {l}
            </button>
          ))}
        </div>
        <button className="md:hidden text-[#00BFFF] text-xl" onClick={() => setOpen(!open)}>☰</button>
      </div>
      {open && (
        <motion.div className="md:hidden glass mt-2 mx-4 p-4 flex flex-col gap-3"
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          {links.map(l => (
            <button key={l} onClick={() => scroll(l)} className="text-left text-gray-300 hover:text-[#00BFFF] transition-colors py-1">
              {l}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}
