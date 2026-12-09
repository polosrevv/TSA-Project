import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { Button } from '../../components/Button'
import styles from './JoinBand.module.css'

const providers = ['Google', 'GitHub', 'Clever']

export function JoinBand() {
  const [code, setCode] = useState('')
  const navigate = useNavigate()

  // Only hands the code to the join page; checking it against the database
  // happens in the next feature, on the backend.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = code.trim().toUpperCase()
    navigate(trimmed ? `/join?code=${encodeURIComponent(trimmed)}` : '/join')
  }

  return (
    <section className={styles.wrap} aria-labelledby="join-title">
      <div className={styles.band}>
        <h2 id="join-title" className={styles.title}>
          Ready to make it?
        </h2>
        <p className={styles.sub}>
          Join your teacher’s class to start reading, practicing, and building. All you need is your class code.
        </p>

        <form className={styles.join} onSubmit={onSubmit}>
          <label htmlFor="class-code" className={styles.srOnly}>
            Class code
          </label>
          <input
            id="class-code"
            className={styles.input}
            placeholder="Class code, e.g. PYTH-4821"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
          <Button type="submit" variant="accent" arrow>
            Join class
          </Button>
        </form>

        <div className={styles.sso}>
          <span>or sign up with</span>
          {providers.map((p) => (
            <Button key={p} to={`/signup?provider=${p.toLowerCase()}`} variant="ghost-light" size="sm">
              {p}
            </Button>
          ))}
        </div>

        <Link to="/teach" className={styles.teach}>
          Teaching a class? Create one →
        </Link>
      </div>
    </section>
  )
}
