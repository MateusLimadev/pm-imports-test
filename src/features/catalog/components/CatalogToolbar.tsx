import { LayoutGrid, Search } from 'lucide-react'
import { categoryIcons } from '../lib/categoryIcons'
import type { ProductFilters, SortOrder } from '../lib/filterProducts'
import { useCategoryStore } from '../store/categoryStore'
import styles from './CatalogToolbar.module.css'

interface CatalogToolbarProps {
  filters: ProductFilters
  onChange: (filters: ProductFilters) => void
}

const sortLabels: Record<SortOrder, string> = {
  recent: 'Mais recentes',
  priceAsc: 'Menor preço',
  priceDesc: 'Maior preço',
}

export function CatalogToolbar({ filters, onChange }: CatalogToolbarProps) {
  const categories = useCategoryStore((state) => state.categories)
  const categoryOptions = [
    { id: null, name: 'Todos', Icon: LayoutGrid },
    ...categories.map(({ id, name, icon }) => ({ id, name, Icon: categoryIcons[icon].Icon })),
  ]

  return (
    <div className={styles.toolbar}>
      <label className={styles.search}>
        <Search size={18} aria-hidden />
        <input
          type="search"
          placeholder="Buscar produto"
          aria-label="Buscar produto"
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
        />
      </label>

      <select
        className={styles.sort}
        aria-label="Ordenar por"
        value={filters.sort}
        onChange={(event) => onChange({ ...filters, sort: event.target.value as SortOrder })}
      >
        {Object.entries(sortLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      <div className={styles.categories} role="group" aria-label="Categorias">
        {categoryOptions.map(({ id, name, Icon }) => (
          <button
            key={id ?? 'all'}
            type="button"
            aria-pressed={filters.categoryId === id}
            onClick={() => onChange({ ...filters, categoryId: id })}
          >
            <Icon size={26} strokeWidth={1.75} aria-hidden />
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
