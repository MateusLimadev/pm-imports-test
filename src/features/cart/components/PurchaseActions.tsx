import { ShoppingCart, Zap } from 'lucide-react'
import { getSellableStock } from '@/features/catalog/lib/productRules'
import type { Product } from '@/features/catalog/types'
import { Button, ButtonLink } from '@/shared/components/Button'
import { QuantityStepper } from '@/shared/components/QuantityStepper'
import { useBuyNow } from '../hooks/useBuyNow'
import { useCart } from '../hooks/useCart'
import { useCartStore } from '../store/cartStore'
import styles from './PurchaseActions.module.css'

/** Comprar direto, adicionar, ou ajustar a quantidade se já estiver no carrinho. */
export function PurchaseActions({ product }: { product: Product }) {
  const { lines } = useCart()
  const { add, setQuantity, remove } = useCartStore()
  const buyNow = useBuyNow()
  const stock = getSellableStock(product)
  const quantity = lines.find((line) => line.product.id === product.id)?.quantity ?? 0

  if (stock === 0) {
    return (
      <Button className={styles.full} disabled>
        Esgotado
      </Button>
    )
  }

  if (product.options.length > 0) {
    return (
      <ButtonLink
        to={`/produto/${product.id}`}
        className={styles.full}
        aria-label={`Escolher opções de ${product.name}`}
      >
        Escolher opções
      </ButtonLink>
    )
  }

  if (quantity > 0) {
    return (
      <div className={styles.inCart}>
        <span>No carrinho</span>
        <QuantityStepper
          label={`Quantidade de ${product.name}`}
          value={quantity}
          min={0}
          max={stock}
          onChange={(value) => (value === 0 ? remove(product.id) : setQuantity(product, value))}
        />
      </div>
    )
  }

  return (
    <div className={styles.actions}>
      <Button onClick={() => buyNow(product)} aria-label={`Comprar ${product.name}`}>
        <Zap size={18} aria-hidden /> Comprar
      </Button>
      <Button
        variant="outline"
        onClick={() => add(product)}
        aria-label={`Adicionar ${product.name} ao carrinho`}
      >
        <ShoppingCart size={20} aria-hidden />
      </Button>
    </div>
  )
}
