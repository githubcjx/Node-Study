// self-ref-test.js —— 包用自己的名字 import 自己，验证 exports 的封装
// （自引用走的就是 exports 规则，不用装进 node_modules）

// ① 导入 exports 里声明的公开入口 "."
const main = await import('first-pkg');
console.log('① import "first-pkg"          ✅ ->', main.hello());

// ② 伸手进内部文件 secret.js（exports 里没声明）
try {
  const s = await import('first-pkg/secret.js');
  console.log('② import "first-pkg/secret.js" 居然成功了？', s.internalSecret());
} catch (e) {
  console.log('② import "first-pkg/secret.js" ❌ 被挡 ->', e.code);
}
