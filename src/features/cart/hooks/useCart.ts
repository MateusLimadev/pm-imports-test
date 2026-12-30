import { useMemo } from 'react'
import { useCatalogStore } from '@/features/catalog/store/catalogStore'
import { buildCartLines, getTotalInCents, getTotalQuantity } from '../lib/cart'
import { useCartStore } from '../store/cartStore'

export function useCart() {
  const items = useCartStore((state) => state.items)
  const products = useCatalogStore((state) => state.products)

  return useMemo(() => {
    const lines = buildCartLines(items, products)
    return {
      lines,
      totalInCents: getTotalInCents(lines),
      totalQuantity: getTotalQuantity(lines),
    }
  }, [items, products])
}
