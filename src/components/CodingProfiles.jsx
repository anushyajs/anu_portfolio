import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'

const profiles = [
  { platform: 'SkillRack', icon: '🔷', stats: [{ label: 'Problems Solved', value: 700, suffix: '+' }, { label: 'Certificates', value: 7, suffix: '+' }], color: '#00BFFF' },
  { platform: 'CodeChef', icon: '👨‍🍳', stats: [{ label: 'Problems Solved', value: 250, suffix: '+' }], color: '#8A2BE2' },
  { platform: 'LeetCode', icon: '🟡', stats: [{ label: 'Problems Solved', value: 150, suffix: '+' }], color: '#FFB700' },
]

function ProfileCard({ profile, i }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  return (
    <motion.div ref={ref}
      className="glass p-8 card-3d text-center"
      initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      style={{ borderColor: profile.color + '44' }}
    >
      <span className="text-5xl mb-4 block">{profile.icon}</span>
      <h3 className="font-bold text-white text-xl mb-5">{profile.platform}</h3>
      {profile.stats.map(s => (
        <div key={s.label} className="mb-3">
          <div className="text-3xl font-black" style={{ color: profile.color }}>
            {inView && <CountUp end={s.value} duration={2} suffix={s.suffix} />}
          </div>
          <p className="text-gray-400 text-sm">{s.label}</p>
        </div>
      ))}

      {/* Circle progress */}
      <div className="mt-4 flex justify-center">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="32" fill="none" stroke="#1a1a1a" strokeWidth="6" />
          <motion.circle cx="40" cy="40" r="32" fill="none" stroke={profile.color} strokeWidth="6"
            strokeLinecap="round" strokeDasharray="201"
            initial={{ strokeDashoffset: 201 }}
            animate={inView ? { strokeDashoffset: 40 } : {}}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ transform: 'rotate(-90deg)', transformOrigin: '40px 40px' }} />
          <text x="40" y="45" textAnchor="middle" fill={profile.color} fontSize="12" fontWeight="bold">
            {profile.platform.slice(0, 3)}
          </text>
        </svg>
      </div>
    </motion.div>
  )
}

export default function CodingProfiles() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  return (
    <section id="coding" className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="section-title">Coding Profiles</h2>
          <p className="section-sub">Consistent problem-solving across platforms</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {profiles.map((p, i) => <ProfileCard key={p.platform} profile={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}
