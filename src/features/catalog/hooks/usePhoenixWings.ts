import { useEffect, useRef } from 'react'
import { createPhoenixRenderer, type PhoenixRenderer } from '../lib/phoenixRenderer'
import { getWingFold } from '../lib/wingFold'

/** Quanto maior, mais rápido as asas acompanham a rolagem. */
const FOLLOW_SPEED = 7
const MAX_PIXEL_RATIO = 1.5

/**
 * Dá movimento às asas da fênix. Sem WebGL, ou quando o usuário prefere menos
 * movimento, fica a imagem parada.
 */
export function usePhoenixWings() {
  const frameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = frameRef.current
    const image = imageRef.current
    const canvas = canvasRef.current
    if (!container || !image || !canvas) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let renderer: PhoenixRenderer | null = null
    let scrolled = 0
    let secondsVisible = 0
    let previousTime = 0
    let frame = 0
    let isDisposed = false

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
    }

    const render = (now: number) => {
      const seconds = Math.min((now - previousTime) / 1000, 0.05)
      previousTime = now
      secondsVisible += seconds

      const target = window.scrollY / container.offsetHeight
      scrolled += (target - scrolled) * (1 - Math.exp(-FOLLOW_SPEED * seconds))
      renderer?.draw(getWingFold(secondsVisible, scrolled), now / 1000)
      frame = requestAnimationFrame(render)
    }

    const resizeObserver = new ResizeObserver(resize)
    // Só desenha enquanto a fênix está visível.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      previousTime = performance.now()
      frame = requestAnimationFrame(render)
    })

    const showStaticImage = () => {
      cancelAnimationFrame(frame)
      visibilityObserver.disconnect()
      delete container.dataset.animated
    }

    const start = async () => {
      await image.decode()
      if (isDisposed) return
      renderer = createPhoenixRenderer(canvas, image)
      if (!renderer) return
      container.dataset.animated = 'true'
      resizeObserver.observe(canvas)
      visibilityObserver.observe(container)
    }
    start().catch(showStaticImage)
    canvas.addEventListener('webglcontextlost', showStaticImage)

    return () => {
      isDisposed = true
      showStaticImage()
      resizeObserver.disconnect()
      canvas.removeEventListener('webglcontextlost', showStaticImage)
      renderer?.dispose()
    }
  }, [])

  return { frameRef, imageRef, canvasRef }
}
