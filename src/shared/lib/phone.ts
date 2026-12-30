const BRAZIL_CODE = '55'

/** Retorna o número no formato do wa.me (55 + DDD + número) ou null se for inválido. */
export function normalizeBrazilianPhone(input: string): string | null {
  const digits = input.replace(/\D/g, '')
  if (digits.length === 10 || digits.length === 11) return BRAZIL_CODE + digits
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith(BRAZIL_CODE)) {
    return digits
  }
  return null
}
