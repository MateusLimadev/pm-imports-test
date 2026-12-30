import { Link } from 'react-router'
import logo from '@/assets/brand/logo.webp'
import { useStoreInfoStore } from '@/features/info/store/storeInfoStore'
import styles from './Footer.module.css'

export function Footer() {
  const instagram = useStoreInfoStore((state) => state.info.instagram)

  return (
    <footer className={styles.footer}>
      <img src={logo} alt="PM Imports" width={720} height={333} loading="lazy" />
      <nav aria-label="Rodapé">
        <Link to="/#produtos">Produtos</Link>
        <Link to="/#como-comprar">Como comprar</Link>
        <Link to="/#duvidas">Dúvidas</Link>
        {instagram && (
          <a href={`https://www.instagram.com/${instagram}/`} target="_blank" rel="noreferrer">
            Instagram @{instagram}
          </a>
        )}
      </nav>
      <p>Preços e estoque são confirmados pela loja no WhatsApp.</p>
    </footer>
  )
}
