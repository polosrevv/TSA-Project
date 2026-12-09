import { useState } from 'react'
import styles from './DashboardDemo.module.css'

// Interactive preview of the teacher dashboard. The model suggests a next step
// for each student and says why; the teacher approves it or overrides it with
// their own choice. This is the "teacher stays in control" rule from CLAUDE.md.

type Row = {
  name: string
  skill: string
  /** Estimated mastery, 0-1. In the real app this comes from the student model. */
  mastery: number
  suggestion: string
  /** Why the model suggests it, in plain words. Teachers should never get a bare number. */
  reason: string
}

const rows: Row[] = [
  { name: 'Ava R.', skill: 'Loops', mastery: 0.86, suggestion: 'Move on to functions', reason: '9 of her last 10 answers correct' },
  { name: 'Diego M.', skill: 'Conditionals', mastery: 0.31, suggestion: 'Review conditionals', reason: 'Same elif mistake 3 times in a row' },
  { name: 'Priya S.', skill: 'Scope', mastery: 0.95, suggestion: 'Start recursion', reason: 'Scope mastered across 2 sessions' },
  { name: 'Noah K.', skill: 'Testing', mastery: 0.62, suggestion: 'Keep practicing testing', reason: 'Improving, up 18% this week' },
  { name: 'Maya L.', skill: 'Lists', mastery: 0.44, suggestion: 'Add a worked example', reason: 'Correct on easy questions only' },
]

// One scale for every mastery bar on the site.
type Band = 'help' | 'practicing' | 'ready'
const band = (m: number): Band => (m < 0.5 ? 'help' : m < 0.8 ? 'practicing' : 'ready')
const bandLabel: Record<Band, string> = { help: 'Needs help', practicing: 'Practicing', ready: 'Ready' }

const overrides = ['Assign a review set', 'Keep practicing', 'Move on anyway']

type Decision = { kind: 'approved' } | { kind: 'choosing' } | { kind: 'overridden'; choice: string }

export function DashboardDemo() {
  const [decisions, setDecisions] = useState<Record<string, Decision>>({})
  const set = (name: string, d: Decision | null) =>
    setDecisions((prev) => {
      const next = { ...prev }
      if (d) next[name] = d
      else delete next[name]
      return next
    })

  const needsHelp = rows.filter((r) => band(r.mastery) === 'help').length

  return (
    <div className={styles.card} aria-label="Preview of the teacher dashboard">
      <header className={styles.header}>
        <div>
          <p className={styles.className}>Intro to Python, period 3</p>
          <p className={styles.meta}>
            24 students, {needsHelp} need help today
          </p>
        </div>
        <ul className={styles.legend} aria-label="Mastery scale">
          {(Object.keys(bandLabel) as Band[]).map((b) => (
            <li key={b}>
              <span className={`${styles.swatch} ${styles[b]}`} />
              {bandLabel[b]}
            </li>
          ))}
        </ul>
        <p className={styles.code}>
          <span className={styles.codeLabel}>Class code</span>
          <span className={styles.codeValue}>PYTH-4821</span>
        </p>
      </header>

      <div className={styles.columns} aria-hidden="true">
        <span>Student</span>
        <span>Mastery</span>
        <span>Model suggests</span>
        <span>Your call</span>
      </div>

      <ul className={styles.rows}>
        {rows.map((r) => {
          const d = decisions[r.name]
          const b = band(r.mastery)
          const pct = Math.round(r.mastery * 100)
          return (
            <li key={r.name} className={`${styles.row} ${b === 'help' ? styles.flagged : ''}`}>
              <div className={styles.student}>
                <p className={styles.name}>{r.name}</p>
                <p className={styles.skill}>{r.skill}</p>
              </div>

              <div className={styles.mastery}>
                <div
                  className={styles.bar}
                  role="meter"
                  aria-label={`${r.name}, mastery of ${r.skill}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={pct}
                  aria-valuetext={`${pct}%, ${bandLabel[b]}`}
                >
                  <span className={styles[b]} style={{ width: `${pct}%` }} />
                </div>
                <span className={styles.pct}>{pct}%</span>
              </div>

              <div className={styles.suggestion}>
                <p className={styles.suggestText}>{r.suggestion}</p>
                <p className={styles.reason}>{r.reason}</p>
              </div>

              <div className={styles.call}>
                {!d && (
                  <>
                    <button type="button" className={styles.approve} onClick={() => set(r.name, { kind: 'approved' })}>
                      Approve
                    </button>
                    <button type="button" className={styles.override} onClick={() => set(r.name, { kind: 'choosing' })}>
                      Override
                    </button>
                  </>
                )}
                {d?.kind === 'choosing' && (
                  <div className={styles.choices} role="group" aria-label={`Override for ${r.name}`}>
                    {overrides.map((o) => (
                      <button key={o} type="button" onClick={() => set(r.name, { kind: 'overridden', choice: o })}>
                        {o}
                      </button>
                    ))}
                    <button type="button" className={styles.cancel} onClick={() => set(r.name, null)}>
                      Cancel
                    </button>
                  </div>
                )}
                {(d?.kind === 'approved' || d?.kind === 'overridden') && (
                  <p className={styles.decision}>
                    {d.kind === 'approved' ? 'Approved' : d.choice}
                    <button type="button" className={styles.undo} onClick={() => set(r.name, null)}>
                      Undo
                    </button>
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
