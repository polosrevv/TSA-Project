import { Link } from 'react-router'
import styles from './Logo.module.css'

// Wordmark with a station ring: the same mark as the favicon and the section bullets.
export function Logo({ size = 24 }: { size?: number }) {
  return (
    <Link to="/" className={styles.logo} style={{ fontSize: size }} aria-label="Codify home">
      <span className={styles.mark} aria-hidden="true" />
      codify
    </Link>
  )
}
