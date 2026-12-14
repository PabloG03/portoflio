import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const facts = [
  { n: '01', value: '1', label: 'Year of experience' },
  { n: '02', value: '2', label: 'Projects launched' },
  { n: '03', value: '+8', label: 'Core technologies' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="about-heading">
        <p className="section-eyebrow"><span>Side B / Notes</span> About the artist</p>
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Liner<br /><em>notes.</em>
        </motion.h2>
      </div>

      <div className="about-copy">
        <span className="about-quote-mark">“</span>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          I’m a junior developer based in the Canary Islands, Spain. I work across
          frontend, backend, and AI — bringing technical thinking and a love for
          visual detail together to make digital experiences feel considered.
        </motion.p>
        <span className="about-signature">Pablo García <i>—</i> developer / curious by default</span>
      </div>

      <div className="about-facts">
        {facts.map(({ n, value, label }, index) => (
          <motion.div
            key={n}
            className="about-fact"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <span className="about-fact-number">{n}</span>
            <strong>{value}</strong>
            <span>{label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
