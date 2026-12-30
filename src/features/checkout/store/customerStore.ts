import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { OrderDetails } from '../lib/whatsappOrder'

type Customer = Omit<OrderDetails, 'notes'>

interface CustomerState {
  customer: Customer
  remember: (details: OrderDetails) => void
}

/** Guarda os dados neste aparelho para o próximo pedido já vir preenchido. */
export const useCustomerStore = create<CustomerState>()(
  persist(
    (set) => ({
      customer: { customerName: '', delivery: 'delivery', address: '', payment: 'Pix' },
      remember: ({ customerName, delivery, address, payment }) =>
        set({ customer: { customerName, delivery, address, payment } }),
    }),
    { name: 'pm-imports:customer' },
  ),
)
