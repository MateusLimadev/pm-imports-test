import type { CartLine } from '@/features/cart/lib/cart'
import { useCartStore } from '@/features/cart/store/cartStore'
import { Button } from '@/shared/components/Button'
import { formatCents } from '@/shared/lib/money'
import styles from './OrderSummary.module.css'

interface OrderSummaryProps {
  lines: CartLine[]
  totalInCents: number
}

export function OrderSummary({ lines, totalInCents }: OrderSummaryProps) {
  const openCart = useCartStore((state) => state.open)

  return (
    <aside className={styles.summary} aria-labelledby="summary-title">
      <h2 id="summary-title">Resumo</h2>
      <ul>
        {lines.map(({ id, name, quantity, subtotalInCents, isSoldOut }) => (
          <li key={id}>
            <span>{isSoldOut ? name : `${quantity}x ${name}`}</span>
            <span>{isSoldOut ? 'Esgotado' : formatCents(subtotalInCents)}</span>
          </li>
        ))}
      </ul>
      <p className={styles.total}>
        <span>Total</span>
        <strong>{formatCents(totalInCents)}</strong>
      </p>
      <p className={styles.note}>O valor da entrega é combinado com a loja.</p>
      <Button variant="outline" onClick={openCart}>
        Alterar carrinho
      </Button>
    </aside>
  )
}
