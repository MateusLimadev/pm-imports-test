import { useMemo, useState } from 'react'
import { Button } from '@/shared/components/Button'
import { EmptyState } from '@/shared/components/EmptyState'
import { filterProducts, type ProductFilters } from '../lib/filterProducts'
import { useCatalogStore } from '../store/catalogStore'
import { useCategoryStore } from '../store/categoryStore'
import { CatalogToolbar } from './CatalogToolbar'
import { ProductCard } from './ProductCard'
import styles from './Catalog.module.css'

const initialFilters: ProductFilters = { search: '', categoryId: null, sort: 'recent' }

export function Catalog() {
  const { products, status, load } = useCatalogStore()
  const categories = useCategoryStore((state) => state.categories)
  const [filters, setFilters] = useState(initialFilters)
  const visible = useMemo(
    () => filterProducts(products, filters, categories),
    [products, filters, categories],
  )

  return (
    <section id="produtos" className={styles.catalog}>
      <h2>Produtos</h2>
      <CatalogToolbar filters={filters} onChange={setFilters} />

      {status === 'error' && (
        <EmptyState
          title="Não foi possível abrir o catálogo"
          text="O navegador bloqueou o acesso aos dados salvos."
        >
          <Button onClick={() => void load()}>Tentar de novo</Button>
        </EmptyState>
      )}

      {status === 'ready' && visible.length === 0 && (
        <EmptyState
          title="Nenhum produto encontrado"
          text="Tente outra palavra ou veja todas as categorias."
        >
          <Button onClick={() => setFilters(initialFilters)}>Ver todos os produtos</Button>
        </EmptyState>
      )}

      <div className={styles.grid} aria-busy={status === 'loading'}>
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
