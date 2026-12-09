// One mastery scale for every chart and bar on the site.

export type Band = 'help' | 'practicing' | 'ready'

/** At or above this estimate the model suggests moving on. Teachers can change it. */
export const READY_AT = 0.8

export const band = (m: number): Band => (m < 0.5 ? 'help' : m < READY_AT ? 'practicing' : 'ready')

export const bandLabel: Record<Band, string> = {
  help: 'Needs help',
  practicing: 'Practicing',
  ready: 'Ready',
}
