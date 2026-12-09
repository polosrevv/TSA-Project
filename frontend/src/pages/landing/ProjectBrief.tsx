import styles from './ProjectBrief.module.css'

// Example cumulative unit project: shows how a project combines skills from the
// current unit with skills from earlier units.
const sources = [
  { label: 'From unit 1', skills: 'input() and strings', use: 'Ask each question and read the answer' },
  { label: 'From unit 2', skills: 'if / else and loops', use: 'Check answers, keep score, play again' },
]

const steps = ['Plan', 'Build', 'Test', 'Hand in']

export function ProjectBrief() {
  return (
    <article className={styles.brief} aria-label="Example unit project brief">
      <header className={styles.header}>
        <p className={styles.eyebrow}>Unit 2 project</p>
        <p className={styles.badge}>Assigned by Ms. Rivera</p>
      </header>
      <h3 className={styles.title}>Build a quiz game</h3>
      <p className={styles.sub}>
        Ask the player five questions, tell them if they got each one right, and show their score at the end.
        Then ask if they want another go.
      </p>
      <div className={styles.sources}>
        {sources.map((s) => (
          <div key={s.label} className={styles.source}>
            <p className={styles.sourceLabel}>{s.label}</p>
            <p className={styles.sourceSkills}>{s.skills}</p>
            <p className={styles.sourceUse}>{s.use}</p>
          </div>
        ))}
      </div>
      {/* The project's own route: four stops on a small yellow line. */}
      <ol className={styles.route} aria-label="Project steps">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p className={styles.note}>Ms. Rivera leaves comments on what you hand in, and you can improve it before it’s graded.</p>
    </article>
  )
}
