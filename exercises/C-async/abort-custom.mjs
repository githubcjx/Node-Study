// C.22：让你【自己的】异步函数支持取消 —— "接信号线"的三种姿势

// 一个自定义的可取消轮询：每 300ms 干一次活，直到被取消
function pollUntilAborted(signal) {
  return new Promise((resolve, reject) => {
    // ⚠️ 姿势 0：如果进来时已经被取消了，立刻拒绝
    if (signal.aborted) return reject(new Error('一开始就被取消'));

    let count = 0;
    const timer = setInterval(() => {
      count++;
      console.log(`  第 ${count} 次轮询...`);
    }, 300);

    // 姿势①：监听 signal 的 'abort' 事件（核心"接线"动作）
    signal.addEventListener('abort', () => {
      clearInterval(timer);                    // 清理资源！
      reject(signal.reason);                   // signal.reason = abort 时传入的原因
    }, { once: true });
  });
}

const controller = new AbortController();

// 1 秒后取消，并附带原因
setTimeout(() => {
  console.log('1000ms：abort，并说明原因');
  controller.abort(new Error('用户离开了页面'));   // abort 可传自定义 reason
}, 1000);

console.log('开始轮询（会被 1 秒后的 abort 打断）...');
try {
  await pollUntilAborted(controller.signal);
} catch (err) {
  console.log('轮询停止，原因:', err.message);
}
