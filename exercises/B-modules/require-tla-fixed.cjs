// require-tla-fixed.cjs —— 用动态 import() 救场
// 动态 import() 返回 Promise，是异步的，所以能等 TLA 的 ESM。
// 它在 CJS 里也能用（不像静态 import 会语法报错）。

async function main() {
  const m = await import('./tla.mjs'); // 返回的是 Module 命名空间对象
  console.log('result =', m.result);
}

main();
