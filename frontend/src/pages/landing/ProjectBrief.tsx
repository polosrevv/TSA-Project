import styles from './ProjectBrief.module.css'

// Example cumulative unit project: shows how a project combines skills from the
// current unit with skills from earlier units.
const sources = [
  { label: 'From unit 1', skills: 'Variables, strings, input', use: 'Store questions and player answers' },
  { label: 'From unit 2', skills: 'Conditionals and loops', use: 'Check answers and repeat rounds' },
]

const steps = ['Plan', 'Build', 'Test', 'Submit for review']

export function ProjectBrief() {
  return (
    <article className={styles.brief} aria-label="Example unit project brief">
      <header className={styles.header}>
        <p className={styles.eyebrow}>Unit 2 project</p>
        <p className={styles.badge}>Assigned by your teacher</p>
      </header>
      <h3 className={styles.title}>Build an interactive quiz</h3>
      <p className={styles.sub}>
        Ask questions, check answers, and keep score.
        <br />
        Turn a unit of learning into something that works.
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
      <p className={styles.note}>Feedback from your teacher guides the next revision.</p>
    </article>
  )
}
