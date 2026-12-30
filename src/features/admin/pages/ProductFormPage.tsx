import { useNavigate, useParams } from 'react-router'
import { useCatalogStore } from '@/features/catalog/store/catalogStore'
import type { Product } from '@/features/catalog/types'
import { ButtonLink } from '@/shared/components/Button'
import { EmptyState } from '@/shared/components/EmptyState'
import { useToastStore } from '@/shared/lib/toastStore'
import { ProductForm } from '../components/ProductForm'

const NEW_PRODUCT = 'novo'

export function ProductFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, status, save } = useCatalogStore()
  const showToast = useToastStore((state) => state.show)
  const product = products.find((item) => item.id === id)

  if (status === 'loading') return <EmptyState title="Carregando produto" />
  if (id !== NEW_PRODUCT && !product) {
    return (
      <EmptyState title="Produto não encontrado">
        <ButtonLink to="/painel">Voltar aos produtos</ButtonLink>
      </EmptyState>
    )
  }

  const handleSave = async (changed: Product) => {
    try {
      await save(changed)
      showToast('Produto salvo.')
      await navigate('/painel')
    } catch {
      showToast('Não foi possível salvar. O armazenamento do navegador pode estar cheio.')
    }
  }

  return <ProductForm key={id} product={product} onSave={handleSave} />
}
