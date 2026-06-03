// 实验：require 不写后缀时，到底自动补哪些后缀？按什么顺序？

function tryRequire(spec) {
  try {
    const r = require(spec);
    console.log(`✅ require('${spec}') →`, r);
  } catch (err) {
    console.log(`❌ require('${spec}') → ${err.code}`);
  }
}

console.log('--- 1. 同目录有 thing.js，require 不带后缀 ---');
tryRequire('./thing');          // 期望补 .js

console.log('\n--- 2. 同目录有 data.json，require 不带后缀 ---');
tryRequire('./data');           // .json 会被补吗？

console.log('\n--- 3. 只有 only-cjs.cjs，require 不带后缀 ---');
tryRequire('./only-cjs');       // .cjs 会被自动补吗？

console.log('\n--- 4. 只有 only-mjs.mjs，require 不带后缀 ---');
tryRequire('./only-mjs');       // .mjs 会被自动补吗？

console.log('\n--- 5. require 内部到底认哪些后缀？看 require.extensions ---');
console.log(Object.keys(require.extensions));
