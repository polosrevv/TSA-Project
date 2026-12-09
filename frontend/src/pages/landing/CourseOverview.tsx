import { useEffect, useRef, type CSSProperties } from 'react'
import { prefersReducedMotion } from '../../hooks/motion'
import { lineVars, units as courseUnits } from './units'
import styles from './CourseOverview.module.css'

// Static preview of the student's course view: units on the left, the current
// lesson's learning cycle on the right (drawn as a transit line), and the unit
// project below. It mirrors the real flow we'll build: read, check, practice, build.
//
// The card is a 3D object, driven by three CSS variables set from JavaScript:
//   --t  tilt back (0..1): 1 when the page opens, settles to REST, 0 once scrolled
//   --e  layer lift (0..1): the same, plus extra while the mouse is over the card
//   --mx / --my (-1..1): where the cursor is over the card, so it leans toward it
// Tilt-back and hover-lean are kept separate so both halves of the card react the same.
// The pieces fade in while the headline types (timing via --d in CSS).

const EXPLODE_SCROLL = 420 // px of scrolling to go from resting pose to flat
const REST = 0.15 // how tilted/lifted the card sits when nothing is happening
const HOVER = 0.45 // extra layer lift while the mouse is over the card
const INTRO_MS = 1400
const NEAR = 60 // px around the card that still counts as "over" it
const EASE = 0.16 // how quickly the card follows the mouse (0..1 per frame)

/**
 * Returns two refs: `scene` (a frame that never moves, used to measure where the
 * cursor is) and `card` (the element that tilts). Measuring the tilting card
 * itself would feed its own movement back into the tilt and make it jitter.
 */
function useCard3D() {
  const scene = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLElement>(null)
  useEffect(() => {
    const frameEl = scene.current
    const el = card.current
    // Phones and reduced motion get the plain flat card.
    if (!frameEl || !el || prefersReducedMotion() || window.innerWidth <= 760) return

    const start = performance.now()
    const target = { x: 0, y: 0, hover: 0 }
    const now = { x: 0, y: 0, hover: 0 }
    let frame = 0

    const tick = () => {
      now.x += (target.x - now.x) * EASE
      now.y += (target.y - now.y) * EASE
      now.hover += (target.hover - now.hover) * EASE

      const t = Math.min(1, (performance.now() - start - 600) / INTRO_MS)
      const intro = t < 0 ? 1 : (1 - t) ** 3 // 1 → 0, easing out
      const scroll = 1 - Math.min(1, window.scrollY / EXPLODE_SCROLL)
      const base = REST + (1 - REST) * intro

      el.style.setProperty('--t', (scroll * base).toFixed(4))
      el.style.setProperty('--e', (scroll * Math.min(1, base + HOVER * now.hover)).toFixed(4))
      el.style.setProperty('--mx', (now.x * scroll).toFixed(4))
      el.style.setProperty('--my', (now.y * scroll).toFixed(4))

      const settled =
        t >= 1 &&
        Math.abs(target.x - now.x) < 0.001 &&
        Math.abs(target.y - now.y) < 0.001 &&
        Math.abs(target.hover - now.hover) < 0.001
      frame = settled ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onMove = (ev: PointerEvent) => {
      const r = frameEl.getBoundingClientRect()
      const near =
        ev.clientX > r.left - NEAR && ev.clientX < r.right + NEAR && ev.clientY > r.top - NEAR && ev.clientY < r.bottom + NEAR
      const clamp = (v: number) => Math.max(-1, Math.min(1, v))
      target.x = near ? clamp((ev.clientX - (r.left + r.width / 2)) / (r.width / 2)) : 0
      target.y = near ? clamp((ev.clientY - (r.top + r.height / 2)) / (r.height / 2)) : 0
      target.hover = near ? 1 : 0
      wake()
    }
    const onLeave = () => {
      target.x = target.y = target.hover = 0
      wake()
    }

    wake()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])
  return { scene, card }
}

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
  const { scene, card } = useCard3D()
  return (
    <div ref={scene} className={styles.scene}>
      <figure
        ref={card}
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
            <div className={`${styles.lessonHead} ${styles.piece}`} style={d(260)}>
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
    </div>
  )
}
