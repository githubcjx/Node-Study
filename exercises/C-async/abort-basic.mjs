// C.22：AbortController 三件套 —— 最小可跑例子
// 用 timers/promises 的 setTimeout（原生支持 signal）

import { setTimeout as delay } from 'node:timers/promises';

const controller = new AbortController();   // ① 遥控器
const signal = controller.signal;            // ② 信号线

// 100ms 后按下取消按钮
setTimeout(() => {
  console.log('100ms：按下 abort() 按钮');
  controller.abort();                        // ③ 取消
}, 100);

console.log('启动一个本应等 2000ms 的延时...');
const start = Date.now();

try {
  // 把 signal 交给操作；正常要等 2 秒
  await delay(2000, '完成值', { signal });
  console.log('正常完成（不会走到这）');
} catch (err) {
  console.log(`[${Date.now() - start}ms] 被取消了！`);
  console.log('  错误名:', err.name);   // AbortError
  console.log('  错误码:', err.code);   // ABORT_ERR
}
