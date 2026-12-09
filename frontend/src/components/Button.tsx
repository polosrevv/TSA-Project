import type { ReactNode } from 'react'
import { Link } from 'react-router'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary' | 'accent' | 'ghost-light'
type Size = 'sm' | 'lg'

type Props = {
  variant?: Variant
  size?: Size
  children: ReactNode
  /** Arrow after the label; its colour follows the variant (yellow on primary). */
  arrow?: boolean
} & ({ to: string; type?: never; onClick?: never } | { to?: never; type?: 'button' | 'submit'; onClick?: () => void })

// Pill-shaped button from the design. Renders a router <Link> when given `to`,
// otherwise a real <button>, so links and actions stay semantically correct.
export function Button({ variant = 'primary', size = 'lg', arrow, children, ...rest }: Props) {
  const className = `${styles.button} ${styles[variant]} ${styles[size]}`
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      )}
    </>
  )

  if (rest.to !== undefined) {
    return (
      <Link to={rest.to} className={className}>
        {content}
      </Link>
    )
  }
  return (
    <button type={rest.type ?? 'button'} onClick={rest.onClick} className={className}>
      {content}
    </button>
  )
}
