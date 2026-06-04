// D.24：path.join vs path.resolve + 脚本相对路径的正解
import path from 'node:path';

console.log('当前 CWD =', process.cwd());

// ---- join：纯粘合，相对保持相对 ----
console.log('\n=== path.join（纯粘合）===');
console.log(path.join('src', 'utils', 'index.js'));   // src\utils\index.js（相对）
console.log(path.join('/a', 'b', 'c'));                // \a\b\c

// ---- resolve：拼成绝对路径（默认基于 CWD）----
console.log('\n=== path.resolve（解析成绝对路径）===');
console.log(path.resolve('src', 'index.js'));          // CWD + \src\index.js
console.log(path.resolve('/a', 'b'));                  // 遇到绝对段 /a → 从它开始

// ⭐ 遇到"绝对路径片段"会重置基准（从右往左找到第一个绝对路径）
console.log(path.resolve('/first', '/second', 'third')); // 从 /second 开始 → \second\third

// ---- ⭐ 实战正解：读"脚本旁边"的文件 ----
console.log('\n=== 脚本相对路径正解（呼应 A.5）===');
// import.meta.dirname = 当前脚本所在目录（Node 20.11+）
const dataPath = path.join(import.meta.dirname, 'path-join.mjs');
console.log('脚本目录 =', import.meta.dirname);
console.log('拼出的绝对路径 =', dataPath);
console.log('→ 不管在哪个目录运行命令，这个路径都对（不受 CWD 影响）');
