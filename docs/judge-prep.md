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
