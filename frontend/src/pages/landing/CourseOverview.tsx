import type { CSSProperties } from 'react'
import { lineVars, units as courseUnits } from './units'
import styles from './CourseOverview.module.css'

// Static preview of the student's course view: units on the left, the current
// lesson's learning cycle on the right (drawn as a transit line), and the unit
// project below. It mirrors the real flow we'll build: read, check, practice, build.
//
// On load the card assembles itself while the headline types, then the line runs
// from the first stop to "You are here". Timing lives in CSS via the --d (delay) variable.

type UnitStatus = 'done' | 'current' | 'upcoming'

const CURRENT_UNIT = 2
const units = courseUnits.map((u) => ({
  ...u,
  status: (u.n < CURRENT_UNIT ? 'done' : u.n === CURRENT_UNIT ? 'current' : 'upcoming') as UnitStatus,
}))

const unitStatus = (u: (typeof units)[number]) =>
  u.status === 'done' ? 'Done' : u.status === 'current' ? 'Lesson 3 of 5' : u.n === CURRENT_UNIT + 1 ? 'Up next' : 'Later'

type StopState = 'done' | 'current' | 'next'

const stages: { stop: string; title: string; detail: string; status: string; state: StopState }[] = [
  { stop: 'Read', title: 'Counting with range()', detail: 'Short reading, 3 examples', status: 'Done', state: 'done' },
  { stop: 'Check', title: 'Quick check', detail: '5 questions on the reading', status: '4 of 5 right', state: 'done' },
  { stop: 'Practice', title: 'Loop practice', detail: '6 problems you run in the browser', status: 'On problem 4 of 6', state: 'current' },
  { stop: 'Build', title: 'Guess the number', detail: 'A small game that uses loops', status: 'Unlocks after practice', state: 'next' },
]

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function CourseOverview() {
  return (
    <figure
      className={styles.card}
      // The current unit's line colour drives the highlight, the transit line and the "You are here" stop.
      style={{ ...d(0), '--unit-line': `var(--line-${courseUnits[CURRENT_UNIT - 1].line})` } as CSSProperties}
      aria-label="Preview of a student's course page"
    >
      <header className={`${styles.header} ${styles.piece}`} style={d(80)}>
        <p className={styles.course}>
          Intro to Python <span className={styles.period}>Ms. Rivera, period 3</span>
        </p>
        <p className={styles.badge}>
          <span className={styles.eye} aria-hidden="true" />
          Student view, preview
        </p>
      </header>

      <div className={styles.body}>
        <aside>
          <p className={`${styles.label} ${styles.piece}`} style={d(140)}>
            Units
          </p>
          <ol className={styles.units}>
            {units.map((u, i) => (
              <li
                key={u.n}
                className={`${styles.unit} ${styles.piece} ${u.status === 'current' ? styles.unitCurrent : ''}`}
                style={{ ...d(180 + i * 50), ...lineVars(u.line) } as CSSProperties}
              >
                <span className={styles.unitNum}>{u.n}</span>
                <span>
                  <span className={styles.unitTitle}>{u.title}</span>
                  <span className={styles.unitStatus}>{unitStatus(u)}</span>
                </span>
              </li>
            ))}
          </ol>
        </aside>

        <div className={styles.lesson}>
          <div className={styles.piece} style={d(260)}>
            <p className={styles.label}>Unit 2, lesson 3 of 5</p>
            <p className={styles.lessonTitle}>Repeat with for loops</p>
            <p className={styles.lessonSub}>Use for and range() to run the same code a set number of times.</p>
          </div>

          <ol className={styles.stages}>
            {stages.map((s, i) => (
              <li key={s.stop} className={styles.stage} data-state={s.state}>
                {/* The transit line: a stop per stage, and a segment to the next stop. */}
                <div className={styles.track}>
                  <span className={styles.stop} style={d(720 + i * 240)} />
                  <span className={styles.stopName} style={d(720 + i * 240)}>
                    {s.stop}
                  </span>
                  {s.state === 'current' && (
                    <span className={styles.here} style={d(720 + i * 240 + 120)}>
                      You are here
                    </span>
                  )}
                  {i < stages.length - 1 && <span className={styles.segment} style={d(750 + i * 240)} />}
                </div>
                <div className={`${styles.stageCard} ${styles.piece}`} style={d(340 + i * 60)}>
                  <span className={styles.stageTitle}>{s.title}</span>
                  <span className={styles.small}>{s.detail}</span>
                  <span className={`${styles.small} ${styles.status}`}>{s.status}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className={`${styles.project} ${styles.piece}`} style={d(580)}>
            <div>
              <p className={styles.projectEyebrow}>Unit 2 project</p>
              <p className={styles.projectTitle}>Build a quiz game</p>
              <p className={styles.projectSub}>Uses if/else and loops from this unit, plus input() and strings from unit 1</p>
            </div>
            <p className={styles.projectStatus}>Opens after lesson 5</p>
          </div>
        </div>
      </div>
    </figure>
  )
}
