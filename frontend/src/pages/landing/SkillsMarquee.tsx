import styles from './SkillsMarquee.module.css'

const skills = [
  'Variables',
  'Strings',
  'Conditionals',
  'Loops',
  'Functions',
  'Scope',
  'Debugging',
  'Lists',
  'Dictionaries',
  'Recursion',
  'Classes',
  'Testing',
  'Inheritance',
  'Files',
]

// Scrolls left forever. The list is rendered twice and the track moves by exactly
// half its width, so the loop restarts with no visible jump.
export function SkillsMarquee() {
  return (
    <div className={styles.marquee}>
      <ul className={styles.track} aria-label="Skills covered">
        {[...skills, ...skills].map((skill, i) => (
          <li key={i} className={styles.sign} aria-hidden={i >= skills.length}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}
