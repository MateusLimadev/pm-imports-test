import { MessageCircle, PackageCheck, Zap } from 'lucide-react'
import styles from './HowToBuy.module.css'

const steps = [
  {
    Icon: Zap,
    title: 'Toque em Comprar',
    text: 'Vai direto para o pedido. Quer mais de um produto? Use o carrinho.',
  },
  {
    Icon: MessageCircle,
    title: 'Envie pelo WhatsApp',
    text: 'A mensagem abre pronta. Seus dados ficam salvos no aparelho para a próxima.',
  },
  {
    Icon: PackageCheck,
    title: 'Combine a entrega',
    text: 'A loja confirma o estoque, o pagamento e como você vai receber.',
  },
]

export function HowToBuy() {
  return (
    <section id="como-comprar" className={styles.band}>
      <div className={styles.content}>
        <h2>Como comprar</h2>
        <ol className={styles.steps}>
          {steps.map(({ Icon, title, text }) => (
            <li key={title}>
              <Icon size={34} strokeWidth={1.75} aria-hidden />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
