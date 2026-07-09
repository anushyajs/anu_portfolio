import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const lines = [
  'Initializing Portfolio...',
  'Loading AI Modules...',
  'Loading Embedded Systems Projects...',
  'Welcome Anushya JS',
]

export default function Loader({ onDone }) {
  const [step, setStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100 }
        return p + 2
      })
    }, 50)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress < 25) setStep(0)
    else if (progress < 55) setStep(1)
    else if (progress < 80) setStep(2)
    else setStep(3)
    if (progress === 100) setTimeout(onDone, 600)
  }, [progress, onDone])

  return (
    <motion.div
      className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 circuit-bg"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated rings */}
      <div className="relative mb-10">
        <div className="w-24 h-24 rounded-full border-2 border-[#00BFFF] spin-slow absolute inset-0" />
        <div className="w-24 h-24 rounded-full border border-[#8A2BE2] opacity-50"
          style={{ animation: 'spin-slow 10s linear infinite reverse' }} />
        <div className="w-24 h-24 flex items-center justify-center">
          <span className="text-3xl">⚡</span>
        </div>
      </div>

      <div className="font-mono text-sm mb-8 text-center space-y-2 w-80">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: step >= i ? 1 : 0.2, x: 0 }}
            transition={{ duration: 0.4 }}
            className={step >= i ? (i === 3 ? 'text-[#00BFFF] font-bold text-lg' : 'text-green-400') : 'text-gray-600'}
          >
            {step > i ? '✓ ' : step === i ? '> ' : '  '}{line}
          </motion.div>
        ))}
      </div>

      <div className="w-80 h-1 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #00BFFF, #8A2BE2)', width: progress + '%' }}
          transition={{ duration: 0.1 }}
        />
      </div>
      <span className="font-mono text-xs text-gray-500 mt-2">{progress}%</span>

      {/* Circuit traces */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
        <motion.path d="M0,200 L200,200 L200,400 L400,400" stroke="#00BFFF" strokeWidth="1" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, repeat: Infinity }} />
        <motion.path d="M100%,100 L80%,100 L80%,300 L60%,300" stroke="#8A2BE2" strokeWidth="1" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} />
      </svg>
    </motion.div>
  )
}
