import { Link } from 'react-router'
import { Button } from '../../components/Button'
import { CourseOverview } from './CourseOverview'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.headline}>
        <span>Learn it. Practice it.</span>
        <span>Make it your own.</span>
      </h1>
      <p className={styles.sub}>
        Classroom environment for coding, from the first reading to the final build. Read, check your understanding,
        practice live, then put your skills to work in projects. All with AI assistance
      </p>
      <div className={styles.ctas}>
        <Button to="/signup" arrow>
          Sign up free
        </Button>
        <Button to="/join" variant="secondary">
          I have a class code
        </Button>
      </div>
      <p className={styles.login}>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
      <CourseOverview />
    </section>
  )
}
