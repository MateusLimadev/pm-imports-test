import { Plus, Search } from 'lucide-react'
import { useState } from 'react'
import { matchesSearch } from '@/features/catalog/lib/filterProducts'
import { useCatalogStore } from '@/features/catalog/store/catalogStore'
import { useCategoryStore } from '@/features/catalog/store/categoryStore'
import type { Product } from '@/features/catalog/types'
import { useSettingsStore } from '@/features/settings/settingsStore'
import { ButtonLink } from '@/shared/components/Button'
import { EmptyState } from '@/shared/components/EmptyState'
import { useToastStore } from '@/shared/lib/toastStore'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { InventorySummary } from '../components/InventorySummary'
import { ProductRow } from '../components/ProductRow'
import styles from './ProductListPage.module.css'

export function ProductListPage() {
  const { products, status, save, remove } = useCatalogStore()
  const categories = useCategoryStore((state) => state.categories)
  const whatsappNumber = useSettingsStore((state) => state.whatsappNumber)
  const showToast = useToastStore((state) => state.show)
  const [search, setSearch] = useState('')
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)

  const visible = products.filter((product) => matchesSearch(product, search, categories))

  const handleChange = async (product: Product) => {
    try {
      await save(product)
      if (product.isAvailable && product.stock === 0) {
        showToast('Sem estoque, o produto continua como esgotado.')
      }
    } catch {
      showToast('Não foi possível salvar a alteração.')
    }
  }

  const handleDelete = async () => {
    if (!productToDelete) return
    setProductToDelete(null)
    try {
      await remove(productToDelete.id)
      showToast('Produto excluído.')
    } catch {
      showToast('Não foi possível excluir o produto.')
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <h1>Produtos</h1>
        <ButtonLink to="/painel/produtos/novo">
          <Plus size={18} aria-hidden /> Cadastrar produto
        </ButtonLink>
      </div>

      {!whatsappNumber && (
        <div className={styles.notice} role="status">
          <p>Cadastre o WhatsApp da loja para os clientes conseguirem enviar pedidos.</p>
          <ButtonLink to="/painel/configuracoes" variant="outline">
            Cadastrar número
          </ButtonLink>
        </div>
      )}

      <InventorySummary products={products} />

      <label className={styles.search}>
        <Search size={18} aria-hidden />
        <input
          type="search"
          placeholder="Buscar por nome ou categoria"
          aria-label="Buscar produto"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>

      {status !== 'loading' && visible.length === 0 ? (
        <EmptyState
          title={products.length ? 'Nenhum produto encontrado' : 'Nenhum produto cadastrado'}
        />
      ) : (
        <ul className={styles.list}>
          {visible.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              onChange={(changed) => void handleChange(changed)}
              onDelete={() => setProductToDelete(product)}
            />
          ))}
        </ul>
      )}

      <ConfirmDialog
        isOpen={productToDelete !== null}
        title="Excluir produto?"
        text={`"${productToDelete?.name}" sairá da loja. Não é possível desfazer.`}
        confirmLabel="Excluir"
        onConfirm={() => void handleDelete()}
        onCancel={() => setProductToDelete(null)}
      />
    </div>
  )
}
