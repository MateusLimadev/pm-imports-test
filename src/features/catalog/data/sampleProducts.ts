import type { Product } from '../types'

interface Sample {
  id: string
  name: string
  categoryId: string
  priceInCents: number
  salePriceInCents?: number
  stock: number
  /** Opção única, com o estoque de cada valor. A soma deve ser igual a `stock`. */
  option?: { name: string; stocks: [value: string, stock: number][] }
  description: string
}

/** Produtos de exemplo, exibidos até o dono cadastrar os reais no painel. */
const samples: Sample[] = [
  {
    id: 'fone',
    name: 'Fone Bluetooth Over-Ear',
    categoryId: 'eletronicos',
    priceInCents: 28990,
    salePriceInCents: 23990,
    stock: 12,
    description: 'Fone sem fio com almofadas macias, microfone embutido e haste ajustável.',
  },
  {
    id: 'relogio',
    name: 'Smartwatch Esportivo',
    categoryId: 'relogios',
    priceInCents: 34990,
    stock: 3,
    option: { name: 'Pulseira', stocks: [['Preta', 2], ['Laranja', 1]] },
    description: 'Relógio inteligente com tela colorida, monitor de atividades e pulseira de silicone.',
  },
  {
    id: 'perfume',
    name: 'Perfume Âmbar 100 ml',
    categoryId: 'perfumes',
    priceInCents: 41990,
    salePriceInCents: 35990,
    stock: 7,
    description: 'Fragrância amadeirada com notas de âmbar e especiarias, em frasco de 100 ml.',
  },
  {
    id: 'tenis',
    name: 'Tênis Runner Chama',
    categoryId: 'calcados',
    priceInCents: 45990,
    stock: 5,
    option: { name: 'Tamanho', stocks: [['39', 1], ['40', 2], ['41', 0], ['42', 2]] },
    description: 'Tênis leve para corrida e uso diário.',
  },
  {
    id: 'oculos',
    name: 'Óculos Aviador Dourado',
    categoryId: 'acessorios',
    priceInCents: 15990,
    stock: 9,
    description: 'Armação metálica dourada com lentes em degradê.',
  },
  {
    id: 'caixa',
    name: 'Caixa de Som Portátil',
    categoryId: 'eletronicos',
    priceInCents: 25990,
    stock: 0,
    description: 'Caixa de som sem fio com alça e bateria recarregável.',
  },
  {
    id: 'mochila',
    name: 'Mochila Urbana',
    categoryId: 'acessorios',
    priceInCents: 19990,
    stock: 2,
    description: 'Mochila com compartimento para notebook e bolso frontal com fecho.',
  },
  {
    id: 'carregador',
    name: 'Power Bank Turbo',
    categoryId: 'eletronicos',
    priceInCents: 13990,
    salePriceInCents: 9990,
    stock: 20,
    description: 'Bateria portátil com indicador de carga e saída USB.',
  },
]

export const sampleProducts: Product[] = samples.map(({ option, ...sample }, index) => ({
  ...sample,
  salePriceInCents: sample.salePriceInCents ?? null,
  options: option ? [{ name: option.name, values: option.stocks.map(([value]) => value) }] : [],
  variants: option ? option.stocks.map(([value, stock]) => ({ values: [value], stock })) : [],
  isAvailable: sample.stock > 0,
  images: [`/samples/${sample.id}.svg`],
  createdAt: new Date(Date.UTC(2026, 0, samples.length - index)).toISOString(),
}))
