import { useEffect, useRef } from 'react'

const colors = [
  [184, 167, 255],
  [155, 217, 210],
  [242, 167, 184],
]

export default function ThreadsBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) throw new Error('Threads background canvas was not mounted.')
    const host = canvas.parentElement
    if (!host) throw new Error('Threads background requires a parent element.')
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Threads background could not initialize a 2D canvas context.')

    const pointer = { x: -1000, y: -1000 }
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let frame = 0

    const draw = timestamp => {
      context.clearRect(0, 0, width, height)

      const time = timestamp * 0.00035
      const lineCount = 44
      const pointCount = 72

      for (let line = 0; line < lineCount; line += 1) {
        const progressLine = line / (lineCount - 1)
        const baseY = height * (0.12 + progressLine * 0.76)
        const amplitude = 7 + Math.sin(progressLine * Math.PI) * 15
        const color = colors[line % colors.length]
        const alpha = line % 8 === 0 ? 0.3 : 0.12
        const gradient = context.createLinearGradient(0, baseY, width, baseY)
        gradient.addColorStop(0, `rgba(${color.join(',')},0)`)
        gradient.addColorStop(0.25, `rgba(${color.join(',')},${alpha})`)
        gradient.addColorStop(0.75, `rgba(${color.join(',')},${alpha})`)
        gradient.addColorStop(1, `rgba(${color.join(',')},0)`)

        context.beginPath()
        for (let point = 0; point <= pointCount; point += 1) {
          const progress = point / pointCount
          const x = progress * width
          const wave = Math.sin(progress * Math.PI * 2.4 + time + line * 0.14) * amplitude
            + Math.sin(progress * Math.PI * 5 - time * 0.72 + line * 0.09) * amplitude * 0.32
          const distanceX = (x - pointer.x) / Math.max(width, 1)
          const distanceY = (baseY - pointer.y) / Math.max(height, 1)
          const cursorPull = Math.exp(-(distanceX ** 2 * 42 + distanceY ** 2 * 130))
          const direction = baseY < pointer.y ? -1 : 1
          const y = baseY + wave + cursorPull * direction * 46

          if (point === 0) context.moveTo(x, y)
          else context.lineTo(x, y)
        }

        context.strokeStyle = gradient
        context.lineWidth = line % 8 === 0 ? 1.15 : 0.65
        context.stroke()
      }

      if (!motionPreference.matches) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const bounds = host.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      cancelAnimationFrame(frame)
      draw(performance.now())
    }

    const onPointerMove = event => {
      const bounds = canvas.getBoundingClientRect()
      pointer.x = event.clientX - bounds.left
      pointer.y = event.clientY - bounds.top
    }
    const onPointerLeave = () => {
      pointer.x = -1000
      pointer.y = -1000
    }
    const onMotionPreferenceChange = () => {
      cancelAnimationFrame(frame)
      draw(performance.now())
    }

    const observer = new ResizeObserver(resize)
    observer.observe(host)
    host.addEventListener('pointermove', onPointerMove, { passive: true })
    host.addEventListener('pointerleave', onPointerLeave)
    motionPreference.addEventListener('change', onMotionPreferenceChange)
    resize()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerleave', onPointerLeave)
      motionPreference.removeEventListener('change', onMotionPreferenceChange)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-threads" aria-hidden="true" />
}
