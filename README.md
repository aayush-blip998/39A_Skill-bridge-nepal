# SkillBridge Nepal — Job Search and Recruitment Management Platform

Built for **ST5007CEM Web Development** (Aayush Mainali, Student ID: `250048`), matching the exact structure and current progress of `39A_WEB_AAYUSH`:
- Landing page (`/`): Hero, Features, How it works, Call to Action
- Auth pages (`/login`, `/register`): Registration, Login, HTTP-only JWT cookie authentication backed by PostgreSQL (`users` table)
- Protected Dashboard (`/dashboard`): Welcome banner + protected `/api/jobs` list

## Database Configuration (`backend/.env`)
- Host: `127.0.0.1`
- Port: `5432`
- Database: `skillbridge_nepal`
- User: `postgres`
- Password: `Aayush@2060`

## Run Locally
1. **Backend** (`http://localhost:8001`):
   ```powershell
   cd C:\Users\Dell\skillbridge-nepal\backend
   npm run dev
   ```
2. **Frontend** (`http://localhost:5173`):
   ```powershell
   cd C:\Users\Dell\skillbridge-nepal\frontend
   npm run dev
   ```
