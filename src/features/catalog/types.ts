import type { CategoryIconName } from './lib/categoryIcons'

export interface Category {
  /** Fixo: é o que liga o produto à categoria, mesmo depois de renomeada. */
  id: string
  name: string
  icon: CategoryIconName
}

/** O que o cliente escolhe. Ex.: nome "Tamanho", valores "40" e "41". */
export interface ProductOption {
  name: string
  values: string[]
}

/** Uma combinação das opções, com estoque próprio. */
export interface ProductVariant {
  /** Um valor para cada opção do produto, na mesma ordem. */
  values: string[]
  stock: number
}

export interface Product {
  id: string
  name: string
  description: string
  categoryId: string
  priceInCents: number
  /** Null quando o produto não está em oferta. */
  salePriceInCents: number | null
  /** Com variações, é a soma do estoque de todas elas. */
  stock: number
  options: ProductOption[]
  variants: ProductVariant[]
  /** Controle manual do dono. Com estoque zero, o produto aparece esgotado mesmo assim. */
  isAvailable: boolean
  /** URLs ou data URLs. A primeira é a capa. */
  images: string[]
  createdAt: string
}
