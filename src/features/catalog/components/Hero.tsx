import { ButtonLink } from '@/shared/components/Button'
import { Embers } from './Embers'
import { Phoenix } from './Phoenix'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.floor} aria-hidden />
      <div className={styles.phoenix}>
        <Phoenix />
      </div>
      <Embers />
      <div className={styles.text}>
        <h1>Achou, tocou, pediu.</h1>
        <p>Toque em Comprar e o seu pedido abre pronto no WhatsApp da loja.</p>
        <ButtonLink to="/#produtos">Ver produtos</ButtonLink>
      </div>
    </section>
  )
}
