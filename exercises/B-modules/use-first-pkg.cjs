// use-first-pkg.cjs —— 不指定文件，只给【目录】，看 Node 是否去读 main 字段
// 注意：require 的是目录 './first-pkg'，不是 './first-pkg/index.js'
const pkg = require('./first-pkg');

console.log('Node 通过 main 解析到了入口，拿到:', pkg);
console.log('调用 hello():', pkg.hello());
