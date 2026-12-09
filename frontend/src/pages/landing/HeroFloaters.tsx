import type { CSSProperties, ReactNode } from 'react'
import { Icon } from '../../components/Icon'
import styles from './HeroFloaters.module.css'

// Small pieces of the real product floating in the margins beside the headline:
// moments from Ms. Rivera's class (a line of loop code, a passing test, a tutor
// hint, a mastery bar, the teacher's approval, the class code).
//
// They glide in from the edges on load and then stay put. Hovering one straightens
// it and lifts it off the page, like picking up a card.

type Floater = {
  side: 'left' | 'right'
  /** Distance from the page centre to the piece's inner edge, so it stays clear of the text. */
  x: number
  y: number
  tilt: number
  /** Lowest row: hidden on short screens, where the course card sits higher. */
  low?: boolean
  content: ReactNode
}

const floaters: Floater[] = [
  {
    side: 'left',
    x: 380,
    y: 40,
    tilt: -3,
    content: (
      <code className={styles.code}>
        <span className={styles.kw}>for</span> i <span className={styles.kw}>in</span> range(1, n + 1):
      </code>
    ),
  },
  {
    side: 'left',
    x: 430,
    y: 150,
    tilt: 2,
    content: (
      <p className={styles.test}>
        <span className={styles.pass}>PASS</span>
        <span className={styles.mono}>input 4 → 10</span>
      </p>
    ),
  },
  {
    side: 'left',
    x: 360,
    y: 250,
    tilt: -2,
    low: true,
    content: (
      <p className={styles.hint}>
        <span className={styles.hintIcon}>
          <Icon name="hint" size={15} />
        </span>
        <span>range() stops before its end number.</span>
      </p>
    ),
  },
  {
    side: 'right',
    x: 380,
    y: 30,
    tilt: 3,
    content: (
      <div className={styles.mastery}>
        <p>
          for loops <strong>86%</strong>
        </p>
        <span className={styles.bar}>
          <span style={{ width: '86%' }} />
        </span>
        <p className={styles.small}>Ready to move on</p>
      </div>
    ),
  },
  {
    side: 'right',
    x: 440,
    y: 150,
    tilt: -2,
    content: (
      <p className={styles.toast}>
        <span className={styles.ok}>
          <Icon name="check" size={14} />
        </span>
        <span>
          <strong>Ms. Rivera approved</strong>
          <br />
          Ava starts unit 3
        </span>
      </p>
    ),
  },
  {
    side: 'right',
    x: 370,
    y: 262,
    tilt: 2,
    low: true,
    content: (
      <p className={styles.classCode}>
        <span className={styles.small}>Class code</span>
        <span className={styles.mono}>PYTH-4821</span>
      </p>
    ),
  },
]

export function HeroFloaters() {
  return (
    <div className={styles.floaters} aria-hidden="true">
      {floaters.map((f, i) => (
        <div
          key={i}
          className={`${styles.floater} ${styles[f.side]} ${f.low ? styles.low : ''}`}
          style={
            {
              '--x': `${f.x}px`,
              '--y': `${f.y}px`,
              '--tilt': `${f.tilt}deg`,
              '--delay': `${250 + i * 90}ms`,
            } as CSSProperties
          }
        >
          <div className={styles.piece}>{f.content}</div>
        </div>
      ))}
    </div>
  )
}
