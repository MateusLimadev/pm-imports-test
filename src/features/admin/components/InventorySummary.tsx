import { getPrice } from '@/features/catalog/lib/pricing'
import { getStockStatus } from '@/features/catalog/lib/productRules'
import type { Product } from '@/features/catalog/types'
import { formatCents } from '@/shared/lib/money'
import styles from './InventorySummary.module.css'

export function InventorySummary({ products }: { products: Product[] }) {
  const countByStatus = (status: ReturnType<typeof getStockStatus>) =>
    products.filter((product) => getStockStatus(product) === status).length
  const stockValue = products.reduce(
    (total, product) => total + getPrice(product) * product.stock,
    0,
  )

  const figures = [
    { label: 'Produtos cadastrados', value: products.length },
    { label: 'Estoque baixo', value: countByStatus('low') },
    { label: 'Esgotados', value: countByStatus('soldOut') },
    { label: 'Valor em estoque', value: formatCents(stockValue) },
  ]

  return (
    <dl className={styles.summary}>
      {figures.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
