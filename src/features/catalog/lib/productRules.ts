import type { Product } from '../types'

export const LOW_STOCK_LIMIT = 3

export type StockStatus = 'available' | 'low' | 'soldOut'

export function getStockStatus(product: Product): StockStatus {
  if (!product.isAvailable || product.stock <= 0) return 'soldOut'
  return product.stock <= LOW_STOCK_LIMIT ? 'low' : 'available'
}

export function getSellableStock(product: Product): number {
  return getStockStatus(product) === 'soldOut' ? 0 : product.stock
}
