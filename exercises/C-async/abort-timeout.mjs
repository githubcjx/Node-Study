// C.22：AbortSignal.timeout —— 超时的现代官方写法
// 对比 C.19 用 Promise.race 手写超时，这里一行 signal 搞定

import { setTimeout as delay } from 'node:timers/promises';

// AbortSignal.timeout(ms)：返回一个 ms 毫秒后自动 abort 的 signal
const signal = AbortSignal.timeout(500);

console.log('启动一个 2000ms 的操作，但只给它 500ms 超时...');
const start = Date.now();
try {
  await delay(2000, null, { signal });
  console.log('完成');
} catch (err) {
  // ⚠️ 实测：delay() 抛的 err.name 永远是 AbortError（不管原因）
  //    真正的原因（超时 vs 手动取消）藏在 err.cause 里
  console.log(`[${Date.now() - start}ms] 中止:`, err.name);        // AbortError
  console.log('  真正原因 err.cause.name:', err.cause?.name);       // TimeoutError
}

// 真实后端最常见用法：给 fetch 加超时（Node 18+ 全局 fetch）
// const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
console.log('\n（真实场景：fetch(url, { signal: AbortSignal.timeout(3000) }) 给请求加 3 秒超时）');
