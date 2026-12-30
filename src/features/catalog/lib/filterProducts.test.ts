import { describe, expect, it } from 'vitest'
import { defaultCategories } from '../data/defaultCategories'
import { sampleProducts } from '../data/sampleProducts'
import { filterProducts } from './filterProducts'

const ids = (filters: Partial<Parameters<typeof filterProducts>[1]>) =>
  filterProducts(
    sampleProducts,
    { search: '', categoryId: null, sort: 'recent', ...filters },
    defaultCategories,
  ).map(({ id }) => id)

describe('filterProducts', () => {
  it('busca sem depender de acentos', () => {
    expect(ids({ search: 'oculos' })).toEqual(['oculos'])
  })

  it('ordena por preço e deixa esgotados no fim', () => {
    const sorted = ids({ sort: 'priceAsc' })
    expect(sorted[0]).toBe('carregador')
    expect(sorted.at(-1)).toBe('caixa')
  })

  it('filtra por categoria', () => {
    expect(ids({ categoryId: 'acessorios' })).toEqual(['oculos', 'mochila'])
  })
})
