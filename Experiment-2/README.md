# Experiment 2 — File CRUD Operations (`fs` Module)

Demonstrates Create, Read, Update (Append), and Delete operations on a file using Node.js's built-in `fs` module.

## Run Instructions

```bash
cd Experiment-2
node index.js
```

## Operations Performed
1. **Create:** Writes `demo-student.txt` using `fs.writeFileSync`.
2. **Read:** Reads file contents using `fs.readFileSync`.
3. **Update:** Appends new lines using `fs.appendFileSync` and reads again.
4. **Delete:** Removes `demo-student.txt` using `fs.unlinkSync` and verifies deletion.
