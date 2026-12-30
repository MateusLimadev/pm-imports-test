import { Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import { ProductImage } from '@/features/catalog/components/ProductImage'
import { StockBadge } from '@/features/catalog/components/StockBadge'
import { getCategoryName } from '@/features/catalog/lib/categories'
import { getPrice, isOnSale } from '@/features/catalog/lib/pricing'
import { useCategoryStore } from '@/features/catalog/store/categoryStore'
import type { Product } from '@/features/catalog/types'
import { QuantityStepper } from '@/shared/components/QuantityStepper'
import { Switch } from '@/shared/components/Switch'
import { formatCents } from '@/shared/lib/money'
import styles from './ProductRow.module.css'

interface ProductRowProps {
  product: Product
  onChange: (product: Product) => void
  onDelete: () => void
}

export function ProductRow({ product, onChange, onDelete }: ProductRowProps) {
  const categories = useCategoryStore((state) => state.categories)

  return (
    <li className={styles.row}>
      <ProductImage product={product} />
      <div className={styles.name}>
        <h2>{product.name}</h2>
        <p>
          {getCategoryName(categories, product.categoryId)},{' '}
          <strong>{formatCents(getPrice(product))}</strong>
          {isOnSale(product) && ' em oferta'}
        </p>
        <StockBadge product={product} />
      </div>

      <div className={styles.control}>
        <span>Estoque</span>
        {product.options.length > 0 ? (
          <Link className={styles.variants} to={`/painel/produtos/${product.id}`}>
            {product.stock} em {product.variants.length} variações
          </Link>
        ) : (
          <QuantityStepper
            label={`Estoque de ${product.name}`}
            value={product.stock}
            min={0}
            onChange={(stock) => onChange({ ...product, stock })}
          />
        )}
      </div>

      <div className={styles.control}>
        <span>À venda</span>
        <Switch
          label={`${product.name} à venda`}
          isOn={product.isAvailable}
          onChange={(isAvailable) => onChange({ ...product, isAvailable })}
        />
      </div>

      <div className={styles.actions}>
        <Link to={`/painel/produtos/${product.id}`} aria-label={`Editar ${product.name}`}>
          <Pencil size={18} aria-hidden />
        </Link>
        <button type="button" onClick={onDelete} aria-label={`Excluir ${product.name}`}>
          <Trash2 size={18} aria-hidden />
        </button>
      </div>
    </li>
  )
}
