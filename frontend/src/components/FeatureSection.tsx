import type { ReactNode } from 'react'
import checkIcon from '../assets/icons/stop-done.svg'
import styles from './FeatureSection.module.css'

type Props = {
  id: string
  eyebrow: string
  /** Each string renders on its own line, matching the two-line headings in the design. */
  titleLines: string[]
  body: string
  points: string[]
  demo: ReactNode
  demoSide: 'left' | 'right'
  background: 'paper' | 'surface'
}

// The landing page's three "copy + demo" sections share this layout.
export function FeatureSection({ id, eyebrow, titleLines, body, points, demo, demoSide, background }: Props) {
  return (
    <section
      id={id}
      className={`${styles.section} ${styles[background]} ${demoSide === 'right' ? styles.demoRight : ''}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.inner}>
        <div className={styles.demo}>{demo}</div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id={`${id}-title`} className={styles.title}>
            {titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p className={styles.body}>{body}</p>
          <ul className={styles.points}>
            {points.map((point) => (
              <li key={point}>
                <img src={checkIcon} width={22} height={22} alt="" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
