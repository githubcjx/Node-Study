// D.24：证明 path 是"纯字符串"模块 —— 完全不碰文件系统
import path from 'node:path';

console.log('=== 实验①：resolve 一个 100% 不存在的路径 ===');
const fake = path.resolve('完全', '不存在的', '鬼路径', 'xxx.txt');
console.log('结果 →', fake);
console.log('→ 这些文件夹一个都不存在，path 照样算出结果');
console.log('→ 因为它【从不查磁盘】，只做字符串拼接\n');

console.log('=== 实验②：right-to-left（从右往左找绝对段）===');
console.log("resolve('a', 'b', 'c')            →", path.resolve('a', 'b', 'c'));
console.log("  ↑ 三个都是相对段，一路向左走到头还没绝对 → 拿 CWD 垫底");
console.log("resolve('a', '/b', 'c')           →", path.resolve('a', '/b', 'c'));
console.log("  ↑ 从右往左：c(相对)→ b(绝对!停)→ 以 /b 为基准，'a' 被丢掉");
console.log("resolve('/first', '/second', 'x') →", path.resolve('/first', '/second', 'x'));
console.log("  ↑ 从右往左：x → /second(绝对!停) → '/first' 被丢掉\n");

console.log('=== 结论 ===');
console.log('"绝对/相对" 是【看字符串长相】（开头是不是 / 或 C:\\），');
console.log('不是【查这个文件夹存不存在】。path 全程零磁盘 I/O。');
