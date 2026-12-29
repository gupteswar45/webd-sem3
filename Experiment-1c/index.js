console.log('--- Experiment 1(c): Node.js Event Loop Execution Order ---');

console.log('1. Synchronous Start');

setTimeout(() => {
  console.log('5. setTimeout (0ms) callback - Timers phase');
}, 0);

setImmediate(() => {
  console.log('6. setImmediate callback - Check phase');
});

process.nextTick(() => {
  console.log('3. process.nextTick callback #1 - Microtask queue');
  process.nextTick(() => {
    console.log('4. process.nextTick callback #2 (nested) - Microtask queue');
  });
});

Promise.resolve().then(() => {
  console.log('4b. Promise.then callback - Promise microtask queue');
});

console.log('2. Synchronous End');
