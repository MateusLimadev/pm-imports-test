const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

/** Valores são guardados em centavos para evitar erros de arredondamento. */
export function formatCents(cents: number): string {
  return formatter.format(cents / 100)
}

/** Converte "1.299,90", "1299.90" ou "1299" em centavos. Retorna null se for inválido. */
export function parsePriceToCents(input: string): number | null {
  const text = input.replace(/R\$|\s/g, '')
  const isBrazilian = /^(\d+|\d{1,3}(\.\d{3})+)(,\d{1,2})?$/.test(text)
  const isPlainDecimal = /^\d+\.\d{1,2}$/.test(text)
  if (!isBrazilian && !isPlainDecimal) return null

  const normalized = isBrazilian ? text.replaceAll('.', '').replace(',', '.') : text
  return Math.round(Number(normalized) * 100)
}

export function centsToInput(cents: number): string {
  return (cents / 100).toFixed(2).replace('.', ',')
}
