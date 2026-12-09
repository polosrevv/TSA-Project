import type { CSSProperties } from 'react'
import { prefersReducedMotion } from '../../hooks/motion'
import { units } from './units'
import styles from './HeroLines.module.css'

// Subway lines behind the hero: one per unit, in its colour, coming in from the
// page edges and running down behind the course card (the station they all lead to).
// Straight runs and 45° turns only, like a real transit map. Coordinates are in a
// 1440 x 560 box that lines up with the hero at full width; the middle (headline,
// subcopy, buttons) is kept clear.

type Route = { unit: number; d: string; stops: [number, number][]; label: { at: [number, number]; text: string } }

const routes: Route[] = [
  { unit: 1, d: 'M -40 70 H 200 L 300 170 V 460', stops: [[110, 70], [300, 270]], label: { at: [110, 50], text: 'Variables' } },
  { unit: 2, d: 'M -40 205 H 120 L 220 305 V 460', stops: [[50, 205], [220, 360]], label: { at: [50, 185], text: 'for loops' } },
  { unit: 3, d: 'M 1480 55 H 1230 L 1130 155 V 460', stops: [[1330, 55], [1130, 270]], label: { at: [1330, 35], text: 'def' } },
  { unit: 4, d: 'M 1480 195 H 1330 L 1230 295 V 460', stops: [[1400, 195], [1230, 360]], label: { at: [1400, 175], text: 'Lists' } },
]

export function HeroLines() {
  const reduced = prefersReducedMotion()
  return (
    <svg className={styles.lines} viewBox="0 0 1440 560" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {routes.map((r, i) => {
        const line = `var(--line-${units[r.unit - 1].line})`
        return (
          <g key={r.unit} style={{ '--c': line, '--i': i } as CSSProperties}>
            <path d={r.d} className={styles.route} />
            {r.stops.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={9} className={styles.stop} />
            ))}
            <text x={r.label.at[0]} y={r.label.at[1]} className={styles.label} textAnchor="middle">
              {r.label.text}
            </text>
          </g>
        )
      })}
      {/* One train on the current unit's line, heading into the card. */}
      {!reduced && (
        <rect x={-14} y={-7} width={28} height={14} rx={7} className={styles.train} opacity={0}>
          {/* Shown by the same animation clock that moves it, so it can never sit still at the corner. */}
          <set attributeName="opacity" to="1" begin="1.6s" />
          <animateMotion dur="7s" begin="1.6s" repeatCount="indefinite" rotate="auto" path={routes[1].d} />
        </rect>
      )}
    </svg>
  )
}
