import { readFile } from 'node:fs/promises';

// 先做一次 I/O（读自己），让接下来的代码跑在 I/O 回调里
await readFile(import.meta.filename);

console.log('1: sync start');
setTimeout(() => console.log('2: timeout'), 0);
setImmediate(() => console.log('3: immediate'));
Promise.resolve().then(() => console.log('4: promise.then'));
process.nextTick(() => console.log('5: nextTick'));
console.log('6: sync end');