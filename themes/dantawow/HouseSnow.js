import { useEffect, useRef } from 'react'

const roundedRect = (context, x, y, width, height, radius) => {
  context.moveTo(x + radius, y)
  context.lineTo(x + width - radius, y)
  context.quadraticCurveTo(x + width, y, x + width, y + radius)
  context.lineTo(x + width, y + height - radius)
  context.quadraticCurveTo(
    x + width,
    y + height,
    x + width - radius,
    y + height
  )
  context.lineTo(x + radius, y + height)
  context.quadraticCurveTo(x, y + height, x, y + height - radius)
  context.lineTo(x, y + radius)
  context.quadraticCurveTo(x, y, x + radius, y)
}

const createParticles = (count, width, height) => {
  const layers = [
    { speed: 7, size: 1.5, opacity: 0.45, sway: 3 },
    { speed: 17, size: 2.6, opacity: 0.65, sway: 6 },
    { speed: 31, size: 4, opacity: 0.9, sway: 9 }
  ]

  return Array.from({ length: count }, () => {
    const layer = layers[Math.floor(Math.random() * layers.length)]
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size: 1 + Math.random() * (layer.size - 1),
      opacity: layer.opacity * (0.85 + Math.random() * 0.15),
      speed: layer.speed * (0.8 + Math.random() * 0.4),
      sway: layer.sway * (0.6 + Math.random() * 0.8),
      swaySpeed: 0.5 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2
    }
  })
}

export default function HouseSnow({ desktopArea, mobileArea }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobileScreen = window.matchMedia('(max-width: 700px)')
    let width = 0
    let height = 0
    let particles = []
    let frame = 0
    let startTime = 0

    const draw = timestamp => {
      if (!width || !height) return
      if (!startTime) startTime = timestamp

      context.clearRect(0, 0, width, height)
      context.save()

      const horizontalGap = width * 0.075
      const verticalGap = height * 0.075
      const paneWidth = (width - horizontalGap) / 2
      const paneHeight = (height - verticalGap) / 2
      const radius = Math.min(paneWidth, paneHeight) * 0.025
      context.beginPath()
      for (let row = 0; row < 2; row++) {
        for (let column = 0; column < 2; column++) {
          roundedRect(
            context,
            column * (paneWidth + horizontalGap),
            row * (paneHeight + verticalGap),
            paneWidth,
            paneHeight,
            radius
          )
        }
      }
      context.clip()

      const elapsed = reducedMotion.matches ? 0 : (timestamp - startTime) / 1000
      particles.forEach(particle => {
        const y = (particle.y + elapsed * particle.speed) % height
        const x =
          particle.x +
          Math.sin(elapsed * particle.swaySpeed + particle.phase) *
            particle.sway
        context.beginPath()
        context.arc(x, y, particle.size / 2, 0, Math.PI * 2)
        context.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`
        context.fill()
      })

      context.restore()
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      if (!width || !height) return

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      particles = createParticles(mobileScreen.matches ? 40 : 80, width, height)
      startTime = 0
      draw(performance.now())
    }

    const stopAnimation = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const animate = timestamp => {
      draw(timestamp)
      if (!reducedMotion.matches) {
        frame = requestAnimationFrame(animate)
      }
    }

    const updateMotion = () => {
      stopAnimation()
      startTime = 0
      draw(performance.now())
      if (!reducedMotion.matches) {
        frame = requestAnimationFrame(animate)
      }
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    reducedMotion.addEventListener('change', updateMotion)
    mobileScreen.addEventListener('change', resize)
    resize()
    if (!reducedMotion.matches) {
      frame = requestAnimationFrame(animate)
    }

    return () => {
      stopAnimation()
      resizeObserver.disconnect()
      reducedMotion.removeEventListener('change', updateMotion)
      mobileScreen.removeEventListener('change', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className='dantawow-house-snow-canvas'
      style={{
        '--snow-left': `${desktopArea.x}%`,
        '--snow-top': `${desktopArea.y}%`,
        '--snow-width': `${desktopArea.width}%`,
        '--snow-height': `${desktopArea.height}%`,
        '--snow-mobile-left': `${mobileArea.x}%`,
        '--snow-mobile-top': `${mobileArea.y}%`,
        '--snow-mobile-width': `${mobileArea.width}%`,
        '--snow-mobile-height': `${mobileArea.height}%`
      }}
      aria-hidden='true'
    />
  )
}
