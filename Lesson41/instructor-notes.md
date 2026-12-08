# Lesson 41 instructor notes: Node.js Introduction (part 2)

Tue 15 Dec 2026, 18:30–20:30.

## Start of the lesson

Start with the Express template demo (`express-app`), which was not covered in Lesson 40. Walk through the template structure: `server.ts`, `app.ts`, `common/routes.ts` and `common/routesV2.ts` mounted under `/v1/` and `/v2/`, and `resources/users` with routes and controller.

## In-lesson exercise: users API with versioning and Zod validation

`express-app` in this folder is the completed version of the exercise.

1. Install Zod: `npm install zod`.
2. Mount the users router at `/users` in `common/routes.ts` (v1) and `common/routesV2.ts` (v2), so the routes become `/v1/users` and `/v2/users`.
3. `GET /v1/users` returns a hardcoded array of users.
4. `POST /v1/users` expects `{ username, email }`. Validate with `createUserV1Schema` in `resources/users/schema.ts`. Return 201 with `username`, `email` and `createdAt`.
5. `POST /v2/users` expects `{ name, surname, email }`. Validate with `createUserV2Schema`. Return 201 with `name`, `surname`, `email` and `createdAt`.
6. Invalid input returns 400 with `{ error: 'Invalid input', details: ... }`, where `details` lists the errors per field.

Points to explain:
- API versioning lets v2 change the shape of the data (username becomes name + surname) without breaking clients that use v1.
- `schema.safeParse(req.body)` does not throw. Check `result.success`, and use `result.data`, which is trimmed and typed.
- `z.flattenError(result.error).fieldErrors` groups the error messages by field.
- Zod 4 uses `z.email()`. In Zod 3 the same check is `z.string().email()`.

## Test with curl

```
curl localhost:8000/v1/users
curl -X POST localhost:8000/v1/users -H 'Content-Type: application/json' -d '{"username":"ali","email":"ali@example.com"}'
curl -X POST localhost:8000/v2/users -H 'Content-Type: application/json' -d '{"name":"Ali","surname":"Veli","email":"ali@example.com"}'
curl -X POST localhost:8000/v1/users -H 'Content-Type: application/json' -d '{"username":"","email":"nope"}'
```
