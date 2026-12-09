import styles from './RouteRail.module.css'

// One stretch of the transit line that runs down the left edge of the page.
// Each section renders its own stretch in its line colour; together they form a
// single route, with a transfer station where one section hands over to the next.
// Must sit inside an element that sets --p (see useScrollProgress) and --line.
export function RouteRail({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`${styles.rail} ${dark ? styles.dark : ''}`} aria-hidden="true">
      <span className={styles.fill} />
      <span className={styles.station} />
    </div>
  )
}
