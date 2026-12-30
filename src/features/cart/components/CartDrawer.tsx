import { X } from 'lucide-react'
import { Button, ButtonLink } from '@/shared/components/Button'
import { useModalDialog } from '@/shared/hooks/useModalDialog'
import { formatCents } from '@/shared/lib/money'
import { useCart } from '../hooks/useCart'
import { useCartStore } from '../store/cartStore'
import { CartLineItem } from './CartLineItem'
import styles from './CartDrawer.module.css'

export function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen)
  const close = useCartStore((state) => state.close)
  const { lines, totalInCents, totalQuantity } = useCart()
  const dialogRef = useModalDialog(isOpen)

  return (
    <dialog
      ref={dialogRef}
      className={styles.drawer}
      aria-labelledby="cart-title"
      onClose={close}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div className={styles.panel}>
        <header className={styles.header}>
          <h2 id="cart-title">Carrinho</h2>
          <button type="button" onClick={close} aria-label="Fechar carrinho">
            <X aria-hidden />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className={styles.empty}>
            <p>Seu carrinho está vazio.</p>
            <Button onClick={close}>Escolher produtos</Button>
          </div>
        ) : (
          <>
            <ul className={styles.lines}>
              {lines.map((line) => (
                <CartLineItem key={line.id} line={line} />
              ))}
            </ul>
            <footer className={styles.footer}>
              <p>
                <span>Total</span>
                <strong>{formatCents(totalInCents)}</strong>
              </p>
              {totalQuantity > 0 && (
                <ButtonLink to="/finalizar" onClick={close}>
                  Finalizar pedido
                </ButtonLink>
              )}
              <Button variant="outline" onClick={close}>
                Continuar comprando
              </Button>
            </footer>
          </>
        )}
      </div>
    </dialog>
  )
}
