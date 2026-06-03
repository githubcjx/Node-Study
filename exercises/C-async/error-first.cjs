// C.16 — error-first callback 演示
// 用 Node 内置 fs 模块读文件，观察"成功"和"失败"两种回调结果

const fs = require('node:fs');

console.log('=== 1) 读一个存在的文件（应该成功）===');
fs.readFile(__filename, 'utf8', (err, data) => {
  if (err) {
    return console.error('  [失败] err.message =', err.message);
  }
  console.log('  [成功] err =', err, '| data 前 30 字符 =', JSON.stringify(data.slice(0, 30)));
});

console.log('=== 2) 读一个不存在的文件（应该失败）===');
fs.readFile('./这个文件不存在.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('  [失败] err.code =', err.code);
    console.error('  [失败] err.message =', err.message);
    console.error('  [失败] data =', data); // 注意这里 data 是什么
    return;
  }
  console.log('  [成功] data =', data);
});

console.log('=== 同步代码到此结束，上面两个回调都还没执行 ===');
