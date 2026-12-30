import { EmptyState } from '@/shared/components/EmptyState'
import { ButtonLink } from '@/shared/components/Button'

export function NotFoundPage() {
  return (
    <EmptyState title="Página não encontrada" text="O endereço pode ter mudado.">
      <ButtonLink to="/">Voltar para a loja</ButtonLink>
    </EmptyState>
  )
}
