import { getTotalInCents, type CartLine } from '@/features/cart/lib/cart'
import { formatCents } from '@/shared/lib/money'

export const PAYMENT_METHODS = ['Pix', 'Cartão', 'Dinheiro'] as const

export interface OrderDetails {
  customerName: string
  delivery: 'delivery' | 'pickup'
  address: string
  payment: (typeof PAYMENT_METHODS)[number]
  notes: string
}

export function buildOrderMessage(lines: CartLine[], details: OrderDetails): string {
  const sellable = lines.filter((line) => !line.isSoldOut)
  const notes = details.notes.trim()

  return [
    '*Novo pedido - PM Imports*',
    '',
    ...sellable.map(
      ({ name, quantity, subtotalInCents }) =>
        `${quantity}x ${name} - ${formatCents(subtotalInCents)}`,
    ),
    '',
    `*Total dos produtos: ${formatCents(getTotalInCents(sellable))}*`,
    '',
    `Nome: ${details.customerName.trim()}`,
    details.delivery === 'delivery'
      ? `Entrega em: ${details.address.trim()}`
      : 'Retirada a combinar com a loja',
    `Pagamento: ${details.payment}`,
    ...(notes ? [`Observações: ${notes}`] : []),
  ].join('\n')
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
