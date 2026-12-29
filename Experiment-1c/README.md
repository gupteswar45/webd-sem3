# Experiment 1(c) — Node.js Event Loop (`setTimeout`, `setImmediate`, `process.nextTick`)

Demonstrates execution priority in the Node.js Event Loop across synchronous code, `process.nextTick` microtasks, Promise microtasks, `setTimeout`, and `setImmediate`.

## Run Instructions

```bash
cd Experiment-1c
node index.js
```

## Execution Order
1. Synchronous code runs first (`Start`, `End`).
2. `process.nextTick` queue runs immediately after the current operation.
3. Promise microtasks run next.
4. `setTimeout(..., 0)` (Timers phase) and `setImmediate(...)` (Check phase) execute in the event loop.
