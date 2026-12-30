import { describe, expect, it } from 'vitest'
import { buildCartLines } from '@/features/cart/lib/cart'
import { sampleProducts } from '@/features/catalog/data/sampleProducts'
import { buildOrderMessage, buildWhatsAppUrl, type OrderDetails } from './whatsappOrder'

const details: OrderDetails = {
  customerName: ' Ana ',
  delivery: 'delivery',
  address: 'Rua A, 10 & fundos',
  payment: 'Pix',
  notes: '',
}

const lines = buildCartLines(
  [
    { productId: 'fone', quantity: 2 },
    { productId: 'tenis', variantId: '40', quantity: 1 },
    { productId: 'caixa', quantity: 1 },
  ],
  sampleProducts,
)

describe('pedido pelo WhatsApp', () => {
  it('lista os itens, o total e a entrega, sem os esgotados', () => {
    const message = buildOrderMessage(lines, details).replace(/\s/g, ' ')
    expect(message).toContain('2x Fone Bluetooth Over-Ear - R$ 479,80')
    expect(message).toContain('1x Tênis Runner Chama (Tamanho: 40) - R$ 459,90')
    expect(message).toContain('Total dos produtos: R$ 939,70')
    expect(message).toContain('Entrega em: Rua A, 10 & fundos')
    expect(message).not.toContain('Caixa de Som')
    expect(message).not.toContain('Observações')
  })

  it('preserva caracteres especiais no link', () => {
    const message = buildOrderMessage(lines, details)
    const url = new URL(buildWhatsAppUrl('5511955550100', message))
    expect(url.pathname).toBe('/5511955550100')
    expect(url.searchParams.get('text')).toBe(message)
  })
})
