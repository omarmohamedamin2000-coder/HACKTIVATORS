import { useEffect, useRef } from 'react'

type Particle = { x: number; y: number; z: number; radius: number; phase: number; speed: number }
type Props = { className?: string }

/** Decorative universe layer: all meaningful content remains in accessible HTML. */
export default function UniverseCanvas({ className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const isCoarse = window.matchMedia('(pointer: coarse)')
    const pointer = { x: -1000, y: -1000 }
    let width = 0
    let height = 0
    let frame = 0
    let running = true
    let scrollProgress = 0
    let particles: Particle[] = []

    const makeParticles = () => {
      const density = width < 640 ? 0.000055 : 0.000095
      const count = Math.max(28, Math.min(115, Math.floor(width * height * density)))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.25 + Math.random() * 0.9,
        radius: 0.45 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.08 + Math.random() * 0.22,
      }))
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.7)
      width = Math.max(1, bounds.width)
      height = Math.max(1, bounds.height)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      makeParticles()
      draw(0)
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      const glow = context.createRadialGradient(width * 0.5, height * 0.48, 0, width * 0.5, height * 0.48, Math.max(width, height) * 0.58)
      glow.addColorStop(0, 'rgba(24, 217, 255, 0.075)')
      glow.addColorStop(0.48, 'rgba(53, 159, 255, 0.025)')
      glow.addColorStop(1, 'rgba(2, 11, 24, 0)')
      context.fillStyle = glow
      context.fillRect(0, 0, width, height)

      const drift = reducedMotion.matches ? 0 : time * 0.00012
      const positions = particles.map((p) => {
        const orbit = Math.sin(drift * p.speed * 5 + p.phase) * (10 + p.z * 14)
        const scrollShift = scrollProgress * 24 * p.z
        let x = p.x + Math.cos(drift * p.speed * 4 + p.phase) * orbit
        let y = p.y + Math.sin(drift * p.speed * 3 + p.phase) * orbit - scrollShift
        if (!reducedMotion.matches) {
          const dx = x - pointer.x
          const dy = y - pointer.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < 145 && distance > 0) {
            const force = (145 - distance) / 145
            x += (dx / distance) * force * 15
            y += (dy / distance) * force * 15
          }
        }
        return { x, y, r: p.radius * p.z, z: p.z }
      })

      const maxDistance = width < 640 ? 82 : 118
      for (let i = 0; i < positions.length; i++) {
        const a = positions[i]
        for (let j = i + 1; j < positions.length; j++) {
          const b = positions[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.18 * Math.min(a.z, b.z)
            context.strokeStyle = `rgba(75, 190, 255, ${opacity})`
            context.lineWidth = 0.65
            context.beginPath()
            context.moveTo(a.x, a.y)
            context.lineTo(b.x, b.y)
            context.stroke()
          }
        }
      }
      positions.forEach((p, index) => {
        const shimmer = reducedMotion.matches ? 1 : 0.68 + Math.sin(time * 0.001 + index) * 0.2
        context.beginPath()
        context.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        context.fillStyle = `rgba(126, 224, 255, ${0.45 * shimmer})`
        context.fill()
        if (index % 9 === 0) {
          context.beginPath()
          context.arc(p.x, p.y, p.r * 4.3, 0, Math.PI * 2)
          context.fillStyle = 'rgba(24, 217, 255, 0.035)'
          context.fill()
        }
      })
    }

    const animate = (time: number) => {
      if (!running) return
      draw(time)
      if (!reducedMotion.matches) frame = window.requestAnimationFrame(animate)
    }
    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
    }
    const onPointerLeave = () => { pointer.x = -1000; pointer.y = -1000 }
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / max))
      if (reducedMotion.matches) draw(0)
    }
    const onVisibility = () => {
      running = document.visibilityState === 'visible'
      if (running && !reducedMotion.matches) frame = window.requestAnimationFrame(animate)
      else window.cancelAnimationFrame(frame)
    }
    const onMotionPreference = () => {
      window.cancelAnimationFrame(frame)
      if (reducedMotion.matches) draw(0)
      else frame = window.requestAnimationFrame(animate)
    }

    resize()
    if (!reducedMotion.matches) frame = window.requestAnimationFrame(animate)
    canvas.addEventListener('pointermove', onPointer, { passive: true })
    canvas.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    reducedMotion.addEventListener?.('change', onMotionPreference)
    if (isCoarse.matches) { pointer.x = -1000; pointer.y = -1000 }

    return () => {
      window.cancelAnimationFrame(frame)
      canvas.removeEventListener('pointermove', onPointer)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
      reducedMotion.removeEventListener?.('change', onMotionPreference)
    }
  }, [])

  return <canvas ref={canvasRef} className={`universe-canvas ${className}`} aria-hidden="true" />
}
