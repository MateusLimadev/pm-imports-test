import { useNavigate } from 'react-router'
import type { Product } from '@/features/catalog/types'
import { useCartStore } from '../store/cartStore'

/** Coloca o produto no carrinho e vai direto para o pedido. */
export function useBuyNow() {
  const navigate = useNavigate()
  const setQuantity = useCartStore((state) => state.setQuantity)

  return (product: Product, quantity = 1, variantId?: string) => {
    setQuantity(product, quantity, variantId)
    void navigate('/finalizar')
  }
}
