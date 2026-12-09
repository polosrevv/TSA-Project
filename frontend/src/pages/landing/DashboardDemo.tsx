import { useState } from 'react'
import styles from './DashboardDemo.module.css'

// Interactive preview of the teacher dashboard. The model suggests a next step
// for each student; the teacher approves or overrides it. This is the "teacher
// stays in control" rule from CLAUDE.md, shown on the landing page.

type Row = {
  name: string
  skill: string
  /** Estimated mastery, 0–1. In the real app this comes from the student model. */
  mastery: number
  barColor: 'blue' | 'red' | 'green'
  suggestion: string
  stuck?: boolean
}

const rows: Row[] = [
  { name: 'Ava R.', skill: 'Loops', mastery: 70 / 84, barColor: 'blue', suggestion: 'Move on to Functions' },
  { name: 'Diego M.', skill: 'Conditionals', mastery: 28 / 84, barColor: 'red', suggestion: 'Practice Conditionals', stuck: true },
  { name: 'Priya S.', skill: 'Scope', mastery: 1, barColor: 'red', suggestion: 'Start Recursion' },
  { name: 'Noah K.', skill: 'Testing', mastery: 52 / 84, barColor: 'green', suggestion: 'Stay on Testing' },
]

type Decision = 'approved' | 'overridden'

export function DashboardDemo() {
  const [decisions, setDecisions] = useState<Record<string, Decision>>({})
  const decide = (name: string, d: Decision) => setDecisions((prev) => ({ ...prev, [name]: d }))
  const undo = (name: string) =>
    setDecisions((prev) => {
      const next = { ...prev }
      delete next[name]
      return next
    })

  return (
    <div className={styles.card} aria-label="Preview of the teacher dashboard">
      <header className={styles.header}>
        <div>
          <p className={styles.className}>Period 3 · Intro to Python</p>
          <p className={styles.meta}>24 students · 3 need a look</p>
        </div>
        <p className={styles.code}>
          <span className={styles.codeLabel}>CLASS CODE</span>
          <span className={styles.codeValue}>PYTH-4821</span>
        </p>
      </header>

      <ul className={styles.rows}>
        {rows.map((r) => {
          const decision = decisions[r.name]
          return (
            <li key={r.name} className={`${styles.row} ${r.stuck ? styles.stuck : ''}`}>
              <div className={styles.student}>
                <p className={styles.name}>
                  {r.name}
                  {r.stuck && <span className={styles.stuckPill}>STUCK</span>}
                </p>
                <p className={styles.skill}>{r.skill}</p>
              </div>

              <div
                className={styles.bar}
                role="meter"
                aria-label={`${r.name} mastery of ${r.skill}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(r.mastery * 100)}
              >
                <span style={{ width: `${r.mastery * 100}%`, background: `var(--line-${r.barColor})` }} />
              </div>

              <div className={styles.suggestion}>
                <p className={styles.suggestLabel}>MODEL SUGGESTS</p>
                <p className={styles.suggestText}>{r.suggestion}</p>
              </div>

              {decision ? (
                <p className={styles.decision}>
                  {decision === 'approved' ? 'Approved ✓' : 'Overridden'}
                  <button type="button" className={styles.undo} onClick={() => undo(r.name)}>
                    Undo
                  </button>
                </p>
              ) : (
                <div className={styles.actions}>
                  <button type="button" className={styles.approve} onClick={() => decide(r.name, 'approved')}>
                    Approve
                  </button>
                  <button type="button" className={styles.override} onClick={() => decide(r.name, 'overridden')}>
                    Override
                  </button>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
