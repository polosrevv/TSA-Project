import { Link } from 'react-router'
import { Logo } from '../../components/Logo'
import { sectionLinks } from './sectionLinks'
import styles from './Footer.module.css'

const getStarted = [
  { to: '/join', label: 'Join a class' },
  { to: '/signup', label: 'Sign up' },
  { to: '/teach', label: 'Create a class' },
  { to: '/login', label: 'Log in' },
]

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <Logo size={22} />
        <p className={styles.tag}>A coding classroom that knows what each student knows.</p>
        <p className={styles.small}>A TSA Software Development project, 2027.</p>
      </div>

      <nav aria-label="Page sections" className={styles.col}>
        <p className={styles.heading}>On this page</p>
        {sectionLinks.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>

      <nav aria-label="Get started" className={styles.col}>
        <p className={styles.heading}>Get started</p>
        {getStarted.map((l) => (
          <Link key={l.to} to={l.to}>
            {l.label}
          </Link>
        ))}
      </nav>

      <div className={styles.col}>
        <p className={styles.heading}>Student data</p>
        <p className={styles.small}>
          Codify stores answers to estimate what each student knows, and shows that estimate to the student and
          their teacher.
        </p>
        {/* The privacy page comes with auth, once we actually store student data. */}
        <span className={styles.soon}>Privacy policy coming soon</span>
      </div>
    </footer>
  )
}
