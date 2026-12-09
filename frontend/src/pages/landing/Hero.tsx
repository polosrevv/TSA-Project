import { useEffect, useState } from 'react'
import { Button } from '../../components/Button'
import { prefersReducedMotion } from '../../hooks/motion'
import { CourseOverview } from './CourseOverview'
import { HeroFloaters } from './HeroFloaters'
import styles from './Hero.module.css'

const LINES = ['Learn to code', 'by writing code.']
const TOTAL = LINES.join('').length
// Index of each line's first character within the whole headline.
const STARTS = LINES.map((_, i) => LINES.slice(0, i).join('').length)
const CHAR_MS = 24

// The page's one orchestrated moment, all starting on load so the page is never empty:
//   - the headline types itself like code in an editor
//   - meanwhile the course card assembles under it
//   - last, the card's transit line runs to "You are here"
// The subcopy and buttons are visible from the first frame.
// With reduced motion, everything is shown in its final state immediately.
export function Hero() {
  const [typed, setTyped] = useState(() => (prefersReducedMotion() ? TOTAL : 0))
  const done = typed >= TOTAL

  useEffect(() => {
    if (done) return
    const id = setTimeout(() => setTyped((n) => n + 1), CHAR_MS)
    return () => clearTimeout(id)
  }, [typed, done])

  // The caret blinks for a few seconds after typing, then is removed.
  const [caretGone, setCaretGone] = useState(false)
  useEffect(() => {
    if (!done) return
    const id = setTimeout(() => setCaretGone(true), 3000)
    return () => clearTimeout(id)
  }, [done])

  return (
    <section className={styles.hero}>
      <HeroFloaters />
      {/* Screen readers get the whole headline at once; the typed characters are visual only. */}
      <h1 className={styles.headline} aria-label={LINES.join(' ')}>
        {LINES.map((line, li) => {
          const start = STARTS[li]
          return (
            <span key={line} className={styles.line} aria-hidden="true">
              {[...line].map((ch, i) => (
                <span key={i} className={start + i < typed ? undefined : styles.hidden}>
                  {/* Caret sits right before the next character to be typed. */}
                  {start + i === typed && <span className={styles.caret} />}
                  {ch}
                </span>
              ))}
              {/* When finished, the caret rests after the last character. */}
              {done && !caretGone && li === LINES.length - 1 && <span className={`${styles.caret} ${styles.caretDone}`} />}
            </span>
          )
        })}
      </h1>

      <div className={styles.after}>
        <p className={styles.sub}>
          Codify keeps track of what each student knows, skill by skill, and suggests what to practice next. Your
          teacher stays in charge of every step.
        </p>
        <div className={styles.ctas}>
          <Button to="/signup">Sign up free</Button>
          <Button to="/join" variant="secondary">
            I have a class code
          </Button>
        </div>
      </div>

      <CourseOverview />
    </section>
  )
}
