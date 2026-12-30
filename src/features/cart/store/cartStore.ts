import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getItemStock } from '@/features/catalog/lib/variants'
import type { Product } from '@/features/catalog/types'
import { clampQuantity, isSameItem, type CartItem } from '../lib/cart'

interface CartState {
  items: CartItem[]
  isOpen: boolean
  add: (product: Product, quantity?: number, variantId?: string) => void
  setQuantity: (product: Product, quantity: number, variantId?: string) => void
  remove: (productId: string, variantId?: string) => void
  clear: () => void
  open: () => void
  close: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      add: (product, quantity = 1, variantId) => {
        const current = get().items.find((item) => isSameItem(item, product.id, variantId))
        get().setQuantity(product, (current?.quantity ?? 0) + quantity, variantId)
      },

      setQuantity: (product, quantity, variantId) => {
        const stock = getItemStock(product, variantId)
        if (stock === 0) return

        const next: CartItem = {
          productId: product.id,
          variantId,
          quantity: clampQuantity(quantity, stock),
        }
        set(({ items }) => ({
          items: items.some((item) => isSameItem(item, product.id, variantId))
            ? items.map((item) => (isSameItem(item, product.id, variantId) ? next : item))
            : [...items, next],
        }))
      },

      remove: (productId, variantId) =>
        set(({ items }) => ({
          items: items.filter((item) => !isSameItem(item, productId, variantId)),
        })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    { name: 'pm-imports:cart', partialize: ({ items }) => ({ items }) },
  ),
)
