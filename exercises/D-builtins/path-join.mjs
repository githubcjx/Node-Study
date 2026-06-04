// D.24：path.join 跨平台拼路径 + path.sep
import path from 'node:path';

// 当前系统的分隔符
console.log('当前系统 path.sep =', JSON.stringify(path.sep));
console.log('当前系统 join 结果 =', path.join('users', 'cjx', 'avatar.png'));

console.log('\n=== 同一份"逻辑路径"，两个系统的实际样子 ===');
// path.win32 / path.posix：强制用某个平台的规则（用来演示差异）
console.log('Windows 上 →', path.win32.join('users', 'cjx', 'avatar.png'));
console.log('Linux   上 →', path.posix.join('users', 'cjx', 'avatar.png'));

console.log('\n=== path.join 还会顺手清理多余/重复的分隔符 ===');
console.log(path.join('a/', '/b', 'c//', 'd'));   // a/b/c/d（POSIX 上）

console.log('\n=== 手动拼接的翻车演示（硬编码反斜杠）===');
const bad = 'data' + '\\' + 'avatar.png';
console.log('硬编码 \\\\ 的结果:', JSON.stringify(bad));
console.log('→ 这个字符串在 Linux 上，\\ 不是分隔符，是文件名的一部分 → 找不到文件');
