// require-mjs.cjs —— CJS 用 require() 加载一个普通 ESM 模块
// 几年前这里必定报 ERR_REQUIRE_ESM。今天（Node 22.15.1）呢？
const math = require('./math.mjs');

console.log('成功 require 了 ESM！math =', math);
console.log('add(2,3) =', math.add(2, 3));
