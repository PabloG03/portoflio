import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const project = {
  title: 'MAGI',
  subtitle: 'Real-time LSE recognition',
  description: 'A real-time sign language recognition project combining a React interface with a Python-based AI model.',
  year: '2026',
  tech: ['React', 'Python', 'AI / ML'],
  href: 'https://github.com/PabloG03/MAGI-Real-Time-LSE-Recognition.git',
}

function ProjectArtwork() {
  return (
    <div className="project-artwork" aria-hidden="true">
      <div className="project-artwork-meta">
        <span>PGP — INTERACTIVE SYSTEMS</span>
        <span>LP / 001</span>
      </div>
      <div className="project-signal">
        <svg viewBox="0 0 600 260" role="presentation">
          <path pathLength="1" d="M0 130h80l22-54 36 107 42-153 42 204 40-129 30 55h40l28-90 36 130 40-158 34 88h50l28-58 24 58h42" />
          <path pathLength="1" className="signal-secondary" d="M0 190h115l26-28 25 40 34-66 37 88 34-34h70l27-40 29 60 41-74 31 54h80" />
        </svg>
        <div className="signal-index"><span>LIVE INPUT</span><strong>01—24</strong></div>
      </div>
      <div className="project-artwork-title">
        <span>REAL-TIME / SIGN LANGUAGE</span>
        <strong>MAGI</strong>
      </div>
      <div className="project-artwork-footer">
        <span>Recognition, made visible.</span>
        <span>2026</span>
      </div>
    </div>
  )
}

export default function Work() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="work" className="work-section" ref={ref}>
      <div className="work-heading">
        <div>
          <p className="section-eyebrow"><span>Side A / 01</span> Selected work</p>
          <h2>Built to<br /><em>connect.</em></h2>
        </div>
        <p className="work-intro">
          A closer look at a project built around communication,
          computer vision and real-time interaction.
        </p>
      </div>

      <motion.a
        className="featured-project"
        href={project.href}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <ProjectArtwork />
        <div className="featured-project-copy">
          <div className="project-number"><span>Featured release</span><span>{project.year} / 01</span></div>
          <div className="project-main-copy">
            <p className="project-type">AI / COMPUTER VISION</p>
            <h3>{project.title}</h3>
            <h4>{project.subtitle}</h4>
            <p className="project-description">{project.description}</p>
          </div>
          <div className="project-footer">
            <div className="project-tags">
              {project.tech.map(tag => <span key={tag}>{tag}</span>)}
            </div>
            <span className="project-open">View project <b aria-hidden="true">↗</b></span>
          </div>
        </div>
      </motion.a>

      <div className="work-footerline">
        <span>One project at a time, made with intention.</span>
        <span>END OF SIDE A <i>✳</i></span>
      </div>
    </section>
  )
}
