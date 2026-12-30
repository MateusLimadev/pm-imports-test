import { formatCents } from '@/shared/lib/money'
import { getDiscountPercent, getPrice, isOnSale } from '../lib/pricing'
import type { Product } from '../types'
import styles from './Price.module.css'

/** O tamanho e a cor do preço atual vêm de onde o componente é usado. */
export function Price({ product }: { product: Product }) {
  const discount = getDiscountPercent(product)

  return (
    <div>
      {isOnSale(product) && (
        <p className={styles.previous}>
          <s aria-label={`Preço anterior: ${formatCents(product.priceInCents)}`}>
            {formatCents(product.priceInCents)}
          </s>
          {discount > 0 && <span className={styles.discount}>-{discount}%</span>}
        </p>
      )}
      <p>{formatCents(getPrice(product))}</p>
    </div>
  )
}
