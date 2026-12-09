# Decision log

| Date | Decision | Reason | Alternatives |
|---|---|---|---|
| 2026-12-09 | Subject: computer science | Matches name "Codify" and the coding-assessment differentiator | Math, both |
| 2026-12-09 | Vite + React frontend, FastAPI backend | Next.js server rendering/SEO isn't needed behind a login; Python backend runs the PyTorch model in-process and suits teammates' skills | Next.js full-stack |
| 2026-12-09 | Cut attendance, video classes, messaging | Duplicates Google Classroom; focus on depth | Keep the all-in-one scope |
| 2026-12-09 | Teach-first AI use | Every member must defend the code to judges | Claude writes features |
| 2026-12-09 | Demo both hosted and local/offline | Venue Wi-Fi risk | Local only, hosted only |
| 2026-12-09 | Demo course = "Intro to Python": 1 First steps, 2 Decisions and loops, 3 Functions, 4 Lists and dictionaries | A realistic first semester; every example on the landing page only uses skills from earlier units | Broader CS curriculum incl. recursion/OOP |
| 2026-12-09 | A lesson = Read → Check → Practice → Build; each unit ends in a unit project | Matches the adaptive flow (reading, MCQ check, coding practice, applied project) | |
| 2026-12-09 | Students move through a lesson on their own; big moves (skip ahead, go back for review, unlock a unit) need the teacher's OK | Teacher-led, but not a bottleneck for every step | Teacher approves everything; fully automatic |
| 2026-12-09 | "Ready to move on" at 80% estimated mastery, teacher-adjustable | Same number on the chart and dashboard | 95% (common in BKT research) |
| 2026-12-09 | Sign-in: Google and GitHub (plus email), no Clever | Supported by Supabase Auth; Clever needs a district partnership | Clever SSO |
| 2026-12-09 | **PENDING:** practice code runs in the browser (Python compiled to WebAssembly, e.g. Pyodide) | Landing page promises "nothing to install"; no server sandbox to secure; works offline at the venue. Graded work could be re-run on the server so results can't be faked | Server-side sandbox (Docker) |
