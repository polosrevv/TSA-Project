// The demo course shown on the landing page: a typical first semester of Python.
// Each unit is a "line" on the transit map with its own colour; the course card,
// the skills strip and the dashboard all read from here so they always agree.
//
// The order matters: every example on the page only uses skills from the units
// before it (e.g. the Unit 2 loop problem uses no functions or lists).

export type LineColor = 'blue' | 'yellow' | 'green' | 'red'

export const units: { n: number; title: string; line: LineColor; skills: string[] }[] = [
  { n: 1, title: 'First steps', line: 'green', skills: ['print()', 'Variables', 'Numbers', 'Strings', 'input()'] },
  { n: 2, title: 'Decisions and loops', line: 'blue', skills: ['Booleans', 'if / elif / else', 'while loops', 'for loops', 'range()'] },
  { n: 3, title: 'Functions', line: 'red', skills: ['def', 'Parameters', 'Return values', 'Scope'] },
  { n: 4, title: 'Lists and dictionaries', line: 'yellow', skills: ['Lists', 'Indexing', 'Dictionaries', 'Looping over data'] },
]

/** CSS vars for a line colour plus readable text on it (white fails contrast on yellow). */
export const lineVars = (line: LineColor) => ({
  '--line': `var(--line-${line})`,
  '--on-line': line === 'yellow' ? 'var(--ink)' : 'var(--on-ink)',
})
