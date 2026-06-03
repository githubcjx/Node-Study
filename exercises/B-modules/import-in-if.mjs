// import-in-if.mjs —— 演示 ESM 静态 import 不能放进 if（语法错误）
console.log('① 开始执行'); // 注意：观察这一行到底有没有打印出来

if (process.argv.includes('--prod')) {
  import path from 'node:path'; // ❌ 静态 import 必须在顶层，这里会直接报 SyntaxError
}

console.log('③ 结束执行');
