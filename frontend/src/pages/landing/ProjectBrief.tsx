import styles from './ProjectBrief.module.css'

// Example cumulative unit project: shows how a project combines skills from the
// current unit with skills from earlier units.
const sources = [
  { label: 'FROM UNIT 01', skills: 'Variables · Strings · Input', use: 'Store questions and player answers' },
  { label: 'FROM UNIT 02', skills: 'Conditionals · Loops', use: 'Check answers and repeat rounds' },
]

export function ProjectBrief() {
  return (
    <article className={styles.brief} aria-label="Example unit project brief">
      <header className={styles.header}>
        <p className={styles.eyebrow}>UNIT 02 / PROJECT BRIEF</p>
        <p className={styles.badge}>TEACHER ASSIGNED</p>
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
      <p className={styles.eyebrow}>ONE PROJECT. EVERYTHING CONNECTED.</p>
      <p className={styles.flow}>Plan → Build → Test → Submit for review</p>
      <p className={styles.note}>Feedback from your teacher guides the next revision.</p>
    </article>
  )
}
