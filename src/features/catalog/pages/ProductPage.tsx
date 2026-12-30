import { useParams } from 'react-router'
import { ButtonLink } from '@/shared/components/Button'
import { EmptyState } from '@/shared/components/EmptyState'
import { ProductDetails } from '../components/ProductDetails'
import { useCatalogStore } from '../store/catalogStore'

export function ProductPage() {
  const { id } = useParams()
  const status = useCatalogStore((state) => state.status)
  const product = useCatalogStore((state) => state.products.find((item) => item.id === id))

  if (status === 'loading') return <EmptyState title="Carregando produto" />
  if (!product) {
    return (
      <EmptyState title="Produto não encontrado" text="Ele pode ter saído do catálogo.">
        <ButtonLink to="/#produtos">Ver outros produtos</ButtonLink>
      </EmptyState>
    )
  }

  return <ProductDetails key={product.id} product={product} />
}
