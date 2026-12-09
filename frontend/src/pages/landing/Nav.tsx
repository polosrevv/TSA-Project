import { useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { Button } from '../../components/Button'
import { Logo } from '../../components/Logo'
import sunIcon from '../../assets/icons/sun.svg'
import { sectionLinks } from './sectionLinks'
import styles from './Nav.module.css'

/** Id of the section crossing the middle of the screen, if any. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
          else setActive((cur) => (cur === e.target.id ? null : cur))
        }
      },
      // A thin band across the middle of the viewport.
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [ids])
  return active
}

const ids = sectionLinks.map((l) => l.href.slice(1))

export function Nav() {
  const active = useActiveSection(ids)

  return (
    <header className={styles.nav}>
      <div className={styles.logo}>
        <Logo />
      </div>
      <nav aria-label="Sections" className={styles.links}>
        {sectionLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={active === l.href.slice(1) ? styles.active : undefined}
            aria-current={active === l.href.slice(1) ? 'location' : undefined}
            style={{ '--line': `var(--line-${l.line})` } as CSSProperties}
          >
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
