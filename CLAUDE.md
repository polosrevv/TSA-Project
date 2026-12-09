# Codify — CLAUDE.md

Codify is a TSA Software Development (2027) entry: an adaptive computer-science learning platform for teachers.
Students learn through lessons, take multiple-choice and coding assessments, and our own student model estimates
per-skill mastery. That estimate drives what the student does next and what the teacher sees. Submission is due mid-May 2027.

Team: 3 high-school students. The team lead owns every area and reviews all code; the two teammates take assigned tasks
(they know Python, Java and C++, not React/Vite).

## How Claude should work here (teach-first)

Every team member must be able to explain any part of this system to TSA judges in an interview. So:

- **Core logic is written by the team, not Claude.** Core = the student model (BKT, DKT), assessment grading,
  adaptive routing, and the code-execution sandbox. For these, Claude explains concepts, reviews code, points out
  bugs and asks guiding questions. It does not write the implementation unless the team lead explicitly asks.
- Claude may write boilerplate: config, scaffolding, styling, test fixtures, simple CRUD endpoints. It still explains anything non-obvious.
- Build **one feature at a time**. Each feature gets a short spec in `docs/specs/` before code, and is finished and demo-able before the next starts.
- After each feature, add the likely judge questions and answers to `docs/judge-prep.md`.
- Explain the "why" behind design choices, in terms a Java/C++ programmer understands.
- Record decisions in `docs/decisions.md` (date, decision, reason, alternatives considered).

## Architecture

```
frontend/  React 19 + TypeScript + Vite (SPA)          ──HTTP/JSON──>  backend/  FastAPI (Python)
                                                                          ├─ PostgreSQL (via SQLAlchemy)
                                                                          ├─ Student model (PyTorch, in-process)
                                                                          └─ LLM client (feedback text only)
```

- **Frontend** only renders and calls the API. It does not contain business logic or grading.
- **Backend** owns all reads/writes, grading, the student model and routing decisions.
- **Student model** decides mastery. The **LLM never decides mastery**. It only turns model output into explanations,
  and the app must work with a non-LLM fallback (templated text) when the LLM is unavailable.
- **Teacher stays in control.** The teacher can see and override any model-driven decision.
- Every student response is logged as an attempt (student, question, skills, correctness, time, attempt number).
  This log is the training data for the model, so never drop or overwrite attempts.

### Database: PENDING DECISION
Proposed: Supabase used as **managed Postgres + Supabase Auth only**. FastAPI verifies the Supabase JWT and does all
data access through SQLAlchemy. The frontend does **not** query tables directly with supabase-js. Local/offline demo
runs the Supabase stack via the Supabase CLI (Docker). Not yet approved by the team lead.

### Deployment
Both: hosted for judges to open, plus a fully local setup that works offline at the venue.

## Scope

In (build order):
1. Foundation (repo layout, API connection)
2. Data model (users, classes, lessons, questions with skill tags, attempts)
3. Auth and roles (teacher/student, class join codes)
4. Lessons + multiple-choice assessments
5. Coding exercises (sandboxed runner + tests)
6. Student model v1: Bayesian Knowledge Tracing, from scratch
7. Adaptive routing (reteach / practice / applied assessment)
8. Teacher dashboard (per-student and class-wide mastery, overrides)
9. Student model v2: deep knowledge tracing in PyTorch, evaluated against BKT
10. LLM feedback layer with offline fallback

**Cut (do not build):** attendance, video classes / virtual classroom, messaging. These copy Google Classroom and
add nothing new. Judges reward depth over a long feature list.

## Commands

Frontend (`cd frontend`):
- `npm install`, then `npm run dev` to start the dev server, `npm run build` for type-check + build, `npm run lint`

Backend (`cd backend`):
- First time: `python -m venv .venv`, then `.venv\Scripts\pip install -r requirements.txt`
- Run: `.venv\Scripts\fastapi dev app/main.py` (API at http://127.0.0.1:8000, interactive docs at `/docs`)

All frontend → backend calls go through `frontend/src/api/`. TS types there must match the Pydantic models in the backend.

## Conventions

- TypeScript strict on the frontend; type hints on all Python functions.
- Keep API request/response shapes defined in one place on each side (Pydantic models in the backend, TS types in the frontend).
- No secrets in git. Use `.env` files (gitignored) and commit a `.env.example`.
