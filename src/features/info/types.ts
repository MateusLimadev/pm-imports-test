export interface Faq {
  id: string
  question: string
  answer: string
}

export type PolicyKey = 'delivery' | 'warranty' | 'returns' | 'payment'

export interface StoreInfo {
  /** Textos vazios não aparecem na loja. */
  policies: Record<PolicyKey, string>
  /** Nome de usuário, sem @. Vazio quando a loja não informou. */
  instagram: string
  faqs: Faq[]
}
