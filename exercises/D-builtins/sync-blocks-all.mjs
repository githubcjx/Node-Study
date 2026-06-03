// D.23：同步读 = 冻结整个事件循环，连不相干的定时器都被卡住
import { writeFileSync, readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

// 先造一个 ~40MB 的大文件用于演示
const big = 'x'.repeat(40 * 1024 * 1024);
writeFileSync('big.txt', big);

// 模拟"另一个用户的请求"：每 20ms 应该响应一次
let ticks = 0;
const heartbeat = setInterval(() => {
  console.log(`  💓 心跳 ${++ticks}`);
}, 20);

// ---------- 同步读 ×40 次：制造 ~几百ms 阻塞 ----------
console.log('\n=== 同步 readFileSync ×40（注意心跳会不会跳）===');
const t1 = Date.now();
for (let i = 0; i < 40; i++) readFileSync('big.txt');
console.log(`同步读完，耗时 ${Date.now() - t1}ms —— 这期间心跳跳了 ${ticks} 次！\n`);

// ---------- 异步读 ×40 次：每次 await 都交还事件循环 ----------
const before = ticks;
console.log('=== 异步 readFile ×40（注意心跳照跳）===');
const t2 = Date.now();
for (let i = 0; i < 40; i++) await readFile('big.txt');
console.log(`异步读完，耗时 ${Date.now() - t2}ms —— 这期间心跳又跳了 ${ticks - before} 次`);

clearInterval(heartbeat);
