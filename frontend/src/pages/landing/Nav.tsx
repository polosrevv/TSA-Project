import { useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { Button } from '../../components/Button'
import { Logo } from '../../components/Logo'
import { sectionLinks } from './sectionLinks'
import styles from './Nav.module.css'

const ids = sectionLinks.map((l) => l.href.slice(1))

/**
 * Id of the section that the middle of the screen is inside, if any.
 * Measured directly on scroll (once per frame), so it never lags behind.
 */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const mid = window.innerHeight / 2
      const hit = ids.find((id) => {
        const r = document.getElementById(id)?.getBoundingClientRect()
        return r && r.top <= mid && r.bottom > mid
      })
      setActive(hit ?? null)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return active
}

export function Nav() {
  const active = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)

  // Close the phone menu with Escape.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const links = sectionLinks.map((l) => {
    const isActive = active === l.href.slice(1)
    return (
      <a
        key={l.href}
        href={l.href}
        className={isActive ? styles.active : undefined}
        aria-current={isActive ? 'location' : undefined}
        style={{ '--line': `var(--line-${l.line})` } as CSSProperties}
        onClick={() => setMenuOpen(false)}
      >
        {l.label}
      </a>
    )
  })

  return (
    <header className={styles.nav}>
      <div className={styles.logo}>
        <Logo />
      </div>
      <nav aria-label="Sections" className={styles.links}>
        {links}
      </nav>
      <div className={styles.actions}>
        <Link to="/login" className={styles.login}>
          Log in
        </Link>
        <Button to="/signup" size="sm">
          Sign up
        </Button>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Sections" className={styles.mobileMenu}>
          {links}
          <Link to="/login" onClick={() => setMenuOpen(false)}>
            Log in
          </Link>
        </nav>
      )}
    </header>
  )
}
