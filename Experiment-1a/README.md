# Experiment 1(a) — Custom EventEmitter (`greet` and `exit` Events)

Demonstrates creating and using a custom `EventEmitter` class in Node.js with `greet` (`on`) and `exit` (`once`) events.

## Run Instructions

```bash
cd Experiment-1a
node index.js
```

## Expected Behavior
- Triggers the `greet` event listener twice with different names.
- Triggers the `exit` event listener once (`once` ensures it does not fire again).
