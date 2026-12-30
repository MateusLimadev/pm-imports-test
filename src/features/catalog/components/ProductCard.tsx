import { Link } from 'react-router'
import { PurchaseActions } from '@/features/cart/components/PurchaseActions'
import { getStockStatus } from '../lib/productRules'
import type { Product } from '../types'
import { Price } from './Price'
import { ProductImage } from './ProductImage'
import { StockBadge } from './StockBadge'
import { StockGauge } from './StockGauge'
import styles from './ProductCard.module.css'

export function ProductCard({ product }: { product: Product }) {
  const status = getStockStatus(product)
  const isSoldOut = status === 'soldOut'

  return (
    <article className={styles.card} data-sold-out={isSoldOut}>
      <div className={styles.media}>
        <ProductImage product={product} isDimmed={isSoldOut} />
        {status !== 'available' && <StockBadge product={product} />}
      </div>
      <div className={styles.body}>
        <h3>
          <Link to={`/produto/${product.id}`}>{product.name}</Link>
        </h3>
        <StockGauge product={product} />
        <div className={styles.price}>
          <Price product={product} />
        </div>
        <div className={styles.actions}>
          <PurchaseActions product={product} />
        </div>
      </div>
    </article>
  )
}
