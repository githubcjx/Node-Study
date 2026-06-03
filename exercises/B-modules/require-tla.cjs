// require-tla.cjs —— 用同步的 require() 去加载一个【异步】的 ESM 模块
// 同步 vs 异步，正面对撞，会发生什么？
const m = require('./tla.mjs');

console.log('result =', m.result);
