import { Flame } from 'lucide-react'
import { getDiscountPercent, isOnSale } from '../lib/pricing'
import { getStockStatus } from '../lib/productRules'
import { useCatalogStore } from '../store/catalogStore'
import { ProductCard } from './ProductCard'
import styles from './Catalog.module.css'

/** Produtos em oferta e com estoque, do maior desconto para o menor. */
export function Offers() {
  const products = useCatalogStore((state) => state.products)
  const offers = products
    .filter((product) => isOnSale(product) && getStockStatus(product) !== 'soldOut')
    .sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a))

  // Mantém a âncora: sem ofertas, o link do banner leva à lista de produtos logo abaixo.
  if (offers.length === 0) return <div id="ofertas" />

  return (
    <section id="ofertas" className={styles.offers}>
      <h2>
        <Flame size={30} aria-hidden /> Ofertas em chamas
      </h2>
      <div className={styles.grid}>
        {offers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
