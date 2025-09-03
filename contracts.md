# API Contracts - Kang Clone Portfolio

Status: Draft v1 (Frontend uses mock.js today; this file defines the backend contract to replace mocks cleanly.)

Base URL
- Frontend uses: REACT_APP_BACKEND_URL from frontend/.env
- All backend routes MUST be prefixed with /api

Collections
- profile (singleton)
- projects
- skills
- experience
- messages

General Types
- ID: string (uuid v4)
- Timestamp: ISO string

1) Profile
- GET /api/profile -> 200 { id, name, role, summary, location, availability, email, socials: {github, linkedin} }
  - If profile not exists, backend returns a default scaffold using initial mock
- PUT /api/profile { name, role, summary, location, availability, email, socials } -> 200 updated profile

2) Projects
- GET /api/projects -> 200 [{ id, title, description, tags: string[], link, created_at }]
- POST /api/projects { title, description, tags: string[], link } -> 201 { id, ... }
- PUT /api/projects/:id { title?, description?, tags?, link? } -> 200 updated
- DELETE /api/projects/:id -> 204

3) Skills
- GET /api/skills -> 200 [{ id, name, level:number(0-100) }]
- POST /api/skills { name, level } -> 201 { id, ... }
- PUT /api/skills/:id { name?, level? } -> 200 updated
- DELETE /api/skills/:id -> 204

4) Experience
- GET /api/experience -> 200 [{ id, company, role, period, bullets:string[] }]
- POST /api/experience { company, role, period, bullets } -> 201 { id, ... }
- PUT /api/experience/:id { company?, role?, period?, bullets? } -> 200 updated
- DELETE /api/experience/:id -> 204

5) Messages (Contact)
- POST /api/messages { name, email, message } -> 201 { id, name, email, message, at }
- GET /api/messages -> 200 list (for admin/dev only, optional)

6) Uploads (Profile Photo)
- DESIGN ONLY (to be implemented after core CRUD)
- Chunked upload
  - POST /api/uploads/init { filename, mime } -> { uploadId }
  - POST /api/uploads/chunk { uploadId, index:number, chunk:bytes } -> 200
  - POST /api/uploads/complete { uploadId } -> { url }

7) AI Features (require provider + API key)
- Provider: Emergent LLM key (recommended) or OpenAI/Gemini/Anthropic
- All AI routes accept simple JSON, backend will call provider safely. Until key provided, endpoints will be stubbed (or disabled) — needs user approval to mock.

7.1) Chat Tanya Kang Clone
- POST /api/ai/chat { sessionId, message } -> 200 { reply, sessionId, meta }
- Context: profile + projects (simple retrieval), later upgrade to vector store

7.2) Ringkas & Perindah Deskripsi Proyek
- POST /api/ai/summarize_project { title, description, tags[] } -> 200 { improved }

7.3) Auto-balas Pesan Kontak
- POST /api/ai/reply_contact { name, email, message } -> 200 { draft }

Frontend Integration Plan
- Replace /src/mock/mock.js usage with fetchers using process.env.REACT_APP_BACKEND_URL + '/api'
- Keep localStorage as optimistic cache until response arrives
- Photo uploader stays local until /uploads implemented

Notes
- No hardcoded URLs; respect envs given
- All IDs as string uuid
- Errors: 400 validation, 404 not found, 500 server
