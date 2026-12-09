// The demo course shown on the landing page. Each unit is a "line" on the transit
// map with its own colour; the course card and the skills strip both read from here
// so the colours always agree.

export type LineColor = 'blue' | 'yellow' | 'green' | 'red'

export const units: { n: number; title: string; line: LineColor; skills: string[] }[] = [
  { n: 1, title: 'Python foundations', line: 'green', skills: ['Variables', 'Strings', 'Input', 'Debugging'] },
  { n: 2, title: 'Decisions and loops', line: 'blue', skills: ['Conditionals', 'Loops'] },
  { n: 3, title: 'Functions and data', line: 'red', skills: ['Functions', 'Scope', 'Lists', 'Dictionaries', 'Recursion'] },
  { n: 4, title: 'Build with Python', line: 'yellow', skills: ['Classes', 'Inheritance', 'Testing', 'Files'] },
]

/** CSS vars for a line colour plus readable text on it (white fails contrast on yellow). */
export const lineVars = (line: LineColor) => ({
  '--line': `var(--line-${line})`,
  '--on-line': line === 'yellow' ? 'var(--ink)' : 'var(--on-ink)',
})
