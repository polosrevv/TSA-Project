import type { LineColor } from './units'

// In-page anchors shared by the nav and the footer, in page order.
// Each carries its section's line colour for the nav's "you are here" underline.
export const sectionLinks: { href: string; label: string; line: LineColor }[] = [
  { href: '#how-it-works', label: 'How it works', line: 'blue' },
  { href: '#projects', label: 'Projects', line: 'yellow' },
  { href: '#the-model', label: 'The model', line: 'red' },
  { href: '#for-teachers', label: 'For teachers', line: 'green' },
]
