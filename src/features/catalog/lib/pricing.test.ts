import { describe, expect, it } from 'vitest'
import { sampleProducts } from '../data/sampleProducts'
import { getDiscountPercent, getPrice, isOnSale } from './pricing'

const priced = (priceInCents: number, salePriceInCents: number | null) => ({
  ...sampleProducts[0],
  priceInCents,
  salePriceInCents,
})

describe('preço promocional', () => {
  it('cobra o preço da oferta', () => {
    expect(getPrice(priced(20000, 15000))).toBe(15000)
    expect(getDiscountPercent(priced(20000, 15000))).toBe(25)
  })

  it('não exagera o desconto ao arredondar', () => {
    expect(getDiscountPercent(priced(10000, 8010))).toBe(19)
  })

  it.each([null, 20000, 25000])('ignora oferta que não baixa o preço: %s', (sale) => {
    expect(isOnSale(priced(20000, sale))).toBe(false)
    expect(getPrice(priced(20000, sale))).toBe(20000)
  })
})
