import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const interests = ['Artificial Intelligence', 'Embedded Systems', 'Internet of Things', 'VLSI Design', 'Edge Computing', 'Renewable Energy', 'FPGA Development', 'Smart Automation']

function Reveal({ children, delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}>
      {children}
    </motion.div>
  )
}

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section id="about" className="py-24 px-6 circuit-bg">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <h2 className="section-title">Who Am I?</h2>
          <p className="section-sub">Engineer. Innovator. Problem Solver.</p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8">
          <Reveal delay={0.1}>
            <div className="glass p-8 h-full card-3d">
              <h3 className="text-[#00BFFF] font-bold text-xl mb-4">About Me</h3>
              <p className="text-gray-300 leading-relaxed text-sm">
                I am Anushya JS, an Electrical and Electronics Engineering student at <span className="text-[#00BFFF]">Sri Eshwar College of Engineering</span> with a strong passion for Artificial Intelligence, Embedded Systems, IoT, and VLSI Design.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm mt-3">
                I enjoy developing innovative solutions that bridge software intelligence with hardware systems. My interests include Edge AI, Smart Monitoring Systems, Renewable Energy Technologies, FPGA Design, and Intelligent Automation.
              </p>
              <p className="text-gray-300 leading-relaxed text-sm mt-3">
                My goal is to contribute to impactful technologies that create <span className="text-[#8A2BE2]">sustainable and intelligent solutions</span> for society.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass p-8 h-full card-3d">
              <h3 className="text-[#00BFFF] font-bold text-xl mb-6">Education</h3>
              <div className="relative">
                <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-[#00BFFF] to-[#8A2BE2]" />
                <div className="pl-8 pb-6 relative">
                  <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-[#00BFFF] flex items-center justify-center text-xs">🎓</div>
                  <h4 className="font-bold text-white">Sri Eshwar College of Engineering</h4>
                  <p className="text-[#00BFFF] text-sm">Bachelor of Engineering</p>
                  <p className="text-gray-400 text-sm">Electrical and Electronics Engineering</p>
                  <p className="text-[#8A2BE2] text-xs mt-1">Anna University</p>
                </div>
              </div>

              <h3 className="text-[#00BFFF] font-bold text-xl mt-4 mb-4">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {interests.map(i => (
                  <span key={i} className="text-xs px-3 py-1 rounded-full border border-[#00BFFF33] text-[#00BFFF] bg-[#00BFFF11] hover:bg-[#00BFFF22] transition-colors cursor-default">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
