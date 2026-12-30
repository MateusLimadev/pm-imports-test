import { isValueInStock } from '../lib/variants'
import type { Product } from '../types'
import styles from './OptionPicker.module.css'

interface OptionPickerProps {
  product: Product
  /** Um valor por opção; vazio enquanto o cliente não escolher. */
  selection: string[]
  onChange: (selection: string[]) => void
}

export function OptionPicker({ product, selection, onChange }: OptionPickerProps) {
  /** Tocar de novo no valor escolhido desfaz a escolha. */
  const toggle = (optionIndex: number, value: string) =>
    onChange(
      selection.map((current, index) => {
        if (index !== optionIndex) return current
        return current === value ? '' : value
      }),
    )

  return (
    <div className={styles.options}>
      {product.options.map((option, index) => (
        <div key={option.name} role="group" aria-label={option.name}>
          <p>
            {option.name}
            {selection[index] && <strong>: {selection[index]}</strong>}
          </p>
          <div className={styles.values}>
            {option.values.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={selection[index] === value}
                disabled={!isValueInStock(product, selection, index, value)}
                onClick={() => toggle(index, value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
