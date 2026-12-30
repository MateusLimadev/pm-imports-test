import { describe, expect, it } from 'vitest'
import { sampleProducts } from '../data/sampleProducts'
import { migrateProduct } from './migrateProduct'

const shoes = sampleProducts.find(({ id }) => id === 'tenis')!

/** Remove os campos que não existiam na primeira versão. */
const toLegacy = ({
  categoryId: _categoryId,
  salePriceInCents: _salePrice,
  options: _options,
  variants: _variants,
  ...rest
}: typeof shoes) => rest

describe('migrateProduct', () => {
  it('converte o nome antigo da categoria em id', () => {
    const legacy = { ...toLegacy(shoes), id: 'meu', category: 'Calçados' }
    expect(migrateProduct(legacy)).toEqual({
      ...toLegacy(shoes),
      id: 'meu',
      categoryId: 'calcados',
      salePriceInCents: null,
      options: [],
      variants: [],
    })
  })

  it('não altera produtos no formato atual', () => {
    const edited = { ...shoes, options: [], variants: [] }
    expect(migrateProduct(edited)).toEqual(edited)
  })

  it('atualiza o exemplo intacto, mas não o que o dono mudou', () => {
    const legacy = { ...toLegacy(shoes), categoryId: 'calcados' }
    expect(migrateProduct(legacy)).toEqual(shoes)
    expect(migrateProduct({ ...legacy, stock: 99 })).toMatchObject({ stock: 99, variants: [] })
  })
})
