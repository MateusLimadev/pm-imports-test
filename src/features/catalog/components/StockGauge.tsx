import { getSellableStock, getStockStatus } from '../lib/productRules'
import type { Product } from '../types'
import styles from './StockGauge.module.css'

const SEGMENTS = 5
const UNITS_PER_SEGMENT = 2

/** Medidor de "calor": quanto mais estoque, mais segmentos acesos. */
export function StockGauge({ product }: { product: Product }) {
  const stock = getSellableStock(product)
  const lit = Math.min(SEGMENTS, Math.ceil(stock / UNITS_PER_SEGMENT))

  return (
    <div className={styles.gauge} data-status={getStockStatus(product)}>
      <span className={styles.segments} aria-hidden>
        {Array.from({ length: SEGMENTS }, (_, index) => (
          <i key={index} data-lit={index < lit} />
        ))}
      </span>
      <span>{stock === 0 ? 'Sem estoque' : `${stock} em estoque`}</span>
    </div>
  )
}
