import { sectionLinks } from './sectionLinks'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.brand}>
        <span className={styles.logo}>codify</span>
        <span className={styles.tag}>A TSA Software Development project · 2027</span>
      </p>
      <nav aria-label="Footer" className={styles.links}>
        {sectionLinks.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        {/* Privacy page comes with auth, once we actually store student data. */}
        <a href="#privacy" aria-disabled="true">
          Privacy
        </a>
      </nav>
    </footer>
  )
}
