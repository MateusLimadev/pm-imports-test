import phoenix from '@/assets/brand/phoenix.webp'
import { useLivingPhoenix } from '../hooks/useLivingPhoenix'
import styles from './Phoenix.module.css'

/** Mascote do banner. Ocupa a largura do elemento em que é colocada. */
export function Phoenix() {
  const { containerRef, imageRef, canvasRef } = useLivingPhoenix()

  return (
    <div ref={containerRef} className={styles.phoenix}>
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
