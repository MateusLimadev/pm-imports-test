import { Flame } from 'lucide-react'
import type { Product } from '../types'
import styles from './ProductImage.module.css'

interface ProductImageProps {
  product: Product
  index?: number
  isDimmed?: boolean
}

export function ProductImage({ product, index = 0, isDimmed = false }: ProductImageProps) {
  const source = product.images[index]

  return (
    <div className={styles.frame} data-dimmed={isDimmed}>
      {source ? (
        <img src={source} alt={product.name} loading="lazy" />
      ) : (
        <Flame size={48} strokeWidth={1.25} aria-label="Produto sem foto" />
      )}
    </div>
  )
}
