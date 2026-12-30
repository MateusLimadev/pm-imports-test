import { describe, expect, it } from 'vitest'
import { sampleProducts } from '../data/sampleProducts'
import { combineOptions, describeVariant, getItemStock, isValueInStock } from './variants'

const options = [
  { name: 'Cor', values: ['Preto', 'Branco'] },
  { name: 'Tamanho', values: ['40', '41'] },
]
const shirt = {
  ...sampleProducts[0],
  options,
  stock: 3,
  isAvailable: true,
  variants: [
    { values: ['Preto', '40'], stock: 3 },
    { values: ['Preto', '41'], stock: 0 },
    { values: ['Branco', '40'], stock: 0 },
    { values: ['Branco', '41'], stock: 0 },
  ],
}

describe('variações', () => {
  it('combina todas as opções', () => {
    expect(combineOptions(options)).toEqual(shirt.variants.map(({ values }) => values))
    expect(combineOptions([])).toEqual([])
  })

  it('descreve a combinação', () => {
    expect(describeVariant(options, ['Preto', '40'])).toBe('Cor: Preto, Tamanho: 40')
  })

  it('usa o estoque da combinação escolhida', () => {
    expect(getItemStock(shirt, 'Preto, 40')).toBe(3)
    expect(getItemStock(shirt, 'Preto, 41')).toBe(0)
    expect(getItemStock({ ...shirt, isAvailable: false }, 'Preto, 40')).toBe(0)
  })

  it('considera o que já foi escolhido', () => {
    expect(isValueInStock(shirt, ['', ''], 1, '40')).toBe(true)
    expect(isValueInStock(shirt, ['Branco', ''], 1, '40')).toBe(false)
    expect(isValueInStock(shirt, ['', ''], 0, 'Branco')).toBe(false)
  })
})
