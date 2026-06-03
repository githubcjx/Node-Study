// C.19：Promise.all reject ≠ 取消其他任务
// B 在 100ms 失败，但 A/C 仍会跑到 2000ms

function task(name, ms, shouldFail = false) {
  return new Promise((resolve, reject) => {
    console.log(`  [发车] ${name}，预计 ${ms}ms`);
    setTimeout(() => {
      if (shouldFail) {
        console.log(`  [失败] ${name} 在 ${ms}ms reject`);
        reject(new Error(`${name} 挂了`));
      } else {
        console.log(`  [完成] ${name} 在 ${ms}ms resolve（注意：all 早就失败了，我还在跑！）`);
        resolve(name);
      }
    }, ms);
  });
}

const start = Date.now();
console.log('=== Promise.all 开始 ===');

try {
  await Promise.all([
    task('A', 2000),
    task('B', 100, true),  // 100ms 就失败
    task('C', 2000),
  ]);
} catch (err) {
  console.log(`\n>>> [${Date.now() - start}ms] catch 抓到了:`, err.message);
  console.log('>>> all 已经失败了，但下面 A/C 还会继续打印 —— 看证据：\n');
}

// 故意不退出，等 A/C 跑完，证明它们没被取消
