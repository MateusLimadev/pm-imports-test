import { ShoppingCart } from 'lucide-react'
import { Link } from 'react-router'
import logo from '@/assets/brand/logo.webp'
import { useCart } from '@/features/cart/hooks/useCart'
import { useCartStore } from '@/features/cart/store/cartStore'
import styles from './Header.module.css'

export function Header() {
  const { totalQuantity } = useCart()
  const openCart = useCartStore((state) => state.open)

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        <img src={logo} alt="PM Imports, página inicial" width={720} height={333} />
      </Link>

      <nav className={styles.nav} aria-label="Principal">
        <Link to="/#produtos" className={styles.link}>
          Produtos
        </Link>
        <Link to="/#como-comprar" className={styles.link}>
          Como comprar
        </Link>
        <Link to="/#duvidas" className={styles.link}>
          Dúvidas
        </Link>
        <button
          type="button"
          className={styles.cart}
          onClick={openCart}
          aria-label={`Abrir carrinho, ${totalQuantity} itens`}
        >
          <ShoppingCart size={20} aria-hidden />
          <span className={styles.count}>{totalQuantity}</span>
        </button>
      </nav>
    </header>
  )
}
