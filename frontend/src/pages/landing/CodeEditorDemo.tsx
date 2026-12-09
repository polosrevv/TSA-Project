import { useEffect, useState, type ReactNode } from 'react'
import { prefersReducedMotion, useInView } from '../../hooks/motion'
import { Icon, type IconName } from '../../components/Icon'
import styles from './CodeEditorDemo.module.css'

// Animated demo of the practice flow: run the code → a test fails → a tutor hint
// appears → the student fixes the bug and every test passes. Clicking a step
// stops the autoplay and shows that step.

type Step = 'run' | 'hint' | 'fix'
const steps: { id: Step; label: string }[] = [
  { id: 'run', label: 'Run' },
  { id: 'hint', label: 'Hint' },
  { id: 'fix', label: 'Fix' },
]

const STEP_MS = 3000

const cards: Record<Step, { icon: IconName; label: string; text: string }> = {
  run: { icon: 'play', label: 'Running your code', text: 'Checking it against 2 tests. The second one fails.' },
  hint: {
    icon: 'hint',
    label: 'Hint from your tutor',
    text: 'Try n = 4 by hand. Which numbers does your loop actually add? range() stops before its end number.',
  },
  fix: { icon: 'check', label: 'Both tests pass', text: 'range(1, n + 1) includes n, so 1 + 2 + 3 + 4 = 10. Nice.' },
}

// Keywords are highlighted yellow, as in the design.
const K = ({ children }: { children: string }) => <span className={styles.kw}>{children}</span>

export function CodeEditorDemo() {
  // Starts on "Run" and only plays once scrolled into view, so the visitor sees the whole story.
  const [ref, inView] = useInView<HTMLDivElement>()
  const reduced = prefersReducedMotion()
  const [step, setStep] = useState<Step>(reduced ? 'hint' : 'run')
  const [autoplay, setAutoplay] = useState(!reduced)

  useEffect(() => {
    if (!autoplay || !inView) return
    const id = setInterval(() => {
      setStep((s) => steps[(steps.findIndex((x) => x.id === s) + 1) % steps.length].id)
    }, STEP_MS)
    return () => clearInterval(id)
  }, [autoplay, inView])

  const fixed = step === 'fix'

  // Any click takes over from autoplay.
  const goTo = (s: Step) => {
    setAutoplay(false)
    setStep(s)
  }
  const nextStep = steps[(steps.findIndex((x) => x.id === step) + 1) % steps.length]

  return (
    <div className={styles.demo} ref={ref}>
      <div className={styles.editor}>
        <div className={styles.header}>
          <span>for loops: problem 4 of 6</span>
          <button
            type="button"
            className={`${styles.run} ${step === 'run' && inView ? styles.running : ''}`}
            onClick={() => goTo(nextStep.id)}
            aria-label={`Run: go to step ${steps.indexOf(nextStep) + 1}, ${nextStep.label}`}
          >
            <Icon name="play" /> Run
          </button>
        </div>

        {/* Only uses Unit 1 and Unit 2 skills: input(), variables, for loops and range(). */}
        <pre className={styles.code} aria-label="Python code">
          <Line n={1}>n = int(input("Add up to: "))</Line>
          <Line n={2}>total = 0</Line>
          <Line n={3} state={fixed ? 'fixed' : 'error'}>
            <K>for</K> i <K>in</K> {fixed ? 'range(1, n + 1):' : 'range(1, n):'}
          </Line>
          <Line n={4}>{'    total += i'}</Line>
          <Line n={5}>print(total)</Line>
        </pre>

        <div className={styles.tests} aria-live="polite">
          <p className={styles.testsLabel}>Tests</p>
          <TestRow pass call="input 0" result="prints 0" />
          <TestRow pass={fixed} call="input 4" result={fixed ? 'prints 10' : 'expected 10, got 6'} />
        </div>
      </div>

      {/* One card under the editor narrates each step; keyed by step so it re-animates on change. */}
      <div key={step} className={`${styles.hint} ${styles[`card_${step}`]}`} aria-live="polite">
        <span className={styles.bullet} aria-hidden="true">
          <Icon name={cards[step].icon} size={16} />
        </span>
        <div>
          <p className={styles.hintLabel}>{cards[step].label}</p>
          <p className={styles.hintText}>{cards[step].text}</p>
        </div>
      </div>

      <div className={styles.steps} role="tablist" aria-label="Demo steps">
        {steps.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={step === s.id}
            className={`${styles.step} ${step === s.id ? styles.stepActive : ''}`}
            onClick={() => goTo(s.id)}
          >
            {i + 1}&nbsp;&nbsp;{s.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Line({ n, state, children }: { n: number; state?: 'error' | 'fixed'; children: ReactNode }) {
  return (
    <span className={`${styles.line} ${state ? styles[state] : ''}`}>
      <span className={styles.lineNo}>{n}</span>
      <span>{children}</span>
    </span>
  )
}

function TestRow({ pass, call, result }: { pass: boolean; call: string; result: string }) {
  return (
    <p className={styles.test}>
      <span className={`${styles.pill} ${pass ? styles.pass : styles.fail}`}>{pass ? 'PASS' : 'FAIL'}</span>
      <span>{call}</span>
      <span>{result}</span>
    </p>
  )
}
