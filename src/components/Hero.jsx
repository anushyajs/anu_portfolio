import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

export default function Hero() {
  const [engineReady, setEngineReady] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => { await loadSlim(engine) }).then(() => setEngineReady(true))
  }, [])

  const particlesConfig = {
    particles: {
      number: { value: 60 },
      color: { value: ['#00BFFF', '#8A2BE2'] },
      links: { enable: true, color: '#00BFFF', opacity: 0.2, distance: 150 },
      move: { enable: true, speed: 1 },
      size: { value: { min: 1, max: 3 } },
      opacity: { value: { min: 0.2, max: 0.7 } },
    },
    background: { color: { value: 'transparent' } },
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden circuit-bg">
      {engineReady && <Particles id="tsparticles" options={particlesConfig} className="absolute inset-0" />}

      {/* Floating electronics */}
      {['⚡', '🔌', '📡', '🤖', '💡', '🔬'].map((icon, i) => (
        <motion.div key={i}
          className="absolute text-2xl opacity-20 pointer-events-none"
          style={{ left: `${10 + i * 15}%`, top: `${15 + (i % 3) * 25}%` }}
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
        >
          {icon}
        </motion.div>
      ))}

      <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="font-mono text-[#00BFFF] text-sm tracking-widest mb-4 block">{'// PORTFOLIO v2.0'}</span>

          <motion.h1
            className="font-sans font-black text-5xl md:text-7xl mb-4 shimmer-text"
            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
          >
            ANUSHYA JS
          </motion.h1>

          <div className="text-xl md:text-2xl font-semibold text-[#00BFFF] h-8 mb-6">
            <TypeAnimation
              sequence={[
                'Electrical & Electronics Engineer', 2000,
                'AI Enthusiast', 2000,
                'Embedded Systems Developer', 2000,
                'IoT Innovator', 2000,
                'Hackathon Finalist', 2000,
                'VLSI Learner', 2000,
                'Future Technology Leader', 2000,
              ]}
              repeat={Infinity}
              speed={50}
            />
          </div>

          <motion.p className="text-gray-400 max-w-xl mx-auto mb-8 leading-relaxed"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            Passionate Electrical and Electronics Engineering student building intelligent systems using AI, Embedded Systems, IoT, and Edge Computing to solve real-world challenges.
          </motion.p>

          <motion.div className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <button className="btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              🚀 Explore My Work
            </button>
            <a href="/resume.pdf" download className="btn-outline">📄 Download Resume</a>
            <button className="btn-outline" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              💬 Contact Me
            </button>
          </motion.div>
        </motion.div>

        {/* Floating avatar ring */}
        <motion.div className="mt-12 flex justify-center"
          animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>
          <div className="relative w-32 h-32">
            <div className="absolute inset-0 rounded-full border-2 border-[#00BFFF] spin-slow" />
            <div className="absolute inset-2 rounded-full border border-[#8A2BE2] opacity-60"
              style={{ animation: 'spin-slow 8s linear infinite reverse' }} />
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[#00BFFF22] to-[#8A2BE222] flex items-center justify-center text-4xl">
              👩‍💻
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
        <div className="w-6 h-10 border-2 border-[#00BFFF] rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-[#00BFFF] rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
