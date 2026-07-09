import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skillData = [
  {
    cat: 'Programming', icon: '💻', skills: [
      { name: 'Python', pct: 85 }, { name: 'C', pct: 80 }, { name: 'JavaScript', pct: 70 },
      { name: 'Java', pct: 65 }, { name: 'Verilog HDL', pct: 60 }, { name: 'SQL', pct: 70 },
    ]
  },
  {
    cat: 'Web Development', icon: '🌐', skills: [
      { name: 'HTML/CSS', pct: 85 }, { name: 'React', pct: 70 }, { name: 'Node.js', pct: 65 },
      { name: 'Express.js', pct: 60 }, { name: 'MongoDB', pct: 60 },
    ]
  },
  {
    cat: 'Hardware & Embedded', icon: '🔧', skills: [
      { name: 'ESP32', pct: 80 }, { name: 'Sensor Interfacing', pct: 75 }, { name: 'IoT Development', pct: 80 },
      { name: 'Microcontrollers', pct: 75 }, { name: 'Embedded Systems', pct: 78 },
    ]
  },
  {
    cat: 'Engineering Tools', icon: '⚙️', skills: [
      { name: 'Proteus', pct: 70 }, { name: 'Xilinx Vivado', pct: 65 }, { name: 'GitHub', pct: 80 },
      { name: 'Google Colab', pct: 85 }, { name: 'AWS Basics', pct: 55 },
    ]
  },
]

function SkillBar({ name, pct }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 })
  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-300">{name}</span>
        <span className="text-[#00BFFF]">{pct}%</span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #00BFFF, #8A2BE2)' }}
          initial={{ width: 0 }}
          animate={inView ? { width: pct + '%' } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  return (
    <section id="skills" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="section-title">Skills</h2>
          <p className="section-sub">Technical expertise across hardware & software domains</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillData.map((cat, i) => (
            <motion.div key={cat.cat}
              className="glass p-6 card-3d hover:glow-blue transition-all duration-300"
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}>
              <h3 className="text-[#00BFFF] font-bold text-lg mb-4">{cat.icon} {cat.cat}</h3>
              {cat.skills.map(s => <SkillBar key={s.name} {...s} />)}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
