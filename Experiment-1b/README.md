# Experiment 1(b) — DOM-like Event Handling in Node.js

Demonstrates browser DOM-style event handling (`EventTarget`, `CustomEvent`, `addEventListener`, `dispatchEvent`, `removeEventListener`, and `{ once: true }`) natively in Node.js without a browser.

## Run Instructions

```bash
cd Experiment-1b
node index.js
```

## Expected Behavior
- Dispatches `mouseover`, `click`, and `submit` custom events.
- Removes the `click` listener using `removeEventListener` so the 3rd click does not fire.
- Fires `submit` only once due to `{ once: true }`.
