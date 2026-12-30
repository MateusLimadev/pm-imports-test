import { useEffect, useRef } from 'react'
import styles from './Embers.module.css'

interface Ember {
  x: number
  y: number
  radius: number
  speed: number
  phase: number
}

const EMBER_COUNT = 45
const COLORS = ['#ffc247', '#ff8a1f', '#f2450c']

const createEmber = (): Ember => ({
  x: Math.random(),
  y: Math.random(),
  radius: 0.6 + Math.random() * 1.8,
  speed: 0.04 + Math.random() * 0.09,
  phase: Math.random() * Math.PI * 2,
})

/** Fagulhas subindo. Não anima quando o usuário prefere menos movimento. */
export function Embers() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const embers = Array.from({ length: EMBER_COUNT }, createEmber)
    let frame = 0
    let previous = performance.now()

    const resize = () => {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }

    const draw = (now: number) => {
      const seconds = Math.min((now - previous) / 1000, 0.1)
      previous = now
      context.clearRect(0, 0, canvas.width, canvas.height)

      embers.forEach((ember, index) => {
        ember.y -= ember.speed * seconds
        if (ember.y < 0) Object.assign(ember, createEmber(), { y: 1 })

        const sway = Math.sin(now / 900 + ember.phase) * 10
        context.globalAlpha = Math.min(1, ember.y * 1.6)
        context.fillStyle = COLORS[index % COLORS.length]
        context.beginPath()
        context.arc(ember.x * canvas.width + sway, ember.y * canvas.height, ember.radius, 0, Math.PI * 2)
        context.fill()
      })
      frame = requestAnimationFrame(draw)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Só desenha enquanto o banner está visível.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    visibilityObserver.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.embers} aria-hidden />
}
