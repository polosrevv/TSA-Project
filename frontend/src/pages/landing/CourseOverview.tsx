import type { CSSProperties } from 'react'
import styles from './CourseOverview.module.css'

// Static preview of the student's course view: units on the left, the current
// lesson's learning cycle on the right (drawn as a transit line), and the unit
// project below. It mirrors the real flow we'll build: read, check, practice, build.
//
// When `play` turns true the card assembles itself and the line runs from the
// first stop to "You are here". Timing lives in CSS through the --d (delay) variable.

type UnitStatus = 'done' | 'current' | 'upcoming'

const units: { n: number; title: string; status: UnitStatus }[] = [
  { n: 1, title: 'Python foundations', status: 'done' },
  { n: 2, title: 'Decisions and loops', status: 'current' },
  { n: 3, title: 'Functions and data', status: 'upcoming' },
  { n: 4, title: 'Build with Python', status: 'upcoming' },
]

const unitStatus: Record<UnitStatus, string> = {
  done: 'Completed',
  current: 'In progress',
  upcoming: 'Coming up',
}

type StopState = 'done' | 'current' | 'next'

const stages: { stop: string; title: string; detail: string; status: string; state: StopState }[] = [
  { stop: 'Read', title: 'How loops work', detail: 'Short reading with examples', status: 'Completed', state: 'done' },
  { stop: 'Check', title: 'Check your understanding', detail: 'Questions on the reading', status: '4 of 4 correct', state: 'done' },
  { stop: 'Practice', title: 'Write and run Python', detail: 'Live feedback as you work', status: 'Continue practice', state: 'current' },
  { stop: 'Build', title: 'Number guessing game', detail: 'A project using loops', status: 'After practice', state: 'next' },
]

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function CourseOverview({ play }: { play: boolean }) {
  return (
    <figure className={styles.card} data-play={play} style={d(0)} aria-label="Preview of a student's course page">
      <header className={`${styles.header} ${styles.piece}`} style={d(150)}>
        <div>
          <p className={styles.period}>Period 3</p>
          <p className={styles.course}>Intro to Python</p>
        </div>
        <p className={styles.badge}>Teacher-led course</p>
      </header>

      <div className={styles.body}>
        <aside>
          <p className={`${styles.label} ${styles.piece}`} style={d(250)}>
            Units
          </p>
          <ol className={styles.units}>
            {units.map((u, i) => (
              <li
                key={u.n}
                className={`${styles.unit} ${styles.piece} ${u.status === 'current' ? styles.unitCurrent : ''}`}
                style={d(300 + i * 80)}
              >
                <span className={styles.unitNum}>{u.n}</span>
                <span>
                  <span className={styles.unitTitle}>{u.title}</span>
                  <span className={styles.unitStatus}>{unitStatus[u.status]}</span>
                </span>
              </li>
            ))}
          </ol>
        </aside>

        <div className={styles.lesson}>
          <div className={styles.piece} style={d(550)}>
            <p className={styles.label}>Unit 2, lesson 3</p>
            <p className={styles.lessonTitle}>Make it repeat with loops</p>
            <p className={styles.lessonSub}>Read the idea. Check it. Try it. Build something with it.</p>
          </div>

          <ol className={styles.stages}>
            {stages.map((s, i) => (
              <li key={s.stop} className={styles.stage} data-state={s.state}>
                {/* The transit line: a stop per stage, and a segment to the next stop. */}
                <div className={styles.track}>
                  <span className={styles.stop} style={d(1300 + i * 480)} />
                  <span className={styles.stopName} style={d(1300 + i * 480)}>
                    {s.stop}
                  </span>
                  {s.state === 'current' && (
                    <span className={styles.here} style={d(1300 + i * 480 + 150)}>
                      You are here
                    </span>
                  )}
                  {i < stages.length - 1 && <span className={styles.segment} style={d(1350 + i * 480)} />}
                </div>
                <div className={`${styles.stageCard} ${styles.piece}`} style={d(700 + i * 90)}>
                  <span className={styles.stageTitle}>{s.title}</span>
                  <span className={styles.small}>{s.detail}</span>
                  <span className={`${styles.small} ${styles.status}`}>{s.status}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className={`${styles.project} ${styles.piece}`} style={d(1100)}>
            <div>
              <p className={styles.projectEyebrow}>Unit 2 project</p>
              <p className={styles.projectTitle}>Build an interactive quiz</p>
              <p className={styles.projectSub}>Uses loops, conditionals and everything from unit 1</p>
            </div>
            <p className={styles.projectStatus}>Your teacher assigns it next</p>
          </div>
        </div>
      </div>
    </figure>
  )
}
