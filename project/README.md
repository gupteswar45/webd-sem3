# ATS – Applicant Tracking System (Frontend)

FSD Mini Project – Review 1 | Gupteswar | Roll No. 2503215400065 | CSE-DS – 3

Built with HTML, CSS, JavaScript and React.js (Vite + React Router).

## Run
```bash
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

## Pages
- `/login`, `/register` – forms with validation (demo auth stored in localStorage)
- `/jobs` – job list with search and filter
- `/jobs/:id` – job details and Apply button (candidates)
- `/dashboard` – recruiter dashboard with stage-wise application board (recruiters only)

Data is mock data in `src/data/jobs.js`. Backend (Node.js, Express, MongoDB, JWT) is the remaining work.
