# Experiment 4 — Basic GraphQL API using Express.js

A GraphQL API built with **Express.js** and `graphql` supporting queries (`hello`, `students`, `student(id)`) and a mutation (`addStudent`).

## Setup & Run

```bash
cd Experiment-4
npm install
npm start
```

Server starts at `http://localhost:3004`.

## Sample GraphQL Requests

**Query all students:**
```bash
curl -X POST http://localhost:3004/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ hello students { id name course semester } }"}'
```

**Add a student (Mutation):**
```bash
curl -X POST http://localhost:3004/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation { addStudent(name: \"Neha\", course: \"B.Tech ECE\", semester: 3) { id name course } }"}'
```
