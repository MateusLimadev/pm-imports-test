import { ArrowLeft, ShoppingCart, Zap } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { useBuyNow } from '@/features/cart/hooks/useBuyNow'
import { useCartStore } from '@/features/cart/store/cartStore'
import { PolicyList } from '@/features/info/components/PolicyList'
import { Button } from '@/shared/components/Button'
import { QuantityStepper } from '@/shared/components/QuantityStepper'
import { useToastStore } from '@/shared/lib/toastStore'
import { getCategoryName } from '../lib/categories'
import { getSellableStock } from '../lib/productRules'
import { getItemStock, getVariantId } from '../lib/variants'
import { useCategoryStore } from '../store/categoryStore'
import type { Product } from '../types'
import { OptionPicker } from './OptionPicker'
import { Price } from './Price'
import { ProductImage } from './ProductImage'
import { StockGauge } from './StockGauge'
import styles from './ProductDetails.module.css'

export function ProductDetails({ product }: { product: Product }) {
  const [imageIndex, setImageIndex] = useState(0)
  const [chosenQuantity, setQuantity] = useState(1)
  const [selection, setSelection] = useState(() => product.options.map(() => ''))
  const [showMissing, setShowMissing] = useState(false)
  const categories = useCategoryStore((state) => state.categories)
  const buyNow = useBuyNow()
  const add = useCartStore((state) => state.add)
  const showToast = useToastStore((state) => state.show)

  const missing = product.options.filter((_, index) => !selection[index])
  const hasVariant = product.options.length > 0 && missing.length === 0
  const variantId = hasVariant ? getVariantId(selection) : undefined
  const stock = getItemStock(product, variantId)
  const quantity = Math.min(chosenQuantity, Math.max(1, stock))
  const isSoldOut = getSellableStock(product) === 0

  /** Só continua depois que o cliente escolher todas as opções. */
  const withSelection = (action: () => void) => () => {
    setShowMissing(missing.length > 0)
    if (missing.length === 0) action()
  }

  const handleAdd = withSelection(() => {
    add(product, quantity, variantId)
    showToast('Adicionado ao carrinho.')
  })

  return (
    <div className={styles.page}>
      <title>{`${product.name} | PM Imports`}</title>
      <Link to="/#produtos" className={styles.back}>
        <ArrowLeft size={18} aria-hidden /> Todos os produtos
      </Link>

      <div className={styles.gallery}>
        <ProductImage product={product} index={imageIndex} isDimmed={isSoldOut} />
        {product.images.length > 1 && (
          <div className={styles.thumbnails}>
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={`Ver foto ${index + 1}`}
                aria-pressed={index === imageIndex}
                onClick={() => setImageIndex(index)}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={styles.info}>
        <p className={styles.category}>{getCategoryName(categories, product.categoryId)}</p>
        <h1>{product.name}</h1>
        <StockGauge product={{ ...product, stock }} />
        <div className={styles.price}>
          <Price product={product} />
        </div>
        <p className={styles.description}>{product.description}</p>

        {isSoldOut ? (
          <p>Este produto está esgotado no momento.</p>
        ) : (
          <>
            {product.options.length > 0 && (
              <OptionPicker product={product} selection={selection} onChange={setSelection} />
            )}
            {showMissing && missing.length > 0 && (
              <p className={styles.missing} role="alert">
                Falta escolher: {missing.map(({ name }) => name.toLowerCase()).join(' e ')}.
              </p>
            )}
            <div className={styles.actions}>
              <QuantityStepper
                label="Quantidade"
                value={quantity}
                max={stock}
                onChange={setQuantity}
              />
              <Button onClick={withSelection(() => buyNow(product, quantity, variantId))}>
                <Zap size={18} aria-hidden /> Comprar agora
              </Button>
              <Button variant="outline" onClick={handleAdd}>
                <ShoppingCart size={18} aria-hidden /> Adicionar ao carrinho
              </Button>
            </div>
          </>
        )}
        <div className={styles.policies}>
          <PolicyList />
        </div>
      </div>
    </div>
  )
}
