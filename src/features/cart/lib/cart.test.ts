import { describe, expect, it } from 'vitest'
import type { Product } from '@/features/catalog/types'
import { buildCartLines, getTotalInCents, getTotalQuantity } from './cart'

const product = (overrides: Partial<Product> = {}): Product => ({
  id: 'a',
  name: 'Produto',
  description: '',
  categoryId: 'outros',
  priceInCents: 1000,
  salePriceInCents: null,
  options: [],
  variants: [],
  stock: 5,
  isAvailable: true,
  images: [],
  createdAt: '2026-01-01T00:00:00.000Z',
  ...overrides,
})

describe('buildCartLines', () => {
  it('usa o preço atual e soma os subtotais', () => {
    const lines = buildCartLines(
      [
        { productId: 'a', quantity: 2 },
        { productId: 'b', quantity: 1 },
      ],
      [product(), product({ id: 'b', priceInCents: 2599 })],
    )
    expect(getTotalInCents(lines)).toBe(4599)
    expect(getTotalQuantity(lines)).toBe(3)
  })

  it('limita a quantidade ao estoque atual', () => {
    const [line] = buildCartLines([{ productId: 'a', quantity: 9 }], [product({ stock: 2 })])
    expect(line.quantity).toBe(2)
  })

  it.each([{ stock: 0 }, { isAvailable: false }])('não cobra item esgotado: %o', (overrides) => {
    const [line] = buildCartLines([{ productId: 'a', quantity: 2 }], [product(overrides)])
    expect(line).toMatchObject({ isSoldOut: true, quantity: 0, subtotalInCents: 0 })
  })

  it('cobra o preço da oferta', () => {
    const [line] = buildCartLines(
      [{ productId: 'a', quantity: 2 }],
      [product({ salePriceInCents: 700 })],
    )
    expect(line.subtotalInCents).toBe(1400)
  })

  describe('com variações', () => {
    const shoes = product({
      options: [{ name: 'Tamanho', values: ['40', '41'] }],
      variants: [
        { values: ['40'], stock: 2 },
        { values: ['41'], stock: 0 },
      ],
      stock: 2,
    })

    it('usa o nome e o estoque da variação', () => {
      const lines = buildCartLines(
        [
          { productId: 'a', variantId: '40', quantity: 9 },
          { productId: 'a', variantId: '41', quantity: 1 },
        ],
        [shoes],
      )
      expect(lines[0]).toMatchObject({ name: 'Produto (Tamanho: 40)', quantity: 2 })
      expect(lines[1]).toMatchObject({ isSoldOut: true, quantity: 0 })
    })

    it('descarta variação que não existe mais ou não foi escolhida', () => {
      const removed = { productId: 'a', variantId: '39', quantity: 1 }
      const missing = { productId: 'a', quantity: 1 }
      expect(buildCartLines([removed, missing], [shoes])).toEqual([])
      expect(buildCartLines([removed], [product()])).toEqual([])
    })
  })

  it('ignora produtos excluídos do catálogo', () => {
    expect(buildCartLines([{ productId: 'x', quantity: 1 }], [product()])).toEqual([])
  })
})
