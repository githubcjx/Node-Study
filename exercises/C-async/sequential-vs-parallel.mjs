// C.18 — 串行 vs 并行：亲手测耗时
// 用一个"假装耗时 1 秒的异步任务"模拟读文件/查数据库

// 一个返回 Promise 的延时函数（1 秒后 resolve）
function task(name, ms = 1000) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`    [${name}] 完成`);
      resolve(name);
    }, ms);
  });
}

// 计时小工具
async function time(label, fn) {
  const start = process.hrtime.bigint();
  await fn();
  const ms = Number(process.hrtime.bigint() - start) / 1e6;
  console.log(`  ⏱️  ${label} 总耗时: ${ms.toFixed(0)} ms\n`);
}

console.log('=== 写法①：串行 await（一个等完再下一个）===');
await time('串行', async () => {
  const a = await task('A');
  const b = await task('B');   // B 必须等 A 完成后才发车
});

console.log('=== 写法②：Promise.all（同时发车）===');
await time('并行', async () => {
  const [a, b] = await Promise.all([task('A'), task('B')]); // 两个同时启动
});

console.log('=== 反面教材：以为在并行，其实还是串行 ===');
await time('伪并行', async () => {
  // ⚠️ 常见错误：先 await 第一个，再 await 第二个 —— 和写法①一样慢
  const pA = await task('A');
  const pB = await task('B');
});
