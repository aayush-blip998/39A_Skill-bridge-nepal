# SkillBridge Nepal

A job search and recruitment platform for students, job seekers, and employers in Nepal.

## Sprint 4 features

- Landing, login, registration, and protected dashboard pages.
- Login and registration validation in both the browser and server, with bcrypt password hashing and an HTTP-only JWT cookie.
- PostgreSQL-backed job CRUD: authenticated users can browse jobs; employers can create jobs and update/delete their own listings; admins can manage all listings.
- Role and ownership checks are enforced by the API. Public registration only permits `job_seeker` and `employer`; provision admin accounts through a trusted database/admin process, never from the public registration form.
- Demo job listings are seeded into an empty `jobs` table on backend startup.

## Sprint 4 video

Watch the [Sprint 4 project demonstration](docs/sprint-4-video.md).

## Project structure

- `backend/src/controllers`: HTTP request handlers.
- `backend/src/models`: PostgreSQL queries and schema creation.
- `backend/src/routes`: API route definitions and authorization.
- `backend/src/middleware`: authentication, logging, and error handling.
- `frontend/src/pages`: route-level screens.
- `frontend/src/components`: shared layout, UI, and landing-page elements.
- `frontend/src/api`: frontend API clients.

## Run locally

1. Install dependencies in both `backend` and `frontend` using `npm install`.
2. Create `backend/.env` from `backend/.env.example` and set database connection details plus a long random `JWT_SECRET`.
3. Create `frontend/.env` from `frontend/.env.example` if the API is not at `http://localhost:8001/api`.
4. Start PostgreSQL, then run `npm run dev` in `backend` and `npm run dev` in `frontend` in separate terminals.
5. Open `http://localhost:5173`, register an employer account to exercise job management, or register a job-seeker account to verify read-only access.

The backend creates the database tables on startup. Existing `.env` files are local-only and must not be committed.

## Security note

If a real database password was ever committed in repository history, rotate it. Removing it from the current README does not remove it from earlier commits.
