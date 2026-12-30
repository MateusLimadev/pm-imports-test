import { useEffect, useRef } from 'react'
import { createPhoenixRenderer, type PhoenixRenderer } from '../lib/phoenixRenderer'

/** Tempo até o movimento chegar à força total, para não começar de repente. */
const WARM_UP_SECONDS = 2.5
const MAX_PIXEL_RATIO = 1.5

/**
 * Anima a fênix como fogo. Sem WebGL, ou quando o usuário prefere menos movimento,
 * fica a imagem parada.
 */
export function useLivingPhoenix() {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const image = imageRef.current
    const canvas = canvasRef.current
    if (!container || !image || !canvas) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let renderer: PhoenixRenderer | null = null
    /** Só avança com a fênix visível, para ela continuar de onde parou. */
    let elapsed = 0
    let previousTime = 0
    let frame = 0
    let isDisposed = false

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
    }

    const render = (now: number) => {
      elapsed += Math.min((now - previousTime) / 1000, 0.05)
      previousTime = now
      renderer?.draw(elapsed, Math.min(1, elapsed / WARM_UP_SECONDS))
      frame = requestAnimationFrame(render)
    }

    const resizeObserver = new ResizeObserver(resize)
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

  return { containerRef, imageRef, canvasRef }
}
