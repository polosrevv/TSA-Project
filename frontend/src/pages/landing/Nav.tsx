import { Link } from 'react-router'
import { Button } from '../../components/Button'
import sunIcon from '../../assets/icons/sun.svg'
import { sectionLinks } from './sectionLinks'
import styles from './Nav.module.css'

export function Nav() {
  return (
    <header className={styles.nav}>
      <Link to="/" className={styles.logo}>
        codify
      </Link>
      <nav aria-label="Sections" className={styles.links}>
        {sectionLinks.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className={styles.actions}>
        {/* Light is the default; dark theme is planned, so the toggle is disabled for now. */}
        <button type="button" className={styles.theme} disabled aria-label="Switch theme (dark mode coming soon)" title="Dark mode coming soon">
          <img src={sunIcon} width={18} height={18} alt="" />
        </button>
        <Link to="/login" className={styles.login}>
          Log in
        </Link>
        <Button to="/signup" size="sm">
          Sign up
        </Button>
      </div>
    </header>
  )
}
