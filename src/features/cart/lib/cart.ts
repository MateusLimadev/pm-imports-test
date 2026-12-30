import { getPrice } from '@/features/catalog/lib/pricing'
import { describeVariant, findVariant, getItemStock } from '@/features/catalog/lib/variants'
import type { Product } from '@/features/catalog/types'

export interface CartItem {
  productId: string
  /** Presente apenas em produtos com variações. */
  variantId?: string
  quantity: number
}

export interface CartLine {
  id: string
  product: Product
  variantId?: string
  /** Nome do produto com a variação escolhida. */
  name: string
  stock: number
  quantity: number
  subtotalInCents: number
  isSoldOut: boolean
}

export function clampQuantity(quantity: number, stock: number): number {
  return Math.min(Math.max(1, quantity), stock)
}

export function isSameItem(item: CartItem, productId: string, variantId?: string): boolean {
  return item.productId === productId && item.variantId === variantId
}

/**
 * Junta o carrinho salvo com os dados atuais do catálogo (preço e estoque).
 * Descarta itens cujo produto ou variação deixou de existir.
 */
export function buildCartLines(items: CartItem[], products: Product[]): CartLine[] {
  return items.flatMap(({ productId, variantId, quantity: wanted }) => {
    const product = products.find(({ id }) => id === productId)
    if (!product) return []

    const variant = variantId === undefined ? undefined : findVariant(product, variantId)
    const needsVariant = product.options.length > 0
    if (needsVariant !== Boolean(variant) || (variantId !== undefined && !variant)) return []

    const stock = getItemStock(product, variantId)
    const quantity = clampQuantity(wanted, stock)
    return {
      id: `${productId}:${variantId ?? ''}`,
      product,
      variantId,
      name: variant
        ? `${product.name} (${describeVariant(product.options, variant.values)})`
        : product.name,
      stock,
      quantity,
      subtotalInCents: quantity * getPrice(product),
      isSoldOut: stock === 0,
    }
  })
}

export function getTotalInCents(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.subtotalInCents, 0)
}

export function getTotalQuantity(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0)
}
