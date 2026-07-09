import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const socials = [
  { label: 'Email', icon: '📧', href: 'mailto:anushyajs@email.com', color: '#FF6B6B' },
  { label: 'GitHub', icon: '🐙', href: 'https://github.com/anushyajs', color: '#fff' },
  { label: 'LinkedIn', icon: '💼', href: 'https://linkedin.com/in/anushyajs', color: '#0077B5' },
]

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section id="contact" className="py-24 px-6 circuit-bg" ref={ref}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 className="section-title">Let's Build Something Amazing Together</h2>
          <p className="section-sub">Open to collaborations, internships, research & hackathons</p>

          <p className="text-gray-400 leading-relaxed mb-10 text-sm">
            Feel free to connect with me for collaborations, internships, research opportunities, hackathons, and innovative engineering projects.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {socials.map((s, i) => (
              <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="glass px-6 py-4 flex items-center gap-3 cursor-pointer group"
                initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${s.color}44` }}
                style={{ textDecoration: 'none', borderColor: s.color + '44' }}>
                <motion.span className="text-2xl" animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}>
                  {s.icon}
                </motion.span>
                <span className="font-semibold text-white group-hover:text-[#00BFFF] transition-colors">{s.label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
