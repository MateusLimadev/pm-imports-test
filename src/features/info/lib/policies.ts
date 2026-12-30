import { CreditCard, RefreshCw, ShieldCheck, Truck, type LucideIcon } from 'lucide-react'
import type { PolicyKey } from '../types'

/** Usado na loja e no painel, na ordem em que aparecem. */
export const policies: { key: PolicyKey; title: string; Icon: LucideIcon }[] = [
  { key: 'delivery', title: 'Entrega', Icon: Truck },
  { key: 'warranty', title: 'Garantia', Icon: ShieldCheck },
  { key: 'returns', title: 'Trocas e devoluções', Icon: RefreshCw },
  { key: 'payment', title: 'Pagamento', Icon: CreditCard },
]
