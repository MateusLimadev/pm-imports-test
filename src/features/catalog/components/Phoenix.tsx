import phoenix from '@/assets/brand/phoenix.webp'
import { usePhoenixWings } from '../hooks/usePhoenixWings'
import styles from './Phoenix.module.css'

/** Mascote do banner. Ocupa a largura do elemento em que é colocada. */
export function Phoenix() {
  const { frameRef, imageRef, canvasRef } = usePhoenixWings()

  return (
    <div ref={frameRef} className={styles.phoenix}>
      <img
        ref={imageRef}
        src={phoenix}
        alt="Fênix em chamas, mascote da PM Imports"
        width={1080}
        height={922}
        fetchPriority="high"
      />
      <canvas ref={canvasRef} aria-hidden />
    </div>
  )
}
