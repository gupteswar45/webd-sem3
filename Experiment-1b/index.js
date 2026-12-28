// DOM-like Event Handling in Node.js using EventTarget & CustomEvent

const button = new EventTarget();

// Register event listeners (just like DOM addEventListener)
const onClick = (event) => {
  console.log(`[click] Button clicked: ${event.detail.label} (count: ${event.detail.count})`);
};

const onHover = (event) => {
  console.log(`[mouseover] Pointer hovered over: ${event.detail.label}`);
};

const onSubmitOnce = (event) => {
  console.log(`[submit] Form submitted for: ${event.detail.user}`);
};

button.addEventListener('click', onClick);
button.addEventListener('mouseover', onHover);
button.addEventListener('submit', onSubmitOnce, { once: true });

console.log('--- Experiment 1(b): DOM-like Event Handling in Node.js ---');

// Dispatch DOM-like events
button.dispatchEvent(new CustomEvent('mouseover', { detail: { label: 'Submit Button' } }));
button.dispatchEvent(new CustomEvent('click', { detail: { label: 'Submit Button', count: 1 } }));
button.dispatchEvent(new CustomEvent('click', { detail: { label: 'Submit Button', count: 2 } }));
button.dispatchEvent(new CustomEvent('submit', { detail: { user: 'Prince' } }));

// Remove listener (just like DOM removeEventListener)
button.removeEventListener('click', onClick);
console.log('Removed click listener.');
button.dispatchEvent(new CustomEvent('click', { detail: { label: 'Submit Button', count: 3 } }));
button.dispatchEvent(new CustomEvent('submit', { detail: { user: 'Ignored' } }));
console.log('Done.');
