# Lesson 40 – Instructor notes (Group300126)

**Topic:** NodeJs Introduction
**When:** Tue 8 Dec 2026, 18:30–20:30 (Stockholm, CET) / 20:30 TR
**Historical source:** `frontend-from-0/Group021125` Lesson41, taught Thu 24 Sep 2026 (calendar topic "NodeJs Introduction"; same course, Group300126 L39 Stripe ← Group021125 L40, so L40 ← L41)
- starter `4997222` "Lesson 41 starter files" (`nodejs.md`) + `51da5c5` "Lesson41 starter files" (`notes.md`, added by Anna before class)
- completed `779d398` "Add Lesson41 completed files"
- Group021125's own source was Group130625 Lesson41 (`1fdaa80` / `0b3491d`).

> Student branch `prep-lesson-40` has `nodejs.md` + `notes.md` (theory handouts). This branch adds what was built in class: `hello-world.js`, `express-demo/`, `express-app/` and these notes. Folder renamed `Lesson41` → `Lesson40`; otherwise files are as in Group021125.

## What was built in class (historical)

| Path | What |
|---|---|
| `hello-world.js` | Plain Node `http.createServer` on `127.0.0.1:3333`; reads `?greeting=` via `new URL(req.url, ...)`, responds `Hi, World!` |
| `express-demo/` | Minimal Express 5 app on port 8000: custom logger middleware (`next()`), `GET /greet/:word` (route params), `POST /greet` returning `201` JSON |
| `express-app/` | TS + Express 4 template (from create-express-ts-starter): helmet/cors/compression, pino logger, `/v1/user` and `/v2/user` routers, unknown-endpoint middleware, jest dummy test, eslint/prettier/husky |
| `nodejs.md`, `notes.md` | One-word edits only ("I/O (input/output)", "A framework running on Node") |

## Before class (Anna)

- Node 20+ installed (tested here with Node 24). Students should have Node + npm working (`node -v`, `npm -v`) – ask them to check before class.
- Postman / Thunder Client / curl for the POST request.
- Optional: pre-run `npm install` in `express-app/` (608 packages) so the template demo is not waiting on the network.

## Lesson plan (~120 min)

1. **Frame (10 min)** – `notes.md`: Node vs browser JS (no `document`/`window`; has filesystem, network, processes, servers). Node ≠ Express ≠ API.
2. **Node theory (15 min)** – `nodejs.md`: V8, single thread + non-blocking I/O, core modules (http, fs, path, os, events, streams). Skim, don't lecture every module.
3. **"A backend is a program that keeps running" (5 min)** – `console.log('hello')` exits; `listen()` keeps the process alive; localhost + port.
4. **Plain Node server (15 min)** – write `hello-world.js` live; read a query param with `new URL(...)`.searchParams; status code + header + `res.end`.
5. **Break (10 min)**
6. **Express demo (30 min)** – `npm init -y`, `npm i express`, `app.get('/greet/:word')` (route params), logger middleware with `next()`, `app.post('/greet')` with `res.status(201).json(...)`. Test GET in browser, POST in Postman. Walk the "4 places input comes from" in `notes.md` (params, query, body, headers).
7. **Real-world layout (25 min)** – `express-app/`: `server.ts` vs `app.ts`, middleware stack, versioned routers `/v1` `/v2`, resources folder (routes + controller), `.env.example` → `.env`, `npm run dev`. Hit `/`, `/v1/user`, `/v2/user`.
8. **Recap (10 min)** – request → server code → response; preview next lesson (Stripe webhooks need exactly such a Node/Express server).

## Gotchas (verified locally)

- Without `app.use(express.json())`, `POST /greet` logs `req.body` as **`undefined`**. Good teaching moment: show `undefined` first, then add the middleware live. The completed `express-demo` already has it, and `POST /greet` reads `req.body.word`.
- With only `/greet/:word`, `GET /greet` (no word) returns Express's 404 HTML, because `:word` is required. The completed `express-demo` adds a separate `GET /greet` route that reads `req.query.word`.
- `hello-world.js` uses `import http from 'node:http'` without `"type": "module"`; Node 22+ auto-detects ESM (may print a warning), older Node fails – switch to the commented `require` line if a student is on old Node.
- `express-demo` uses Express **5**, `express-app` uses Express **4** (`app.use('*', ...)` would need `'/{*splat}'` in Express 5).
- `npm install` in `express-app` prints `.git can't be found` from husky's `prepare` script – harmless.
- `express-app` `npm start` expects a build first (`npm run build`, output `dist/src/server.js`); use `npm run dev` in class. Copy `.env.example` to `.env` (sets `PORT=8000`, so stop `express-demo` first – same port).

## Homework

No exercises-repo starter (Group021125 had no Lesson41 folder in `02112025-exercises`). Suggest: add a `GET /users/:id` and a `POST /users` (with `express.json()`) to the express demo.
