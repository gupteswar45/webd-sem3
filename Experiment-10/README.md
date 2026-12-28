# Experiment 10 — Student REST API (Node.js, Express.js, MongoDB & Mongoose)

A clean, production-structured RESTful CRUD API for managing student records in the **`studentDB`** MongoDB database using **Node.js**, **Express.js**, and **Mongoose**.

> Built as part of **FSD Workshop Semester 3 — Experiment 10**.

## Folder Structure

```text
Experiment-10/
├── server.js        # Express server, Mongoose schema & CRUD routes
├── package.json     # Dependencies and npm scripts
├── .env.example     # Sample environment variables (safe to commit)
├── .gitignore       # Excludes node_modules, .env, logs and secrets
└── README.md        # Setup, configuration, API docs & run guide
```

## Student Data Model (`studentDB` → `students`)

| Field | Type | Validation |
| :--- | :--- | :--- |
| `name` | `String` | Required, trimmed, min 2 characters |
| `age` | `Number` | Required, between `1` and `120` |
| `course` | `String` | Required, trimmed |
| `createdAt` / `updatedAt` | `Date` | Automatically managed by Mongoose timestamps |

## Prerequisites

- **Node.js** v18 or higher (`node -v`)
- **npm** (`npm -v`)
- **MongoDB** (either Local MongoDB Community Server or a free **MongoDB Atlas** cluster)

## Installation Steps

1. Navigate to the `Experiment-10` directory:
   ```bash
   cd Experiment-10
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## MongoDB Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Edit `.env` with your MongoDB connection string:
   - **Local MongoDB:**
     ```env
     PORT=3000
     MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
     ```
   - **MongoDB Atlas:**
     ```env
     PORT=3000
     MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/studentDB?retryWrites=true&w=majority
     ```
   > **Security Note:** Never commit your `.env` file or database credentials to GitHub. `.env` is already excluded by `.gitignore`.

## Run Instructions

- **Start the server:**
  ```bash
  npm start
  ```
- **Start in watch mode (development):**
  ```bash
  npm run dev
  ```
The API will run at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | API status and available endpoints |
| `POST` | `/students` | Create a new student record |
| `GET` | `/students` | Retrieve all students |
| `GET` | `/students/:id` | Retrieve a single student by MongoDB `_id` |
| `PUT` | `/students/:id` | Update a student record by `_id` |
| `DELETE` | `/students/:id` | Delete a student record by `_id` |

### Sample Requests (`curl`)

**1. Create a student (`POST /students`)**
```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","age":20,"course":"B.Tech CSE"}'
```
*Response (`201 Created`):*
```json
{
  "message": "Student created successfully",
  "student": {
    "_id": "676f...",
    "name": "Aarav Sharma",
    "age": 20,
    "course": "B.Tech CSE",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**2. Get all students (`GET /students`)**
```bash
curl http://localhost:3000/students
```

**3. Get a student by ID (`GET /students/:id`)**
```bash
curl http://localhost:3000/students/<student_id>
```

**4. Update a student (`PUT /students/:id`)**
```bash
curl -X PUT http://localhost:3000/students/<student_id> \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","age":21,"course":"B.Tech AI & DS"}'
```

**5. Delete a student (`DELETE /students/:id`)**
```bash
curl -X DELETE http://localhost:3000/students/<student_id>
```

## Error Handling

- **`400 Bad Request`** — Invalid MongoDB ObjectId format or missing/invalid fields
- **`404 Not Found`** — Student ID does not exist or unknown route
- **`500 Internal Server Error`** — Unexpected database or server error
