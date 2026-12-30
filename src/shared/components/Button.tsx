import type { ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router'
import styles from './Button.module.css'

type Variant = 'fire' | 'outline' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
}

interface ButtonLinkProps extends LinkProps {
  variant?: Variant
}

const classFor = (variant: Variant, extra = '') => `${styles.button} ${styles[variant]} ${extra}`

export function Button({ variant = 'fire', type = 'button', className, ...props }: ButtonProps) {
  return <button type={type} className={classFor(variant, className)} {...props} />
}

export function ButtonLink({ variant = 'fire', className, ...props }: ButtonLinkProps) {
  return <Link className={classFor(variant, className as string)} {...props} />
}
