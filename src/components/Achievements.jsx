import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const achievements = [
  { icon: '🏆', title: 'AMD Slingshot 2026', subtitle: 'National Finalist', desc: 'Selected among top teams from over 40,000 participants across India.', color: '#FFD700' },
  { icon: '🥉', title: 'Silicon Labs Edge Intelligence Challenge', subtitle: '2nd Runner-Up', desc: 'Developing innovative Edge AI solutions.', color: '#C0C0C0' },
  { icon: '🎖️', title: 'TNWISE 2026 Women Hackathon', subtitle: 'Special Prize — 4th Place', desc: 'Special Prize Winner.', color: '#8A2BE2' },
  { icon: '🏅', title: 'TNWISE 2025 Women Hackathon', subtitle: 'Finalist', desc: 'Selected as a hackathon finalist.', color: '#00BFFF' },
  { icon: '🥈', title: 'AI Datathon', subtitle: 'Runner-Up', desc: 'Recognized for AI-driven solutions.', color: '#00FF88' },
]

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  return (
    <section id="achievements" className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="section-title">Achievements</h2>
          <p className="section-sub">Recognition across national competitions & hackathons</p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00BFFF] via-[#8A2BE2] to-transparent" />

          {achievements.map((a, i) => (
            <motion.div key={a.title}
              className={`relative flex items-start gap-4 mb-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs z-10"
                style={{ borderColor: a.color, background: '#000', boxShadow: `0 0 12px ${a.color}` }}>
                •
              </div>

              <div className={`glass p-5 card-3d ml-12 md:ml-0 ${i % 2 === 0 ? 'md:mr-[52%]' : 'md:ml-[52%]'} flex-1`}
                style={{ borderColor: a.color + '44' }}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{a.icon}</span>
                  <h3 className="font-bold text-white text-sm">{a.title}</h3>
                </div>
                <p className="text-xs font-semibold mb-1" style={{ color: a.color }}>{a.subtitle}</p>
                <p className="text-gray-400 text-xs">{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
