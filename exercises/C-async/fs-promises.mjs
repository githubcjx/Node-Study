// C.17 — fs 的 Promise 版 API，对比回调金字塔
// 用 ESM（.mjs），现代 Node 后端默认写法

import { readFile } from 'node:fs/promises';   // ⭐ 注意路径：node:fs/promises

console.log('--- 1) Promise 版读文件：成功路径 ---');

// 写法 A：.then 链
readFile(import.meta.filename, 'utf8')
  .then((data) => {
    console.log('  [.then 成功] 前 30 字符:', JSON.stringify(data.slice(0, 30)));
  })
  .catch((err) => {
    console.error('  [.then 失败]', err.code);
  });

// 写法 B：async/await（更像同步代码，是现代主流）
async function main() {
  try {
    const data = await readFile(import.meta.filename, 'utf8');
    console.log('  [await 成功] 前 30 字符:', JSON.stringify(data.slice(0, 30)));

    // 故意读一个不存在的文件，触发 reject
    await readFile('./不存在.txt', 'utf8');
    console.log('  这行不会执行');         // ← 上一行 await 抛错后，被跳过
  } catch (err) {
    console.error('  [await 失败] try/catch 抓到了:', err.code);  // ⭐ try/catch 又能用了！
  }
}

main();

console.log('--- 同步代码结束 ---');
