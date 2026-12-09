import { useState } from 'react'
import type { CSSProperties } from 'react'
import { RouteRail } from '../../components/RouteRail'
import { useInView, useScrollProgress } from '../../hooks/motion'
import { params, trace } from './bktDemo'
import { band, bandLabel, READY_AT } from './mastery'
import styles from './ModelSection.module.css'

// "How Codify decides": a live chart of one student's estimated mastery of loops.
// Visitors add right or wrong answers and watch the estimate move the way the
// real model moves, with a plain-language note on why.

const PRESET = [true, true, true, false]
const MAX = 12

// Chart geometry (SVG user units).
const W = 720
const H = 300
const PAD = { l: 48, r: 20, t: 18, b: 36 }
const x = (i: number) => PAD.l + (i * (W - PAD.l - PAD.r)) / MAX
const y = (m: number) => PAD.t + (1 - m) * (H - PAD.t - PAD.b)
const pct = (m: number) => Math.round(m * 100)

function explain(answers: boolean[], series: number[]): string {
  if (answers.length === 0) {
    return `Before any questions, Codify assumes a ${pct(params.start)}% chance the student already knows loops. Add answers to see the estimate update.`
  }
  const correct = answers[answers.length - 1]
  const prev = series[series.length - 2]
  const next = series[series.length - 1]
  const change = Math.abs(pct(next) - pct(prev))
  const rightBefore = answers.slice(0, -1).filter(Boolean).length
  // How many wrong answers in a row, ending with this one.
  let missesInARow = 0
  for (let i = answers.length - 1; i >= 0 && !answers[i]; i--) missesInARow++

  if (correct && prev < READY_AT && next >= READY_AT) {
    return `Up ${change} points, past ${pct(READY_AT)}%. Codify would now suggest moving on, and the teacher makes the call.`
  }
  if (correct) {
    return `Up ${change} points. Right answers are strong evidence, but a lucky guess is possible, so the estimate never jumps straight to 100%.`
  }

  // Wrong answers. Order matters: the "slip" reading only fits after a strong run.
  if (answers.length === 1) {
    return `Down ${change} points. One question isn’t much evidence either way, so the estimate only moves a little.`
  }
  if (prev >= 0.65 && change <= 10) {
    return `Down only ${change} points. After a strong run, one miss looks like a slip, not a gap.`
  }
  if (missesInARow >= 2) {
    return `Down ${change} points. That’s ${missesInARow} misses in a row, so this looks like a real gap and Codify would suggest a review.`
  }
  if (next < 0.5) {
    return `Down ${change} points. There isn’t much evidence of this skill yet, so a miss counts for a lot.`
  }
  return `Down ${change} points, but not back to zero. One miss counts, without erasing the ${rightBefore} right answer${rightBefore === 1 ? '' : 's'} before it.`
}

export function ModelSection() {
  const [answers, setAnswers] = useState<boolean[]>(PRESET)
  const [run, setRun] = useState(0) // bumps on reset so the line redraws
  // Watch the chart itself (not the whole panel, which is very tall on phones) so it draws as soon as it shows.
  const [ref, inView] = useInView<HTMLDivElement>(0.15)
  const sectionRef = useScrollProgress<HTMLElement>()

  const series = trace(answers)
  const current = series[series.length - 1]
  const b = band(current)
  const full = answers.length >= MAX

  const add = (correct: boolean) => setAnswers((a) => (a.length >= MAX ? a : [...a, correct]))
  const reset = () => {
    setAnswers([])
    setRun((r) => r + 1)
  }

  // On first reveal the preset line draws in order; later points draw immediately.
  const delay = (i: number) => (run === 0 && i <= PRESET.length ? i * 90 : 0)
  const showingPreset = answers.length === PRESET.length && answers.every((a, i) => a === PRESET[i])

  return (
    <section
      ref={sectionRef}
      id="the-model"
      className={styles.section}
      style={{ '--line': 'var(--line-red)' } as CSSProperties}
      aria-labelledby="the-model-title"
    >
      <RouteRail dark />
      <div className={styles.inner}>
        <div className={styles.head}>
          <div>
            <p className={styles.label}>
              <span className={styles.bullet} aria-hidden="true" />
              How Codify decides
            </p>
            <h2 id="the-model-title" className={styles.title}>
              <span>One wrong answer</span>
              <span>won’t undo</span>
              <span>three right ones.</span>
            </h2>
          </div>
          <p className={styles.body}>
            For every skill, Codify keeps an estimate of how well each student knows it and updates it after each
            answer. New answers are weighed against everything before them, so a careless mistake doesn’t send anyone
            backwards and a lucky guess doesn’t push anyone ahead. Try it below.
          </p>
        </div>

        <div className={styles.panel}>
          <div className={styles.chartWrap} ref={ref}>
            <p className={styles.chartTitle}>
              Estimated mastery of <strong>loops</strong>, after each answer
            </p>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className={styles.chart}
              role="img"
              aria-label={`Mastery estimate after ${answers.length} answers: ${pct(current)}%`}
            >
              {/* Ready zone */}
              <rect x={PAD.l} y={y(1)} width={W - PAD.l - PAD.r} height={y(READY_AT) - y(1)} className={styles.readyZone} />
              {[0, 0.5, 1].map((m) => (
                <g key={m}>
                  <line x1={PAD.l} x2={W - PAD.r} y1={y(m)} y2={y(m)} className={styles.grid} />
                  <text x={PAD.l - 10} y={y(m) + 4} className={styles.axis} textAnchor="end">
                    {pct(m)}%
                  </text>
                </g>
              ))}
              <line x1={PAD.l} x2={W - PAD.r} y1={y(READY_AT)} y2={y(READY_AT)} className={styles.readyLine} />
              <text x={PAD.l + 8} y={y(READY_AT) - 8} className={styles.readyText}>
                Ready to move on ({pct(READY_AT)}%)
              </text>
              {Array.from({ length: MAX }, (_, i) => (
                <text key={i} x={x(i + 1)} y={H - 12} className={styles.axis} textAnchor="middle">
                  {i + 1}
                </text>
              ))}

              {inView &&
                series.slice(1).map((m, i) => (
                  <path
                    key={`${run}-${i}`}
                    d={`M${x(i)} ${y(series[i])} L${x(i + 1)} ${y(m)}`}
                    className={styles.segment}
                    style={{ animationDelay: `${delay(i + 1)}ms` }}
                  />
                ))}
              {inView &&
                series.map((m, i) => (
                  <circle
                    key={`${run}-p${i}`}
                    cx={x(i)}
                    cy={y(m)}
                    r={i === series.length - 1 ? 9 : 6}
                    className={`${styles.point} ${i === 0 ? styles.start : answers[i - 1] ? styles.right : styles.wrong} ${
                      i === series.length - 1 ? styles.latest : ''
                    }`}
                    style={{ animationDelay: `${delay(i) + 120}ms` }}
                  />
                ))}
              {inView && showingPreset && (
                <g className={styles.note} aria-hidden="true">
                  <path
                    d={`M${x(4) + 120} ${y(series[4]) + 70} C ${x(4) + 70} ${y(series[4]) + 70}, ${x(4) + 30} ${y(series[4]) + 50}, ${x(4) + 14} ${y(series[4]) + 14}`}
                  />
                  <path d={`M${x(4) + 12} ${y(series[4]) + 26} L${x(4) + 14} ${y(series[4]) + 14} L${x(4) + 25} ${y(series[4]) + 19}`} />
                  <text x={x(4) + 128} y={y(series[4]) + 66}>
                    one miss: down, but
                  </text>
                  <text x={x(4) + 128} y={y(series[4]) + 92}>
                    nowhere near zero
                  </text>
                </g>
              )}
            </svg>
            {/* Phones hide the handwritten note (too small to read), so it becomes a caption. */}
            {showingPreset && <p className={styles.mobileNote}>One miss pulls the estimate down, but nowhere near zero.</p>}
          </div>

          <div className={styles.side}>
            <div className={styles.readout}>
              <span className={styles.big}>{pct(current)}%</span>
              <span className={`${styles.band} ${styles[b]}`}>{bandLabel[b]}</span>
            </div>
            <p className={styles.explain} aria-live="polite">
              {explain(answers, series)}
            </p>

            <div className={styles.controls}>
              <button type="button" className={styles.answer} onClick={() => add(true)} disabled={full}>
                <span className={`${styles.dot} ${styles.right}`} />
                Answer correctly
              </button>
              <button type="button" className={styles.answer} onClick={() => add(false)} disabled={full}>
                <span className={`${styles.dot} ${styles.wrong}`} />
                Answer wrong
              </button>
              <button type="button" className={styles.reset} onClick={reset}>
                Start over
              </button>
            </div>
            {full && <p className={styles.note}>That’s 12 answers. Start over to try another pattern.</p>}

            <details className={styles.details}>
              <summary>The four numbers behind it</summary>
              <dl>
                <dt>{pct(params.start)}%</dt>
                <dd>chance they already knew it</dd>
                <dt>{pct(params.learn)}%</dt>
                <dd>chance they learn it on each try</dd>
                <dt>{pct(params.guess)}%</dt>
                <dd>chance a right answer was a lucky guess</dd>
                <dt>{pct(params.slip)}%</dt>
                <dd>chance a wrong answer was a slip</dd>
              </dl>
              <p>
                This is Bayesian Knowledge Tracing, our baseline. In Codify these numbers are fitted
                separately for each skill from students’ answer history.
              </p>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
