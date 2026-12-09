import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { Icon } from '../../components/Icon'
import { prefersReducedMotion } from '../../hooks/motion'
import styles from './HeroFloaters.module.css'

// Small pieces of the real product floating in the margins beside the headline:
// moments from Ms. Rivera's class (a line of loop code, a passing test, a tutor
// hint, a mastery bar, the teacher's approval, the class code).
//
// They glide in from the edges on load, then shift with the mouse at different
// depths (parallax): nearer pieces (bigger `depth`) move more. Nothing moves on its
// own after the entrance.

type Floater = {
  side: 'left' | 'right'
  /** Distance from the page centre to the piece's inner edge, so it stays clear of the text. */
  x: number
  y: number
  /** Parallax strength in px; also orders the entrance. */
  depth: number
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
    depth: 26,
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
    depth: 14,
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
    depth: 34,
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
    depth: 30,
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
    depth: 16,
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
    depth: 24,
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

const EASE = 0.08

export function HeroFloaters() {
  const ref = useRef<HTMLDivElement>(null)

  // Parallax: --px / --py (-1..1) follow the mouse across the window, eased per frame.
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const target = { x: 0, y: 0 }
    const now = { x: 0, y: 0 }
    let frame = 0
    const tick = () => {
      now.x += (target.x - now.x) * EASE
      now.y += (target.y - now.y) * EASE
      el.style.setProperty('--px', now.x.toFixed(4))
      el.style.setProperty('--py', now.y.toFixed(4))
      const settled = Math.abs(target.x - now.x) < 0.001 && Math.abs(target.y - now.y) < 0.001
      frame = settled ? 0 : requestAnimationFrame(tick)
    }
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1
      target.y = (e.clientY / window.innerHeight) * 2 - 1
      if (!frame) frame = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div ref={ref} className={styles.floaters} aria-hidden="true">
      {floaters.map((f, i) => (
        <div
          key={i}
          className={`${styles.floater} ${styles[f.side]} ${f.low ? styles.low : ''}`}
          style={
            {
              '--x': `${f.x}px`,
              '--y': `${f.y}px`,
              '--depth': f.depth,
              '--tilt': `${f.tilt}deg`,
              '--delay': `${250 + i * 90}ms`,
            } as CSSProperties
          }
        >
          {/* Two layers: the outer one moves with the mouse, the inner one does the entrance. */}
          <div className={styles.piece}>{f.content}</div>
        </div>
      ))}
    </div>
  )
}
