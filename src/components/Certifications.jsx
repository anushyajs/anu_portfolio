import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const certs = [
  { title: 'NPTEL Design Thinking', issuer: 'NPTEL', badge: '🥇', note: 'Elite', color: '#FFD700' },
  { title: 'IBM Data Science', issuer: 'IBM', badge: '🔷', note: 'Certified', color: '#0062FF' },
  { title: 'Python Programming', issuer: 'Online', badge: '🐍', note: 'Certified', color: '#00BFFF' },
  { title: 'VLSI Design Fundamentals', issuer: 'Online', badge: '⚡', note: 'Certified', color: '#8A2BE2' },
  { title: 'AI & Machine Learning', issuer: 'Online', badge: '🤖', note: 'Certified', color: '#00FF88' },
]

function CertCard({ cert, i }) {
  const [flipped, setFlipped] = useState(false)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div ref={ref}
      className="cursor-pointer h-40"
      style={{ perspective: '1000px' }}
      initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: i * 0.08 }}
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d', transition: 'transform 0.6s' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
      >
        {/* Front */}
        <div className="glass p-5 absolute inset-0 flex flex-col items-center justify-center"
          style={{ backfaceVisibility: 'hidden', borderColor: cert.color + '44' }}>
          <span className="text-3xl mb-2">{cert.badge}</span>
          <h3 className="font-bold text-white text-sm text-center">{cert.title}</h3>
          <p className="text-xs mt-1" style={{ color: cert.color }}>{cert.note}</p>
          <p className="text-xs text-gray-500 mt-1">Click to flip ↻</p>
        </div>
        {/* Back */}
        <div className="glass p-5 absolute inset-0 flex flex-col items-center justify-center"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background: `${cert.color}11`, borderColor: cert.color + '66' }}>
          <span className="text-2xl mb-2">📜</span>
          <h3 className="font-bold text-white text-sm text-center">{cert.title}</h3>
          <p className="text-xs mt-1 text-gray-400">Issuer: {cert.issuer}</p>
          <span className="mt-2 px-3 py-1 rounded-full text-xs font-bold" style={{ background: cert.color + '33', color: cert.color }}>
            ✓ {cert.note}
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  return (
    <section id="certifications" className="py-24 px-6 circuit-bg" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="section-title">Certifications</h2>
          <p className="section-sub">Click cards to flip and reveal details</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {certs.map((c, i) => <CertCard key={c.title} cert={c} i={i} />)}
        </div>
      </div>
    </section>
  )
}
