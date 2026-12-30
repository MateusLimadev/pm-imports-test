import { defaultCategories } from '../data/defaultCategories'
import { sampleProducts } from '../data/sampleProducts'
import type { Product } from '../types'

type AddedLater = 'categoryId' | 'salePriceInCents' | 'options' | 'variants'

/** Produto salvo por uma versão anterior do site, sem os campos mais novos. */
type StoredProduct = Omit<Product, AddedLater> &
  Partial<Pick<Product, AddedLater>> & {
    /** Formato antigo, em que o produto guardava o nome da categoria. */
    category?: string
  }

/** Dá aos produtos de exemplo, se ainda estiverem como vieram, a oferta e as variações novas. */
function getSampleUpdates(stored: StoredProduct): Partial<Product> {
  const sample = sampleProducts.find(({ id }) => id === stored.id)
  const isUntouched =
    sample?.priceInCents === stored.priceInCents && sample.stock === stored.stock
  if (!isUntouched || stored.options) return {}

  return {
    salePriceInCents: sample.salePriceInCents,
    options: sample.options,
    variants: sample.variants,
    description: stored.description.replace(
      ' Informe a numeração nas observações do pedido.',
      '',
    ),
  }
}

export function migrateProduct(stored: StoredProduct): Product {
  const { category, ...product } = stored
  return {
    categoryId: defaultCategories.find(({ name }) => name === category)?.id ?? 'outros',
    salePriceInCents: null,
    options: [],
    variants: [],
    ...product,
    ...getSampleUpdates(stored),
  }
}
