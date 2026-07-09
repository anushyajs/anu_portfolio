import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const projects = [
  {
    title: 'BeeHale',
    subtitle: 'Edge AI Based Hive Health Monitoring System',
    desc: 'An intelligent hive monitoring system that uses Edge AI and acoustic analysis to identify hive conditions such as queen presence, queen absence, healthy hive state, swarming behavior, and potential danger situations.',
    features: ['Real-time monitoring', 'Edge Machine Learning', 'Acoustic Analysis', 'Hive Health Detection', 'Swarm Prediction'],
    stack: ['TensorFlow Lite', 'Edge AI', 'Embedded Systems', 'IoT Sensors'],
    icon: '🐝',
    color: '#FFB700',
    glow: 'rgba(255,183,0,0.3)',
  },
  {
    title: 'Smart Biogas System',
    subtitle: 'Renewable Energy Generation Platform',
    desc: 'A sustainable energy solution that converts tea waste, kitchen waste, and organic waste into biogas and electricity generation through intelligent waste processing systems.',
    features: ['Renewable Energy', 'Waste Management', 'Biogas Production', 'Electricity Generation'],
    stack: ['IoT Sensors', 'Embedded Systems', 'Smart Monitoring', 'Data Analytics'],
    icon: '♻️',
    color: '#00FF88',
    glow: 'rgba(0,255,136,0.3)',
  },
  {
    title: 'Mentor-Mentee Allocation',
    subtitle: 'Intelligent Web Application',
    desc: 'A web application developed using Spring Boot that intelligently allocates mentees to mentors using weighted bipartite matching algorithms.',
    features: ['Role-Based Authentication', 'Smart Allocation', 'Report Generation', 'Secure Management'],
    stack: ['Spring Boot', 'Java', 'MySQL', 'React'],
    icon: '🔗',
    color: '#00BFFF',
    glow: 'rgba(0,191,255,0.3)',
  },
]

function ProjectCard({ project, i }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      className="glass card-3d cursor-pointer overflow-hidden relative"
      initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.15 }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ boxShadow: hovered ? `0 0 40px ${project.glow}` : 'none', transition: 'box-shadow 0.3s' }}
    >
      {/* Top accent */}
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${project.color}, #8A2BE2)` }} />

      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <motion.span className="text-4xl" animate={hovered ? { rotate: [0, 10, -10, 0] } : {}} transition={{ duration: 0.5 }}>
            {project.icon}
          </motion.span>
          <div>
            <h3 className="font-bold text-white text-xl">{project.title}</h3>
            <p className="text-xs mt-0.5" style={{ color: project.color }}>{project.subtitle}</p>
          </div>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.desc}</p>

        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Features</p>
          <div className="flex flex-wrap gap-1">
            {project.features.map(f => (
              <span key={f} className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/10">{f}</span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Tech Stack</p>
          <div className="flex flex-wrap gap-1">
            {project.stack.map(t => (
              <span key={t} className="text-xs px-2 py-0.5 rounded-full border text-[#00BFFF]" style={{ borderColor: project.color + '66', color: project.color }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  return (
    <section id="projects" className="py-24 px-6 circuit-bg" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">Building intelligent systems at the intersection of hardware & software</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => <ProjectCard key={p.title} project={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}
