import { useLocation } from 'react-router'
import { ButtonLink } from '@/shared/components/Button'
import { formatCents } from '@/shared/lib/money'
import { useCart } from '../hooks/useCart'
import { useCartStore } from '../store/cartStore'
import styles from './CartBar.module.css'

/** Resumo sempre à mão: do carrinho ao pedido em um toque. */
export function CartBar() {
  const { totalInCents, totalQuantity } = useCart()
  const openCart = useCartStore((state) => state.open)
  const { pathname } = useLocation()

  if (totalQuantity === 0 || pathname === '/finalizar') return null

  return (
    <div className={styles.bar} role="region" aria-label="Resumo do carrinho">
      <button type="button" onClick={openCart}>
        <span>
          {totalQuantity} {totalQuantity === 1 ? 'item' : 'itens'}
        </span>
        <strong>{formatCents(totalInCents)}</strong>
      </button>
      <ButtonLink to="/finalizar">Finalizar pedido</ButtonLink>
    </div>
  )
}
