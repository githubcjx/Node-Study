// require-in-if.cjs —— 演示 CommonJS 的 require 是运行时函数，能放进 if
console.log('① 开始执行');

if (process.argv.includes('--prod')) {
  const path = require('node:path'); // 条件加载，完全合法
  console.log('② 生产分支：加载了 path 模块 ->', typeof path.join);
} else {
  console.log('② 非生产分支：跳过加载');
}

console.log('③ 结束执行');
