import { useState, type FormEvent } from 'react'
import { useCategoryStore } from '@/features/catalog/store/categoryStore'
import type { Product } from '@/features/catalog/types'
import { Button, ButtonLink } from '@/shared/components/Button'
import { Field } from '@/shared/components/Field'
import {
  toFormValues,
  toProduct,
  validateProductForm,
  type ProductFormValues,
} from '../lib/productForm'
import { PhotoPicker } from './PhotoPicker'
import { VariantEditor } from './VariantEditor'
import styles from './ProductForm.module.css'

interface ProductFormProps {
  product?: Product
  onSave: (product: Product) => Promise<void>
}

export function ProductForm({ product, onSave }: ProductFormProps) {
  const categories = useCategoryStore((state) => state.categories)
  const [values, setValues] = useState(() => toFormValues(product))
  const [showErrors, setShowErrors] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const errors = showErrors ? validateProductForm(values) : {}

  const update = (changes: Partial<ProductFormValues>) =>
    setValues((current) => ({ ...current, ...changes }))

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setShowErrors(true)
    if (Object.keys(validateProductForm(values)).length > 0) return

    setIsSaving(true)
    await onSave(toProduct(values, product))
    setIsSaving(false)
  }

  return (
    <form className={styles.form} onSubmit={(event) => void handleSubmit(event)} noValidate>
      <h1>{product ? 'Editar produto' : 'Cadastrar produto'}</h1>

      <PhotoPicker images={values.images} onChange={(images) => update({ images })} />

      <div className={styles.fields}>
        <Field label="Nome" error={errors.name}>
          <input
            name="name"
            value={values.name}
            onChange={(event) => update({ name: event.target.value })}
          />
        </Field>

        <div className={styles.columns}>
          <Field label="Preço (R$)" error={errors.price}>
            <input
              name="price"
              inputMode="decimal"
              placeholder="129,90"
              value={values.price}
              onChange={(event) => update({ price: event.target.value })}
            />
          </Field>
          <Field
            label="Preço em oferta (opcional)"
            hint="Deixe vazio para vender pelo preço normal."
            error={errors.salePrice}
          >
            <input
              name="salePrice"
              inputMode="decimal"
              placeholder="99,90"
              value={values.salePrice}
              onChange={(event) => update({ salePrice: event.target.value })}
            />
          </Field>
        </div>

        {values.options.length === 0 && (
          <Field label="Estoque" error={errors.stock}>
            <input
              name="stock"
              inputMode="numeric"
              placeholder="10"
              value={values.stock}
              onChange={(event) => update({ stock: event.target.value })}
            />
          </Field>
        )}

        <VariantEditor
          options={values.options}
          variantStocks={values.variantStocks}
          error={errors.options}
          onChange={update}
        />

        <div className={styles.columns}>
          <Field label="Categoria">
            <select
              name="category"
              value={values.categoryId}
              onChange={(event) => update({ categoryId: event.target.value })}
            >
              {categories.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Situação" hint="Com estoque zero, aparece como esgotado.">
            <select
              name="availability"
              value={values.isAvailable ? 'available' : 'soldOut'}
              onChange={(event) => update({ isAvailable: event.target.value === 'available' })}
            >
              <option value="available">Disponível</option>
              <option value="soldOut">Esgotado</option>
            </select>
          </Field>
        </div>

        <Field label="Descrição">
          <textarea
            name="description"
            value={values.description}
            onChange={(event) => update({ description: event.target.value })}
          />
        </Field>

        <div className={styles.actions}>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? 'Salvando' : 'Salvar produto'}
          </Button>
          <ButtonLink to="/painel" variant="outline">
            Cancelar
          </ButtonLink>
        </div>
      </div>
    </form>
  )
}
