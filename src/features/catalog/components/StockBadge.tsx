import { getStockStatus } from '../lib/productRules'
import type { Product } from '../types'
import styles from './StockBadge.module.css'

export function StockBadge({ product }: { product: Product }) {
  const status = getStockStatus(product)
  const labels = {
    available: 'Disponível',
    low: product.stock === 1 ? 'Última unidade' : `Últimas ${product.stock} unidades`,
    soldOut: 'Esgotado',
  }

  return (
    <span className={styles.badge} data-status={status}>
      {labels[status]}
    </span>
  )
}
