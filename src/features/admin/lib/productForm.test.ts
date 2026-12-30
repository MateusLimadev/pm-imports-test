import { describe, expect, it } from 'vitest'
import { sampleProducts } from '@/features/catalog/data/sampleProducts'
import { parseOptions, toFormValues, toProduct, validateProductForm } from './productForm'

const [product] = sampleProducts
const errorsFor = (changes: Partial<ReturnType<typeof toFormValues>>) =>
  Object.keys(validateProductForm({ ...toFormValues(product), ...changes }))

describe('formulário de produto', () => {
  it.each(sampleProducts)('mantém os dados ao abrir e salvar sem mudanças: $name', (sample) => {
    expect(validateProductForm(toFormValues(sample))).toEqual({})
    expect(toProduct(toFormValues(sample), sample)).toEqual(sample)
  })

  it('aponta os campos obrigatórios de um cadastro vazio', () => {
    expect(Object.keys(validateProductForm(toFormValues()))).toEqual(['name', 'price', 'stock'])
  })

  it('recusa preço zero e estoque negativo', () => {
    expect(errorsFor({ price: '0', salePrice: '', stock: '-1' })).toEqual(['price', 'stock'])
  })

  it('recusa oferta inválida ou que não baixa o preço', () => {
    expect(errorsFor({ price: '100', salePrice: '100' })).toEqual(['salePrice'])
    expect(errorsFor({ price: '100', salePrice: 'abc' })).toEqual(['salePrice'])
    expect(errorsFor({ price: '100', salePrice: '' })).toEqual([])
  })
})

describe('variações no formulário', () => {
  const options = [
    { name: 'Cor', values: 'Preto, , preto, Branco' },
    { name: 'Tamanho', values: '40' },
  ]

  it('ignora valores vazios e repetidos', () => {
    expect(parseOptions(options)[0].values).toEqual(['Preto', 'Branco'])
  })

  it('soma o estoque das combinações', () => {
    const variantStocks = { 'Preto, 40': '2', 'Branco, 40': '5' }
    expect(errorsFor({ options, variantStocks })).toEqual([])
    expect(toProduct({ ...toFormValues(product), options, variantStocks })).toMatchObject({
      stock: 7,
      variants: [
        { values: ['Preto', '40'], stock: 2 },
        { values: ['Branco', '40'], stock: 5 },
      ],
    })
  })

  it('recusa combinação sem estoque, opção incompleta e nome repetido', () => {
    expect(errorsFor({ options, variantStocks: { 'Preto, 40': '2' } })).toEqual(['options'])
    expect(errorsFor({ options: [{ name: '', values: 'P' }] })).toEqual(['options'])
    expect(
      errorsFor({ options: [options[1], options[1]], variantStocks: { '40, 40': '1' } }),
    ).toEqual(['options'])
  })
})
