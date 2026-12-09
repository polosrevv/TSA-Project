// A tiny Bayesian Knowledge Tracing (BKT) model, ONLY for the landing-page demo.
//
// The real student model runs on the backend and is written by the team
// (BKT from scratch first, then a PyTorch model compared against it). This file
// just makes the landing page honest: the chart moves the way BKT actually moves.
//
// BKT keeps one number per skill: the probability the student has learned it.
// After each answer it does two things:
//   1. Bayes' rule: how likely is "learned", given this answer? (allowing for
//      lucky guesses and careless slips)
//   2. Learning: there's a chance they learned it during this attempt.

export const params = {
  /** Chance the student already knows the skill before any questions. */
  start: 0.2,
  /** Chance they learn it on any one attempt. */
  learn: 0.08,
  /** Chance of answering correctly without knowing it (a lucky guess). */
  guess: 0.3,
  /** Chance of answering wrong despite knowing it (a slip). */
  slip: 0.15,
}

export function update(p: number, correct: boolean): number {
  const { learn, guess, slip } = params
  const posterior = correct
    ? (p * (1 - slip)) / (p * (1 - slip) + (1 - p) * guess)
    : (p * slip) / (p * slip + (1 - p) * (1 - guess))
  return posterior + (1 - posterior) * learn
}

/** Estimates after each answer, starting with the prior. */
export function trace(answers: boolean[]): number[] {
  const out = [params.start]
  for (const a of answers) out.push(update(out[out.length - 1], a))
  return out
}
