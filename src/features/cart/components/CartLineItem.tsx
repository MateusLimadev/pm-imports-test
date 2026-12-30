import { Trash2 } from 'lucide-react'
import { ProductImage } from '@/features/catalog/components/ProductImage'
import { QuantityStepper } from '@/shared/components/QuantityStepper'
import { formatCents } from '@/shared/lib/money'
import type { CartLine } from '../lib/cart'
import { useCartStore } from '../store/cartStore'
import styles from './CartLineItem.module.css'

export function CartLineItem({ line }: { line: CartLine }) {
  const { product, variantId, name, stock, quantity, subtotalInCents, isSoldOut } = line
  const setQuantity = useCartStore((state) => state.setQuantity)
  const remove = useCartStore((state) => state.remove)

  return (
    <li className={styles.line}>
      <ProductImage product={product} isDimmed={isSoldOut} />
      <div className={styles.info}>
        <h3>{name}</h3>
        {isSoldOut ? (
          <p className={styles.soldOut}>Esgotado, não entra no pedido</p>
        ) : (
          <p className={styles.subtotal}>{formatCents(subtotalInCents)}</p>
        )}
        <div className={styles.actions}>
          {!isSoldOut && (
            <QuantityStepper
              label={`Quantidade de ${name}`}
              value={quantity}
              max={stock}
              onChange={(value) => setQuantity(product, value, variantId)}
            />
          )}
          <button
            type="button"
            className={styles.remove}
            onClick={() => remove(product.id, variantId)}
            aria-label={`Remover ${name}`}
          >
            <Trash2 size={18} aria-hidden />
          </button>
        </div>
      </div>
    </li>
  )
}
