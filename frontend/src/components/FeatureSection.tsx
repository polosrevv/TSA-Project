import type { CSSProperties, ReactNode } from 'react'
import checkIcon from '../assets/icons/stop-done.svg'
import { useScrollProgress } from '../hooks/motion'
import { RouteRail } from './RouteRail'
import styles from './FeatureSection.module.css'

type Line = 'blue' | 'yellow' | 'green' | 'red'

type Props = {
  id: string
  /** Short name of the section, shown next to a route bullet in its line colour. */
  label: string
  /** Each section is a "line" on the transit map; its colour also tints the demo. */
  line: Line
  /** Each string renders on its own line, matching the two-line headings in the design. */
  titleLines: string[]
  body: string
  /** Optional short list; most sections read better without one. */
  points?: string[]
  demo: ReactNode
  /** 'below' stacks the copy on top and gives the demo the full width. */
  demoSide: 'left' | 'right' | 'below'
  background: 'paper' | 'surface'
}

// The landing page's three "copy + demo" sections share this layout.
export function FeatureSection({ id, label, line, titleLines, body, points, demo, demoSide, background }: Props) {
  const ref = useScrollProgress<HTMLElement>()
  return (
    <section
      ref={ref}
      id={id}
      className={`${styles.section} ${styles[background]} ${demoSide === 'right' ? styles.demoRight : ''} ${demoSide === 'below' ? styles.stacked : ''}`}
      style={{ '--line': `var(--line-${line})` } as CSSProperties}
      aria-labelledby={`${id}-title`}
    >
      <RouteRail />
      <div className={styles.inner}>
        <div className={styles.demo}>{demo}</div>
        <div className={styles.copy}>
          <div className={styles.head}>
            <p className={styles.label}>
              <span className={styles.bullet} aria-hidden="true" />
              {label}
            </p>
            <h2 id={`${id}-title`} className={styles.title}>
              {titleLines.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </h2>
          </div>
          <div className={styles.detail}>
            <p className={styles.body}>{body}</p>
            {points && (
              <ul className={styles.points}>
                {points.map((point) => (
                  <li key={point}>
                    <img src={checkIcon} width={22} height={22} alt="" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
