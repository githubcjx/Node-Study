console.log('1: sync start');
setTimeout(() => console.log('2: timeout'), 0);
setImmediate(() => console.log('3: immediate'));
Promise.resolve().then(() => console.log('4: promise.then'));
process.nextTick(() => console.log('5: nextTick'));

// 故意拖慢同步代码：卡住 5ms，确保 1ms 定时器到点
const start = Date.now();
while (Date.now() - start < 5) { /* busy wait */ }

console.log('6: sync end (after 5ms busy wait)');