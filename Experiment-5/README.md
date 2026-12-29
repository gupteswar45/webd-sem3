# Experiment 5 — GET, POST, PUT & DELETE Routes in Node.js

Implements full `GET`, `POST`, `PUT`, and `DELETE` HTTP routes using pure Node.js (`http` module, no external frameworks).

## Run Instructions

```bash
cd Experiment-5
node server.js
```

## API Routes
| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/items` | List all items |
| `POST` | `/items` | Create a new item (`{"title":"...","status":"..."}`) |
| `PUT` | `/items/:id` | Update an existing item |
| `DELETE` | `/items/:id` | Delete an item |
