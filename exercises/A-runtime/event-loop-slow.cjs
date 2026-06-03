console.log('1: sync start');
setTimeout(() => console.log('2: timeout'), 0);
setImmediate(() => console.log('3: immediate'));
Promise.resolve().then(() => console.log('4: promise.then'));
process.nextTick(() => console.log('5: nextTick'));

const start = Date.now();
while (Date.now() - start < 50) { /* busy wait 50ms */ }

console.log('6: sync end (after 50ms busy wait)');
