import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { triggerWipe } from '../components/PageWipe'
import ThreadsBackground from '../components/ThreadsBackground'
import portrait from '../assets/covers/second.jpeg'
import motionStudiesCover from '../assets/covers/motion-studies.jpg'
import digitalThingsCover from '../assets/covers/digital-things.jpg'

const sleeves = [
  { image: portrait, title: 'Pablo García', catalog: 'SIDE A / 01', volume: 'VOL. 01', track: '01  Artist profile', recordTone: '#B8A7FF', recordShade: '#52446F', className: 'sleeve-one' },
  { image: motionStudiesCover, title: 'Motion studies', catalog: 'SIDE A / 02', volume: 'VOL. 02', track: '01  Motion studies', recordTone: '#9BD9D2', recordShade: '#315B5F', className: 'sleeve-two' },
  { image: digitalThingsCover, title: 'Digital Things', catalog: 'SIDE B / 01', volume: 'VOL. 03', track: '01  Hero', recordTone: '#F2A7B8', recordShade: '#79414A', className: 'sleeve-three' },
]

const sleevePositions = {
  front: { x: 20, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 6 },
  near: { x: -64, y: 12, scale: 0.97, rotate: -6, opacity: 0.58, zIndex: 4 },
  far: { x: -88, y: 22, scale: 0.94, rotate: -10, opacity: 0.3, zIndex: 2 },
}

function MagneticLink({ href, onClick, className, children }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18 })
  const springY = useSpring(y, { stiffness: 220, damping: 18 })

  const moveTowardPointer = event => {
    if (event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) * 0.16
    const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) * 0.2
    x.set(Math.max(-8, Math.min(8, offsetX)))
    y.set(Math.max(-6, Math.min(6, offsetY)))
  }

  const resetPosition = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      href={href}
      onClick={onClick}
      onPointerMove={moveTowardPointer}
      onPointerLeave={resetPosition}
      className={className}
      style={{ x: springX, y: springY }}
    >
      {children}
    </motion.a>
  )
}

function AlbumSleeve({ album, index, activeIndex, recordOut }) {
  const offset = (index - activeIndex + sleeves.length) % sleeves.length
  const position = offset === 0 ? 'front' : offset === 1 ? 'near' : 'far'

  return (
    <motion.div
      className={`album-unit ${album.className}`}
      data-position={position}
      style={{ '--record-tone': album.recordTone, '--record-shade': album.recordShade }}
      animate={sleevePositions[position]}
      transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="album-record"
        aria-hidden="true"
        animate={{ x: position === 'front' && recordOut ? 0 : '52%' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="album-record-label"><i /></span>
      </motion.div>
      <div className="wall-sleeve">
        <img src={album.image} alt={album.title} />
        <div className="wall-sleeve-index">
          <span>PGP / ARCHIVE</span>
          <span>{album.volume}</span>
        </div>
        <div className="wall-sleeve-caption">
          <strong>{album.title} LP</strong>
          <span>{album.catalog}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(2)
  const [recordOut, setRecordOut] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const shouldReduceMotion = useReducedMotion()
  const titleInitial = shouldReduceMotion ? false : { opacity: 0, y: 22, filter: 'blur(7px)' }
  const titleVisible = { opacity: 1, y: 0, filter: 'blur(0px)' }

  useEffect(() => {
    if (!isPlaying) return undefined

    const timeouts = new Set()
    const schedule = (callback, delay) => {
      const timeout = setTimeout(() => {
        timeouts.delete(timeout)
        callback()
      }, delay)
      timeouts.add(timeout)
    }
    const cycle = () => {
      setRecordOut(false)
      schedule(() => setRecordOut(true), 700)
      schedule(() => setRecordOut(false), 5200)
      schedule(() => setActiveIndex(index => (index + 1) % sleeves.length), 6000)
      schedule(cycle, 6800)
    }

    cycle()
    return () => timeouts.forEach(clearTimeout)
  }, [isPlaying])

  const handleNav = (event, href) => {
    event.preventDefault()
    const target = document.querySelector(href)
    if (target) triggerWipe(() => target.scrollIntoView({ behavior: 'smooth' }))
  }

  return (
    <section id="hero" className="hero-portfolio">
      <ThreadsBackground />
      <div className="hero-index">
        <span>Independent developer</span>
        <span>Canary Islands, ES <i>↘</i></span>
      </div>

      <div className="hero-layout">
        <div className="hero-heading">
          <div>
            <p className="hero-kicker">A portfolio in two sides <span>— Side A</span></p>
            <h1>
              <motion.span
                initial={titleInitial}
                animate={titleVisible}
                transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                Digital
              </motion.span>
              <motion.span
                initial={titleInitial}
                animate={titleVisible}
                transition={{ duration: 0.72, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                things,
              </motion.span>
              <motion.em
                initial={titleInitial}
                animate={titleVisible}
                transition={{ duration: 0.72, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                in rhythm.
              </motion.em>
            </h1>
          </div>
          <div className="hero-intro">
            <p>
              I’m Pablo, a developer from the Canary Islands making thoughtful
              digital experiences — from interface details to the systems behind them.
            </p>
            <div className="hero-actions">
              <MagneticLink href="#work" onClick={event => handleNav(event, '#work')} className="button-primary">
                Explore selected work <span aria-hidden="true">↗</span>
              </MagneticLink>
              <MagneticLink href="#about" onClick={event => handleNav(event, '#about')} className="text-link">
                A little about me
              </MagneticLink>
            </div>
          </div>
        </div>

        <div className="hero-album-wall" role="group" aria-label="Album-cover carousel">
          {sleeves.map((album, index) => (
            <AlbumSleeve
              key={album.className}
              album={album}
              index={index}
              activeIndex={activeIndex}
              recordOut={recordOut}
            />
          ))}
          <div className="wall-colophon">
            <span>PGP / Record collection</span>
            <span>2026 — Side A</span>
          </div>
          <div className="wall-tracklist">
            <span>Tracklist</span>
            <div>
              <strong>{sleeves[activeIndex].track}</strong>
              <button
                type="button"
                onClick={() => setIsPlaying(playing => !playing)}
                aria-label={isPlaying ? 'Pause album carousel' : 'Play album carousel'}
              >
                {isPlaying ? 'Ⅱ' : '▶'}
              </button>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
