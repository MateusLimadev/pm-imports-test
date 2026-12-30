import { Minus, Plus } from 'lucide-react'
import styles from './QuantityStepper.module.css'

interface QuantityStepperProps {
  /** Descreve o que está sendo contado, para leitores de tela. */
  label: string
  value: number
  min?: number
  max?: number
  onChange: (value: number) => void
}

export function QuantityStepper({
  label,
  value,
  min = 1,
  max = Infinity,
  onChange,
}: QuantityStepperProps) {
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      <button
        type="button"
        aria-label="Diminuir"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={16} aria-hidden />
      </button>
      <output>{value}</output>
      <button
        type="button"
        aria-label="Aumentar"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={16} aria-hidden />
      </button>
    </div>
  )
}
