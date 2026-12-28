const EventEmitter = require('events');

// Custom EventEmitter class
class CampusEmitter extends EventEmitter {}

const emitter = new CampusEmitter();

// Listener for 'greet' event
emitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to FSD Workshop Semester 3.`);
});

// One-time listener for 'exit' event
emitter.once('exit', (code) => {
  console.log(`Exiting event emitter cleanly with status code: ${code}`);
});

console.log('--- Experiment 1(a): Custom EventEmitter ---');
emitter.emit('greet', 'Prince');
emitter.emit('greet', 'Student');
emitter.emit('exit', 0);

// Calling 'exit' again will not trigger emitter.once listener
emitter.emit('exit', 1);
