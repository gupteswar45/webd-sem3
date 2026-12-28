# Experiment 8 — MongoDB CRUD Operations

Performs complete MongoDB CRUD operations on `studentDB.students`:
1. Inserts **5 students** using `insertMany`
2. Finds all students **older than 20** (`{ age: { $gt: 20 } }`)
3. **Updates** a student's age (`findOneAndUpdate`)
4. **Deletes** a student (`findOneAndDelete`)
5. Lists the remaining students

## Setup & Run

```bash
cd Experiment-8
npm install
cp .env.example .env   # Configure MONGODB_URI (local or Atlas)
npm start
```
