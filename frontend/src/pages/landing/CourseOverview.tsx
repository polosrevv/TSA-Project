import type { CSSProperties } from 'react'
import styles from './CourseOverview.module.css'

// Static preview of the student's course view: units on the left, the current
// lesson's 4-step learning cycle on the right, and the unit project below.
// This mirrors the real learning flow we'll build (read → check → practice → build).

type UnitStatus = 'done' | 'current' | 'upcoming'

const units: { n: string; title: string; status: UnitStatus }[] = [
  { n: '01', title: 'Python foundations', status: 'done' },
  { n: '02', title: 'Decisions & loops', status: 'current' },
  { n: '03', title: 'Functions & data', status: 'upcoming' },
  { n: '04', title: 'Build with Python', status: 'upcoming' },
]

const statusLabel: Record<UnitStatus, string> = {
  done: 'Completed',
  current: 'In progress',
  upcoming: 'Coming up',
}

type Stage = {
  step: string
  title: string
  detail: string
  status: string
  accent: 'blue' | 'red' | 'green' | 'yellow'
  current?: boolean
}

const stages: Stage[] = [
  { step: '01 / READ', title: 'How loops work', detail: 'Short reading + examples', status: 'Completed', accent: 'blue' },
  { step: '02 / CHECK', title: 'Check your understanding', detail: 'MCQs on the reading', status: '4 of 4 correct', accent: 'red' },
  {
    step: '03 / PRACTICE',
    title: 'Write & run Python',
    detail: 'Live feedback as you work',
    status: 'Continue practice →',
    accent: 'green',
    current: true,
  },
  { step: '04 / BUILD', title: 'Number guessing game', detail: 'A project using loops', status: 'After practice', accent: 'yellow' },
]

export function CourseOverview() {
  return (
    <figure className={styles.card} aria-label="Preview of a student's course page">
      <header className={styles.header}>
        <div>
          <p className={styles.mono}>INTRO TO PYTHON</p>
          <p className={styles.course}>Period 3 · Your classroom</p>
        </div>
        <p className={styles.badge}>TEACHER-LED COURSE</p>
      </header>

      <div className={styles.body}>
        <aside>
          <p className={`${styles.mono} ${styles.label}`}>YOUR UNITS</p>
          <ol className={styles.units}>
            {units.map((u) => (
              <li key={u.n} className={`${styles.unit} ${u.status === 'current' ? styles.unitCurrent : ''}`}>
                <span className={styles.unitNum}>{u.n}</span>
                <span>
                  <span className={styles.unitTitle}>{u.title}</span>
                  <span className={styles.unitStatus}>{statusLabel[u.status]}</span>
                </span>
              </li>
            ))}
          </ol>
        </aside>

        <div className={styles.lesson}>
          <p className={`${styles.mono} ${styles.label}`}>UNIT 02 / LESSON 03</p>
          <p className={styles.lessonTitle}>Make it repeat with loops</p>
          <p className={styles.lessonSub}>Read the idea. Check it. Try it. Build something with it.</p>

          <ol className={styles.stages}>
            {stages.map((s) => (
              <li
                key={s.step}
                className={`${styles.stage} ${s.current ? styles.stageCurrent : ''}`}
                style={{ '--accent': `var(--line-${s.accent})` } as CSSProperties}
              >
                <span className={`${styles.mono} ${styles.label}`}>{s.step}</span>
                <span className={styles.stageTitle}>{s.title}</span>
                <span className={styles.small}>{s.detail}</span>
                <span className={`${styles.small} ${s.current ? styles.stageAction : ''}`}>{s.status}</span>
              </li>
            ))}
          </ol>

          <div className={styles.project}>
            <div>
              <p className={styles.projectEyebrow}>UNIT 02 PROJECT</p>
              <p className={styles.projectTitle}>Build an interactive quiz</p>
              <p className={styles.projectSub}>Loops + conditionals + Unit 01 foundations</p>
            </div>
            <p className={styles.projectStatus}>Teacher assigns next</p>
          </div>
        </div>
      </div>
    </figure>
  )
}
