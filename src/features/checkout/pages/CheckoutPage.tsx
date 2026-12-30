import { useState } from 'react'
import { useCart } from '@/features/cart/hooks/useCart'
import { useCartStore } from '@/features/cart/store/cartStore'
import { useCatalogStore } from '@/features/catalog/store/catalogStore'
import { useSettingsStore } from '@/features/settings/settingsStore'
import { Button, ButtonLink } from '@/shared/components/Button'
import { EmptyState } from '@/shared/components/EmptyState'
import { openInNewTab } from '@/shared/lib/openInNewTab'
import { CheckoutForm } from '../components/CheckoutForm'
import { OrderSummary } from '../components/OrderSummary'
import { buildOrderMessage, buildWhatsAppUrl, type OrderDetails } from '../lib/whatsappOrder'
import styles from './CheckoutPage.module.css'

export function CheckoutPage() {
  const { lines, totalInCents, totalQuantity } = useCart()
  const clearCart = useCartStore((state) => state.clear)
  const whatsappNumber = useSettingsStore((state) => state.whatsappNumber)
  const isLoading = useCatalogStore((state) => state.status === 'loading')
  const [orderUrl, setOrderUrl] = useState<string | null>(null)

  if (isLoading) return <EmptyState title="Carregando pedido" />

  if (orderUrl) {
    return (
      <EmptyState
        title="Falta só enviar a mensagem"
        text="O pedido foi montado no WhatsApp. Ele só chega à loja depois que você tocar em enviar na conversa."
      >
        <a href={orderUrl} target="_blank" rel="noreferrer">
          Abrir o WhatsApp de novo
        </a>
        <ButtonLink to="/" onClick={clearCart}>
          Já enviei, esvaziar carrinho
        </ButtonLink>
        <Button variant="outline" onClick={() => setOrderUrl(null)}>
          Voltar e corrigir o pedido
        </Button>
      </EmptyState>
    )
  }

  if (totalQuantity === 0) {
    return (
      <EmptyState title="Seu carrinho está vazio" text="Escolha um produto para montar o pedido.">
        <ButtonLink to="/#produtos">Ver produtos</ButtonLink>
      </EmptyState>
    )
  }

  const sendOrder = (details: OrderDetails) => {
    if (!whatsappNumber) return
    const url = buildWhatsAppUrl(whatsappNumber, buildOrderMessage(lines, details))
    setOrderUrl(url)
    openInNewTab(url)
  }

  return (
    <div className={styles.page}>
      <title>Finalizar pedido | PM Imports</title>
      <h1>Finalizar pedido</h1>
      <CheckoutForm canSubmit={whatsappNumber !== null} onSubmit={sendOrder} />
      <OrderSummary lines={lines} totalInCents={totalInCents} />
    </div>
  )
}
