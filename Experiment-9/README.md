# Experiment 9 — Student REST API (Express.js, MongoDB & Mongoose)

Full CRUD REST API for `studentDB.students` using Express.js and Mongoose.

## Setup & Run

```bash
cd Experiment-9
npm install
cp .env.example .env   # Configure MONGODB_URI
npm start
```

## Endpoints
- `POST /students` — Create student
- `GET /students` — Get all students
- `GET /students/:id` — Get student by ID
- `PUT /students/:id` — Update student by ID
- `DELETE /students/:id` — Delete student by ID
