# Judge prep: likely questions

## Architecture (feature 1)

**Why is the backend separate from the frontend instead of using Next.js?**
The app is behind a login, so Next.js's main strengths (server rendering, SEO) don't help us. Our student model is
PyTorch, which is Python, so a Python API (FastAPI) can run the model directly with no export step. The split also lets
each part be tested and explained on its own: React renders, the API decides.

**What is CORS and why did you configure it?**
Browsers block a page from reading responses from a different origin (scheme + host + port) unless the server allows it.
Our frontend (localhost:5173) and API (localhost:8000) are different origins, so the API sends an
`Access-Control-Allow-Origin` header listing only our frontend. Other websites can't read our API's responses from a
user's browser. CORS protects users' browsers. It is not authentication, so the API still needs login checks.

**Why FastAPI?**
Type hints drive request validation (Pydantic) and generate interactive API docs at `/docs` automatically. It's one of
the most widely used Python web frameworks and matches the team's Python skills.

**Why do all API calls go through one module (`src/api/`)?**
One place for the API address, error handling and auth tokens. Screens don't know how data is fetched, so the
backend can change without touching UI code.

## Landing page

**What is the chart in "How Codify decides"?**
A live Bayesian Knowledge Tracing (BKT) model for one skill. BKT keeps one number per skill, the probability the
student has learned it. After each answer it applies Bayes' rule (allowing for lucky guesses and careless slips),
then adds the chance they learned it on that attempt. The landing page uses fixed example parameters
(start 20%, learn 8%, guess 30%, slip 15%); the real model fits them per skill from student data.
Code: `frontend/src/pages/landing/bktDemo.ts` (demo only; the real model lives in the backend).

**Why does one wrong answer barely move the estimate after a streak?**
Because a wrong answer is also explained by a slip. After many right answers, "knows it but slipped" is far more
likely than "never knew it", so Bayes' rule only lowers the estimate a little. Early on, with little evidence,
the same wrong answer moves it a lot.

**Why 80% for "ready to move on"?**
BKT research often uses 95%. We chose 80% so students aren't held back too long, and the teacher can change it.
Either way, the model only suggests: the teacher approves or overrides.

**Why does every suggestion on the dashboard show a reason?**
Teachers shouldn't have to trust a bare number. Each suggestion comes with the evidence behind it
(e.g. "same elif mistake 3 times"), which is also how teachers catch the model being wrong.

**Accessibility?**
Reduced-motion users get the final state of every animation, charts and mastery bars have text equivalents for
screen readers, all controls work by keyboard with visible focus, and the colour scale is always paired with a
label (Needs help / Practicing / Ready), never colour alone.
