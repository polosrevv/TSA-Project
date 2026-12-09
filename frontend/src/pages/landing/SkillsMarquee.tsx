import type { CSSProperties } from 'react'
import { lineVars, units } from './units'
import styles from './SkillsMarquee.module.css'

// Every skill in the course as a station sign, with its unit's route bullet.
// Skills are interleaved across units so neighbouring signs differ in colour.
const signs = (() => {
  const queues = units.map((u) => u.skills.map((skill) => ({ skill, unit: u.n, line: u.line })))
  const out: (typeof queues)[number] = []
  while (queues.some((q) => q.length)) for (const q of queues) if (q.length) out.push(q.shift()!)
  return out
})()

// Scrolls left forever. The list is rendered twice and the track moves by exactly
// half its width, so the loop restarts with no visible jump.
export function SkillsMarquee() {
  return (
    <div className={styles.marquee}>
      <div className={styles.window}>
        <ul className={styles.track} aria-label="Skills covered in the course">
          {[...signs, ...signs].map((s, i) => (
            <li
              key={i}
              className={styles.sign}
              aria-hidden={i >= signs.length}
              style={lineVars(s.line) as CSSProperties}
            >
              <span className={styles.bullet} aria-label={`Unit ${s.unit}`}>
                {s.unit}
              </span>
              {/* Python syntax (print(), range(), def) is set in the code font. */}
              <span className={/[()]|^def$/.test(s.skill) ? styles.code : undefined}>{s.skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
